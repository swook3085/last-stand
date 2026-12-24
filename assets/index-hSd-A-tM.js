const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./GLTFLoader-JWEO8sRH.js","./GLTFLoader-D5FBOUAg.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,A as n,An as r,At as i,B as a,C as o,Cn as s,Ct as c,D as l,E as u,En as d,Et as f,F as p,Fn as m,G as h,Gn as g,Hn as _,I as v,In as y,J as b,Jn as x,K as S,Kn as C,L as w,Ln as T,M as E,Mn as D,Mt as O,N as ee,Nn as k,O as te,On as A,P as j,Pn as ne,Q as re,Qn as ie,R as ae,S as oe,Sn as se,St as ce,T as le,Tn as ue,U as M,Un as de,V as fe,Vn as pe,W as me,Wn as he,X as ge,Xn as _e,Yn as ve,Z as ye,Zn as be,_ as xe,_t as Se,a as Ce,ar as we,at as N,b as Te,bt as Ee,c as et,cn as tt,cr as nt,ct as rt,dn as it,dt as at,er as ot,et as st,f as ct,ft as P,g as lt,gn as ut,gt as dt,h as F,hn as ft,ht as pt,ir as mt,it as ht,j as I,jn as gt,jt as L,k as R,kn as _t,l as vt,ln as yt,lt as bt,m as xt,mn as St,mt as Ct,n as wt,nr as Tt,nt as Et,o as en,or as tn,ot as nn,p as rn,pn as an,pt as on,q as sn,qn as cn,r as ln,rr as un,rt as dn,s as fn,sr as pn,st as z,t as mn,tr as hn,tt as gn,u as _n,un as vn,ut as yn,v as B,vt as bn,w as xn,wn as Sn,wt as Cn,x as wn,xn as Tn,xt as En,y as er,yt as tr,z as nr,zn as rr}from"./GLTFLoader-D5FBOUAg.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function ir(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ar(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var V={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},or=class extends ve{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new o(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new et(5,5,5),i=new Sn({name:`CubemapFromEquirect`,uniforms:be(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=re),new wn(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},sr=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wn(1,10,null),this._boxMesh=new z(new et(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=dr(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ur(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ur(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cr(t,n,r){return new or(t,{minFilter:e,generateMipmaps:n,type:me,colorSpace:gn,depthBuffer:r})}function lr(e,t,n){return new Sn({name:e,uniforms:t,vertexShader:V.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ur(e){return lr(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function dr(e){return lr(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fr=256,pr=256,mr=512,hr=class{constructor(e){this._cubeMapGenerator=new sr(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(hn(6/i),16),fr),o=Math.min(2*a,pr),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=cr(a,!1,!1),n.texture.minFilter=re);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gr());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hn(n),pr),mr);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cr(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gr(){return lr(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var H={common:{diffuse:{value:new B(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new N},alphaMap:{value:null},alphaMapTransform:{value:new N},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new N}},envmap:{envMap:{value:null},envMapRotation:{value:new N},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new N}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new N}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new N},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new N},normalScale:{value:new g(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new N},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new N}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new N}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new N}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new B(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new N},alphaTest:{value:0},uvTransform:{value:new N}},sprite:{diffuse:{value:new B(0xffffff)},opacity:{value:1},center:{value:new g(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new N},alphaMap:{value:null},alphaMapTransform:{value:new N},alphaTest:{value:0}}},_r={basic:{uniforms:we([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:V.meshbasic_vert,fragmentShader:V.meshbasic_frag},lambert:{uniforms:we([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:V.meshlambert_vert,fragmentShader:V.meshlambert_frag},phong:{uniforms:we([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:V.meshphong_vert,fragmentShader:V.meshphong_frag},standard:{uniforms:we([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:V.meshphysical_vert,fragmentShader:V.meshphysical_frag},toon:{uniforms:we([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new B(0)}}]),vertexShader:V.meshtoon_vert,fragmentShader:V.meshtoon_frag},matcap:{uniforms:we([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:V.meshmatcap_vert,fragmentShader:V.meshmatcap_frag},points:{uniforms:we([H.points,H.fog]),vertexShader:V.points_vert,fragmentShader:V.points_frag},dashed:{uniforms:we([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:V.linedashed_vert,fragmentShader:V.linedashed_frag},depth:{uniforms:we([H.common,H.displacementmap]),vertexShader:V.depth_vert,fragmentShader:V.depth_frag},normal:{uniforms:we([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:V.meshnormal_vert,fragmentShader:V.meshnormal_frag},sprite:{uniforms:we([H.sprite,H.fog]),vertexShader:V.sprite_vert,fragmentShader:V.sprite_frag},background:{uniforms:{uvTransform:{value:new N},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:V.background_vert,fragmentShader:V.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new N}},vertexShader:V.backgroundCube_vert,fragmentShader:V.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:V.cube_vert,fragmentShader:V.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:V.equirect_vert,fragmentShader:V.equirect_frag},distance:{uniforms:we([H.common,H.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:V.distance_vert,fragmentShader:V.distance_frag},shadow:{uniforms:we([H.lights,H.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:V.shadow_vert,fragmentShader:V.shadow_frag}};_r.physical={uniforms:we([_r.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new N},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new N},clearcoatNormalScale:{value:new g(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new N},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new N},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new N},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new N},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new N},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new N},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new N},transmissionSamplerSize:{value:new g},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new N},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new N},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new N},anisotropyVector:{value:new g},anisotropyMap:{value:null},anisotropyMapTransform:{value:new N}}]),vertexShader:V.meshphysical_vert,fragmentShader:V.meshphysical_frag};var vr={r:0,b:0,g:0},yr=new nn,br=new N;br.set(-1,0,0,0,1,0,0,0,1);function xr(e,t,n,r,i,a){let o=new B(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new hr(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(vr,un(e)),n.buffers.color.setClear(vr.r,vr.g,vr.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new z(new et(1,1,1),new Sn({name:`BackgroundCubeMaterial`,uniforms:be(_r.backgroundCube.uniforms),vertexShader:_r.backgroundCube.vertexShader,fragmentShader:_r.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yr.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(br),l.material.toneMapped=er.getTransfer(i.colorSpace)!==se,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new z(new En(2,2),new Sn({name:`BackgroundMaterial`,uniforms:be(_r.background.uniforms),vertexShader:_r.background.vertexShader,fragmentShader:_r.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=er.getTransfer(i.colorSpace)!==se,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Sr(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Cr(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wr(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(pn(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&pn(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&pn(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Tr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ee,s=new N,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Er=256,ei=3,ti=20,ni=256,ri=16,ii=3,ai=new C,oi=new B,si=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sr(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ai}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(oi));let h=new wn(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Er,hn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Er:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cr(e,!1,!1),n=Math.log2(e)-ei;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cr(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ci(),this._integrationMaterial=li());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ri);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ii)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ni*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ui());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ci(){return lr(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ni}u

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
	`)}function li(){return lr(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ri}},`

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
	`)}function ui(){return lr(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ti}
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
	`)}function di(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new or(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new si(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new si(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fi(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pi(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?m:ne)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function mi(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hi(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ot(`WebGLInfo: Unknown draw mode:`,r)}}}}function gi(e,t,n){let r=new WeakMap,i=new cn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let _=new Float32Array(m*h*4*d),v=new u(_,m,h,d);v.type=ae,v.needsUpdate=!0;let y=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*y;e===!0&&(i.fromBufferAttribute(r,t),_[d+s+0]=i.x,_[d+s+1]=i.y,_[d+s+2]=i.z,_[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),_[d+s+4]=i.x,_[d+s+5]=i.y,_[d+s+6]=i.z,_[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),_[d+s+8]=i.x,_[d+s+9]=i.y,_[d+s+10]=i.z,_[d+s+11]=u.itemSize===4?i.w:1)}}f={count:d,texture:v,size:new g(m,h)},r.set(o,f);function b(){v.dispose(),r.delete(o),o.removeEventListener(`dispose`,b)}o.addEventListener(`dispose`,b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function _i(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var vi={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yi(e,t,r,i,a,o){let s=new ve(t,r,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new _n;d.setAttribute(`position`,new w([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new w([0,2,0,0,2,0],2));let f=new vn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new z(d,f),m=new bn(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1,S=performance.now();this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=s.width,r=s.height;b.length>0&&c===null&&(c=new ve(t,r,{type:me,depthBuffer:!1,stencilBuffer:!1}),l=new ve(t,r,{type:me,depthBuffer:!1,stencilBuffer:!1}));let i=a===!0&&b.some(e=>e.needsDepthTexture===!0);i!==(s.depthTexture!==null)&&(i===!0&&u===null&&(u=new I(t,r),o===!0&&(u.format=n,u.type=rr)),s.dispose(),s.depthTexture=i?u:null,s.resolveDepthBuffer=i,s.storeMultisampledDepthBuffer=i);for(let e=0;e<b.length;e++){let n=b[e];n.setSize&&n.setSize(t,r),i&&n.needsDepthTexture===!0&&n.setDepthTexture&&n.setDepthTexture(u)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(s),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=s,i=c;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},er.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=vi[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),f.dispose()}}var bi=new r,xi=new I(1,1),Si=new oe(1),Ci=new u,wi=new le,Ti=new o,Ei=[],ea=[],ta=new Float32Array(16),na=new Float32Array(9),ra=new Float32Array(4);function ia(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ei[i];if(a===void 0&&(a=new Float32Array(i),Ei[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function aa(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function oa(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function sa(e,t){let n=ea[t];n===void 0&&(n=new Int32Array(t),ea[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ca(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function la(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(aa(n,t))return;e.uniform2fv(this.addr,t),oa(n,t)}}function ua(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(aa(n,t))return;e.uniform3fv(this.addr,t),oa(n,t)}}function da(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(aa(n,t))return;e.uniform4fv(this.addr,t),oa(n,t)}}function fa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(aa(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),oa(n,t)}else{if(aa(n,r))return;ra.set(r),e.uniformMatrix2fv(this.addr,!1,ra),oa(n,r)}}function pa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(aa(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),oa(n,t)}else{if(aa(n,r))return;na.set(r),e.uniformMatrix3fv(this.addr,!1,na),oa(n,r)}}function ma(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(aa(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),oa(n,t)}else{if(aa(n,r))return;ta.set(r),e.uniformMatrix4fv(this.addr,!1,ta),oa(n,r)}}function ha(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ga(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(aa(n,t))return;e.uniform2iv(this.addr,t),oa(n,t)}}function _a(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(aa(n,t))return;e.uniform3iv(this.addr,t),oa(n,t)}}function va(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(aa(n,t))return;e.uniform4iv(this.addr,t),oa(n,t)}}function ya(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ba(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(aa(n,t))return;e.uniform2uiv(this.addr,t),oa(n,t)}}function xa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(aa(n,t))return;e.uniform3uiv(this.addr,t),oa(n,t)}}function Sa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(aa(n,t))return;e.uniform4uiv(this.addr,t),oa(n,t)}}function Ca(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function wa(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Ca(xi):bi,n.setTexture2D(t||a,i)}function Ta(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wi,i)}function Ea(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Ca(Si):Ti,n.setTextureCube(t||a,i)}function eo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ci,i)}function to(e){switch(e){case 5126:return ca;case 35664:return la;case 35665:return ua;case 35666:return da;case 35674:return fa;case 35675:return pa;case 35676:return ma;case 5124:case 35670:return ha;case 35667:case 35671:return ga;case 35668:case 35672:return _a;case 35669:case 35673:return va;case 5125:return ya;case 36294:return ba;case 36295:return xa;case 36296:return Sa;case 35678:case 36198:case 36298:case 36306:case 35682:return wa;case 35679:case 36299:case 36307:return Ta;case 35680:case 36300:case 36308:case 36293:return Ea;case 36289:case 36303:case 36311:case 36292:return eo}}function no(e,t){e.uniform1fv(this.addr,t)}function ro(e,t){let n=ia(t,this.size,2);e.uniform2fv(this.addr,n)}function io(e,t){let n=ia(t,this.size,3);e.uniform3fv(this.addr,n)}function ao(e,t){let n=ia(t,this.size,4);e.uniform4fv(this.addr,n)}function oo(e,t){let n=ia(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function so(e,t){let n=ia(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function co(e,t){let n=ia(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lo(e,t){e.uniform1iv(this.addr,t)}function uo(e,t){e.uniform2iv(this.addr,t)}function fo(e,t){e.uniform3iv(this.addr,t)}function po(e,t){e.uniform4iv(this.addr,t)}function mo(e,t){e.uniform1uiv(this.addr,t)}function ho(e,t){e.uniform2uiv(this.addr,t)}function go(e,t){e.uniform3uiv(this.addr,t)}function _o(e,t){e.uniform4uiv(this.addr,t)}function vo(e,t,n){let r=this.cache,i=t.length,a=sa(n,i),o;aa(r,a)||(e.uniform1iv(this.addr,a),oa(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Ca(xi):bi;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function yo(e,t,n){let r=this.cache,i=t.length,a=sa(n,i);aa(r,a)||(e.uniform1iv(this.addr,a),oa(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wi,a[e])}function bo(e,t,n){let r=this.cache,i=t.length,a=sa(n,i),o;aa(r,a)||(e.uniform1iv(this.addr,a),oa(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Ca(Si):Ti;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function xo(e,t,n){let r=this.cache,i=t.length,a=sa(n,i);aa(r,a)||(e.uniform1iv(this.addr,a),oa(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ci,a[e])}function So(e){switch(e){case 5126:return no;case 35664:return ro;case 35665:return io;case 35666:return ao;case 35674:return oo;case 35675:return so;case 35676:return co;case 5124:case 35670:return lo;case 35667:case 35671:return uo;case 35668:case 35672:return fo;case 35669:case 35673:return po;case 5125:return mo;case 36294:return ho;case 36295:return go;case 36296:return _o;case 35678:case 36198:case 36298:case 36306:case 35682:return vo;case 35679:case 36299:case 36307:return yo;case 35680:case 36300:case 36308:case 36293:return bo;case 36289:case 36303:case 36311:case 36292:return xo}}var Co=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=to(t.type)}},wo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=So(t.type)}},To=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Eo=/(\w+)(\])?(\[|\.)?/g;function es(e,t){e.seq.push(t),e.map[t.id]=t}function ts(e,t,n){let r=e.name,i=r.length;for(Eo.lastIndex=0;;){let a=Eo.exec(r),o=Eo.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){es(n,l===void 0?new Co(s,e,t):new wo(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new To(s),es(n,e)),n=e}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ts(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function rs(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var is=37297,as=0;function os(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ss=new N;function cs(e){er._getMatrix(ss,er.workingColorSpace,e);let t=`mat3( ${ss.elements.map(e=>e.toFixed(4))} )`;switch(er.getTransfer(e)){case Et:return[t,`LinearTransferOETF`];case se:return[t,`sRGBTransferOETF`];default:return pn(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ls(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+os(e.getShaderSource(t),r)}return i}var us={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ds=new C;function fs(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ps(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ms(e){return e!==``}function hs(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gs(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _s=/^[ \t]*#include +<([\w\d./]+)>/gm;function vs(e){return e.replace(_s,ys)}function ys(e,t){let n=V[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return vs(n)}var bs=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xs(e){return e.replace(bs,Ss)}function Ss(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Cs(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ws={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Ts={302:`ENVMAP_MODE_REFRACTION`},Es={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ec(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ws[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ts[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Es[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ms).join(`
`),p=fs(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ms).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ms).join(`
`)).length>0&&(g+=`
`)):(h=[Cs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ms).join(`
`),g=[Cs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:V.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=us[t];return n===void 0?(pn(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,V.colorspace_pars_fragment,function(e,t){let n=cs(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(er.getLuminanceCoefficients(ds),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ds.x.toFixed(4)}, ${ds.y.toFixed(4)}, ${ds.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ms).join(`
`)),o=vs(o),o=hs(o,n),o=gs(o,n),s=vs(s),s=hs(s,n),s=gs(s,n),o=xs(o),s=xs(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=rs(i,i.VERTEX_SHADER,v),x=rs(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ls(i,b,`vertex`),n=ls(i,x,`fragment`);ot(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):pn(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ns(i,m),w=ps(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,is)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=as++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tc=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rc(e),t.set(e,n)),n}},rc=class{constructor(e){this.id=tc++,this.code=e,this.usedTimes=0}};function ic(e,t,n,r,i,a){let o=new ye,s=new nc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&pn(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=_r[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,oe=ae&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,M=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,N=he&&!!i.clearcoatRoughnessMap,Te=ge&&!!i.diffuseRoughnessMap,Ee=ye&&!!i.iridescenceMap,et=ye&&!!i.iridescenceThicknessMap,tt=be&&!!i.sheenColorMap,nt=be&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=xe&&!!i.transmissionMap,st=xe&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=oe?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:er.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:oe,envMapMaxLod:oe?ft.length-1:null,envMapSize:oe?ft[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:M,emissiveMap:de,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:N,diffuseRoughness:ge,diffuseRoughnessMap:Te,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:be,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:xe,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:M&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&er.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&er.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_r[t];n=y.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ec(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ac(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function oc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cc(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||oc),r.length>1&&r.sort(t||sc),i.length>1&&i.sort(t||sc)}}}function lc(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cc,e.set(t,[i])):n>=r.length?(i=new cc,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function uc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new C,color:new B};break;case`SpotLight`:n={position:new C,direction:new C,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new C,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new C,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new C,halfWidth:new C,halfHeight:new C}}return e[t.id]=n,n}}}function dc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new g,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var fc=0;function pc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mc(e){let t=new uc,n=dc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new C,a=new nn,o=new nn;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(pc);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=fc++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hc(e){let t=new mc(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gc(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hc(e),t.set(n,[a])):r>=i.length?(a=new hc(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _c=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vc=`uniform sampler2D shadow_pass;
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
}`,yc=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],bc=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],xc=new nn,Sc=new C,Cc=new C;function wc(e,t,n){let r=new a,i=new g,o=new g,s=new cn,c=new bt,l=new yn,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new g},radius:{value:4}},vertexShader:_c,fragmentShader:vc}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new _n;h.setAttribute(`position`,new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new z(h,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,a){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(pn(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){pn(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let m=u.getFrameExtents();i.multiply(m),o.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(o.x=Math.floor(d/m.x),i.x=o.x*m.x,u.mapSize.x=o.x),i.y>d&&(o.y=Math.floor(d/m.y),i.y=o.y*m.y,u.mapSize.y=o.y));let h=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=h,u.map===null||p===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){pn(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new ve(i.x,i.y,{format:tt,type:me,minFilter:re,magFilter:re,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new I(i.x,i.y,ae),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=R,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=Ct,u.map.depthTexture.magFilter=Ct}else l.isPointLight?(u.map=new or(i.x),u.map.depthTexture=new oe(i.x,pe)):(u.map=new ve(i.x,i.y),u.map.depthTexture=new I(i.x,i.y,pe)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=R,this.type===1?(u.map.depthTexture.compareFunction=h?518:515,u.map.depthTexture.minFilter=re,u.map.depthTexture.magFilter=re):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=Ct,u.map.depthTexture.magFilter=Ct);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let g=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,a);let _=u.camera.layers.mask&0xfffffffe?u.camera.layers:a.layers;for(let t=0;t<g;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sc.setFromMatrixPosition(l.matrixWorld),e.position.copy(Sc),Cc.copy(e.position),Cc.add(yc[t]),e.up.copy(bc[t]),e.lookAt(Cc),e.updateMatrixWorld(),n.makeTranslation(-Sc.x,-Sc.y,-Sc.z),xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(xc,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),f.viewport(s)}r=u.getFrustum(t),S(n,a,i,l,_,this.type)}u.isPointLightShadow!==!0&&this.type===3&&b(u,a),u.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,u)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new ve(i.x,i.y,{format:tt,type:me}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Tc(e,t){let n=new function(){let t=!1,n=new cn,r=null,i=new cn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ft[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,A=e.getParameter(e.VERSION);A.indexOf(`WebGL`)===-1?A.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(A)[1]),k=te>=1);let j=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new cn().fromArray(re),oe=new cn().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),le(e.CULL_FACE),fe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let M={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};M[103]=e.MIN,M[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ot(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ot(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ot(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ot(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(M[n],M[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ee-1:j);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ot(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ot(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,ne={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Ec(r,i,a,o,s,c,l){let u=i.has(`WEBGL_multisampled_render_to_texture`)?i.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new g,p=new WeakMap,m=new Set,h,_=new WeakMap,v=new Set,y=new FinalizationRegistry(e=>v.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,n){return b?new OffscreenCanvas(e,n):t(`canvas`)}function S(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=x(n,a));let o=t?x(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),pn(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&pn(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.type===1015&&(i.has(`OES_texture_float_linear`)===!1||i.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function w(e){r.generateMipmap(e)}function T(e){return e.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?r.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(e,t,n,a,o,s=!1){if(e!==null){if(r[e]!==void 0)return r[e];pn(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let c;a&&((c=i.get(`EXT_texture_norm16`))||pn(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===r.RED&&(n===r.FLOAT&&(l=r.R32F),n===r.HALF_FLOAT&&(l=r.R16F),n===r.UNSIGNED_BYTE&&(l=r.R8),n===r.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),n===r.SHORT&&c&&(l=c.R16_SNORM_EXT)),t===r.RED_INTEGER&&(n===r.UNSIGNED_BYTE&&(l=r.R8UI),n===r.UNSIGNED_SHORT&&(l=r.R16UI),n===r.UNSIGNED_INT&&(l=r.R32UI),n===r.BYTE&&(l=r.R8I),n===r.SHORT&&(l=r.R16I),n===r.INT&&(l=r.R32I)),t===r.RG&&(n===r.FLOAT&&(l=r.RG32F),n===r.HALF_FLOAT&&(l=r.RG16F),n===r.UNSIGNED_BYTE&&(l=r.RG8),n===r.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),n===r.SHORT&&c&&(l=c.RG16_SNORM_EXT)),t===r.RG_INTEGER&&(n===r.UNSIGNED_BYTE&&(l=r.RG8UI),n===r.UNSIGNED_SHORT&&(l=r.RG16UI),n===r.UNSIGNED_INT&&(l=r.RG32UI),n===r.BYTE&&(l=r.RG8I),n===r.SHORT&&(l=r.RG16I),n===r.INT&&(l=r.RG32I)),t===r.RGB_INTEGER&&(n===r.UNSIGNED_BYTE&&(l=r.RGB8UI),n===r.UNSIGNED_SHORT&&(l=r.RGB16UI),n===r.UNSIGNED_INT&&(l=r.RGB32UI),n===r.BYTE&&(l=r.RGB8I),n===r.SHORT&&(l=r.RGB16I),n===r.INT&&(l=r.RGB32I)),t===r.RGBA_INTEGER&&(n===r.UNSIGNED_BYTE&&(l=r.RGBA8UI),n===r.UNSIGNED_SHORT&&(l=r.RGBA16UI),n===r.UNSIGNED_INT&&(l=r.RGBA32UI),n===r.BYTE&&(l=r.RGBA8I),n===r.SHORT&&(l=r.RGBA16I),n===r.INT&&(l=r.RGBA32I)),t===r.RGB&&(n===r.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),n===r.SHORT&&c&&(l=c.RGB16_SNORM_EXT),n===r.UNSIGNED_INT_5_9_9_9_REV&&(l=r.RGB9_E5),n===r.UNSIGNED_INT_10F_11F_11F_REV&&(l=r.R11F_G11F_B10F)),t===r.RGBA){let e=s?Et:er.getTransfer(o);n===r.FLOAT&&(l=r.RGBA32F),n===r.HALF_FLOAT&&(l=r.RGBA16F),n===r.UNSIGNED_BYTE&&(l=e===`srgb`?r.SRGB8_ALPHA8:r.RGBA8),n===r.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),n===r.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),n===r.UNSIGNED_SHORT_4_4_4_4&&(l=r.RGBA4),n===r.UNSIGNED_SHORT_5_5_5_1&&(l=r.RGB5_A1)}return(l===r.R16F||l===r.R32F||l===r.RG16F||l===r.RG32F||l===r.RGBA16F||l===r.RGBA32F)&&i.get(`EXT_color_buffer_float`),l}function D(e,t){let n;return e?t===null||t===1014||t===1020?n=r.DEPTH24_STENCIL8:t===1015?n=r.DEPTH32F_STENCIL8:t===1012&&(n=r.DEPTH24_STENCIL8,pn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=r.DEPTH_COMPONENT24:t===1015?n=r.DEPTH_COMPONENT32F:t===1012&&(n=r.DEPTH_COMPONENT16),n}function O(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);o.get(e).__ref=t,v.add(t),y.register(e,t,t)}function k(e){let t=o.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function te(e){j(e.target)}function A(e){ne(e.target)}function j(e){e.removeEventListener(`dispose`,te),k(e),ie(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function ne(e){e.removeEventListener(`dispose`,A),k(e),oe(e)}function ie(e){let t=o.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=_.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&_.delete(n)}o.remove(e)}function ae(e){let t=o.get(e);r.deleteTexture(t.__webglTexture);let n=e.source,i=_.get(n);delete i[t.__cacheKey],l.memory.textures--}function oe(e){let t=o.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&j(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)r.deleteFramebuffer(t.__webglFramebuffer[e][n]);else r.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&r.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)r.deleteFramebuffer(t.__webglFramebuffer[e]);else r.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&r.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&r.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&r.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&r.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let i=e.textures;for(let e=0,t=i.length;e<t;e++){let t=o.get(i[e]);t.__webglTexture&&(r.deleteTexture(t.__webglTexture),l.memory.textures--),o.remove(i[e])}o.remove(e)}let se=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(e,t){let n=o.get(e);if(e.isVideoTexture&&function(e){let t=l.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)pn(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)pn(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);a.bindTexture(r.TEXTURE_2D,n.__webglTexture,r.TEXTURE0+t)}function ue(e,t){let n=o.get(e);e.version>0&&n.__version!==e.version?ve(n,e,t):a.bindTexture(r.TEXTURE_CUBE_MAP,n.__webglTexture,r.TEXTURE0+t)}let M={[St]:r.REPEAT,[xe]:r.CLAMP_TO_EDGE,[on]:r.MIRRORED_REPEAT},de={[Ct]:r.NEAREST,[dt]:r.NEAREST_MIPMAP_NEAREST,[pt]:r.NEAREST_MIPMAP_LINEAR,[re]:r.LINEAR,[st]:r.LINEAR_MIPMAP_NEAREST,[e]:r.LINEAR_MIPMAP_LINEAR},fe={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function pe(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&i.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&nt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=Ct,a=a!==1003&&a!==1006&&t.mipmaps.length>0?dt:Ct),r.texParameteri(e,r.TEXTURE_WRAP_S,M[t.wrapS]),r.texParameteri(e,r.TEXTURE_WRAP_T,M[t.wrapT]),(e===r.TEXTURE_3D||e===r.TEXTURE_2D_ARRAY)&&r.texParameteri(e,r.TEXTURE_WRAP_R,M[t.wrapR]),r.texParameteri(e,r.TEXTURE_MAG_FILTER,de[n]),r.texParameteri(e,r.TEXTURE_MIN_FILTER,de[a]),t.compareFunction&&(r.texParameteri(e,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(e,r.TEXTURE_COMPARE_FUNC,fe[t.compareFunction])),i.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&i.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||o.get(t).__currentAnisotropy){let n=i.get(`EXT_texture_filter_anisotropic`);r.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,s.getMaxAnisotropy())),o.get(t).__currentAnisotropy=t.anisotropy}}}function me(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,te),ee(t));let i=t.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=ce(t);if(o!==e.__cacheKey){a[o]===void 0&&(a[o]={texture:r.createTexture(),usedTimes:0},l.memory.textures++,n=!0),a[o].usedTimes++;let i=a[e.__cacheKey];i!==void 0&&(a[e.__cacheKey].usedTimes--,i.usedTimes===0&&ae(t)),e.__cacheKey=o,e.__webglTexture=a[o].texture}return n}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(e,t,n,i){let o=e.updateRanges;if(o.length===0)a.texSubImage2D(r.TEXTURE_2D,0,0,0,t.width,t.height,n,i,t.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let n=o[s],r=o[e],i=n.start+n.count,a=he(r.start,t.width,4),c=he(n.start,t.width,4);r.start<=i+1&&a===c&&he(r.start+r.count-1,t.width,4)===a?n.count=Math.max(n.count,r.start+r.count-n.start):(++s,o[s]=r)}o.length=s+1;let c=a.getParameter(r.UNPACK_ROW_LENGTH),l=a.getParameter(r.UNPACK_SKIP_PIXELS),u=a.getParameter(r.UNPACK_SKIP_ROWS);a.pixelStorei(r.UNPACK_ROW_LENGTH,t.width);for(let e=0,s=o.length;e<s;e++){let s=o[e],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%t.width,d=Math.floor(c/t.width),f=l;a.pixelStorei(r.UNPACK_SKIP_PIXELS,u),a.pixelStorei(r.UNPACK_SKIP_ROWS,d),a.texSubImage2D(r.TEXTURE_2D,0,u,d,f,1,n,i,t.data)}e.clearUpdateRanges(),a.pixelStorei(r.UNPACK_ROW_LENGTH,c),a.pixelStorei(r.UNPACK_SKIP_PIXELS,l),a.pixelStorei(r.UNPACK_SKIP_ROWS,u)}}function _e(e,t,i){let l=r.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(l=r.TEXTURE_2D_ARRAY),t.isData3DTexture&&(l=r.TEXTURE_3D);let u=me(e,t),d=t.source;a.bindTexture(l,e.__webglTexture,r.TEXTURE0+i);let f=o.get(d);if(d.version!==f.__version||u===!0){if(a.activeTexture(r.TEXTURE0+i),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=er.getPrimaries(er.workingColorSpace),n=t.colorSpace===``?null:er.getPrimaries(t.colorSpace),i=t.colorSpace===``||e===n?r.NONE:r.BROWSER_DEFAULT_WEBGL;a.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,t.flipY),a.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),a.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}a.pixelStorei(r.UNPACK_ALIGNMENT,t.unpackAlignment);let o=S(t.image,!1,s.maxTextureSize);o=Ee(t,o);let p=c.convert(t.format,t.colorSpace),h=c.convert(t.type),g=E(t.internalFormat,p,h,t.normalized,t.colorSpace,t.isVideoTexture);pe(l,t);let _,v=t.mipmaps,y=t.isVideoTexture!==!0,b=f.__version===void 0||u===!0,x=d.dataReady,T=O(t,o);if(t.isDepthTexture)g=D(t.format===n,t.type),b&&(y?a.texStorage2D(r.TEXTURE_2D,1,g,o.width,o.height):a.texImage2D(r.TEXTURE_2D,0,g,o.width,o.height,0,p,h,null));else if(t.isDataTexture){if(v.length>0){y&&b&&a.texStorage2D(r.TEXTURE_2D,T,g,v[0].width,v[0].height);for(let e=0,t=v.length;e<t;e++)_=v[e],y?x&&a.texSubImage2D(r.TEXTURE_2D,e,0,0,_.width,_.height,p,h,_.data):a.texImage2D(r.TEXTURE_2D,e,g,_.width,_.height,0,p,h,_.data);t.generateMipmaps=!1}else y?(b&&a.texStorage2D(r.TEXTURE_2D,T,g,o.width,o.height),x&&ge(t,o,p,h)):a.texImage2D(r.TEXTURE_2D,0,g,o.width,o.height,0,p,h,o.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){y&&b&&a.texStorage3D(r.TEXTURE_2D_ARRAY,T,g,v[0].width,v[0].height,o.depth);for(let e=0,n=v.length;e<n;e++)if(_=v[e],t.format!==1023){if(p!==null){if(y){if(x){if(t.layerUpdates.size>0){let n=Tt(_.width,_.height,t.format,t.type);for(let i of t.layerUpdates){let t=_.data.subarray(i*n/_.data.BYTES_PER_ELEMENT,(i+1)*n/_.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,e,0,0,i,_.width,_.height,1,p,t)}}else a.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,e,0,0,0,_.width,_.height,o.depth,p,_.data)}}else a.compressedTexImage3D(r.TEXTURE_2D_ARRAY,e,g,_.width,_.height,o.depth,0,_.data,0,0)}else pn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&a.texSubImage3D(r.TEXTURE_2D_ARRAY,e,0,0,0,_.width,_.height,o.depth,p,h,_.data):a.texImage3D(r.TEXTURE_2D_ARRAY,e,g,_.width,_.height,o.depth,0,p,h,_.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{y&&b&&a.texStorage2D(r.TEXTURE_2D,T,g,v[0].width,v[0].height);for(let e=0,n=v.length;e<n;e++)_=v[e],t.format===1023?y?x&&a.texSubImage2D(r.TEXTURE_2D,e,0,0,_.width,_.height,p,h,_.data):a.texImage2D(r.TEXTURE_2D,e,g,_.width,_.height,0,p,h,_.data):p===null?pn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&a.compressedTexSubImage2D(r.TEXTURE_2D,e,0,0,_.width,_.height,p,_.data):a.compressedTexImage2D(r.TEXTURE_2D,e,g,_.width,_.height,0,_.data)}}else if(t.isDataArrayTexture){if(y){if(b&&a.texStorage3D(r.TEXTURE_2D_ARRAY,T,g,o.width,o.height,o.depth),x){if(t.layerUpdates.size>0){let e=Tt(o.width,o.height,t.format,t.type);for(let n of t.layerUpdates){let t=o.data.subarray(n*e/o.data.BYTES_PER_ELEMENT,(n+1)*e/o.data.BYTES_PER_ELEMENT);a.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,n,o.width,o.height,1,p,h,t)}t.clearLayerUpdates()}else a.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,o.width,o.height,o.depth,p,h,o.data)}}else a.texImage3D(r.TEXTURE_2D_ARRAY,0,g,o.width,o.height,o.depth,0,p,h,o.data)}else if(t.isData3DTexture)y?(b&&a.texStorage3D(r.TEXTURE_3D,T,g,o.width,o.height,o.depth),x&&a.texSubImage3D(r.TEXTURE_3D,0,0,0,0,o.width,o.height,o.depth,p,h,o.data)):a.texImage3D(r.TEXTURE_3D,0,g,o.width,o.height,o.depth,0,p,h,o.data);else if(t.isFramebufferTexture){if(b){if(y)a.texStorage2D(r.TEXTURE_2D,T,g,o.width,o.height);else{let e=o.width,t=o.height;for(let n=0;n<T;n++)a.texImage2D(r.TEXTURE_2D,n,g,e,t,0,p,h,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof r.texElementSubImage2D==`function`){let n=r.canvas,i;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),o.hasAttribute(`drawable`)||o.setAttribute(`drawable`,``),o.parentNode!==n){n.appendChild(o),m.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{i=n.getElementImageDefaultSize(o)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let s=Math.ceil(i.width),c=Math.ceil(i.height);if(s===0||c===0)return;(b||e.__width!==s||e.__height!==c)&&(a.texImage2D(r.TEXTURE_2D,0,r.RGBA8,s,c,0,r.RGBA,r.UNSIGNED_BYTE,null),e.__width=s,e.__height=c),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,o,{width:s,height:c}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let e=et(v[0]);a.texStorage2D(r.TEXTURE_2D,T,g,e.width,e.height)}for(let e=0,t=v.length;e<t;e++)_=v[e],y?x&&a.texSubImage2D(r.TEXTURE_2D,e,0,0,p,h,_):a.texImage2D(r.TEXTURE_2D,e,g,p,h,_);t.generateMipmaps=!1}else if(y){if(b){let e=et(o);a.texStorage2D(r.TEXTURE_2D,T,g,e.width,e.height)}x&&a.texSubImage2D(r.TEXTURE_2D,0,0,0,p,h,o)}else a.texImage2D(r.TEXTURE_2D,0,g,p,h,o);C(t)&&t.mipmapsAutoUpdate===!0&&w(l),f.__version=d.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,i){if(t.image.length!==6)return;let l=me(e,t),u=t.source;a.bindTexture(r.TEXTURE_CUBE_MAP,e.__webglTexture,r.TEXTURE0+i);let d=o.get(u);if(u.version!==d.__version||l===!0){a.activeTexture(r.TEXTURE0+i);let e=er.getPrimaries(er.workingColorSpace),o=t.colorSpace===``?null:er.getPrimaries(t.colorSpace),f=t.colorSpace===``||e===o?r.NONE:r.BROWSER_DEFAULT_WEBGL;a.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,t.flipY),a.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),a.pixelStorei(r.UNPACK_ALIGNMENT,t.unpackAlignment),a.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=t.isCompressedTexture||t.image[0].isCompressedTexture,m=t.image[0]&&t.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=S(t.image[e],!0,s.maxCubemapSize):h[e]=m?t.image[e].image:t.image[e],h[e]=Ee(t,h[e]);let g=h[0],_=c.convert(t.format,t.colorSpace),v=c.convert(t.type),y=E(t.internalFormat,_,v,t.normalized,t.colorSpace),b=t.isVideoTexture!==!0,x=d.__version===void 0||l===!0,T=u.dataReady,ee=O(t,g),k;if(pe(r.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(y=D(t.format===n,t.type),x){if(b)a.texStorage2D(r.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let e=0;e<6;e++)a.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&a.texStorage2D(r.TEXTURE_CUBE_MAP,ee,y,g.width,g.height);for(let e=0;e<6;e++){k=h[e].mipmaps;for(let n=0;n<k.length;n++){let i=k[n];t.format===1023?b?T&&a.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,i.width,i.height,_,v,i.data):a.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,i.width,i.height,0,_,v,i.data):_===null?pn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?T&&a.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,i.width,i.height,_,i.data):a.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,i.width,i.height,0,i.data)}}}else{if(k=t.mipmaps,b&&x){k.length>0&&ee++;let e=et(h[0]);a.texStorage2D(r.TEXTURE_CUBE_MAP,ee,y,e.width,e.height)}for(let e=0;e<6;e++)if(m){b?T&&a.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,h[e].width,h[e].height,_,v,h[e].data):a.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,h[e].width,h[e].height,0,_,v,h[e].data);for(let t=0;t<k.length;t++){let n=k[t].image[e].image;b?T&&a.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,_,v,n.data):a.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,n.width,n.height,0,_,v,n.data)}}else{b?T&&a.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_,v,h[e]):a.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,_,v,h[e]);for(let t=0;t<k.length;t++){let n=k[t];b?T&&a.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,_,v,n.image[e]):a.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,_,v,n.image[e])}}}C(t)&&t.mipmapsAutoUpdate===!0&&w(r.TEXTURE_CUBE_MAP),d.__version=u.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n,i,s,l){let d=c.convert(n.format,n.colorSpace),f=c.convert(n.type),p=E(n.internalFormat,d,f,n.normalized,n.colorSpace),m=o.get(t),h=o.get(n);if(h.__renderTarget=t,!m.__hasExternalTextures){let e=Math.max(1,t.width>>l),n=Math.max(1,t.height>>l);s===r.TEXTURE_3D||s===r.TEXTURE_2D_ARRAY?a.texImage3D(s,l,p,e,n,t.depth,0,d,f,null):a.texImage2D(s,l,p,e,n,0,d,f,null)}a.bindFramebuffer(r.FRAMEBUFFER,e),Te(t)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,i,s,h.__webglTexture,0,N(t)):(s===r.TEXTURE_2D||s>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,i,s,h.__webglTexture,l),a.bindFramebuffer(r.FRAMEBUFFER,null)}function be(e,t,n){if(r.bindRenderbuffer(r.RENDERBUFFER,e),t.depthBuffer){let i=t.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(t.stencilBuffer,a),s=t.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Te(t)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,N(t),o,t.width,t.height):n?r.renderbufferStorageMultisample(r.RENDERBUFFER,N(t),o,t.width,t.height):r.renderbufferStorage(r.RENDERBUFFER,o,t.width,t.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,s,r.RENDERBUFFER,e)}else{let e=t.textures;for(let i=0;i<e.length;i++){let a=e[i],o=c.convert(a.format,a.colorSpace),s=c.convert(a.type),l=E(a.internalFormat,o,s,a.normalized,a.colorSpace);Te(t)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,N(t),l,t.width,t.height):n?r.renderbufferStorageMultisample(r.RENDERBUFFER,N(t),l,t.width,t.height):r.renderbufferStorage(r.RENDERBUFFER,l,t.width,t.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Se(e,t,n){let i=t.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(r.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=o.get(t.depthTexture);s.__renderTarget=t;let c=i?t.depthTexture.image[0]:t.depthTexture.image;s.__webglTexture&&c.width===t.width&&c.height===t.height||(c.width=t.width,c.height=t.height,t.depthTexture.needsUpdate=!0),i?ue(t.depthTexture,0):le(t.depthTexture,0);let l=s.__webglTexture,d=N(t),f=i?r.TEXTURE_CUBE_MAP_POSITIVE_X+n:r.TEXTURE_2D,p=t.depthTexture.format===1027?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Te(t)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,p,f,l,0,d):r.framebufferTexture2D(r.FRAMEBUFFER,p,f,l,0);else if(t.depthTexture.format===1027)Te(t)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,p,f,l,0,d):r.framebufferTexture2D(r.FRAMEBUFFER,p,f,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(e){let t=o.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Se(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Se(t.__webglFramebuffer[0],e,0):Se(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(a.bindFramebuffer(r.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=r.createRenderbuffer(),be(t.__webglDepthbuffer[n],e,!1);else{let i=e.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,a=t.__webglDepthbuffer[n];r.bindRenderbuffer(r.RENDERBUFFER,a),r.framebufferRenderbuffer(r.FRAMEBUFFER,i,r.RENDERBUFFER,a)}}else if(e.texture.mipmaps.length>0?a.bindFramebuffer(r.FRAMEBUFFER,t.__webglFramebuffer[0]):a.bindFramebuffer(r.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=r.createRenderbuffer(),be(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,i),r.framebufferRenderbuffer(r.FRAMEBUFFER,n,r.RENDERBUFFER,i)}a.bindFramebuffer(r.FRAMEBUFFER,null)}let we=[];function N(e){return Math.min(s.maxSamples,e.samples)}function Te(e){let t=o.get(e);return e.samples>0&&i.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(er.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&pn(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ot(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=function(){let e=se;return e>=s.maxTextures&&pn(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+s.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=le,this.setTexture2DArray=function(e,t){let n=o.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?_e(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),a.bindTexture(r.TEXTURE_2D_ARRAY,n.__webglTexture,r.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=o.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?_e(n,e,t):a.bindTexture(r.TEXTURE_3D,n.__webglTexture,r.TEXTURE0+t)},this.setTextureCube=ue,this.rebindTextures=function(e,t,n){let i=o.get(e);t!==void 0&&ye(i.__webglFramebuffer,e,e.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),n!==void 0&&Ce(e)},this.setupRenderTarget=function(e){let t=e.texture,n=o.get(e),i=o.get(t);e.addEventListener(`dispose`,A),ee(e);let s=e.textures,u=e.isWebGLCubeRenderTarget===!0,d=s.length>1;if(d||(i.__webglTexture===void 0&&(i.__webglTexture=r.createTexture()),i.__version=t.version,l.memory.textures++),u){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let i=0;i<t.mipmaps.length;i++)n.__webglFramebuffer[e][i]=r.createFramebuffer()}else n.__webglFramebuffer[e]=r.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=r.createFramebuffer()}else n.__webglFramebuffer=r.createFramebuffer();if(d)for(let e=0,t=s.length;e<t;e++){let t=o.get(s[e]);t.__webglTexture===void 0&&(t.__webglTexture=r.createTexture(),l.memory.textures++)}if(e.samples>0&&Te(e)===!1){n.__webglMultisampledFramebuffer=r.createFramebuffer(),n.__webglColorRenderbuffer=[],a.bindFramebuffer(r.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<s.length;t++){let i=s[t];n.__webglColorRenderbuffer[t]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=c.convert(i.format,i.colorSpace),o=c.convert(i.type),l=E(i.internalFormat,a,o,i.normalized,i.colorSpace,e.isXRRenderTarget===!0),u=N(e);r.renderbufferStorageMultisample(r.RENDERBUFFER,u,l,e.width,e.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+t,r.RENDERBUFFER,n.__webglColorRenderbuffer[t])}r.bindRenderbuffer(r.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=r.createRenderbuffer(),be(n.__webglDepthRenderbuffer,e,!0)),a.bindFramebuffer(r.FRAMEBUFFER,null)}}if(u){a.bindTexture(r.TEXTURE_CUBE_MAP,i.__webglTexture),pe(r.TEXTURE_CUBE_MAP,t);for(let i=0;i<6;i++)if(t.mipmaps.length>0)for(let a=0;a<t.mipmaps.length;a++)ye(n.__webglFramebuffer[i][a],e,t,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else ye(n.__webglFramebuffer[i],e,t,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);C(t)?w(r.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),a.unbindTexture()}else if(d){for(let t=0,i=s.length;t<i;t++){let i=s[t],c=o.get(i),l=r.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(l=e.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),a.bindTexture(l,c.__webglTexture),pe(l,i),ye(n.__webglFramebuffer,e,i,r.COLOR_ATTACHMENT0+t,l,0),C(i)&&w(l)}a.unbindTexture()}else{let o=r.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),a.bindTexture(o,i.__webglTexture),pe(o,t),t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ye(n.__webglFramebuffer[i],e,t,r.COLOR_ATTACHMENT0,o,i);else ye(n.__webglFramebuffer,e,t,r.COLOR_ATTACHMENT0,o,0);C(t)?w(o):t.mipmaps.length>0&&r.texParameteri(o,r.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),a.unbindTexture()}e.depthBuffer&&Ce(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(C(r)&&r.mipmapsAutoUpdate===!0){let t=T(e),n=o.get(r).__webglTexture;a.bindTexture(t,n),w(t),a.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Te(e)===!1){let t=e.textures,n=e.width,i=e.height,s=r.COLOR_BUFFER_BIT,c=e.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,l=o.get(e),u=t.length>1;if(u)for(let e=0;e<t.length;e++)a.bindFramebuffer(r.FRAMEBUFFER,l.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+e,r.RENDERBUFFER,null),a.bindFramebuffer(r.FRAMEBUFFER,l.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+e,r.TEXTURE_2D,null,0);a.bindFramebuffer(r.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?a.bindFramebuffer(r.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):a.bindFramebuffer(r.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let a=0;a<t.length;a++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(s|=r.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(s|=r.STENCIL_BUFFER_BIT)),u){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,l.__webglColorRenderbuffer[a]);let e=o.get(t[a]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0)}r.blitFramebuffer(0,0,n,i,0,0,n,i,s,r.NEAREST),d===!0&&(we.length=0,we.push(r.COLOR_ATTACHMENT0+a),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&we.push(c),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,we))}if(a.bindFramebuffer(r.READ_FRAMEBUFFER,null),a.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),u)for(let e=0;e<t.length;e++){a.bindFramebuffer(r.FRAMEBUFFER,l.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+e,r.RENDERBUFFER,l.__webglColorRenderbuffer[e]);let n=o.get(t[e]).__webglTexture;a.bindFramebuffer(r.FRAMEBUFFER,l.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+e,r.TEXTURE_2D,n,0)}a.bindFramebuffer(r.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&d){let t=e.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):j(t))}v.clear(),m.clear()}}function el(e,t){return{convert:function(n,r=``){let i,a=er.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var tl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nl=`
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

}`,rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new v(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sn({vertexShader:tl,fragmentShader:nl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},il=class extends p{constructor(e,t){super();let r=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,p=null,m=null,h=null,_=typeof XRWebGLBinding<`u`,y=new rl,b={},x=t.getContextAttributes(),S=null,C=null,w=[],E=[],D=new g,O=null,ee=null,k=new tr;k.viewport=new cn;let te=new tr;te.viewport=new cn;let A=[k,te],j=new en,ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new _e,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new _e,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new _e,w[e]=t),t.getHandSpace()};function ie(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){i.removeEventListener(`select`,ie),i.removeEventListener(`selectstart`,ie),i.removeEventListener(`selectend`,ie),i.removeEventListener(`squeeze`,ie),i.removeEventListener(`squeezestart`,ie),i.removeEventListener(`squeezeend`,ie),i.removeEventListener(`end`,ae),i.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<w.length;e++){let t=E[e];t!==null&&(E[e]=null,w[e].disconnect(t))}ne=null,re=null,y.reset();for(let e in b)delete b[e];if(e.setRenderTarget(S),m=null,p=null,d=null,i=null,C=null,ue.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),ee!==null){let e=ee.camera;e.fov=ee.fov,e.zoom=ee.zoom,e.updateProjectionMatrix(),ee=null}r.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,r.isPresenting===!0&&pn(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,r.isPresenting===!0&&pn(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return h},this.getSession=function(){return i},this.setSession=async function(u){if((i=u)!==null){if(S=e.getRenderTarget(),i.addEventListener(`select`,ie),i.addEventListener(`selectstart`,ie),i.addEventListener(`selectend`,ie),i.addEventListener(`squeeze`,ie),i.addEventListener(`squeezestart`,ie),i.addEventListener(`squeezeend`,ie),i.addEventListener(`end`,ae),i.addEventListener(`inputsourceschange`,oe),x.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let r=null,o=null,s=null;x.depth&&(s=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,r=x.stencil?n:R,o=x.stencil?rr:pe);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:a};d=this.getBinding(),p=d.createProjectionLayer(c),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),C=new ve(p.textureWidth,p.textureHeight,{format:L,type:T,depthTexture:new I(p.textureWidth,p.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,r),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new ve(m.framebufferWidth,m.framebufferHeight,{format:L,type:T,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),ue.setContext(i),ue.start(),r.isPresenting=!0,r.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),j.near=te.near=k.near=t,j.far=te.far=k.far=n,(ne!==j.near||re!==j.far)&&(i.updateRenderState({depthNear:j.near,depthFar:j.far}),ne=j.near,re=j.far),j.layers.mask=e.layers.mask|6,k.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let r=e.parent,a=j.cameras;se(j,r);for(let e=0;e<a.length;e++)se(a[e],r);j.projectionMatrix.copy(k.projectionMatrix),j.projectionMatrixInverse.copy(k.projectionMatrixInverse),ee===null&&e.isPerspectiveCamera&&(ee={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,r)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=f*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(p!==null||m!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(j)},this.getCameraTexture=function(e){return b[e]};let le=null,ue=new ir;ue.setAnimationLoop(function(t,n){if(u=n.getViewerPose(l||o),h=n,u!==null){let t=u.views;m!==null&&(e.setRenderTargetFramebuffer(C,m.framebuffer),e.setRenderTarget(C));let n=!1;t.length!==j.cameras.length&&(j.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(m!==null)a=m.getViewport(i);else{let t=d.getViewSubImage(p,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let o=A[r];o===void 0&&(o=new tr,o.layers.enable(r),o.viewport=new cn,A[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),n===!0&&j.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){d=r.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&y.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),d=r.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=b[n];e||(e=new v,b[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=E[e],r=w[e];t!==null&&r!==void 0&&r.update(t,n,l||o)}le&&le(t,n),n.detectedPlanes&&r.dispatchEvent({type:`planesdetected`,data:n}),h=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},al=new nn,ol=new N;ol.set(-1,0,0,0,1,0,0,0,1);function sl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(al.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ol),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,un(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function cl(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?pn(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):pn(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ll=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ul=null;function dl(){return ul===null&&(ul=new l(ll,16,16,tt,me),ul.name=`DFG_LUT`,ul.minFilter=re,ul.magFilter=re,ul.wrapS=xe,ul.wrapT=xe,ul.generateMipmaps=!1,ul.needsUpdate=!0),ul}var fl=class{constructor(t={}){let{canvas:n=ie(),context:r=null,depth:i=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=T}=t;this.isWebGLRenderer=!0;let h;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=r.getContextAttributes().alpha}else h=s;let g=m,v=new Set([O,yt,an]),y=new Set([T,pe,he,rr,_,de]),b=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,D=null,ee=[],k=[],te=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,ne=null,re=null,ae=null,oe=null;this._outputColorSpace=Tn;let se=0,ce=0,le=null,ue=-1,M=null,ge=new cn,_e=new cn,ye=null,be=new B(0),xe=0,Se=n.width,Ce=n.height,we=1,N=null,Te=null,Ee=new cn(0,0,Se,Ce),et=new cn(0,0,Se,Ce),tt=!1,nt=new a,rt=new fe,it=!1,at=!1,st=new nn,ct=new C,P=new cn,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return le===null?we:1}let F=r;function ft(e,t){return n.getContext(e,t)}let pt,ht,I,gt,L,R,_t,vt,bt,xt,St,Ct,wt,Tt,Et,en,rn,on,sn,ln,un,dn,fn;try{let e={alpha:!0,depth:i,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r188`),n.addEventListener(`webglcontextlost`,hn,!1),n.addEventListener(`webglcontextrestored`,gn,!1),n.addEventListener(`webglcontextcreationerror`,_n,!1),F===null){let t=`webgl2`;if((F=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}z()}catch(e){throw n.removeEventListener(`webglcontextlost`,hn,!1),n.removeEventListener(`webglcontextrestored`,gn,!1),n.removeEventListener(`webglcontextcreationerror`,_n,!1),ot(`WebGLRenderer: `+e.message),e}function z(){pt=new fi(F),pt.init(),un=new el(F,pt),ht=new wr(F,pt,t,un),I=new Tc(F,pt),ht.reversedDepthBuffer&&p&&I.buffers.depth.setReversed(!0),re=F.createFramebuffer(),ae=F.createFramebuffer(),oe=F.createFramebuffer(),gt=new hi(F),L=new ac,R=new Ec(F,pt,I,L,ht,un,gt),_t=new di(A),vt=new ar(F),dn=new Sr(F,vt),bt=new pi(F,vt,gt,dn),xt=new _i(F,bt,vt,dn,gt),on=new gi(F,ht,R),Et=new Tr(L),St=new ic(A,_t,pt,ht,dn,Et),Ct=new sl(A,L),wt=new lc,Tt=new gc(pt),rn=new xr(A,_t,I,xt,h,l),en=new wc(A,xt,ht),fn=new cl(F,gt,ht,I),sn=new Cr(F,pt,gt),ln=new mi(F,pt,gt),gt.programs=St.programs,A.capabilities=ht,A.extensions=pt,A.properties=L,A.renderLists=wt,A.shadowMap=en,A.state=I,A.info=gt}g!==1009&&(te=new yi(g,n.width,n.height,c,i,o));let mn=new il(A,F);this.xr=mn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&e!==we&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,t,r=!0){mn.isPresenting?pn(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=t,n.width=Math.floor(e*we),n.height=Math.floor(t*we),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),te!==null&&te.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,t,r){Se=e,Ce=t,we=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),te!==null&&te.setSize(n.width,n.height),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(g===1009)ot(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){pn(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),I.viewport(ge.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),I.scissor(_e.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){I.setScissorTest(tt=e)},this.setOpaqueSort=function(e){N=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=v.has(t)}if(e){let e=le.texture.type,t=y.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,F.clearBufferuiv(F.COLOR,0,b)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,F.clearBufferiv(F.COLOR,0,S))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,hn,!1),n.removeEventListener(`webglcontextrestored`,gn,!1),n.removeEventListener(`webglcontextcreationerror`,_n,!1),te!==null&&te.dispose(),rn.dispose(),wt.dispose(),Tt.dispose(),R.dispose(),L.dispose(),_t.dispose(),xt.dispose(),bt.dispose(),dn.dispose(),fn.dispose(),St.dispose(),mn.dispose(),mn.removeEventListener(`sessionstart`,xn),mn.removeEventListener(`sessionend`,Sn),Cn.stop()};function hn(e){e.preventDefault(),mt(`WebGLRenderer: Context Lost.`),j=!0}function gn(){mt(`WebGLRenderer: Context Restored.`),j=!1;let e=gt.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;z(),gt.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function _n(e){ot(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vn(e){let t=e.target;t.removeEventListener(`dispose`,vn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){St.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&St.releaseShaderCache(e)})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=dr(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=bt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dn.setup(i,r,s,n,c);let h,g=sn;if(c!==null&&(h=vt.get(c),(g=ln).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*dt()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*dt()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?vt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yn(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),it===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sr(e,t,r),e.side=0,e.needsUpdate=!0,sr(e,t,r),e.side=2):sr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),D=Tt.get(n),D.init(t),k.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights(),ne!==null&&ne.updateLights(D.state.lightsArray),at=this.localClippingEnabled,(it=Et.init(this.clippingPlanes,at))===!0&&Et.setGlobalState(this.clippingPlanes,t),ne!==null&&en.render(D.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yn(o,n,t,e),r.add(o)}else yn(i,n,t,e),r.add(i)}}),D=k.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bn=null;function xn(){Cn.stop()}function Sn(){Cn.start()}let Cn=new ir;Cn.setAnimationLoop(function(e){bn&&bn(e)}),typeof self<`u`&&Cn.setContext(self),this.setAnimationLoop=function(e){bn=e,mn.setAnimationLoop(e),e===null?Cn.stop():Cn.start()},mn.addEventListener(`sessionstart`,xn),mn.addEventListener(`sessionend`,Sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ot(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;ne!==null&&ne.renderStart(e,t);let n=mn.enabled===!0&&mn.isPresenting===!0,r=te!==null&&(le===null||n)&&te.begin(A,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mn.enabled===!0&&mn.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(mn.cameraAutoUpdate===!0&&mn.updateCamera(t),t=mn.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,le),D=Tt.get(e,k.length),D.init(t),D.state.textureUnits=R.getTextureUnits(),k.push(D),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(st,x,t.reversedDepth),at=this.localClippingEnabled,it=Et.init(this.clippingPlanes,at),E=wt.get(e,ee.length),E.init(),ee.push(E),this.info.render.frame++,mn.enabled===!0&&mn.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&wn(e,t,-1/0,A.sortObjects)}wn(e,t,0,A.sortObjects),E.finish(),ne!==null&&ne.updateLights(D.state.lightsArray),A.sortObjects===!0&&E.sort(N,Te),(ut=mn.enabled===!1||mn.isPresenting===!1||mn.hasDepthSensing()===!1)&&rn.addToRenderList(E,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&Et.beginShadows();let i=D.state.shadowsArray;if(en.render(i,e,t),it===!0&&Et.endShadows(),(r&&te.hasRenderPass())===!1){let n=E.opaque,r=E.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tr(n,r,e,i[t]);ut&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];En(E,e,n,n.viewport)}}else r.length>0&&tr(n,r,e,t),ut&&rn.render(e),En(E,e,t)}le!==null&&ce===0&&(R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le)),r&&te.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),dn.resetDefaultState(),ue=-1,M=null,k.pop(),k.length>0?(D=k[k.length-1],R.setTextureUnits(D.state.textureUnits),it===!0&&Et.setGlobalState(A.clippingPlanes,D.state.camera)):D=null,ee.pop(),E=ee.length>0?ee[ee.length-1]:null,ne!==null&&ne.renderEnd()};function wn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&P.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=xt.update(e),a=e.material;a.visible&&E.push(e,i,a,n,P.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),P.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),P.copy(e.boundingSphere.center)),P.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&E.push(e,i,c,n,P.z,s,t)}}else a.visible&&E.push(e,i,a,n,P.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wn(i[e],t,n,r)}function En(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),it===!0&&Et.setGlobalState(A.clippingPlanes,n),r&&I.viewport(ge.copy(r)),i.length>0&&nr(i,t,n),a.length>0&&nr(a,t,n),o.length>0&&nr(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function tr(t,n,r,i){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[i.id]===void 0){let t=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[i.id]=new ve(1,1,{generateMipmaps:!0,type:t?me:T,minFilter:e,samples:Math.max(4,ht.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:er.workingColorSpace})}let a=D.state.transmissionRenderTarget[i.id],s=i.viewport||ge;a.setSize(s.z*A.transmissionResolutionScale,s.w*A.transmissionResolutionScale);let c=A.getRenderTarget(),l=A.getActiveCubeFace(),u=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(be),(xe=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),ut&&rn.render(r);let d=A.toneMapping;A.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),D.setupLightsView(i),it===!0&&Et.setGlobalState(A.clippingPlanes,i),nr(t,r,i),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let t=0,a=n.length;t<a;t++){let{object:a,geometry:o,material:s,group:c}=n[t];if(s.side===2&&a.layers.test(i.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,V(a,r,i,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}A.setRenderTarget(c,l,u),A.setClearColor(be,xe),f!==void 0&&(i.viewport=f),A.toneMapping=d}function nr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&V(o,t,n,s,l,c)}}function V(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function or(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sr(e,t,n){t.isScene!==!0&&(t=lt);let r=L.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=St.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=St.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ur(e,s),d}else s.uniforms=St.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,A),d=St.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),ur(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=or(D.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cr(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function lr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ns.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ur(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dr(e,t,n,r,i){t.isScene!==!0&&(t=lt),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?A.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:er.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=_t.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=D.state.lights;if(it===!0&&(at===!0||e!==M)){let t=e===M&&r.id===ue;Et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Et.numPlanes||v.numIntersection!==Et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===or(D.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?cr(r,t,i,s,h):sr(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,S,v));let C=!1,T=!1,E=!1,O=S.getUniforms(),ee=v.uniforms;if(I.useProgram(S.program)&&(E=T=C=!0),r.id!==ue&&(ue=r.id,T=!0),C||M!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),M!==e&&(M=e,E=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,R),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,R),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&on.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=dl()),T){if(O.setValue(F,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&fr(ee,E),a&&r.fog===!0&&Ct.refreshFogUniforms(ee,a),Ct.refreshMaterialUniforms(ee,r,we,Ce,D.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of D.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution,ee.probesIntensity.value=e.intensity}ns.upload(F,lr(v),ee,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ns.upload(F,lr(v),ee,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fn.update(n,S),fn.bind(n,S)}}return S}function fr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ye=e.scissorTest,I.viewport(ge),I.scissor(_e),I.setScissorTest(ye),ue=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ye=e.scissorTest}else ge.copy(Ee).multiplyScalar(we).round(),_e.copy(et).multiplyScalar(we).round(),ye=tt;if(n!==0&&(r=re),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(ge),I.scissor(_e),I.setScissorTest(ye),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function pr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ot(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=pr(o);if(u.__formatReadable===!1){ot(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ot(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,un.convert(c),un.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=pr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,un.convert(u),un.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await tn(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=un.convert(t.format),_=un.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ae),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,I.reset(),dn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return x}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=er._getDrawingBufferColorSpace(e),t.unpackColorSpace=er._getUnpackColorSpace()}},pl={x0:-84,z0:-116,nx:169,nz:233,hill:"11138AILIC>:862.+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((()+/26:?FJJHC>6/*()*+*)((((((())**)(((((((((((((((((((((((((((((((((((*/475/+))(((((((((((((((((6679=CIJF@;86530,)(((((((((((((((((((((((((((((((((((((((((((((((((((((((()-16:@FMQROIB91+)*+*)(((((((()+,,*)((((((((((((((((((((((((((((((((((+05862.,,*)(((((((((((((((;<=?BGIHB<754320,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((*/5;AHPV[]XRH=3,**+*)((((((((*,..,)(((((((((((((((((((((((((((((((((),16996320.+)((((((((((((((=>@CGJJF?952110.+)((((((((((((((((((((((((((((((((((((((((((((((((((((((()+18@GOV]acaZNA5-+++)(((((((((),./,)(((((((((((((((((((((((((((((((((),158998752-*((((((((((((((9:=BHKJD=7421/-+*((((((((((((((((((((((((((((((((((((((((((((((((((((((((),2:BIPU[aff_RC7/,++)((((((((()+--+)(((((((((((((((((((((((((((((((((),/368:;;950*((((((((((((((248>EJIC=97530-*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((),18?EJNT[bd_SE:1-,*)((((((((()*,,+)((((((((((((((((((((((((((((((((()*-0369<<:71+((((((((((((((,-18@EFD@=;962.*)((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,049<@DJRY]ZRH>60-+)((((((((((*+,+*)((((((((((((((((((((((((((((((((()+-048::950+(((((((((((((()*,28?CDCB?=950,)(((((((((((((((((((((((((((((((((((((((((((((((((((((()**+-/136:@GNRROKC:3.,*(((((((((()+,,+*)(((((((((((((((((((((((((((((((((),/366641-*(((((((((((((((()-28?DFFDA>94.*((((((((((((((((((((((((((((((((((((((((((((((((((()))++***++,.27<BFIKKG?60-*)((((((((((*+,-,*)(((((((((((((((((((((((((((((((()*.1210.-*)(((((((((((((((()+/4;BHIIGD?80+((((((((((((((((((((((((((((((((((((((((((((((((()*+*+,,*)))))*,/48=BHLJC:3/+)(((((((((()*,--,*((((((((((((((((((((((((((((((((()+,-,+*))(((((((((((((((((*,04:BIMNMJD<2+)((((((((((((((((((((((((((((((((((((((((((((((((*,-,,--,*(((()*+.27>FKLG?60,*((((((((((()+,-,*)((((((((((((((((((((((((((((((((()))))(((((((((((((((((((),048=CJPSRNF=2+)(((((((((((((((((((((((((((((((((((((((((((((((),/0.-.0/,*)(()*+,/4;CILJC:2-*)(((((((((()*+,+*)))((((((((((((((()(((((((((((((((((((((((((((((((((((((()*.49>BFLQSQME;1+((((((((((((((((((((((((((((((((((((((((((((((((*.22/.0342/+)))+,-/39?EIID<3.+)((((((((((()*+*))))((((((((((((()*++*)(((((((((((((((((((((((((((((((((((,-17>CFILNNLHA8/*(((((((((((((((((((((((((((((((((((((((((((((((),143//279850-**+,.048<@CC@92.+*)(((((((((()***)))((((((((((((()+.0/.+)((((((((((((((((((((((((((((((((((/15<BFHIJIGD@;5-)((((((((((((((((((((((((((((((((((((((((((((((()-3530048;<:73/,+,.148;==<94/,,+)((((((((((()**))((((((((((((((*-3663/+))))((((((((((((((((((((((((((((((14:AEGGFED@<950+)(((((((((((((((((((((((((((((((((((((((((((((()+/4630159<?@>;61-+-048;;:63/,+++*)(((((((((()**))((((((()))((()+18<<82-++,,*))(())))(((((((((((((((((((((48?FHGDBA?<730,)(((((((((((((((((((((((((((((((((((((((((((((()+.37731259=ADEC>71,,/49;;840,*)*+*)((((((((((())))((())****)(()+/6=A@;5/-/11/,*))*+++*))((((((((((((((((((9=DIIFA>==:61-*)((((((((((((((((((((((((((((((((((((((((((((()+-28<941259>CFGGD>6/-05:<<:50+)()**)(((((((((((())((()+---,+)))+/5<BEC=72147840-,,--..-,**))(((((((((((((((@DIKJE@<;;:72.*((((((((((((((((((((((((((((((((((((((((((((((*,17?A<6247;@DFGGFB<4016:<=<82-)(()))(((((((((((((((()*-//.,*)),05;@DEB=967;>>940//01221/-,+*(((((((((((((((JLNNKE?9778740,)(((((((((((((((((((((((((((((((((((((((((((((*.4=DE?857;?BDDDEGFA93258:<=:5/*((()))((((((((((((((()+-..,*)),06;?BBA?<::=BED>85444566530.,*)((((((((((((((STTRLD=7434431,)(((((((((((((((((((((((((((((((((((((((((((()+07AHHA;9;>ABBBBEHIE=522369;:5/+)((())((((((((((((((((*++*)))+/49=??=;:::<AFJHC?<;:99;;961-+*)((((((((((((((XZYUME=720/00/+)((((((((((((((((((((((((((((((((((((((((((((),2:DJHA<;>@ABA@AEJLH?50./14763.*)(())*)(((((((((((((((())(()+-159;;975457:?EIIHECA><<==<71,*)(((((((((((((((Z]]YPG?940-,,+*(((((((((((((((((((((((((((((((((((((((((((((),3<FJHB==>@AA?>@EJMH?5.++-022/,)((()*+*)(((((((((((((((((()*-/1466530//0148>CGIIIFB>===;70+)((((((((((((((((Y]_]TJB<61-+*)((((((((((((((((((((((((((((((((((((((((((((((),3=FJGC@???@@=;=BHJG=3,))*-..,*(((()*++)(((((((((((((((((()+-/01210.,+,,-/37<AFIJHD@=<<961,*(((((((((((((()*Y]a_XOF@:50-+)(((((((((((((((((((((((((((((((((((((((((((((()+3=EHGDB@>>>=:89=CFD<3,)()*++)((((((*+*)(((((((((((((((((()*+,-...,+*))*+-037;AFIJHDA?<9751-*(((((((((((()*,W]bb]SJD>951.+)((((((((((((((((((((((((((((((((((((((((((((((+2<BEDCB?=<;:6459?CA;3-)(()))((((((()))(((((((((((((((((((())**+++*))(()+-0246;AFJJIGD@<;;94.*((((((((((((*+V[bd_WOID?:62-*((((((((((((((((((((((((((((((((((((((((((((((+2:?@@@?>;:963138=@>93.+)(((((((((((((((((((((((((((((((((((((()))))((()+-01236;AFIKKHC?>@@<4-)((((((((((())TZbfc^WQKE?:5/*(((((((((((((((((((((((((((((((((((((((((((((),29=>==<;98740027;=;730-+*)((((((((((((((((((((((((((((((((((((((((((((()+-/0026:?CGIHDA@BDA90+)(())****))((TZciie_YQIB<6/*(((((((((((((((((((((((((((((((((((((((((((((*.4:===;:87651./269974210.,*)(((((((((((((((((((((((((((((((((((((((((((())+,--.048<@CDB@@BCB<5.+**+-./.-,*)(TZckmje]TKC<5.*(((((((((((((((((((((((((((((((((((((((((((()+18<>?>;86542/-.0354201222/,)(((((((((((((((((((((((((((((((((((((((((((((()**++-048=@@?>>@A@>93/..024431.+)(RXbilje^ULD=6.*(((((((((((((((((((((((((((((((((((((((((((()-4:>??>:6321/-,-/11/..03442.*(((((())((((((((((((((((((((((((((((((((((((((()))*+.49>AA><<=>>>=:754456652.+)(OT]eigb]VOIB90*((((((((((((((((((((((((((((((((((((((((((((*/6;=>><841//-,,,-.-,+,03664/+)((()***)((((((((((((((((((((((((((((((((((((((((()*-4<CGGC>;;;<=??=;976542/,**+IOW_cb]YVSOH=2+((((((((((((((((((((((((((((((((((((((((((()+16:;;;951/-,,+,,,+*)*-147750,)(()*,-+)((((((((((((((((((((((((((((((((((((((((((),2;DLNKE?;99;=?@?>:741/,*+.1DJRZ^]XUUVTMA4+(((((((((((((((((((((((((((((((((((((((((((*-36788862/-,**+,,+*))*-147862-)((*-/.+)(((((((((((((((((((((((((((((((((((((((((((*.6@JQRME>9679<>@A@<61,**-4:AGOWZWRPRVWQD6,)((((((((((((((((((((((((((((((((((((((((()+056556630.-+))*++*)((*,025651,)(),/0-*(((((((((((((((((((((((((((((((((((((((((((()+08BKQQKC<6457:>CEC<3,)*09@@FNTUQLKNTWRE7-)((((((((((((((((((((((((((((((((((((((((()-26532332/-,*)()**)((()+.0243/+))*.10,)((((((((((((((((((((((((((((((((((((((((((((()+07@IMLG?83126;BHH@6-)+1:A@FMQPKFFKRVQF8.)(((((((((((((((((((((((((((((((((((((((((*.3530/0210-+)((())((()*+-011/,)(*-12/+)(((((((((((((((((((())*****))((((((((((((((((()+/5=DFD?82//16>DF@5-*,2:?BHOQMGBCHOSQG:/*(((((((((((((((((((((((((((((((((((((((()+/330-,.121/,)(((((()*+-.022/,*(),153.*(((((((((((((((((()*+,-./00/-,*))((((((((((((((()*-39<<950-,-16<>:2+*.4:>EKQRME@@ELQPH;0*((((((((((((((((((((((((((((((((((((((((),/1/,*+.1331-)(((()*,/2346750+)(*0783-)(((((((((((((((()*,.0124699742/-+)((((((((((((((((*,03320-+**,/342.**.5;?GMRSNE>=AHOPJ=1*((((((((((((((((((((((((((((((((((((((((),..,*)*.2442-*(()+-059;<<=<81+(),4;:3,)((((((((((((((()*-03578:=@A?<962/,*)((((((((((((((()+---+*))))+,--*))-29=FKQRMD=:=ENRL@3+((((((((((((((((((((((((((((((((((((((((*,-,*))*.2441,)(*,04:@EGFEEA:1+().7=:2+)(((((((((((((((*,058:<>@ACDCA?<952.+)((((((((((((((()**))((((()))))((*.38BGMOJB;8;DMRNB5,((((((((((((((((((((((((((((((((((((((()*,-+)()*-133/+))+/5;BIMONMJD:0*(*/7<70*((((((((((((((()+/49<>@ABCDEDDCA>;73/+)((((((((((((((((((((((((((((((((*-1=BHJG@96:BKQNB5,)(((((((((((((((((((((((((((((((((((((()*,,*)()*-021.*(),17>FLOPPPLD8.)(*/683-)(((((((((((((((),06;>??@@ABCCCCCA?<83/,*((((((((((((((((((((((((((((((((*,8<BED?968?GMKA4,)(((((((((((((((((((((((((((((((((((((()*++*)()*,.0/,)(),17=CFHJLMI@4+)(*/440+)(((((((((((((((),059::::;<=>>?@@A@?<840,)(((((((((((((((((((((((((((((((()47<AB?:66;BGF>3+((((((((((((((((((((((((((((((((((((((()**))(()*,..-*)()+/38;=>@CEB:0*((*.11-*(((((((((((((((()+.134444456789:;<=>=;74/+)((((((((((((((((((((((((((((((((/38<?>:657<A@91*(((((((((((((((((((((((((((((((((((((()**)(((()*,-,+)(((),.13446:<:3,)()*-/.+)(((((((((((((((()*,-......./01234689;:962-*)(((((((((((((((((((((((((((((((,/37;<:6347::5.*((((((((((((((((((((((((((((((((((((()***)((()**+,+)((((()*,../0342.*(()*,-,*(((((((((((((((((()**********++,-/024678630,*((((((((((((((((((((((((())))))*+.16996212551,)((((((((((((((((((((((((((((((((((((()**)(((()**+,+)((((()*+,,,-//-+)()*+++*)((((((((((((((((((((((((((((()))**,-/135542/+)(((((((((((((((((((((((()*,--,()*-16862/011/+)(((((((((((((((((((((((((((((((((((()***)(((())+,,,*)((()+,,,,---,*)))++++*)(((((((((((((((((((((((((((((((((())*+-/12321.*(((((((((((((((((((((((()+.133(((*.3762//00-*((((((((((((((((((((((((((((((((((((()****)(((()+-..,+*))*./.--./-+)(),..-+*)((((((((((((((((((((((((((((((((((((()*+-/111/,)((((((((((((((((((((((()+0589((()+04520/1/,)(((((((((((((((((((((((((((((((((((((()***)(((()+-/00/-*)+/20..//-*()+/21.+*)((((((((((((((((((((((((((((((((((((((()+,.000-*((((((((((((((((((((((((*07:;((((),021//10,)(((((((((((((((((((((((((((((((((((((()*++*)((()+-/132/+)+/1/-,-,+)()-353/+)((((((((((((((((((((((((((((((((((((((((()*,.//-*)(((((((((((((((((((((((*/599(((((*,..-.0/+)(((((((((((((((((((((((((((((((((((((()*,+*)((()*+-/11.*)*,-,****)((*/474/+)(((((((((((((((((((((((((((((((((((((((((()*,-.-+)((((((((((((((((((((((()-244)(((((*+++-/.+)(((((((((((((((((((((((((((((((((())(()+-,*)(((())*,..,)(()*))((((((*.452.*)(((((())((((((((((((((((((((((((((((((((((()*,--,*((((((((((((((((((((((((*./.*))((())))+,,*(((((((((((((((((((((((((((((((((()*))(*,-,*)((((((()++)(((((()))((((*.230,*(((((())((((((((((((((((((((((((((((((((((((()+,,,*)((((((((((((((((((((((()+++,+*)(((((()*))((((((((((((((((((((((((((((((((()*+*)(*+,+)((((((((())((((())*+*)(()+.00-*)(((((())((((((((((((((((((((((((((((((((((((()*+,,+)(((((((((((((((((((((((()))/.+)(((((((((((((((((((((((((((((((((((((((((()*,,+)()++*)(((((((((((((())*,./-*))+-01.+)((((((((((((((((((((((((((((((((((((((((((((((()*+,+)(((((((((((((((((((((((((((20-)((((((((((((((((((((((((((((((((((((((((()*-0/,)()**)(((((((((((())*+-/1330-+,.243/+)((((((((((((((((((((((((((((((((((((((((((((((()*+,+*(((((((((((((((((((((((((((41-)(((((((((((((((((((((((((((((((((((((((((*-130,)(())(((((((((((()+,.03677740/036850+)((((((((((((((((((((((((((((((((((((((((((((((((*+,+*)((((((((((((((((((((((((((30,*))(((((((((((((((((((((((((((((((((((((()+/330,)((((((((((((((()+/257:<;:7522357861,)(((((((((((((((((((((((((((((((((((((((((((((((()+,,+)((((((((((((((((((((((((((0.,+++*)()))((((((((((((((((((((((((((((((((*-020-*((((((((((((((()*.37;>AA=85222346640,*(((((((((((((((((((((((((((((((((((((((((((((((()+--,*((((((((((((((((((((((((((...00/-+*+++)(((((((((((((((((((((((((((((()+.//-+)(((((((((((((()*,05:>BDC<40//011121/,*((((((((((((((((((((((((((((((((((((((((((((((((),./-+)(((((((((((((((((((((((((01467530000.+)(((((((((((((((((((((((((((()*-..,*)((((((((((((((()+/37;?CD@8/++,------,+)((((((((((((((((((((((((((((((((((((((((((((((((),/0/,)(((((((((((((((((((((((((79;<<;977763-*((((((((((((((((((((((((((((*,..,*)((((((((((((((((*-16:=?A@:2+))***)))))))((((((((((((((((((((((((((((((((((((((((((((((((*-010-*(((((((((((((((((((((((((?ABB@><<<=:5/*))((((((((((((((((((((((((()*--,*)(((((((((((((((()*.38<==<93-)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+.232/+)((((((((((((((((((((((((GHHEB>=>??<6/+**)(((((((((((((((((((((((()*,+*)((((((((((((((((()+.49<<:72.*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),04652-)((((((((((((((((((((((((KLLID?=>?@=71-++*)))(((((((((((((((((((((()*)(((((((((((((((((()*,059:951-*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*-27:95/*((((((((((((((((((((((((JLMKGA=<>?>:40.-,++*)((((((((((((((((((((((((((((((((((((((((()*,0489840-*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+/4:>>92,)((((((((((((((((((((()*DFIJGB<:<?@>:6320/-,+)((((((((((((((((((((((((((((((((((((((()+-05:<:50,*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*.27=BB<4.*((((((((((((((((((()*-0;=@CC?979>BC@<9862/.,*)((((((((((((((((((((((((((((()))((((()+.25:==81,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*,05;AFE?7/*((((((((((((())**+,.17<668::8424;ADC@?>;50-+)((((((((((((((((((((((((((((()*+*)(((()-28<?>;5.*((((((((((((((((((((((((((()(((((((((((((((((((((((((((((((((()+/38>DHFA81+)((((((((((((),/136;AIO543210.-06<@@@AB?70+))((((((((((((((((((((((((((((()+,+)((((*.5=BB>70+)((((((((((((((((((((((((((())(((((((((((((((((((((((((((((((()+.26;AGHFA91+)((((((((((()+06=CJPW_f641.,+**,069:<@C@8/*)((((((((((((((((((((((((((((()+--,)(((().6?EC<3-)(((((((((((((((((((((((((((()))(((((((((((((((((((((((((((((()+.159>DGGD?81+)((((((((((().6BMXaglsy530-*)((),/136<@>70+)(((((((((((((((((((((((((((()*-00-*(((()-5?DB:1+)(((((((((((((((((((((((((((()))))(((((((((((((((((((((((((()*+.148<@DFDA<6/*((((((((((((+3@P`mty}431.+)((()*,-18<<61-+)(()))((((((((((((((((((((((),0440+)((((+2;A?8/*(((((((((((((((((((((((((((((()**))(((((((((((((((((((((((()*,.148;>ACCA=93-)((((((((((()-8I[lw|~542/,)((((()*.5::741/,***+*)(((())(((((((((((((()+/4773-)((((*/7<;6.*(((((((((((((((((((((((((((((()*+*))((((((((((((((((((((()*+,/147:>AAA@=950+)(((((((((((*0=O`muvwz763/,))((((()-3:<:8640.-..,*(()***)(((((((((((((*.37873.*((((),1672,)((((((((((((((((((((((((((((((()**))(((((((((((((((((((()*+-/1468<@BA?<951,)((((((((((((+3@P_hlmnt~851.+++*)(((),3:==<;963221.+))*++*)((((((((((((),279863.*(((((*-11.*(((((((((((((((((((((((((((((((())*))(((((((((((((((((((()+,.13579<@A>;841-*(((((((((((((,4BP[behls}630-,...+)(((+18<<=>=;8763/,*+,,+*)(((((((((((()-49:841-*)(((()*,-+)((((((((((((((((((())))(((((((((()))(((((((((((((((((((()*,.02468;=>=:730-*)(((((((((((()-6COY_diow42/./131.+)((*.489:=?><;850-,--,*)((((((((((((()-48851.,*(((((()**)(((((((((((((((((((*,..,*(((((((((((((((((((((((((((((((()*,.0257:<=<962.,*)((((((((((((().7CNW_gou{421125641-*(()+03459=?><9510010-*((((((((((((()*.3640-+))(((((((((((((((((((((((((((()-2783-)((((((((((((((((((((((((((((((()*,.0369;<;951-+)(((((((((()***)+09DNWaluz~443469:840,)(()+-.049<=;9744553.*(((((((((((((*-132/,*)((((((((((((()((((((((((((((((*/8AC;2+)((((((((((((((((((((((((((((((()+-0479:9741-*)((((((((()*-/0.,-2:DMWbnvz{|}4336:=><83.+)(()*+,048999889:95/*((((((((((((),143/+)(((((((((((((()*))((((((((((((((*/:FIA5-)((((((((((((((((((((((((((((((()*-0467752/,*)((((((((()+/4652/04<DLUakqsrrs0026<ACA<72-)(((()*,03678:<>><60+)(((((((((((*.352,)(((((((((((((()*++*)((((((((((((().8DHA6-)((((((((((((((((((((((((((((((()*,/2442/-+)(((((((((((+07<=94238?FLS[bfggfg,-/5=DGE@:4.*)(((((*-0368:=@@<5/+)(((((((((((*/440+((((((((((((((((*+,+*(((((((((((((),4>B=4,)(((((((((((((((((((((((((((((((()*,.//,+))(((((((((((*/7@B?:658=DJMPSWZ]][[)*-4<CGFB<60,*))((()+/3568;?>:3.+*)((((((((((*.22-)(((((((((((((((()+-,+)(((((((((((()+18;81+(((((((((((((((((((((((((((((((((()*++*)(((((((((((((),4>DD?978<BINOMLMPRRRQ(),29@DDA=940-,+)(()+/24569<;71-+*)(((())(((()-0/+)(((((((((((((((()*,,+)(((((((((((()+0684/*(((((((((((((((((((((((((((((((((((())(((((((((((((((*09BEA<88:>ELQQMIGHJJIH()+06;?AA@=8410.+)()+.133589851.+*)((()))(((()+--*(((((((((((((((((()**)((((((((((((()+1673.*((((((((((((((((((((((((((((((((((((((((((((((((((((),3<AA=9779>EMQROICAAA@?((*-16:=ABA<742/,)((*-/01367641.+)(((()*)(((((*++)((((((((((((((((((())((((((((((((((),3884.*((((((((((((((((((((((((((((((((((((((((((((((((((((*.4;>=:7557<DKPRPIB<:988(()+-04:@DC=742/,)(()+-.0245430-+)(((()))((((()**)(((((((((((((((((((((((((((((((((((*.4995/*(((((((((((((((((((((((((((((((((((((((((((((((((((*-15898631039@GKMLG?84321((()*,07>CB<62/-*)(()*+,.13431.+)((((())((((((())((((((((((((((((((((((((((((((((((()*.37850+)((((((((((((((((((((((((((((((((((((((((((((((((()-1454321.,,/5<ADED@:3/--,(((()*/5=A@:4/,*)(((()*+.1442/,*(((((((((((((((((((((((((((((((((((((((((((((((((((((*,03542-*(((((((((((((((((((((((((((((((((((((((((((((((((*.231/.-,*))+17<=<:73.+**)(((((*/6=?>82.+)(((((()+.3552/,)(((((((((((()))))(((((((((((((((((((((((((((((((((((()*,.1341-*)(((((((((((((((((((((((((((((((((((((((((((((((*,..,+**)((()-26642/-*)((((((()+18=>;72.,*)((((()*.3652.+)((((((((((()+,,+))((((((((((((((((((((((((((((((((((((()+.3673.+)(((((((((((((((((((((((((((((((((((((((((((((()***))(((((((*.00-,*)(((((((((),29==9520.+)((((((*.2430-*)(((((((((()+-/.+)((((((((((((((((((((((((((((((((((((((()-3:=<70*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,+*)(((((((((((),27;:7421/-*((((((*-010-*)(((((((((((),./.+)((((((((((((((((((((((((((((((((((((((()-4=DE?5,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))(((((((((((((),058852100.+)(((((),..,*)(((((((((((()+-.,*(((((((((((((((((((((((((((((((((((((((()-5?HJD7-)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())(((()+.25530/00.,)((((()+,+)((((((((((((((()++*)(((((((((((((((((((((((((((((((((((((((()-5@IKD7,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*++,,(((((),0221/.///,*((((()*+*)(((())))(((((((()))(((((((((((((((((((((((((((((((((((((((((*.6AJKC6,((((((((((((((()))(((((((((((((((((((((())(((((((((((((((((())*))*,.1357((((()+.00/.-.//-+)(((()++*))))*+,+*)((((((((((((((((((((((((((((((((((((((((((((((((((),19DLLC6,)((((((((((((()***)(((((((((((((((((((()**)((((((((((((((()*+-.-,,/37<@C((((()*-./.---./.,*(((()+,,,,+,-./-+)((((((((((((((((((((((((((((((((((((((((((((((((((*.4>IQOE7-)((((((((((((()*++)((()))))((((((((((()+,,)((((((((((()***+.26630025:@FJ((((((*+---,,,-./.+)((()+.0000000/-+)((((((((((((((((((((((((((((((((((((((((((((((((((*/8DPXUI;0*((((((((((((()*++)(()+--,+))(((((((()+./-*((((((((()*,...17>A?:6557:?DH(((((()*+,,,++,-..-+)(()+.2444421/,*(((((((((((((((((((((((((((((((((((((((((((((((((((*1;IV][OA4-)((((((((((((()))((),0331.+*))(((()),/22.*(((((((()+.25548@HLHA<:::;>AC((((((())*+++*+,-.-,*(((*.1445431/,)(((((((((((((((((((((((((((((((((((((((((((((((((((+2>LX__UH;1,)(((((((((((((((()+06:;72.,+**)))*,0474.*(((((((),06<?>;=DLPMGA>=>@BBB((((((((()*****+,--,*(((),.012221/,)((((((((((((((((((((((((((((((((((((((((((((((((((),4@MV]^YOC91,*)((((((((((((()*-3:@@<620/.,+++-05:<70*((((((),19AIMJD?BHMOLGBACGJJH******)((())))*++++*)((((*+,-//0/-+)(((((((((((((((((((((((((((((((((((((((((((((((((()-5AMTX[ZUMC:4/,*)))(((((((()*-17>CD@;7531/.--/39@B<3,)((()*-2;EOX]WMC?AGNQNIEGNTTR,,,-.-,*((())))***))(((((()*+--,+*)((((((((((((((((((((((((((((((((((((((((((((((((((()-7CLQTUWWSLE>72.,+*)(((((()+.38>CEEB?<97541/-/4<CFA7.)(()+.3<GS_hkdWJA>BLTVQLLRX[Z--./00.+)((((()**))((((((((*+,+*)((((((((((((((((((((((((((((((((((((((((((((((((((((().8DLOOPRTTRMG@93/-+)((((()*.4;AEGGECA><::961./3:AEC:0*(),05<GTbowxqcUH@@IU]ZSPQVYZ--../0.+)((((()**))((((((((*++)(((((((((((((((((((((((((((((((((((((((((((((((((((((((*/9DLNLLMOPQOLF@83/,*(((((),18@GJJGCA@?>?@?:3/.16<BB;1+)*/6=EP_n{{oaRE@FS^a]TPPRT.-,,,-,+)(((()*+++*)((((((()*))(((((((((((((((((((((((((((((((((((((((((((((((((((()))+0:ELMKIIJKLLKHC<50,*((((()-3:AGJIEA??@BDFD>50/04:@A;1+),3=FNYgvzlZI?CP^fcZQLJK0.,+****)(((()+---,+*((((((()((((((((((((((((((((((((((((((((((((((((((((((((((((()*+,.2;ELNKGEEFFGGFB;4/+)(((((*-39>CFEB>=>BFKLH@72014:?@:1*).8EQZbmzt`K>?K]gh`ULHF31.+)))))((((*,.//.-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-/25<DKMJFCBAABBA?:3.*)(((((*-269<?@?<;=CJPPI@720039?@;1+*0>O]gnu~xcL=;FWdgcZQKH530-*)(((((()+.111/-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,/36;BHJIEB?=;;;;;83-*((((((*-13468:;:9<DMROF=50-.29?A<3++2BUgsz~ycL<7?MZab]WRO530-+)((((((),02320-+)((((((((((((((((((((((((((((((((((((((((((((((()))))((((((((()+-038=CGHFB>:7555762-*((((((*-011125788;CKNJ@81-*+08@C?6-+2BWkyt_J:47BNX^_]ZY20.,*)((((((),/3430.+)((((((((((((((((((((((((((((((((((((((((((((()*++,,+*)(((((((()*+.28>DIIFA;51/0231-*((((((*-/0.-.0368:?EGB:3.*)*0:CFB8/+1@Tgv|mYF9129DQZ`cde.-+*)((((((()+.1220.+)((((((((((((((((((((((((((((((((((((((((((()*+-/1220-*)((((((((()*-29AJOMG>6/,,-/.,*((((((*-00.,,-04789<=940,)(*1=GJD9/+/:J[ju|}{z{zseUF:2/4>KV`glo+*)((((((((()*-/010/-*((((((((((((((((((((((((((((((((((((((((()*,.148:;:71-*(((((((((((*-3=IRSMC80,*+++*)((((()+.121/--/24333320.+)(+3?JKC7-*,3>KXckljjlnkbVJ>4/1:FR]gnq))(((((((((()*,./010.+)((((((((((((((((((((((((((((((((((((((()+.248=ADDB=6/+)(((((((((((*.7DPUOE:3.+*)))(((((()+/467520/00.-,,,,+*((+2?HH>2,*+.3;FPWXWW]`b`ZQE8008CNYbhj(((((((((((()*,-./00/+)((((((((((((((((((((((((((((((((((((((),169;?DIKLIC91+)((((((((((()+2>JQND;51.+)((((((((),17<=;852/,*))))))(((*/9A@7/,-../28?EGGINTY]]WJ<1/5@JRY]](((((((((((()*,-....-*)((((((((((((((((((((((((((((((((((((((+07;<=?DIMOMF;2+)(((((((((((().8DLKD=840+)((((((((*-3:??=:73.*)(((((((((),2771-/34200148;>AFLSZ^ZN?3.2:BHLMM(((((((((((()+-.-,++*)((((((((((((((((((((((((((((((((((((((),389889<BGKJC:1+(((((((((((((),3>HJF@;60,)((((((((*.4;>=:752.*((((((((((()+./--39:8532137=CHNU]`]QA4--28<?@@((((((((((((),..-*)))((((((((((((((((((((((((((((((((((((((()+/2100136:?@<60*((((((((((((((*0;FLIC=70+)((((((((*/5;<:75430,)((((((((((()***.6=?=;:7449BIPW^dgaTC5.,/2579:((((((((()))*-..,)((((((((((((((((((((((((((((((((((((((((((()*++*+++-/2330-*((((((((((((((*0:FNLF?6/+)((((((()+06;<:768861,*(((((((((((((+1:ACBA@=87<EOW`ioofVE810355579((((((()****+-.-+)(((((((((((((((((((((((((((((((((((((((((((((((((())*++,,+)((((((((((((()+0:GPPI?6/*(((((((()+17<=<:<?A>81,)((((((((((((+3>EGGGFC=9=FP[fryvjYH:45:<;::;((((((()+,,,,,,+)((((((((((((((((((((((((((((((((((((((((((((((((((((((())))((((((((((((((),2;GPQJ?6.*(((((((()+17<?@@CHKG?6/+)(((((((((((,4?GKLLLHA<=EO]iw~zl[J=7:@DC@>=((((((()+-.-,+*)((((((((((((((((((((((((((((((((((((())(((((((((((((((((((((((((((((((((((*.4=HOOI?5.*(((((((((+06;?CGMRSNE:1,)(((((((((((+3>GMPQQMGA@FP]lz{m]L@:=DJKHCA((((((()+-.-+))(((((((((((((((((((((((((((((((((((())))(((((((((((((((((((((((((((((((((()+/6?HLLF<4.*(((((((((*/5:?ENVZYQF;2,)(((((((((()+1:EMRTUSNHGKS`o||n^OD>@GORPKH(((((()*,..-*)((((((((((((((((((((((((((((((((((((()**)((((((((((((((((((((((((((((((((()*,07@FIGA92-*(((((((((*/49>GR]`[PD:2.+)(((((()*+,-17@IOSUVTQOQXcp||o`SICDJRWWTP((((()*,-..,)((((((((((((((((((((((((((((((((((((())))((((((((((((((((((((((((((((((()))*+-07?DEB=50,*(((((((((+/48>HU_aZNC;740,*)((()+-01247=DJNQTWXXZ^fq{{pcWNIHLSY[[Y(((()+.///-*)((((((((((((((((((((((((((((((((((((()))((((((((((((((((((((((((((((((()*+++,-/4;@@>82-+)(((((((()+047>IV__XMD@>=83.+*)(),/36789;?DFJOU[^`djry|xod[TOLMRX]``((((*.121.,)((((((((((((((((((((((((((((())((((((()(((((((((((((((((((((((((((((((()*+----,.17;<:4/+*(((((((((),037>JU[YSKEDED@:51-*()*-158999;>?BGOW^bgkpttqkd^YUPORX^ce((()+/330-*)((((((((((((((((((((((((((((()((((((((((((((((((((((((((((((((((((((((((*,.0/.--.37972-*)(((((((((),/26>IQTQKFDEGFC>;72,)()*-15776789;?FOX_dhjjifb_^]YTQQV]cg(()*,022/+)((((((((((((((((((((((((((((())(((((((((((((((((((((((((((((((((((((((((()+/110.,-04751,*)((((((((()+-/4=FKKHC@@CEC@=;83,))*,.035533468;@HQX]`_^]ZXY[]YTPORX_d()*+.010-*((((((((((((((((((((((((((((()))(((((((((((((((((((((((((((((((((((((((((()+.1210.-.2540,)((((((((((()+.3:@CB?<;=@@=9653/+)+/35789853479;?FNTWWURPNMPTUTOJHJPX])*,-/00/,)((((((((((((((((((((((((((((()*)(((((((((((((((((((((((((((((((((((((((((((*-02320..143/+)((((((((((((*,17;<;977:=<72/.-*)*/7>ABCB?;78<>?BHOTURMHEBBDHJHEA?AGNS,-..///.+)(((((((((((((((((((((((((((()**)((((((((((((((((((((((((((((((((((((((((((()+.134310132.+)(((((((((((()+/47875348;93.+*)((+2=GLOPOJD>>BEFGKQUTOGA<878:<;9767=CH//.....-*((((((((((((((((((((((((((((()*+)((((((((((((((((((((((((((((((((((((((((((()*-147741231-*)(((((()))(())*.26642015861,)((((+3>IPVYZUMFEHKLKMQUSMD<61//0000/./38<10.-,--+)(((((((((((((((((((((((((((()*++)((((((((((((((((((((((((((((((((((((((((((((*-169:73110-*)(((((()***++++-1552/-/2430,)((((+1;EMU]`^VNKLONLLOSRKA93.+*++,,+++-021/-++,+*)(((((((((((((((((((((((((((()+,,)((((((((((((((((((((((((((((((((((((((((((((*-27;=9410.,*(((((((*+,.021.-/120-+-/0/-+)(((),2:AHPZab]TNMNLIHKONH>61.,,,-...-,++,.,*)**))(((((((((((((((((((((((((((((),.,*(((((((((((((((((((((((((((((((((((((((((((()-27=?<50.-+*(((((()*,/48:71,,--,*)*+,++*)((().5=BGMU]a^WPKHEBBEIIC:411111356641/-+**)(()(((((((((((((((((((((((((((((((*-/-*(((((((((((((((((((((((((((((((((((((((((((()-28>A>70-,+*)((((()+/4<AA<3,)**))()))))))(((*/8@EGJPV[[VOHB=:;=@@<6226899;>@?=9620))))(((((((((((((((((((((((((((((((()+.0-*(((((((((((((((((((((((((((((((((((((((((((()-29?B?92.,+*)(((((),1:DJH?4,)((((((((((((((()-5=BDFINSURLE=6345774104;?ABDGIIFB>;9()**)(((((((((((((((((((((((((((((((),01.*((((((((((((((((((((((((((((((((((((((((((((*.3:@CA;4/,+*)(((((),4?LQMB6-)((((((((((((((()+05:<>AFJMMIC:2...//.-/5<CGIKOQQNJHFD()**)((((((((((((((((((((((((((((((()-12/*((((((((((((((((((((((((((((((((((((((((((((*/5<ACA<60-+*)((((()-5BOUOD7.)((((((((((((((((),/259<ADGGF@80+******-2:AGKPUXXVSRRR()))(((((((((((((((((((((((((((((((()-240+((((((((((((((((((((((((((((((((((((((((((()+07>BC@;60-+*)((((()-5ANSOD9/*((((((((()**)(()*,/258=@BBBA=6.*((((()+.5<CJQX]^]]]^`((((((((((((((((((((((((((((((((((((*.351+)(((((((((((((((((((((((((((((((((((((((((()-3:@BA=94/,+*)(((((),3>HMJB90*(((((((()+-.,)(),047:>BDC?=:72,)((((((),17>GPW^bddgjm((((((((((((((((((((((((((((((((((((*.573-)((((((((((((((((((((((((((((((((((((((((((*/6=AA>:51-*))((((((),29@CB>6/*((((((((),01.*))-16;?DGHD>841-*((((((()+/5;CLT]djmqvy((((((((((((((((((((((((((((((((((((*.6:6.*(((((((((((((((((((((((((((((((((((((((((),19?A?;62.+))((((((()+058::83-)((((((((),131,))+/4:@EIID;3.+*)((((((()+.38?GP[fov{((((((((((((((((((((((((((((((((((((*/7<91+(((((((((((((((((((((((((((((((((((((((((*.5=AA=73/,*)(((((((()*-01232/,)(((((((()+1651,))+/5:?CD?7/+))(((((((()*,05;CMZgr{(((((((((((((((((((((((((((((((((((().8?=4,)(((()))(((((((((((((((((((((((((((((((()-2:@B@:40-+)(((((((((()+,,-./-+)(((((((((+29<82,**+.158961,))**)((((((()*-18@KWepx(((((((((((((((((((((((((((((((((((().8AA9/*(((())))(((((((((((((((((((((((((((((()+07>BB=61.+*)(((((((())))))*+,-,*(((((((((+3=CA:3/,**+-./.,+++,,*)((((((()*.4<FR]gov~(((((((((((((((((((((((((((((((((((().9DG?3,)(((()**)(((((((((((((((((((((((((((()+.4;AC?93.+*)((((((()***)(((()*,+)(((())(((+3?HIB;61.+***++,./00.+)(((((((()+/6?HRZbktz(((((((((((((((((((((((((((((((((((().9FLE9/*(((()***))((((((((((((((((((((((((()*.38>A@;5/,*)((((((()+-.-+)(((()**)((()**)((+4BLOJC>940.---.157741-*)(((((((()+07?GPXbls(((((((((((((((((((((((((((((((((((()-9GOK?3,)(((()*+**))(((((((((((((((((((((()+.27<?@<60,*)((((((((*-121.+)(((())(((()++*)),5CMQNJGB=854456:>@?:4/-,+)(((()))+.29AJT_jq(((((((((((((((((((((((((((((((((((()-8GQPE9/*((((()*++**))(((((((((((((((((()*,/27;>?=82-*)(((((((()+.3552.+)((((((((()+,+)*-6AJOPONLHC>=>>@DHIF?72110,)(()+-..037>HS`lt(((((((((((((((((((((((((((((((((((()-8GSUL?4-)((((()*+++*))((((((((((((((())+.148<>><82-*)((((((((((*-15640,)((((((((()*,,,,/6?EJMPRSQLGFFGHLPPKB835871+))+035667:?GS`mu(((((((((((((((((((((((((((((((((((()-7FSYRF;2,)((((()**++**)(((((((((((())+-158:=??<82-*)((((((((((()*.232/+)((((((((((*-02237>DHKOSVWTOMMNPSUSKA858>>8/**-4:>??>?BHQ]iq(((((((((((((((((((((((((((((((((((()-7ES[XNC80+)((((())****)((((((((())*+-/38<>>>><72-*)((((((((((((()+-/.,*)))((((((((+06:99<BHLNQTXZYUSTUVXWQH>76<CE>4,*.6=BDDDDFIOYbh(((((((((((((((((((((((((((((((((((()-6DR[[TK@7/+)(((((()))))((((((())*,.036:>@@?=;71-*)((((((((((((((()*++*)))))((((((),4;??>BJRVVWY[^][Z[]][VND;79@GJC8-*-4;?ABCDEHMT[`(((((((((((((((((((((((((((((((((((()-5AOY[YRI?5.*)((((((((((((((((()+-047:=@AA?<961-*(((((((((((((((((()))((())(((((((*.6=??@GQZ^^^_abcbbcdc^UKA:8:AIKE:/*+0578:<>ADIPVZ(((((((((((((((((((((((((((((((((((()-3>KUZZWQG=4.*)((((((((((((((((),/39>ACB@>:841-*)(((((((((((((((((((((((((((((((((+06:;;?FPY^__adfghikliaUJB<:;AHID9/*)+./0148<AGNTX((((((((((((((((((((((((((((((((((((),2<HRWYXUOE<4.+)((((((((((((((()+.4:ADC@<8530-*)((((((((((((((((((((((((((((((((((*.2446;BJPTVY]adgiloplcWME@==@DE@6.)()***,05<CJQW[(((((((((())))((((((((((((((((((((((),1:FOUXXVSMD<5/,*)((((((((((((((),17>A@;730.,*)((((((((((((((((((((((((((((((((((()+--.05:?CFIMSX]`dgklibYQKFB???>92,)((())+/7@JSZ`c((((((((()*,-+)(((((((((((((((((((((),1:EOUWWVTQKD<50-+))(((((((((((((*.39<;62.-+*)((((((((((((((((((((((((((((((((((((()))*+.1358<AGKOSW]_aa]YUQLF@=:73.*(((()*,19DP[chk(((((((((*-00-)((((((((((((((((((((()+1:DNUXXVTROJD=62.,*))((((((((((()+05862.,*))((((((((((((((((((((((((((((((((((((((((())*++-/38<?ADHMQSUVVVSNHA<730-+)((()*-19ER]ekm(((((((()+/21-)((((((((((((((((((((((*/7AKSXZXUSPMIC=730.,+)(((((((((((*.353.+*)(((((((())((((((()((((((((((((((((((((((()***))))+.24568<@DGJNRTSNHB=7420.+)(((*,08CNX`fi((((((((*,01/+)((((((((((((((((((((((),3;DNV[[XTPMKGB=9520-+)((((((((((*-12/,*)((((((()**)(((()***)((((((((((((((((((((()+.00-*)(),-../259<?CIOSROJE@;8763.*((()*.5>GPW^b((((((((*,..,*((((((((((((((((((((((()*.5=FPX]ZVPMJHFC?;840-*((((((((((*-//,*)((((((()*++*)(()+-.-*)((((((((((((((((((((*.4895/*))***+.1468;@HOUVSOJE@===92+)(((),18@GOX^(((((((()+++*)(((((((((((((((((((((((()+/5=HRYZVPLIIHGEB?:4/+)(((((((((*-.,*)((((((()*,,+)(()+.00.+)((((((((((((((((((()+1:AC>6.*)))),15778;AJT[][WRLFDDB=5-)(()*,/4;BKU]((((((((())))(((((((((((((((((((((((((()+.5>ISWVPJHHJJIFC>70+)(((((((((*++*)(((((((()*++*)((),/10-*(((((((((((((((((((()-5@JMI@5.+*)+/6:978<EP]ehfa[SMKJG@7.)()+./15;CMX`(((((((((((((((((((((((((((((((((((((((()*.5?IQRNHFHKKIEA<60+)((((((((()*))((((((((()***)(((*,./.+)((((((((((((((((((((*0:GRXUK@72/--28:968?IVcnrqle]VSPKC90*)+0577:AKWag((((((((((((((((((((((((((((((((((((((((()*/6>FJHECFIIE@;61-*)(((((((((((((((((((((())))(((()+,,+*((((((((((((((((((((),3?MZbaXMC>941378658@LZgrwxtnf`]XRI>3,*-5=@@BJWcmq(((((((((((((((((((((((((((((((((((((((((()+.4:>@?>@CB>940-+)(((((((((((((((((((((((((((((((())))(((((((((((((((((((((*/7DSbkldYQKF>7456559ALXenuxyvpkfaZQE8.+/9CIJLTbox{((((((((((((((((((((((((((((((((((((((((((()*-047879:950-+))((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+2=JYhrsmd]YSH=545679?HR]emty{yuqkdZM>1,/:HQUX_kw((((((((((((((((((((((((((((((((((((((((((((()+-/11110-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((().8ER`ltvrlgd]PA623578;BJSZblu{}{wrlcTC5-/:IX`ejs}((((((((((((((((((((((((((((((((((((((((((((((()+,,,+*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((+3@N[fmrrqpni`QA5//1347<CIPXbmtxxwuqiZI9//8I[iqv|(((((((((((((((((((((((((((((((((((((((((((((((()))))((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((().9HVagjjjmooi]M>2,*+-.15;AGOYbjnoopoj_N>2/7G[ly((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))(()+3@O[acb``ekleXH:0*)))*+/49>FOX^acdfhg_QA505CViy(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))**))((((((((()))(())*+,,*)().7ERY[YWUW]df`SD7.*(((()+-16=FMRUWX[_`[PB603>Nas(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()***)))))))()))***++,---,*)(((((()*+++***+-/0/,)(*/9ENSROLLNU]_ZM?4-)((((()*,/6=CHKLNQUXUMB7118EWj{((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,..--,,+***+,-.././0122/+)((((()+-.//.--.1452-)(*09AHJIFEEHNUVQE90+)((((((()+/5;?ACEHNRQKB9204?Nas}~((((((((((((((((((((((()))(((((((((((((((((((((((((((((((((((((((),/232110.,,-/245532235651,)(((()+.133210025883-))+18>CDCA?@CHLLF<2,)((((((((()+/379;>BIOPLE<513;HYhqspn(((((((((((((((((((((()*+*)((((((((((((((((((((((((((((((((((((((),1576431/./38<==;84335772,)((()*.2665322247:94-)*.4;@CCB?=<>BDC=5-*((((((((((()+.1469>FNRPIA8217BO[aa]Z(((((((((((((((((((((()+,+)((((((((((((((((((((((((((((((((((((((),1687420/05<CHHEA;6224761+)(((*-15764234457994-+-3;BEFFD@;9:=@?:3-)((()))******+.0358=ENTTNE;302:DLONJG(((((((((((((((((((((()*+*)(((((((((((((((((((((((((((((((((((((()+.3541/./4<FNRPKE=610353.*((()+.35531135655652.-08AHJIGE@:67;?A>70,**++,-....../1468:=DLSTOF;2-.3:?A?<9((((((((((((((((((((((())))(((((((((((((((((((((((((((((((((((((((),/10-,-19DNVWTME<4/.01/,)((((*-010..04664210.--2;DIJHEB=746;AED>7200122456655678:<>>@CINOJB8/**.389742((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+,,+,.4>JTXWRJA91-+,-,)((((()*+++,.25641.,++*-2:AFGEA<84249@FHE?;::;;;<=>>>?@@ABCDDDEHJID<4,))+/46520(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())*+-07BMUVRLD<4.*))*)((()))(())*,03441.+))))+07=BCA;620015;BHIGEFGGEEEGGGGHJKKJKLKJIIHE?81+)(),1331/(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+-19BLQPKC<60+)(((((()*,+)(()+.1220.+)(())*-39>?;50--./16=DILORUTRPPQQPQSUVUTTTTSPMJE?92,)()*-0/-,(((((((((((((((((((((((((((((((((((((((((((((((()((((((((((((((((((((((),07?GJHC<60,)(((((()*-.,)()*-/11/.+)(()**)+05985/,*+-/038?FMT]ab`^]][Z[^aa`^^^^]XSMGA;5/*(()+-,*))((((((((((((((((((((((((((((((((((((((((((((())**))((((((((((((((((((((),29@CB=72-*(((((((),00,)()+.//..-+)))+,,**-121.+))+.2456;BJT`jnmkjigefjmnljijie^VME?;61+)(),-,*())((((((((((((((((((((((((((((((((((((((((((()*+,,+*)((((((((((((((((((((*.4:==:50,)(((((()+.0.+)()+,,,-.-+)*,./.+*+,,+*)(),16::9:>FQ_ltwwvtrpquy{ywvuslbVKA;63/+)(*-/.*(*)(((((((((((()))(((((((((((((((((((((((((((()*,...,*)((((((((((((((((((()+/6:;840,*(((((()+..+)((()**+-.-,+-0331-*))))(()+/4;@A?=>DM[ju}~|yy{|rdUG=51.,)((*-0.*()(((((((((((()**))((((((((((((((((((((((((((()*,.//-+)(((((((((((((((((((()-39:83/-*)((((()+,+)(((((()+---,-16984.*((((((*-28?EHGDCEKWes}|{|~wgUF;3.+)(((),-,)(((((((((((((()*+*)(((((((((((((())))(((((((((()*-..-*)(((((((((((((((((((()+17962/-+*))()))**))(((((()*++++/5;?=6/*)((())+05;BINNLIHLUbox{yvvx{~|lYJ>61-*)((()**)((((((((((((((*+,+)((((((((()))***++*)(((((((((()+,,+)((((((((((((((((((((((*/4641/.,+*)***)****)(((((()))*,07?B?80+)))**+-17=ELQRPLKNVakqqnkknrvzr`PE=73/,)((((()*(((((((((((()*--+)((((((()**+,-.///-+)((((((((())**)(((((((((((((((((((((((),022100/-,+,,,,,./.,*)((())**+-28?B?70,++,-/..05<CJOPNKJNW`hjfa^^bgkpzxiZNF@<71,)((((*-((((((((((((*,//,)((((())*,-/0234430-*((((((((((()((((((((((((((((((((((((((),./13430.-./0124541.+)))*,-./149=>;50...02430/17>DIJHEEKT]ca]VRSV[`htrdYQJE?81+)((),1((((((((((()+/21.*((()**+,.024566652.*)(((((((((((((((((((((((((((((((((((((()+-158630/02479::962.,*+.13567789962001237973/.17=BCA=>DNW[XRMJIKPWamyznd]UNG?6/+)()-3(((((((((()+.2540+((),//../145543320-*)(((((((((((((((((((((((((((((((((((((()*,16:8410259;<<;:8520./26:<=:75320/02346:><71--28<=;78>GOSPJECBCIQ[fqyvng_VNF>6/*))-3((((((((()*-26971+))+15630013320/..-+)(((((((((((((((((((((()*))((((((((((((((),069730137:<;:::9753247<?A?:4/-,,-03579>BA:2-,0589633:CKMHB?==>DMV^fox|uph`XPH@7.*),1(((((((((),06:;71,))-5;<831111.,++**)((((((((((((((((((((((*+--,++++)((((((((()+/4640/0379:8779974358;>@@<6/+)))+/258<BGE<3,+.2552/18AHHB<988;AJPV]fs|xtoibZSJ?4,)+.((((((())+/49<;71+)*/6=?;6210/,*)))(((((((((((((((((((((()*,/3443221,)(((((((()+.01/--03666534664235:=><950+)(((*-147>FLI?4-+-/10.-08AFC<75458?FKOVbr~wsrpnibYPE8-)*-(()****+,/38<=:50+)*/6<><731/-+)(((((((((((((((((()))((()*,05;?@@?=80*(((((((()*,--++,/2443100232126:=;62.+)((((),/27?IOLA6.++-.-,-19@C?842237>CFJSaszpjijkibYOE8.)*-)*+-.../159<=;73.*(*.5;=<840.,*)((((((((((((((((()**)(()*-15;CKOONH>2+((((((((()***))*-0220.,,-//0269:60,*)((((()+.28AKOMD91,+,.../3:?@;532126;?BHSdvwi_]_cb]RH>4,)*-,-0244458<?@=951,)(*.4:==950-,*)))((((((((((((((()**)((*-159?JT[]XN@3+((((((((((((((()*-01/,*)*,-/14650+)((((()*,-05<ELOLD;2-,-02236;>=84320148;?HVhytcVQSWWRH>6.*)*-0258:;;;>BDC>:50,)(*.4:==:50-,+++*)((((((((((((((())(()+/48<BMX_`[O@3+(((((((((((((((()*,-,*)()*,.022/,)(((()*,.135:BINNJB:2..14689;=>;6321//148>IYk{p^OHHJKF?6/*)(*-147;=>>>@CFEA=82-)()-49<<950-,-//.,*)((((((((((((((((()-28=@ENX^^WL?4,)((((((((((((((((()**)))))*,-..+)((()*,-0479<@GLONHA92/159<?ABA>9521/../27>JZjyykZLC@?>;60,)()+./158:;;<=ADEB>82,)(*.379:850--0342/,*(((((((((((((((((*/6>BEIQY]ZRH>4,)((((((((((((((((((())***))**+*)((()+.147;>@ACGKNNIB:3149>AEIJG@930//0135:AKWdpvxwqfXLC=9641.,*)),0+-/245668;?@>:5/+))+/3677640..16873/+)((((((((((((((()+1:CHJMSY]XPE;3-)((((((((((((((((()*+,.-+)(()))(((()-26:>ADDBACFKMKE<526<AEINPLD:2..159<>BFKR[bgiif`XOG@:6310.+)+/4))+,-./0258984/+)(),15544530-.28<;71,)((((((((((((((()-4>HMOPSX[XOC92-*(((((((((((((((()+-0220,)((((((((()-28=BFGE@<<@GMNH?636<AFKQSOF:1--29@DHJKKLOSVY[ZXURMHA<9641,*,28((())*++-/231.+)(()-3542232/--29>>93-)(((((((((((((((*.6AKQRQQTXVNB70,)((((((((((((((()*-15773.*))))))*)()*.4;AFFB<76:CLOJA8349>CIORNE90,.4<CHMOMIEDEHLOONOPPNJEA<82,*-4;(((((())*,./.,+*)))-1320121.,-3:?@;3-)((((((((((((((),19CMSTQNNPPJ@5.+)((((((((((((((()+.38;:60-,--,,--+)()+/6<@@<7216@JOLC:435:?EKMJA70.06<CHMOLE>::>DGFEGKNONJF@:2,*-5<(((((())*,..-,,,+))+.//./10-+.4<BB=4-)((((((((((((()*.5<ELRTQKHHGD<3,)((()))(((((((((((*-27;;71/012000/,)((),168851./4>HONG>7336;AGIF=50038=CHLNKB8238?BA??CHKKJGA:2,*.5<(((()*+-/000.--.,)))+,-./0/,+.5?EE>4-)(((((((((((((),18>DJOSQJD@><60+)(()*+*)(((((((((()*.389610355310/+)(((*.121.,+-3=GPQLC;6348>DGC;40159>CHLMI?4./5=A@<:=ADFGE@:3-+/7=((()+.145531.,,-+)()*-/110.+*-5?FF?5-)((((((((((((()-29>BFLRRLC<740,)((()*+*)((((((((((()+/3530047630.,)((((*,..,*)*-3=GPTPIA:535:AEB;40258=BGKKE:0,-4<BA=99<>BED@93.-2:@(((*-27:;951-+**)((),04652.*)+2<CE?6.)((((((((((((()-38<>CJQTPG=5/,*)((((***((((((((((((()+/10./2551-+)(((((),-,*)(),3<GPUTOHA9537<A@:41147;@DGE>4-*,3;BC>967;@EFB;5106?F())*.39==:51,)))(((*/6;<:5/+)*/7?C?8/*((((((((((((()-269;?GOUSLA6.*)(((((***(((((((((((((()+-.,-022.+)(((((()+,,)((),2;FPVXUOG>7347;;732247:>AB?80+*-3;CE@9449AHJF@;76;DL)***,16::73/+)(((((+19@A>70+)),3<A@:1+(((((((((((((*-2568=DMTUNC7.*(()(()*+*)(((((((((((((()++**,//,*((((((()*,+)(()+1:EOWZXRJA:64566544569;=??<5.+-17?EGB934;ENQNID?=AIP+,+**-15640-*((((((+2:BDA:2,))+1:@@:2+)((((((((((()+04679<CKRTNC8/*)((()*--,)(((((((((((((())*))*,-,*((((((((*++)(((+1:EPWZWRKD>:7544579::<>@A@<5/04:?DIHB836@MW[YTOIDEKR..-*)*-131.+)((((((*09BEC<4-)(*/7>>91+((((((((((((*/48:;<>CJPRMC91-*)(()-01.+)(((((((((((((())(()*++*)((((((()**)(((*0;GRXYVQKGD@<8668<@@@@BDED>625<BEHIF>639FT_dd_YPIGKQ01/,))+020,*(((((((*/7@EC=5.*()-49:6/*((((((((((()-28<>@ABFKPQLC:3/,*((+0563/+)(((((((((((((((((()*++*)(((((()*)((((*/;ITZZVROMKHC=99<BFHGFGIIF>638AFFFE@922:HWbjkg_TJFIN110,))+/1/+)((((((()-4<BB=6/*()+/341,)((((((((())+06;>@BDGJNQOIA82/-*)),39;840-+**)((((((((((((((()*++)(((((()))(((().9GRXYWUTTROIC>=@EKNNMKJIE<318@DC@=9302;GUajmj`TIDFJ//.+)(*,.,*(((((((()+18?A=70+)()+--,*((((((((()*,/48;=?BFINQRME<50.-*))-5;>=:7410.,)((((((((((((((()**)(((((())))(((),5BLRTUWYYXTNFA?BFMSTRNJF@70.4;><953125<EP]eif^RG@AE+++)(()***)(((((((((*.5<?>93.+)())))(((((((())+-0479:<?CHLPSRJ@70,+*)()-4:=>>=<;84/*(((((((((((((((()*)((((((())(((((+1;DHKOTXZYUOGB@BFMSVUPHA92,+.3642/026:?FMV]a_YPE=<?)))(((((((((((((((((),29=>;72.+))(((((((((()*+.157888:?EJNRTQH<2,*))((),269;>ACC@90*((((((((((((((((())((((((((((((((*.5;?AFMSWVRLFBABEJOSSNF<4-*)*,.-,,.39>CGKPSVWUND;89(((((((((((((((((((()+/59<<;72/,*)(((((((()*+-15897658>EKOSTPG;1+)(((()+/246;AFGB90*(((((((((((((((((((((((((((((((((),1579>FMRSPKFCBBDGJNNJB81+)(()))*+.49?CFHHIKOQMD944(((((((((((((((((((((),/48<=:741.+)((()****+-/38:96446;BIMOQNF;1+)(((((*-0027=CE@80*((((((((((((((((((((((((((((((((((*-024:BKRSPKGDDDEFHIHD<4.*(((((()+059=@A@?>BHLJA60.(((((((((((((((((((((()+/4:=<:974/*((),/.,,,.159:85446:?DGJLLF=3-*)(((()+-./27=?=7/*(((((((((((((((((((((((((((((((((()*,.29BLSUQLGDDDFGGFC=60+)((((((),159;;9756:AED<3,*(((((((((((((((((((((((),17;<<==;4-)(*/31.,,-058853368;>ACFHIF>6/,)(((((*+,,.269:60+)(((((((()((((((((((((((((()))((((()*,18CMUUQJC?>@DFFD@:3-*)(((((()+/36652//15:=<7/*(((((((((((((((((((((((((*/48;=@B?7/*)+153.+*,.3541027;@BCDEGGD=71.*)(((()***+.15862,)(((((()**)((((((((((((((()*+*)((((()+08CMTTNE<658=AB@>93-+**))((()*,.00/-,-/25663-)(((()))((((((((((((((((((*-26:>BDA9/*)+142-*)*,021-,07?EIJIHGFB;630-*(((((())*,.2685/+)(((()*++)((((((((((((((()+,+)((((()+08CMROH>4.,/49;::94/.//-*))*+,,+++,-.0122220,)()((*+*)(((((((((((((((((*-15:>CEB9/*)+031,)((*.0.+*.7AJOPNLIE@9543/+)((((((()+,16972-*((((*,-,*((((((((((((((()+-,*((((()+08CLPKB8/*)*-25567412441-+*+./.+)*,/1343100.+)(",rivers:[{name:`남한강`,half:4.4,line:[[79.5,-51.9],[78.7,-53.3],[78,-55],[77.3,-56.7],[76.7,-58.6],[76.2,-60.4],[75.6,-62.3],[75.1,-64.2],[74.6,-66],[74,-67.8],[73.3,-69.4],[72.5,-70.7],[71.6,-71.6],[70.7,-71.9],[69.9,-71.6],[69.4,-70.7],[69.1,-69.4],[68.9,-67.8],[68.8,-66.1],[68.7,-64.3],[68.7,-62.4],[68.7,-60.5],[68.6,-58.6],[68.6,-56.7],[68.5,-54.8],[68.3,-53.1],[68,-51.7],[67.6,-50.7],[67.1,-50.1],[66.5,-50],[65.8,-50.4],[65.2,-51.2],[64.7,-52.4],[64.2,-53.9],[63.7,-55.5],[63.3,-57.3],[62.8,-59.1],[62.3,-61],[61.8,-62.9],[61.2,-64.8],[60.5,-66.6],[59.8,-68.5],[58.9,-70.3],[58,-72],[56.9,-73.7],[55.7,-75.3],[54.5,-76.8],[53.1,-78.2],[51.6,-79.4],[50,-80.6],[48.4,-81.7],[46.7,-82.7],[44.9,-83.5],[43.1,-84.2],[41.2,-84.7],[39.3,-85],[37.4,-85.1],[35.4,-85.1],[33.5,-84.9],[31.6,-84.5],[29.8,-83.9],[28,-83.2],[26.3,-82.2],[24.6,-81.2],[23,-80.1],[21.3,-79.1],[19.8,-78],[18.4,-77.2],[17.2,-76.6],[16.4,-76.4],[16,-76.7],[16,-77.5],[16.4,-78.8],[17.1,-80.3],[17.9,-81.8],[19,-83.4],[20.2,-84.9],[21.5,-86.2],[22.8,-87.5],[24,-88.7],[24.9,-89.8],[25.3,-90.8],[25.2,-91.7],[24.5,-92.4],[23.6,-93.2],[22.5,-94],[21.5,-95],[20.7,-96.2],[19.9,-97.5],[19.2,-99.1],[18.5,-100.7],[17.7,-102.4],[16.8,-104.1],[16,-105.8],[15.2,-107.6],[14.5,-109.4],[13.9,-111.2]]},{name:`금강`,half:3.8,line:[[3.5,111.6],[3.5,110.7],[3.5,109.9],[3.7,109.1],[3.8,108.2],[3.7,107.2],[3.5,106],[3,104.8],[2.6,103.7],[2,102.8],[1.5,102],[1,101.5],[.5,101],[-0,100.7],[-.5,100.5],[-1.1,100.6],[-1.8,100.9],[-2.5,101.3],[-3.1,101.6],[-3.7,101.7],[-4,101.3],[-4.1,100.6],[-3.9,99.7],[-3.5,98.5],[-3.1,97.2],[-2.8,95.9],[-2.8,94.7],[-3,93.9],[-3.4,93.3],[-4.1,93],[-4.9,92.8],[-5.8,92.7],[-6.6,92.6],[-7.3,92.5],[-7.9,92.4],[-8.6,92.3],[-9.1,92.1],[-9.7,91.7],[-10.1,91],[-10.4,90],[-10.6,88.8],[-10.7,87.6],[-10.7,86.4],[-10.7,85.4],[-10.8,84.6],[-11.1,84],[-11.5,83.6],[-12,83.2],[-12.4,82.6],[-12.8,81.7],[-13.1,80.6],[-13.4,79.4],[-13.8,78.3],[-14.2,77.6],[-14.8,77.4],[-15.6,77.7],[-16.4,78.4],[-17.1,79.2],[-17.8,80.1],[-18.5,80.6],[-19,80.6],[-19.5,80.1],[-19.8,79.1],[-20.1,77.7],[-20.4,76.2],[-20.7,74.8],[-21.1,73.4],[-21.6,72.3],[-22.2,71.5],[-22.9,71],[-23.7,70.9],[-24.7,71],[-25.7,71.3],[-26.9,71.5],[-28.1,71.6],[-29.3,71.3],[-30.5,70.8],[-31.6,69.9],[-32.6,68.9],[-33.6,67.8],[-34.6,66.7],[-35.7,65.7],[-36.8,64.7],[-37.9,63.9],[-39,63.1],[-40.1,62.3],[-41.2,61.7],[-42.3,61.4],[-43.5,61.4],[-44.8,61.7],[-46,62.5],[-47.2,63.5],[-48.3,64.7],[-49.5,66],[-50.6,67.4],[-51.7,68.8],[-52.8,70.2],[-53.9,71.6],[-55,72.8],[-56.1,73.8],[-57.3,74.4],[-58.6,74.7],[-60,74.5],[-61.4,74],[-63,73.3],[-64.5,72.4],[-66.1,71.5],[-67.6,70.8],[-69,70.3],[-70.3,70.2],[-71.5,70.5],[-72.7,71.2],[-73.8,72.3],[-74.9,73.6],[-75.9,75.1],[-76.9,76.7],[-77.8,78.3],[-78.7,80],[-79.6,81.8]]},{name:`달천`,half:2.1,line:[[24.2,51.1],[23.6,51.8],[22.9,52.9],[22.2,54.1],[21.4,55.2],[20.6,55.8],[19.7,55.6],[18.9,54.6],[18.1,53.3],[17.7,51.8],[17.5,50.3],[17.4,48.9],[17.4,47.6],[17.3,46.4],[17.2,45.3],[17,44.1],[16.7,43.1],[16.3,42.3],[15.8,42],[15.1,42.5],[14.4,43.6],[13.5,44.9],[12.6,46],[11.9,46.8],[11.4,47],[11.2,46.5],[11.3,45.5],[11.6,44.2],[11.9,42.8],[12.1,41.6],[12.2,40.5],[12.5,39.3],[13,37.9],[13.6,36.4],[14.3,34.9],[14.8,33.7],[15.2,33],[15.4,32.7],[15.6,32.5],[15.9,32.1],[16.3,31.8],[16.7,31.8],[17.2,31.9],[17.6,31.9],[17.8,31.3],[18,30.1],[18,28.6],[18.1,26.8],[18.1,24.9],[18.2,23.1],[18.2,21.6],[18.3,20.5],[18.5,19.6],[18.7,18.8],[18.9,18.1],[19.1,17.4],[19.2,16.6],[19.3,15.7],[19.5,14.7],[19.8,13.9],[20.1,12.9],[20.4,11.7],[20.6,10.3],[20.6,8.8],[20.6,7.3],[20.6,6],[21,4.8],[21.7,3.8],[22.6,3.1],[23.4,2.2],[24.1,1.1],[24.5,-.3],[24.8,-1.8],[25,-3.3],[25.1,-4.9],[25.2,-6.6],[25.3,-8.3],[25.2,-10.1],[24.8,-11.7],[24.2,-13.2],[23.6,-14.7],[23.3,-16.1],[23.4,-17.4],[23.7,-18.4],[24,-19.4],[23.9,-20.3],[23.7,-21.3],[23.4,-22.2],[23.6,-22.9],[24.2,-23.1],[25,-23],[25.8,-23],[26.2,-23.1],[26.4,-23.5],[26.8,-24],[27.9,-24.3],[29.2,-24.4],[30.6,-24.5],[31.5,-24.6],[31.7,-24.8],[31.6,-25.2],[31.6,-25.7],[31.8,-26.2],[32.1,-26.7],[31.8,-27.2],[30.7,-27.7],[29.2,-28.1],[27.3,-28.7],[25.5,-29.3],[23.6,-29.9],[21.7,-30.7],[20,-31.6],[18.3,-32.6],[16.8,-33.9],[15.5,-35.3],[14.2,-36.9],[13.1,-38.5],[12.1,-40.2],[11.1,-41.9],[10.3,-43.8],[9.6,-45.6],[9,-47.5],[8.6,-49.5],[8.2,-51.4],[8,-53.4],[8,-55.4],[8,-57.4],[8.2,-59.4],[8.5,-61.3],[9,-63.2],[9.6,-65.1],[10.3,-67],[11.1,-68.8],[12,-70.4],[12.8,-71.9],[13.4,-72.9]]},{name:`미호강`,half:2,line:[[-20.1,-60.2],[-20.6,-59.1],[-21.2,-57.6],[-21.9,-55.8],[-22.7,-54.1],[-23.5,-52.3],[-24.3,-50.7],[-25.3,-49.3],[-26,-47.8],[-26.4,-46.3],[-26.5,-44.6],[-26.2,-42.9],[-25.5,-41.1],[-24.8,-39.3],[-24,-37.5],[-23.2,-35.8],[-22.3,-34.1],[-21.3,-32.5],[-20.4,-31],[-19.8,-29.4],[-19.6,-27.6],[-19.8,-25.7],[-20.1,-23.8],[-20.4,-22],[-20.7,-20.1],[-20.9,-18.5],[-21.2,-17.1],[-21.4,-16],[-21.2,-15.1],[-20.6,-14.4],[-19.8,-13.6],[-19.4,-12.7],[-19.7,-11.6],[-20.5,-10.3],[-21.5,-9.1],[-22.6,-7.9],[-23.9,-6.7],[-25.3,-5.6],[-26.9,-4.5],[-28.5,-3.5],[-30.2,-2.5],[-32,-1.6],[-33.7,-.7],[-35.4,.2],[-37.1,1.2],[-38.7,2.3],[-40.2,3.4],[-41.6,4.8],[-42.9,6.3],[-44,7.9],[-45,9.6],[-45.9,11.4],[-46.7,13.2],[-47.5,15],[-48.2,16.9],[-48.9,18.8],[-49.5,20.7],[-49.9,22.6],[-50.3,24.5],[-50.5,26.5],[-50.5,28.5],[-50.5,30.5],[-50.4,32.5],[-50.2,34.4],[-50,36.3],[-49.9,38.1],[-50,39.8],[-50.3,41.3],[-50.7,42.6],[-51.1,43.8],[-51.2,45.2],[-51,46.8],[-50.6,48.6],[-50.3,50.2],[-50.1,51.4]]},{name:`무심천`,half:1.6,line:[[4.8,44.7],[4,45.4],[2.8,46.4],[1.5,47.5],[0,48.7],[-1.5,49.9],[-2.9,51.2],[-4.4,52.5],[-5.8,53.6],[-7.4,54.7],[-9,55.7],[-10.6,56.6],[-12.3,57.4],[-13.8,57.8],[-15,57.6],[-15.6,56.8],[-15.8,55.5],[-15.8,54],[-15.7,52.4],[-15.6,50.9],[-15.5,49.6],[-15.8,48.5],[-16.5,47.8],[-17.7,47.3],[-19.4,47.1],[-21.3,46.8],[-23.2,46.5],[-25.2,45.9],[-27,45.3],[-28.8,44.4],[-30.6,43.5],[-32.2,42.3],[-33.7,41.1],[-35.1,39.7],[-36.4,38.1],[-37.5,36.5],[-38.5,34.8],[-39.3,33],[-39.9,31.1],[-40.2,29.2],[-40.4,27.2],[-40.4,25.3],[-40.4,23.3],[-40.3,21.3],[-40.1,19.3],[-39.8,17.4],[-39.2,15.5],[-38.4,13.8],[-37.4,12],[-36.3,10.4],[-35.1,8.9],[-33.7,7.5],[-32.2,6.1],[-30.7,4.9],[-29.4,3.7],[-28.4,2.6],[-28.1,1.5],[-28.6,.6],[-29.6,-.1],[-30.6,-.6],[-31.4,-.9]]}],roads:[[[-26,64],[-23,60.9],[-20.9,58],[-20.1,55],[-20,52],[-20,49],[-20,46],[-19.9,43.1],[-19,40]],[[-19,40],[-15.9,38.9],[-13,37.9],[-10,36.7],[-7.1,35.1],[-4.5,32.8],[-2.5,30],[-1.4,27],[-1.1,24],[-1.3,21],[-2.4,18],[-4.3,15.3],[-7,13.1],[-10,11.3],[-13,10.1],[-16,9.3],[-19,9.1],[-22,9.2],[-24.8,9.2],[-26.5,7.7],[-26.7,5],[-25.8,2],[-23.8,-.7],[-21,-3.2],[-18,-5.1],[-15,-6.3],[-12.2,-7.8],[-10.1,-10.1],[-8,-13]],[[-8,-13],[-7.1,-16.1],[-6.3,-19],[-5.4,-22],[-4.8,-25],[-4,-28],[-3.2,-31],[-3,-34],[-2.5,-37],[-.8,-39.5],[2,-40.8],[5,-40.9],[7.8,-40.1],[10.3,-37.9],[12.5,-35],[15,-32],[17.6,-29],[19.1,-26],[19.2,-23],[19,-20.2],[19,-18]],[[19,-18],[19.1,-21.1],[19.2,-24],[18.8,-26.8],[17.1,-28.7],[15,-29]],[[15,-29],[18,-29.2],[20.3,-30.3],[22.4,-32.2],[25,-33.6],[28,-34.9],[30.9,-37],[34,-40]],[[-19,40],[-19.9,43.1],[-20,46],[-20,49],[-20,52],[-19.9,55],[-19.1,57.8],[-16.9,59.5],[-14,60.1],[-11,60.3],[-8,60.2],[-5,60],[-2,59.9],[1,59.4],[4,59.1],[7,59],[10,59],[13,59],[16,59.3],[19,59.7],[22,59.5],[24.7,57.8],[26.9,55],[28.1,52.1],[27.4,50],[25.5,49.5],[24,50]],[[-8,-13],[-9.6,-9.9],[-9.2,-7],[-6.9,-4],[-4.1,-1],[-1.9,1.9],[-1,5]],[[-8,-13],[-9.8,-16.1],[-12.1,-19],[-15,-21.8],[-18,-23.6],[-21,-24.5],[-24,-25.7],[-26.5,-27.6],[-28,-29]],[[15,-29],[15.1,-31.2],[13.2,-34],[11,-37],[8.7,-39.5],[6,-40.8],[3,-41.1],[.4,-41.9],[-1.2,-43.9],[-1,-46]],[[34,-40],[30.9,-40.2],[28,-41.1],[25,-42.3],[22.1,-43.9],[19.5,-46.2],[17.5,-49],[16.4,-52],[16.1,-55],[16.3,-58],[17.4,-61],[19.1,-64],[20,-67],[19.2,-69.8],[18,-72]],[[19,-18],[19.1,-21.1],[19.3,-24],[19.7,-27],[20.6,-29.9],[22.4,-32.2],[25,-33.6],[28,-34.5],[31,-34.9],[34,-34.1],[37,-31.9],[39.9,-29],[42.2,-26],[43.7,-23.1],[46,-20]]],bridges:[{x:-20,z:47.01,a:3.003,half:1.6,river:`무심천`},{x:21.08,z:-31.03,a:2.675,half:2.1,river:`달천`},{x:-20.03,z:-24.18,a:-1.744,half:2,river:`미호강`}],place:{naru:[-26.1,64.4],beopjusa:[24.1,50.1],sangdang:[-.6,5.3],jeungpyeong:[-8.3,-13.4],goesan:[19.1,-18.4],bulsan:[15,-28.8],jincheon:[-27.5,-29.1],eumseong:[-.7,-46],dalcheon:[27,-35],tangeum:[18.5,-72],suanbo:[45.8,-20.4],cheongju:[-19,24],chungju:[34,-55]}},ml={x0:-84,z0:-116,nx:169,nz:233,hill:"G@6-)((*.10,)((((((((((((()*,//-)(((((((((((((((+3?LSSPNNNMMQX`c`XOF?;8557:=AHNLD;69?CA===:4/+))((((((((((((((()+-049>BC@;61-*)((*,0330+)((((((((),021.-,+*(((((((((()+.0PH=3,))+2760+)(((((((((()))*+--+)(()****))((((((+1<HNNJIIHGGKRX[YSLFB>943479<AFFA955:=;:;=;60-,*)(((((((((((((())+-049<==;740,*))+-1453/*)(()*++*+.1330/.-*((((((((((),14]UH:/*),5<=6.*(((((((()))***+,+*))*,.//.,*)(((((*.7@EDBBA@?@EJORRPMLJF>5113568;=;621243369840.,*)(((((((((((((((()*,.1468::73/+*+-025762,)((*.00/.0354210-*((())(((()*/49iaRB3+),5>@<4-)((((((())***+,,+*)*-15653/+))***))+06;<<<<:9;@EIMOQSWXRF91.01112342/-,---/11/,++)((((((((((((((((((()*+-059;950-,.1357873.*(),27742245431/,)(()**)(((*-17<ogXE5,),4=A@:2,)((((((()))*+,,,,+,17;<:61,*+-/.,**,158<>>;99>CIMQV]df]M<1,-..-,-.-,**)))*++*)))(((((((((((((((((((((()),28;:50.02579::84.*(),4:;8422331/,*)((*++)((),04:>qiYF7-*,3;@A>7/*((((((((())*+,-./05<??<60,,/3641,*,17<CHID=;>DLQV]foocQ?3,+,,*))*****)(((((((((((((((((((((((((((((((((*/699511379;==<95/*(),2896200220-*)((()**)()+.27<AriYH9/+-39?A@:1+((())**)((())+.1259>A?:50./49;94.+-4<DNUVOD>?ENVZaksreRB6/+**)(((()++*)(((((((((((())+++++*)((((((((((()-2675337:=??>;84/*((+/342/-.00.+)((((())(()+/27=Buk]K>4//4;@A@:1+(()+-..,*((((*-157:==;74225:>?<6/,/6@KV_`WKA?EOW[ajqodUH=4-*)(((((),-+)((((((((((()+-01112/+)(((((((((()*.245568<?@?;841.+)(),./-+*+,,+)(((((((((()+.049>vm_OB845:ADD@91*((*-133/+)(((),0457875457;>BCB=5/,09DP[de]OB>CMSV[bhgaXMC8/*((((((*,-+)((((((((())+/3787773-)((((((((((()+.25678;=><72/.-,*))**++**))))((((((((((()*+-/36sm`QD;8:AHJHA80*((*/4751,)((((*-01112259@FJKHB;3.-2<HR]de]OA;?GLNRW[][WNC8/*(((((()+,*)(((((()))*,.15998773-)(((((((((((()+.25667::71-,,--,)()*,./.+)(((((((((((((())*+-/ni_QE<9=ELLG>5-)()+/4750+)(((()*+,-/149AIQTRKB92.05>HQY`aZM?89>BEIMNOPOI?6.*((((((()))((((()*,-.///0355322/+)((((((((((((()+.1323441-*+-//-*(),15861,*)))((((((((((((()+,ge]QD;8<CIHB90+(()+/342-*((((((()+-27;AISYZULA7114:@GMSXYTI=5358<@CBACC?93.*(((((((((((((()+/488631000/.-,+)((((((((((((((()+-.....,**,/10-*)*.5<@>92.++*)((((((((((((),/a`ZOC:69?BA<5-)(((*.11.+)(((((()*,18@GLS[^[SI>636=CGJMOQROF<3/./3787667531/+)(((((((())***+07?CC?:64320-*))((((((((((((((((()*+****))+.232/,**.5<AB?930-,+)((((((((((),15XWSKB9559:960+((((*,/.+)(((())*,.06?JSY]`_WMC;55=HRVWWUTRNF<3-**,./.--.--/.+)((((((()*,...05=EJIFA?@A@;4/+*)((((((((((((((((()))((((),/35530-+,05;@@=941/-+)((((())((*/6<LKHD>721221/,)(((()+-,*)(())+,/136<GT^bba[QE=759EUcklje`[SI=3-)()**)))))*++*((((((((),034458>EIJIILSYYQE;3/,*)(((((((((((((((((((((()+/268861-*+.49=><8410.+)((())*))+09>@?=:73/-,,+*)((((()***))))*,.2579=CO[cc`]UJ?967>Mas}}xqh]M?4-)(((((((((())(((((((((*.37999:>BFILR]jssk]MB:50,)((((((((((((((((((((()*-059:83-**+.37;;96430-)((()+,,+,07;764430-**))(((((((())))*+,.048<?AENYbd`ZTMD<88;CSi|vfSA5.*)((((((((((((((((((()+059;<<=>AEJQ]m{|o^PG@92,)(((((((((())*)((((((()+.26861-,,--.25775442.*(((*.231/0350124541-*)(((((((((()*+-/146:@FIKPYcgd]UOIB=<=@GWm}lWD81-,+*)))))***)((((((()*.39>@@@@ACEKUdt~sbTLG@7.)((((((((()+--,*)(((((()+/231.,.12/--/122332.*(((+18;94123-/4:>=82-*)(((((((((*,/369<>BHOSW]elle]UPKFBBCDJXl~oZG<75420..-,.//-*())))()*-2:BGJIHGGGHLUcpwwupfXMGC>6.)((((((((()-021-*)((((()*,/0/--2673.++,-.011.+)()+2:?>9679*/6?DD>5.*)((((((((),16:?DHIJOV]cjqtpg`[WRLGFGGLXj{q]LDAAB@<9864453.*)*++**+.3:CMTVUSQOMKLS^hmlg`UJA<:60,)(((((((((*.2541-*)(((()*,.00/06;<70+)))+,./.+)((+08==<=BG)-6?EE?6.*)((((()))+/6=CIPVWTT[env{{tlfd`ZRLJKLPYiysaTOPRSQMHE@;751-**,.../38>EOX^_^]YVQLKP[ekke[PE>951,*((((((((((+/47752/,+**)*+.134349?@<4.*)))*+--,*(()-27:=DNV)+2<CD@80,+*)(()*+,.3<FNU^ed]Y^jwyroni`VQPRVZ`kyse^^adfe_WOF=50-*)+/235;BHNU]bdb`^]WPJHNYfoqlbXOIB;4/+))(((((((),28;==<9520/.-/269:98:?B@:3/,*)))+,,*)()*.26=GT](*/8AEC<4/-+)((*-/017AMXblsqg_am{~zzyqe[WW]dilq{|qigilpuunbTF90,))*.38<BLU[_dhhd^ZYVQICBHTbmqoid`]VLB93.,*)((((()-5<BFIKJGC?;7547<AB@<;=AB@<730-+*+,,+)))*,/3:DOW()-6AHIC92.+))*,1456:DQ_ku|zqgfp}vi`^airxyx}xnijlnsz{rbQA4,)()+18>FQ^giijje]UPOLF?:;BMYbggfgjkg_SI@93.+)(((()-5>FNTZ]^ZUNF>;=CILIC>=@DGFB=830....-+**+,.15<CI().7BJMH=3-+*+-16:;;>FS`mx~yrpvxkefmu~ukfddfkrsjZI;0*((*/6?HR`mqnifc[RJFC@:525<FNSUUW]djkf^ULE>6/*(((()+1:DMV`jpqmcVIBCJRWTLEBCHNQOIB:654431.-----.037:(*1:CKNJ?4.-/269=ABABHR^irx}}|~xmkqyvkc]ZZ_dd[L?4-)()-6@JS_kttld]VOGA=951--17>ABBBDKS]``]WRLF>5.*)((()-3;CLXgt||rbQGHR]c`XPKIMSYZTJA<<=<:730/..-,+,./(+3<CHKH?6127=BCDFGGHLS[ciowzrs{|pdYRPRVTK?5/*)),4@MV^gptpg]QIB=840-+)*-1454335:AHNRRPNLIC<5/+)(((*-27>HWiw|ufULNYgome]UPPV]^ZOEACFGE@9410/.,*))*(+3;@BCA<659@GJJIIKKLOSY^bhoy~|}~y|xiZNIHIF>5.*)(*0<KX_bgmni_SF=630-+)(()*+-,,++,/38>BEFGGFDA;5.*(((()+.2:FXirocVOS`nxxpf]VSV[]YPGEJQTRLC<86541,*(()+168899768>DJLKHHIKMPRVZ]`fnuwrot~{lZMEA?;4.*))*-6DT^a`bee`VI<3.,*)(((((())))(()*+.26;>@AAAA>91,)(((()*,1<K]ij`WSYes~zpf]XX[[WPJKR]bb]RJDBB@;3-)(+,/1100136;@EGHFDBCFJMOQSTVY`fgdckyzy}xiXKC<73.+*+,-1;KY`^ZY[]WL?4-*)(((((((((((((((())+/37:=>??<82,)(((((()-5CTchbZW]gu{qhbaa_ZUSV]gprog^WTSPH=2,)210.+**,05;@BBA?=:;?DGHHHHIMRWXWYdt|soqrm`RH@92.,,.1238CS_b]TRSSMB6.*(((((((((((((((((((()*,048<>>:5/+)(((((((*0;L^hf^YZcr~wqomidbcglt|{tmifaWI;1+>93-*((),28==<:96458<>>=<<>BFJLMR]n~zogcb]SIA<60..0479:@M]fdYOKLJC9/*((((((((((((((((((((((()+-27<=93-*((((((((),4CUdg`XU]k{~{wsruy|{xreUE80G@6.)(((*-378753212478753359<?BFLVdu~xtv{~|vlbZTNG?:6311248:<>FUejcTHDCA:1+)(((((((((((((((((((((((((),16961,)(((((((((*/;K]d_UPUbr{~r`O@7GA7.)((((*-1210024458:840/0247;?ELXgv|ricdjoqnh^TKD>9532456789:>GVce[LA<;82,)((((((((((((((((((((((((((()+/22/+)(((((((((),4BQ][RLO[gnprv{zjWI@@<5.)(((()*+,,-17;<>BDB;510//159>DMZixwi]VTX^bb`YOF>9521368865559AMUUMA9641,)((((((((((((((((((((((((((((()*,,,*)((((((((((*0:GRTNHJS]``aekt|q`RJ53/+)((((())**,3<DHKPUSLD=72/.16:@HR_n}vfXMIJOSUTPJB;7421367520//17>CB=61/.,*(((((((((((((((((((((((((((((((())))((((((((((()-5?HMIDDKSVUUX^fq{xi]U-,+)((((()+,,,.5?IRYahicZPF;30159?FOZhxxgVIBADFGGFB<853112330-+**+-0331.,+*)(((((((((((((((((((((((((((((((((((((((((((((((()+08AGFA>BHLMORW]emv}re],+*)))))*,145336?JVcoy|yqfVF9568:>FNWdtziVG><=>>=<:7321000/-+))((()*+++*))(((((((((((((((((((((((((((((((((((((((((((((((((((*-3:BD?::>BFKPUXZ^dkry||zz|~xld32/..//--08>@=98=GUevubM@<?@??DKR]kz|kWG>::;:87530.../.,*)(((((((())(((((((((((((((((((((((((((((((((((((((((((((((((((((()+/4<@=846:?FNTUSRSX_gkljjlotzyogD@:78;:514<EJHC=<BOaswdPFFJLGAADHP]kv}{l[KA>>?>:7420.--.,*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*,06;:51049?HNPNKJLQVZZZY[^ckt}~tjdWOE@BFF?75<GPSPHA@HXl}q_RLNTVPF?<>CNZdmtxwm`SIEFHF@:6420/.-+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,1673/-039@FIIGFGIKLLKKMOT[dmtxxsja[eYLDEJKE<7:DR]_WKBDPdwxi]XVW[]WL@97;CLU^gospg[RMMNKD=86430/-*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-241-+,/39?BCCCDDDBA@ABDHNU]djlh`WRj]MDDIKH@98AReoiYHBL_s~{qgdffcaa]SF<78>FNV`jrsmcZTPNIB;644431-*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+/1/+)*+/5:;<<=>?><:::;=AFLT]dfc[RMi[LDCGJHA96>QjzwcMBJ^qytmlqwwqjfd]NB;;@HQYajruqi`XQKE=6224674/*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+./-*((*-1454456899999:<@EMV`imi`XSfYKDDGIG@84;NhzxdMBI^puqns}}uoleWIAAHR]fkostqiaXPIA:3016=>:2+(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+--+)(()+./.--./148;<<=?CJS_kuyvme`cXKDDGGD>638H_on]G?H]nsonw{vm]NIKTbowzyvqkc[TNHA9204>HH?4,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,+)(()*+++*)))*,17<?@@AFOYfs~xoiaWKDBCB?9315@P]]PB<FYjpmmw~r`SPVap}yncYPJGE@9218GROB5,)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()**)()+,,*)(((((*.5;?ABDIQ[gtxnh[SIB??=:52039CMOI@<CScjijsucWW_ky}n^QGA?><723=LUO@3,)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))((*,-,)(((((()+06<@DGKRYbnz|sibOKE@>>>;73126<DJJD@CN]degmw~wh^]do|p^PE>:87436@LQI;0*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*+,*)((((((()+06>DIMQT[frywne^ABA?@CFE@:557<DLPMHIQ[bcdgmrw|zqjgjq{saTJA;6436;CJJA5,)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))((((((((()+08?FKMOT^jqpia]8=@AELRSMC;9;@HRWVST[bffeeginsy|~}{xusuzsdZRI@968>DHID:/*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+07?DFHNXafe_YT7<BFLU]`YLB?AEMW^`adjoponljjnswz|~||~sha[QF?@ELQPJ@4,)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+/5:=AGOUWUPJF:@FLS[be^QGDFIOYcjpuz||{zxtsw|~~~{}{skf`VMJOX`b]O@2*(((((((((()((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-037=BFFD?;7@CIOU[`a[QJGGINWdp{~wswywqje_WRVbnuthVA1*(((((((((()((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,.257652/-BCGKPTVUQKFEDEIR_p~|oikppke`[WW`p}~oZC2*(((()((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*+,,,,*))==?BEHIHFB?>>?DL[l|uf^agid_]ZZ^iyr]E3*((()*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())((((4468<>@@>:878;AKZl|}m^VY`c`]]_bgsu`J7,)()+-+((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((-.048=@@<74459AN_rwiYQT]`_^bgjq|yfQ>1,+,02-)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((,.039?DD>8446:DSfyztsspeXPRZ^^`ekov~o]K>636:90*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((1456:AFF@9778>HWk}{qheff`UNPX]]^chluyk]OFCFHB5,((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())(((((())))((((((((((((((((;==:;?CC?<<=?DN]n~{urojc][ZWOJMV[[Z]_eqvi]UQRQH9.)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+,-,+*)(()*++**)))))((((((((((FHF@;;===@EILPYftzmcadgd]UPLGEKU[YUSU]l~wk`XTROG:/*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*.389840,*)*,./////.-,*)((((((((MOME<768=GRZ^agq|sbWU]fiaUKEACLW]YQKLVh{uj_UNJHE?80+((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((().8CKNKE<3.-.0368;<<;950,*)((((((MPNG=536?N_krsv||{xm^QOYgnhYLB?CNX]VLDEQex}reWLC=:8752/+)((((((((((((((((((((((((((((((((((((((((((((((()))((((((((((((((((+3BR^b`WJ=5347;?EJNNLHB;5/+)(((((HJJD<526BTgwwommg[OLVfpnaQE?CMVWOD=@Ncv|qbRE:3/-,,,,,+)(((((((((((((((((((((((((((((((((((((((((((((()***)(((((((((((((()-8J]ipofVG<9<AGMT[_^[VOG@7/*))**)ABC@;54:FXkz{oebb`XMIRdqsiZJA@GMLD;7=Mcu~|qaRB6.+)))))))))(((((())((((((((((((((((((((((((((((((((((((((*+,*)((((((((((((((*/<Obpwvl]LA>BIQY`fiie_WPI?5.-.//.<=>=:8:AN^o|ukb][YRIENapun_N@;=@?932;LbszsdSC6-)(((((((())(((((())))(((((((((((((((((((((((((((((((((((),.-*)(((((((((((((),3BXkwzti[OGCELT]bhllib[SJ@7248;:7;;;;;<BL[kxzohc]WQKDAJ[kql]K<44552/08I^nsjYG8.)(((((((((((((((((()**))(((((((((((((((((((((((((((((((()+./-*((((((((((((((*/:Kau}yoc[VRMIIMSY`fihbYOD;67>EHFD899:;@JYkytjeb]ULD><CQ`fbTC70...-,.5DVeiaO>1*((((((((((((((((((()*,+*)(((((((((((((((((((((((((((((((*,..,)(((((((((((((),4BTiy}vkcbdd^SIEFLS]ce_TH<54:ENRQO5567;BPcv}ukc`_[RH@96:EQWSH;2-*****,1<KX^WH8-)(((((((((((()))(((((*,..,*)(((((((((((((((((((((((((((()*--,*((((((((((((((*0;L_oyysnnqvwp_MA=AIT^b^SD813<GQUVU3457<ESgz{urng`[ZYWQIA933:BFE=6/+)((()*.5@KROB4+((((((((((((()**)(((()+/10-*)((((((((((((((((((((((((((()+,+*)((((((((((((().7FXjtvtsw|{hRA:<DP]cbWG:23;DMRSS457;AIUfxtke`]YYXXWVRI>4/159962.*((((()+/7AJJ?2*(((((((((((((),,+)((((*-020-+))))))((((((((((((((((((((()***)(((((((((((((),5CTerussx}jTD<=ER_hh_O@648?FJLM36<BHNUaqvkb]]^`a`bdaVE6.,-0221.*((((((),1:FI?2*(((((((((((((*/1/+)((()*-011/-+*)*))(((((((((((((((((((())))((((((((((((((+2@Rcqvsps{|jVG@BKXdmnfXH<67;@CEG/5>HORTZfu}sjfhmqrrstoaL9.**+.12/+)((((((*-6CH?2+((((((((((((),264/*(((()*,/221/-,*))((((((((((((((()))))))(((((((((((((((*/;Maqyvqos||m]NGIS`lttm`QD<9;?BEG+0;HPROQZiuzzy{~wux~xfO<0+)*,032-)((((((),3?E?3+((((((((((((*/7<:4-*((((()+.13320-*)(((((((((()))**+++*)))(((((((((((((()-6G]p|xrqt|teWNNXfrxxrgZMC?@DHLO),5AJKGGP^komjmwyfQ@5/,+,044/+(((((((*0:A=3+)((((((((((),3<@?92,)((((()+-02320-*)(((((((()*+,-...,+*)(((((((((((((()-4BVk{}vsty~{n_TRYeqvuoh^TJEFLSY^(*/8@A=>HVcgc_cqyhVI?82.-0440+)(((((()-4:92+)(((((((((),3:ACB=71,)((((()*+./0/,*)((((((((),.0220.,+))((((((((((((()+1<Latxroptz{pcYUYailieb]VNIKR]gn(),27769CR^a]Y^m~|obXOE;3//11.*((((((((*/340+)((((((()*.5?FIGC>:61-*(((((()*+++*))((((((((*,03431.,*))(((((((((((((*-4?N`q}vlebeku~vmd]XY]_^ZXWWSOLNVbpy)+-1224:FS]^YTYi{{skbTF8/-..+)(((((((()+./.+)(((((()+/8COVUOGA=:61-*)((((((()))((((((((((*,/2320.+*)((((((((((((((*,1:FTdr}~qcXTU]hu}|tkd_[XVTPLKMOONNQXdr{-167659CP[`]UOR`r~{q`L:/++*)(((((((((()*,,+)((((((*.6CQ^ed[PHB?;61-+)((((((((((((((((((()+-011/-*)((((((((((((((()*,09DRbr|{n]PIJR_nxysle`ZSMGC@@CFHKNRYdpx4;BB?=CQ_gf]QIJTcq|ubM:.*))(((((((((((()+,+)((((()+0:IYgpqkaVMGB;61/,*)((((((((((((((((()*,.//-+)(((((((((((((((((()*.6BSdtxn]LDDLZhrtqjd[RH@;768;>@EJPWbmt9BJLHFN]imfZLCBHTbq~~p]I7-))((((((((((((()*,,*((((()+1<L]lv|{tgZQIA9531.,*)(((((((((((((((()*,,,*)((((((((((((((((((((()-6EWjtn]LCBIVbjkhbZPF=61./1479>DJR]ho:CMPNNVclj`RF=;?IWi{wfTC5-*(((((((((((((((*,,+)(((()+3ASes}rbVLC;64430,*(((((((((((((((())***)((((((((((((((((((((((().:L`mk]LB@GR]b`[TLC:3.+**-/137;@FP]d7ALQRT^hkcVH=65:ETh{}~~zn]M@5.+)((((((((((((((*,-+)((((),6G]p}saSHA;64332/+)((((((((((((((((())((((((((((((((((((((((((((+3CXggZMC@DNWXTMF>70,*)()*,-.1359AKS3=HQU[elj]L?623:FWmvmihjljaUJ@71,)(((((((((((((()+,+)((((),8Lcv{jXJA<963211.+)((((((((((((((((((((((((((((((((((((((((((((()/=QabYLC>@HNNHB;5/+)((((())*,-./5<B3;GQZclpiXG:204<J]qyj]SOPSTQLGB;5/+(((((((((((((()+,+)(((((,7J`s{m]LA<98741/.,*)((((((((((((((((((((((((((((((((((((((((((((()-:LZ]UJ@;:?CC>94/+)(((((((()))*+/496>JVblsshWF:327@M^swk]NC=<>@AABB?:3-)((((((((((((()*+*)(((((*2BUix}xl]NB<:::740-+*)((((((((((((((((((((((((((((((((((((((((((((((),7GSVPF=7468862.+)((((((((((((()-25=FS`mvythYJ@97:AM]qtfYL@7201247;@A>70+)((((((((((((()))(((((()-7GYhnh]PE>;:;951-+))(((((((((((((((((((((((((((((((((((((((((((((((),6BLOJB:40////-+)((((((((((((((),02KTanx~}ui]RIB>=@IXky|teUF;3.+**+,/4:??;4.*(((((((((((((()(((((((().8FSZXRJD>:973/,*)(((((((((((((((((((((((((((((((((((((((((((((((((),5?FIFA:4.+***))((((((((())))(()*-0^gr|ukaYRKD@?EP_ijbUE8/+)((())+.3:>=92-)(((((((((((((((((((((((*.7AJNNKF?:51-*)((((((((((((((((((((((((((((((((((((((((((((((((((().7?CEC@<6/*(((((((((())*+--.-,*)*.1tyypib[SKDADKSXVPE9/*((((((()+/6=@>81,)(((((((((((((((((((((((*/7AKQPJ@81,)(((((((((((((((((((((((((((((((((((((((((((((((((((()+2;ABA@?=70*((((((())*,/269<<:61,,05zuof]RLKMOPNHA90*((((((((()-4<BC>6/+)(((((((((((((((((((((()+2>KUUL?5-*(((((((((((((((((((())))(((((((((((((((((((((((((((((*.7@DC?=<;60*((((()*,.27=DKPSTQI?5138|qd]Z^a_YPE;3,)(((((((((),3<DGD<3-+*)(((((((((((((((((((((*0<KUSH;1+)((((((((((((((((((()*++*)(((((((((((((((((((((((((()*-3>GJE?;873.*)))))*-17?HS^fknni^O@657ynjmsvtk]L=2,)(((((((((),3<EJH@720.-+)((((((((((((((((((().9GNJ?4-)(((((((((((((((((((()+-.-*)((((((((((((((((((((((()*+-1:DMNIB;752.,*+++,.28@LYht|ym[I;43}yy~{nZG8.*((((((((()+2<GMJC=<<;73.+)((((((((((((((((()-6@D>5.*(((((((((((((((((((((*,/0.,)(((((((((((((((((((((()+-.16?HNNKE@:74200001259?HUeu{o^L=3.zxusv}|kUB4,)((((((((),3?JOKEDINOKD<4.*)((((((((((((((((+2893.*)((((((((((((((((((((()+./.,*((((((((((((((((((((()*-/149@FJLKIFA=;::999:;?CHP^n}yqgYJ=2+jlmlmpuy|xbL;/*((((((((*.7DNQMIMWaebZPD91,*)(((((((((((((()-00,*)(((((((((((((((((((((()*+,,+)((((((((((((((((((((((*+-026:?CGKLLHEEGHGEEFIKNS[gwtiaYPE:0*bhmnjfegmw}hP=1*((((((()+2=JRTPPVamvvodVF91-+*))(((((((((((()**)((((((((((((((((((((((((())**))(((((((((((((((((((((())*+-/27<CJNOONQVWURQSVWWZan}}n_UNG?7/*dltumbYY`o~{dL9.)((((((().7DOWXWY^fq{~zpaO?610.,*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*+-06?GNQSW]ab_ZX[_^ZY_l{p`TKC<4.*lsyxo`SQYj{t]D4,)(((((((*0<IU]acdfhntwtl_PB:8862-*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,2:CKQV[add_YX]_]WSWdtvh[PE;3-*suvrhZNLUgx~xjS>1*((((((((+2>LYcjopmighgc^WNEACFD<3-*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*.5=FMT[``]VPOSWUNJO]kx~wk_SG<2,)vqkd[PGGSeu|xuwxuqmi^K9.)(((((((),3>LZfovxrib]ZVTRPMNSXUI;0+((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),2:AIRZ^[SJCBFJHCBIUbkpqpkd[QG;1+)tk_VNFADQcqsnjjic][ZSE6-)(((((((),3>KXcnx{vka[WTTWZ]_cgbSA3+)((((((((((((((((((((((((((((()))((((((((((((((((((((((((((((((((((((((((()+2;BIR[_ZNB:8;=;89BNW]][YWURNG<2+(pfYOG@=AM]gga]]XQKLNK?3+)(((((((),3=IS]htzvme`]YY`hmonldTB4+((((((((((((((((((((((((((((()*+*)(((((((((((((((((((((((((((((((((((((((((+4?HOW`c]O@6234203;DJLJGDDGKNKA4,)ibXOHB>@HQWWROMHA>@DB9/*((((((((),1:DKS`oxwqlje`_gszzsj]M=2+((((((((((((((((((((((((((((),//,)(((((((())(((((((((((((((((((((((((((((((,5DQZahjcTD710/-+.4;?>;746;ENOE7,)`]YTNIDABDFEB@>:535871,)(((((((()+/6=CLZkvxutsngelx}seVF90*((((((((((((((((((((((((((((+0661+)((())*+++)((((((((((((((((((((((((((((((,7HYemrrj[J<41.+)+/4751.,-3>JOG9-)UUVUSOJD?<;97641-+-..+)((((((((((*-16<FVgruuvvslinx~tfVF90+)(((((((((((((((((((((((((().6?@90*)*+-/122/+)((((((((((((((((((((((((((((),7I]kuyvn_OA951-**-243.+))-7CIE9.)MNOQQQNHA<:7420-*)))))((((((((((()*-06@Qblnmnppnlov~yn_O@60,*)((((((((((((((())(((((((*1<HKD91.049>A@<5.*(((((((((((((((((((((((((((()-8HZkvzwm_PD<95/+*.3651,))*0:BA9/*JIIKMOOLHDA=953/,)(((((((((((((((()*,1:IXab__bgkmpv~xl]PE;3.,+****))(((((())))((((((),3@OVQF><@EMTWRH;1+)(((((((((((((((((((((((((((*/9GXjvzvk^PE=95/++/69961+)),29;7/*LIGFHLPRQPMHC>:60+)(((((((((((((((()*-4?KSTPOS[dkov~yof]OB93100/.-+*)))))***)(((((()-5BQ[ZTOPUZ_ef_QA5-)((((((((((((((((((((((((((),3;GXkx{ui]OD<72-**/59:94.*(),031,)QLGEFKRX]][UOJE>5-)())))))(((((((((()*.5=DECCHR]elu|uhXI@=;:9630-+***+,+*)((((((*.6ANX]^_dhiijibVF8/*((((((((((((((((((((((((()+07?J[myyqdXMC;40+)),046750+)()+,,*)UNGDFLU_hjga[VPF:0+++,,++*)(((((((((()*.27:;?EOX`hs{m]QKJJHC=72/,+,,-+*(((((()+07?HQYbjqrnieb]TH;1+)((((((((((((((((((((((()*/5<DP`owsfYOHA:4/+)))+.1441,)((()))(SLFCGNYfpsohc]SG;2/0110..,*)(((((((((()*,/38@JRX^fszl_YYYWQH>71.,,,,*)((((((*-3:?CJTalssme_YTNE;2,)(((((((((((((((((((((((*-2:CMYgrshXKC@>:61-)((*,0353/*(((((((KFCCIS_ktuphaYOC94577520/.,*((((((((((((),08DPX[^er|pe__a_WK@71-+++*)(((((()+07>ABEMYdjjfa[SLF?81,)(((((((((((((((((((((((*/7BO[fpto_L?988863.*(),059;92,)((((((A??CLWcmrph`XPG?:9;=;72/..-*)((((((((((((*.7ES[]]cp}~uka]]][SG<4.+*)))(((((((*.4<CFEEIOVYZYWSLD=73.*)(((((((((((((((((((((((+1=L]hottkYF:533443/*)*08@EFB:0*((((((9:=DNYcjkg_XRLGC@ACB?93/-,+*(((((((((((((),4BQZ[[`lxtjaYTSSQI?6/+)(((((((((()+08BIMLKJJJJJJKIC<50-+)((((((((((((((((((((((((+2@QajnonfVF;642110-*)+3=HORND8.*(((((67;BMW`fgd_[YVSPMLLJE>71,*))((((((((((((((+2>LVYX]fouzwi^WPKIIF@70+)(((((((((((),3<GPVWVRKEBBBB@;5/+))(((((((((((((((((((((((((*0<LZaccd_UH@=:62/-+))+2=HQXXPC6.*((((88:ALWaimmmllkhc_]]XQG=5.*)((()))(((((((((*/:GRVWX]bfjpw{xm_TMHCA?<71+)(((((((((((()-5@LW_b`XMD@@AA>93-*)(((((((((((((((((((((((((()-4@LSVXZZTLGEB=72.+)(*08AKU[YOB7.*(((?==CN]jtz}~|wsrpi^PC91,)()*,-,*)((((((()-6BLSTRRRSUZagg_SJC><:961,)(((((((((((((*.6CP[cfaWKB?@CC@;4/+*)((((((((((((((((((((((((((*-5?GMPSTQLKKID>93-*)+/38AMY_[QC5,)((MHCGRcs~~ueSE;3.*)+0685/*((((((()+2;FLMJFCABDINPMF?965652.*((((((((((((((*/8FS]ab]RF?=?BB@;61.,*)((((((((((((((((((((((((((*.5>EIKKIGGJJHD?91++.124;HV`bZK;/)((]TJHQ`p{ubN@93/,,2<GKD8-)(((((((*.6=CC?:53346:<<95211330,)((((((((((((((*0;JW^^[TKB<;<>?=950.-,*)((((((((((((((((((((((((((*.5;@BB@>>@CDC@:2-.3654:HW``YL=1*((k^OFHR_int{~{y}}lVF=98533;JZ_TB2*(((((((),16984/,+++,./00/..022/+)((((((((((((()+2@R^b^WOGA=;;;;962/-..,*)((((((((((((((((((((((((()*.27:;:7558<=<71-06976=LY^[RG=3-)(tfSD=@GNV`jpmhgnwyo]LCBDFD@?ETej^I6,((((((((*,/0.,*)((())**+++-010.*)((((((((((((()-6G[hic[RIC@><:7520./120-*)((((((((((((((((((((((((()*-135651/16984.,/4656?MXZSIA;61,)viVC624:CP]b]VTZce]QIJRY]YQKNZhk_K8-)((((((()*++*)((((((((())+.120-*((((((((((((((*/;NdrtneZPJFC@:5200037740,*(((((((((((((((((((((((((()+,.1330-.4::4-*+.//2:GPQJA:874/+rgUB4..3;GTYSIDHNQOLP[hqrmbYY`geXF6-)((((((((())(((((((((((()+/230-*((((((((((((()+2?Sjy}yocYQLGB<621248;:62.+)(((((((((((((((((((((((((()*+-/1/-/6<<5-))***,2;AC?84332/,f]PA7457;BJNI@;=CHLS`o{{phgjjbRA5-*(((((((((((((((((((((((),0552-*((((((((((((()-4AThw~}ti`XQKD?:7679;;851/,*)((((((((((((((((((((((((((()*+--,/7=<4,)((((),04652/...,+ZSJEDFGEA>?A?;9=DMVbq~}xxxtgUD81-*(((((((((((((((((((((()-1551,)(((((((((((((*.6AO^kuwskd]WOIC@=;::9731//-+)((((((((((((((((((((((((((((())*+/7=;2+(((((()*,..-,+****RNMRZ`aYK>89=?AFO[gtsbRF>5.*(((((((((((((((((((((),022.+)(((((((((((((*.4<FPZcjlid_ZSLGDA>;841.,,--,*)(((((((((((((((((((((((((((((((*.5:70*(((((((())****)()*QSYeryxmYD9:CLPT]kxth]QC6-)(((((((((((((((((((()+-.-+)((((((((((((((),05<BHPX_a`]XRLGD@<73/,*)*+,,+)((((((((((((((((((((((((((((((()+/31-)((((((((((())((()*X_kxycK=?LX_dmy{rdRB5,)(((((((((((((((((((()***)(((((((((((((((()+.27;AHOUVUQLFA>:61.+)(()**+*)(((((((((((((((((((((((((((((((()*,+*((((((((((((((((())fp{}hPCERakrz}n]M?3,)((((((((((((((((((((((((((((((((((((((((()*,/37<AFIJHD?:630-*)((((())))(((((((((((((((((((((((((((((((((())((((((((((((((((((((t}{gTLOZhu~}n^TK?3+)(((((((((((((((((((((((((((((((((((((((((()*-047:=??=951.+*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((}yh]]ais~}tf[YWL=1*((((((((((((((((((((((((((((((((((((((((((()*,./2478751-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((({plpuzysne[X]aXG7,)(((((((((((((((((((((((((((((((((((((((((((()*+-/1332/+)((((((((((((((((((((((((((((((((((((((((())))((((((((((((((((((((((((||ti`WRWcg]J8,)(((((((((((((((((((((((((((((((((((((((((((((()*+-.00-+)(((((((((((((((((((((((((((((((((((()))))***)(()***)(((((((((((((((((whZPP[ggXD3+((((((((((((((((((((((((((((((((((((((((((((((((()*+,--*)(((((((((((((((((((((((((((((((((()*++,-,,+*)()+./.+)((((((((((((((((~o]QS`haN;.)((((((((((((((((((((((((((((((((((((((((((((((((((()*++*)(((((((((((((((((((((((((()*)(((((),.1442/,*)(*.363-*((((((((((((((((ucVWadXD3+(((((((((((((((((((((((((((((((((((((((((((((((((((((()**)(((((((((((((((((((((((()*,-,)((()+.38==93-*()+0686/*((((((((((((((((vfYY^[L:.)((((((((((((((((((((((((((((((((((((((((((((((((((((((())((((((((((((((((((((())))*-01.*((()+/6>DD?6/*)(*.353.*(((((((((((((((({pbYWWPA2+((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())*+-/22/*((()+08BJKD;2,)()+.0/,)((((((((((((((((}rf[USPE7-)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())+.121-*((()+1;GQRLB7.)(()*,+*(((((((((((((((((yi]RNLF<1*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+.120,)(((),3>KWZTI;0*)()+,,+)((((((((())))(((xfUJEB=4,)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),/0/,)(((),3>LW]YNA5.++-0330,)((((((()*+++)((yw{~{z}{hSD=95/*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*,./-+)(()-5?JT[[UK?73138;<70*(((((((*,//.+)(xnip|}vpnpx~lTB851,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-/0.+)().6@JSZ^^YOF>:9<?>81+)))))()*.120,)(ztsrlc`iyzqjfemznUB840+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),022/+)*.7AKT[aed]QG?;::73.**,./-+*,/22/+)(wmfb]Y]jz|sjb^dr~}lVE;60+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),0563.**.6?IRZ`dc]QE<631/-++-28:720122/,)(({pcXQS^p{qf]]huuhVI@81+(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),28:70,+.4<ENVZZVOE;3/,+**+-18@DA<8761,)(((pwyiXNRcw|pc[^fh`VMD:0+((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()-4;=93/.04:BJOOKE>70,*)(()+-07@FGDB?91+)(((^k{q]MQd{|m_XYZXURH;0*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*.5;=:533579>CEB=72.+)((((()*,18?EIJG>3+((((Qbwv^LL`xwfYSSTWUK<0*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+06;<979;<;::;:61.--,*)(((((()+/6?JQOE8.)(((JZn}t]HGYr~o`XVWZYM</*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*-39<;:<AEFC>:62.+*,//-*((((((()*/:ITVM?3,*)(EO`qwnWDASlxmea`_ZM;/*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))))(((((((((),3;@A?>CLTUQH?6.*)),/1/+)(((((((),6EUZTH=5/,+BFP_hbO>>Pj~xrmgbZK9.)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+---+*)((((((),2;FMMIFLXdhcWG9.)((*-.-*)((((((((*2AR]]UME=86?>COXTE:>Qj~~{vph_UF6-)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),045640-+*)))*,08DR]^WQUaowsdO</)(()*++)((((((((()/<N^efb]TMI869BJG=8BXq}xusqkbXM@3+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+07>BCB>940-,,-05>L]kme[Xap{yjR<.)(((())))**))((((),8K_nuvsld_/.17<:6:Kdz~{~{rkiie]QF;0*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),3=GNQQOKE>73247<DSesvm_Y]juugP:-)(((()+,-//.-+*)((+5F]o{|tm0001102>Un|ohnz|odcecZNC8/*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+2>KUZ]]^[RG@?ACELZkwxoc[]ckk^I6,(((((*-14799740-*)+2@Tgwwo@>92-+0?Woo]TZk|xi^^ef]QE9/*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*0;IT[_fmngZQOSSQS^nyyrjdabc_SA2*(((((+/4:?DFFD?82.-2<K]n{}skYUJ;/+.:Nctu`MEL`vqaWZdibWJ>2+((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*.8DOV]htzwla_b`YU]lxzxtoic]TH:.)(((((*/6>EKQTTPH?757?JZlz|slqiYE6.-3@Qcs}wfQ@;F]u{jYPUahe]QD6-)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()-5@IPYer|}vlhif]SUantvvslbWLA5,)(((((*/8@GMSX[ZSJA>@FQ`r{vtbN@9304>N_mndSA65C]v|jXNPZbc_XK<0*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((().6>FMVaku{yqkjg]OLR]ejlje]SH=4-*)((((*08@EIMPSTQJDBFMYizxfWPKA602=KVWM?4.2B]wq_RMQW]^]QA3+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*/7?DKS[cluvohebYMEFLTY[ZWSNF<40-*)(((*07<>@@ABCB>;=CM[nzled_SB504;AA:1,+2D^wyj[PKMSYZRD6-*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+19>BHOV]eoqka[XRI@=AHMMKIIGB:421-*(((*.2444433320029FWl~wuwrbM=65652.*),6Jbw|qbSIFJQTOD80+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-39=?CJQXblng]RLHC<8:AEDBAAA=7222/+)(()*,,,+++*****+1>Qi{|vq|lWHB@<5-*)+2AUiw|zwtmaTGACJMJA82-+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,059;;>ENXcmnfXLD?:524:>?>==<93000.*((((()))(((((((().:Neuzvlb[udXUSL>1**/=PdsyvnheaZPF??DHF@82/,*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+.27<=;9:@KWckkaSG>83/-.39<<<:851.--+)(((((((((((((((()-:M_jlf[OG~tmli_L9-,5G^q{{qcYUTQLE><AFE?83/-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*.4;AEE?97<EQ]b`WJ?83.+)*.49<<840.--,*)(((((((((((((((()-9IUZYSKA9{nW?0-7Kbt|xk[OJIIHD=:>DE?82/-,*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()-3;CKOMF=89?GNRPH?61-+)()+/6::5/,,./.,)(((((((((((((((()-7BHHEB=83t]C1-5H]nupcUICABC@:7;AC?82/.-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*.5>GNSRLD>;;=?@>93.+*)(((),1550+**-00.+)((((((((((((((((+18;964321t]D2,1ASbgbXMD=::;9427=@=830/.,*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*/5<DKPQNJD?:6320.,*)((((((),/.,)(),/0/,*)(((((((((((((((),/0.,,,..s^H6-.7FQUQKE>84320./4;>=9531.,*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*-27<AGLLJF@92.+*))((((((((()**)(()*,..,+*)((((((((((((((()**))))*+taN>2-/7=@@?=93/.-++/5:=>=;84/+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+.148?FHFB=82-+***))(((((((((((((()**+***)(((((((((((((((((((((())wfUG:0,-/13675/++**,17;=@DEB;4-*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+,.18@B?;8630--..-+)(((((((((((((((()))))((((((((((((((((((((((((zj[PE90+**+/10,)))*.5:;=BHMKD;2-**)))(((((((((((((((((((((((((((((((((((((((((((((((((((((((()*+-38:744420..010.+)(((((((((((((((((((((((((((((((((((((((((((({utx~}l]UOE:1+))*,,*((),3:=;;@HOPLD91-,,+*))(((((((((((((((((((((((((((((((((((((((((((((((((((((((()+.01/./0/.,-.//.+)((((((((((((((((((((((((((((((((((((((((((((yrjfhp|}k]VUQF:/*))))(((*/8@@;9<CJNNH?5/..-,+*)((((((((((((((((((((((((((((((((((((((((((((())((((((((()*++**+++***++,+*)((((((((((((((((((((((((((((((((((((((((((((lf_[ZbqyfWRTTMA5.*)(((((+3>EB;67<AFIG@71..//.,*((((((((((((((((((((((((((((((((((((((((((()*+++)((((((((()((()))((())))))((((((((((((((((((((((((((((((((((((((((((((]YTPOVfytaQKMNKC:4.*(((((,5@FB93248<@A>70--.//-*)((((((((((((((((((((((((((((((((((((((((()*-010-*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((OLHEFM^s}o^OGEEB?<83-)((((,5@D?61//147984/,,-./-*)((((((((((((((((((((((((((((((((((((())))*-38:83.*(((((((((((((((((())))(((((((((((((((((((((((((((((((((((((((((((((IE@<>HZn}xk]PHD@;99960+)(((+2;>93.,+,.011/-+*+,-,*((((((((((((((((((((((((((((((((((((()*+++-3;@A>81,)(((((((((((()*+,,,--,*)(((((((((((((((((((((((((((((((((((((((((((ID=89DWlyzsh]TNIA943674/*)((*/573.+*))+,,++**))***)((((((((((((((((((((((((((((((((((())+-./029AFFA:2-)((((((((((((*.25679950+)((((((((((((((((((((((((((((((((((((((((((KF>77BUituog^WSNE:1/4:;6/*((),12.+))()*+*))((((())((((((((((((((((((((((((((((((((((()+-/13457=DGFA91,)(((((((((((),4<BEFFFA80*((((((((((((((((((((((((((((()))((((((((((GD>76@Rdmmhb]VSOG:0.4=A=4,)()+..+)((*,./-*)(((((((((((((((((((((((((((((((((((((((()*,/259;:9:?DFD>6.*((((((((((((),5BLPONNJA6-)((((((((((((((((((((((((((()*+*)(((((((((>=933<M]db]YTOMKE9/-3>C@6.)()+-,*((*.5;;71,)((((((((((((((((((((((((((((((((((((())*,/37;?A?=>CFFA:1+)(((((((((((((+3@MRQNMKD:0*((((((((((((((((((((((((((()+,+)(((((((((441.0:JY]YQLGDCC?6-+0:?=5.)()*++)()-6DOQJ>3,)(((((((((((((((((((((((((((((((())))**,/26:?CDCBDHJG>4-)(((((((((((())*.9ELKGED@8/*((((((((((((((((((((((((((()*+*)(((((((((.-,+/:KX[TIA<99971+),3883-)(()*)((*1?TdjbR@2*(((((((((((((((((((((((((((())*+++,,,,-037;AEGFFIMMF:0*(((((((((((()**)+1;AA=:973-)(((((((((((((((((((((((((((()))((((((((((+*)+1=MZ]SF:4111/,)(*-020,)(((((((+3D]q{udN:-)((((((((((((((((((((((((()*,.012222100258=BGIHHLOMC6-)(((((((((((()+,*),15641/.,*((((((((((((((((((((((((((((((((((((((((((*)),4@NY[RD81..-+)((()+,,+)(((((((*3C[q~}nW@0)(((((((((((((((((((((((()*.39<<;::;;9778:?DHIHHJMI?3+((((((((((((()+-+))+..-+**)((((((((((((((((((((((((((((((((((((((((((()()-5?JSTMA71010-*(((())))((((((((*0>RftvjU?0)((((((((((((((((((((((((),2;EJHD@@BDB@>=>AFHHFEGHC:0*((((((((((((()+-,**,-,*)(((((((((((((((((((((((((((((())))(((((((((((((()-3:BHIE=635994.*(((((((((((((((),6EVce[J9-)((((((((((((((((((((((((),4@MUTMGDGIIHFDCEIJHEDED>6.*((((((((((((()+---/22.*(((((((((((((((((((((((((((((()*--+)((((((((((((()+04:>A?:66:@C>5,)(((((((((((((((*/9GRTK=1*((((((((((((((((((((((((()+2?O]_XOJILMMLJHJMLIFDDB<5.*((((((((((((()+-.0475/*((((((((((((((((((((((((((((((*.12/+))((((((((((((*-16;=<977<CGD:/*((((((((((((((()+2=GH?4,)((((((((((((((((((((((((((*0=O`gbWPMORSQNKKLJGC@?=94/+)((((((((((((*-012452-)((((((((((((((((((((((()))((()+05630.+)(((((((((((*-28>@?;87:?B@9/*(((((((((((((((()-5=>7.)((((((((((((((((((((((((((()-9K^heZSRTXXTNHECA=:75542/,)((((((((((()-37752/,*(((((((((((((((((((((()*--,+))),2688861+)((((((((()+07>DFC>8445761,)(((((((((((((((((*/340,))(((((((((((((((((((((((((((,5DT^]UPRWZXRH@:641/----.-,*)(((((((((),3<B@80+)(((((((((((((((((((((((*06851-,,.268;=<6.)((((((((()-4=EKKF?70---,+)(((((((((((((((((()*,-..-,*)(((((((((((((((((((((((((*0:ELLIIMSVSJ?60-+**))))*++*)(((((((((+1;GLH=2+)(((((((((((((((((((((((,4>C@:5100247;>=7/*((((((((().7AINLE<3-*)))(((((((((((((((((((((()+/464/+)((((((((((((((((((((((((),17;<<?FLNJA7/*)((((((())++)(((((((()-5BNRMB5-)(((((((((((((((((((((((,5@FE@;731126:><6.)((((((((()-6?GIG?6.*(((((((((((((((((((((((((()-4<@?7/*((((((((((((((((((((((((()+-/038?EFB;3,)((((((((()**)((((((((*/9EORLA7/*(((((((((((((((((((((((*08?A?<841125:=<6.)((((((((((+18=?<5/*)((((((((((((((((((((((((()+1:BHG?4,)((((((((((((((((((((((((())*+.28=>;72-)(((((((((()))((((((((*0:DKKE=5.*((((((((((((((((((((((()+/48:9621236:==7/*(((((((((()+/220-*)(((((((((((((((((((((((((().6?GLLE9.)(((((((((((((((((((((((((((()+.256530,)((((((((((()(((((((((*08?CB=60,)(((((((((((())*)(((((((()*-1452002469;:5.)((((((((((()*++*)((((((((((((((((((((((((((((*.7@FKMH=1+)((((((((((((((((((((((((((()*+,./..,*((((((((((((((((((((((*.38:950,)(((((((((((()*-.,*(((((((((*-01/.03467750+)((((((((((((((((((((((((((((((((((((((((((((()-39?EGD<4.*((((((((()(((((((((((((((((()))****))((((((((((((((()****)))+.1330,*(((((((((((()*/462-*)((((((()*,-,.157753/,)(((((((((((((((((((((((((((((((((((((((((((()+,,.15:=;62.*((((((()**)(((((((((((((((((((((((((((((((((((((((((),..-+***+-/0.*)((((((((((()*/5;=:40-,++++*)())*+.49<:50,)((((((((((((((((((((((((((((((((((((((((((((),021.,-010.-+)(((((()*,,*)((((((((((((((((((((((((((((((((((((((((),//-,++*)*-/-*((((((((((((*.4<ACB?<841121/,*)))+/6>A>6.*(((((((((((((((((((((((((((((((((((((((((((((+07;92-****)))(((((()*.0/+)(((((((((((((((((((((((((((((((((((((((()*,,+**+*)),.-+)((((((((((*-3:@DFGIHC<77:;:50,**,18AEA6-)((((((((((((((((((((((((((((((((((((((((((((*.6?DA:1+)(((((((((()+/340+)(((((((((((((((((((((((((((((((((((((((((()))()))((*,,*)((((((((()-3:?BCFJNOI?88=BEC<3.-.2:BF@5,)((((((((((((((((((((((((((((((((((((((((((().6AKOLC8/*(((((((((),17960+((()))(((((((((((((((((((((((((((((((((((((((((((((())*)((((((((((+1:@BABFLQPI>549BKNI>4004<DF?5-)((((((((((((((((((((((((((((((((((((((((((),5DS]`[PB5,)((((((((*09@?90*((()*)(((((((((((((((((((((((((((((((((((((((((((((((()(((((((((((,4<A?>@FMQOF:0-1;HQQH=537@HJD;3.+))((((((((((((((((((((((((((((((())((((((*1@Tgrtm^L;/)((((((((*1<CB9/*(()*+*)((((((((((((((()*++*)(((((((((((((((((((((((((())((((((((((,4;=97;CJMI@4,*,3?KROG?:=FPTOF>60,*(((((((+*)(((((((((((((()))))()++)(((((+6JbvxgR>0*((((((((*/8?>6.)(()**)((((((((((((((()*-00-*((((((((((((((((((((((((()*))(((((((((+277326=CD@7.*()-5BMRPICDMX]YPF=4.*(((((((1.+)((((((((((()*,-.-+*+--*(((()-:Qk~yhR>0*(((((((()+1550+)((())((((((((((((((((),033/+)(((((((((((((((((((((((()**)(((((((((*.22/.159:6/*(((*/:GRUPJIR]`[PD:1,)(((((((95.*(((((((((()+/4774/-./-*(((()-<Tm|{p`L:.)((((((((()+--+)(((((((((((((((((((((()+.10-*)**))(((((((((((((((((((()))(((((((((()+--++,.00.+)(((),5CQVSMMS[]VJ=3,)((((((((?:2,)(((((((((*/7>B@93000,)(((()-:Peppj`SD7.*))((((((((()))(((((((((((((((((((((((()*++*)+-.,*(((((((((((((((((((((())(((((((((())))))****)(((((+2@MRPLNSYXQE8.*(((((((((A=6.*((((((((*.5>FID<6541,)(((((+5ET][VNF=5/.-+*)(((((((())**))))(((((((((((((((((((())()+/1/,)((((((((((((((((((()*,,+)((((((((((((((((((((((((*0;EJIIMRTRMC8.*)((((((((?=91+((((((()-4<DJJE=:;:5-)((((().7AFFD@=:76773/+)(((((()+-.--,+**))(((((((((((((((((((()+.10-*(((((((((((((((((()+.231-)(((((((((((((((((((((((*.5<@BEJLJGD>7/+*)(((((((;;92,)(((((),3<DIKID??A@8/)((((((*-25788:=@DGGB:3-*(((()+/34320.-,+)(((((((((((((((((((((),..+)((((((((((((((((((),17971+((((((((((((((((((((()*+-26:=CGE?9752.,+*)((((((7761,)(((()+1:CJMLIECCC@7.)((((((()+.258=DLTZ[TJ@6-)(()+18<=:6310.+)((((((((((((((((((((((*++*)((((((((((((((((((),16982+)((((((((((((((((((((*,/146:?DEA7/-,+++++)((((((3320-*)((()-4>GMPNKHFDA;3,)(((((((()-37;@IT_gidZM?3,))+1:DIGB;763/+)((((((((((((((((((((((()))((((((((((((((((((((+/3640+((((((((((((((((((((),158;<?CGF?4,)))))*+)((((((00/0/,)(((),4=EKNNMLID=5.*(((((((((),27:?GS_hli`SE8/++1;HSXTJB=;81+(((((((((((((((((((((((((((((((((((((((((((((((*.120,)((((((((((((((((((()+/5;AEEEFHF=2+((((()))((((((.-.//-*((()+19@EHJKLIB91+)((((((((((*.248@JT]`_XL@6/,/8ET_c]QGB@;3+(((((((((((((((((((((((((((((((((((((((((((((((*.11.*)((((()))((((((((((()+06?HNMIEDA90*((((((((((((((++,-.,*((((*/5:>@CEFC=5.*((((((((((()*,.17=CGKJE=5/,-3>LZdg`SIDB<3+(((((((((((((((((((((((((((((((((((((((((((((((),00-*((((()*,,*)((((((((()*-3<ISRI@:72,)(((((((((((((())*++*)((((*.379:;==;72-)(((((((((((()*,/2556763/,**/8ES^fh`TIEC>5,)(((((((((((((((((((((((((((((((((((((((((((((()*,-,)((((()+./,*(((((((((()*.8FQRH:1-+)(((((((((((((((((()))))(((),1565566540,)((((((((((()*.13541.,,*)))+3AP^hmlcVLIHC9/*((((((((((((((((((((((((((((((((((((((((((((((()**))((((()+./-*(((((((((()*-6CORG8-)((((((((((((((((((((((()**)()+/34332221.*)((((((((((()-38;<:5/+)((().:J[isvsi[QOOJ>1*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+,+)((((((((((*.2:EPSJ:.)(((((((((((((((((((((((*,,)((),033321/.+)(((((((((((()-4:?A@;5.*(((*1=N^luxsi]USRK>1*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))(((((((((()-4;AHQRJ=0*((((((((((((((((((((((),.-*(()*-14530,*)((((((((((((()+07>BDB<4,)((*1<JWbhjgaYTRNE9.)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*/7=BFKKD:1*((((((((((((((((())))(),.,)((()+/452-*)(((((((((((((((),2:BGGA8.)((*.7AJPSTTROMJE;1+((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()-27;=?=83-*(((((((((((((((((+,,*))+,*)((((),01/+)(((((((((((((((((*.6>DD?7.)(()+18>A@@ABA@>81+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*,/1342.,*)(((((((((((((((((-..,*))))((((((*+,*)(((((((((((((((((()+05::60+)((()-2663245542.+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-/0-*)(((((((((((((((((((.//-*((((((((((())((((((((((((((((((((()*-..-+)(((((*-/.,+,,,++*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*.11-*((((((((((((((((((((11/+)(((((((((((((((((((((((((((((((((((())))((((((()*+*)()))(((((((((((((((((((((()++*)(((((((((((((((((((((((((((((((((((((((((((((((((((((()+/21-)((((((((((((((((((((63/*(((((((((((((((((((((((((((((((((((((((((((((((((()((((((((((((((((((((((((((()-22.*(((((((((((((((((((((((((((((((((((((((((((((((((((((((*-/.+)((((((((((((((((((((;6/*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((+29;4,)(((((((((((((((((((((((((((((((((((((((((((((((((((((()***)(((((((((((((((((((((",rivers:[{name:`낙동강`,half:4.4,line:[[53.3,13.4],[52.2,13.1],[50.8,12.8],[49.2,12.4],[47.5,12.2],[45.8,12.2],[44,12.3],[42.2,12.3],[40.5,12.2],[38.9,11.8],[37.3,11.1],[35.8,10.2],[34.3,9.1],[32.9,8],[31.6,6.9],[30.6,5.7],[30,4.5],[30,3.3],[30.4,2],[31.2,.8],[31.9,-.4],[32.4,-1.6],[32.3,-2.8],[31.8,-4],[30.8,-5.1],[29.5,-6.2],[28.2,-7.4],[27,-8.7],[26.1,-10.2],[25.5,-11.8],[25.2,-13.4],[25.2,-15.1],[25.3,-16.8],[25.7,-18.3],[26.3,-19.7],[27.1,-20.9],[28,-22.1],[28.8,-23.2],[29.3,-24.5],[29.3,-25.8],[28.9,-27],[28.4,-28.3],[27.9,-29.4],[27.8,-30.4],[28.2,-31.3],[29.2,-32],[30.5,-32.7],[31.9,-33.3],[33.2,-34],[34.1,-34.7],[34.6,-35.4],[34.7,-36.2],[34.8,-37],[34.9,-37.9],[35.4,-38.9],[36.2,-40.1],[37.4,-41.3],[38.7,-42.6],[40.1,-44],[41.4,-45.3],[42.7,-46.5],[43.6,-47.7],[44.2,-48.7],[44.2,-49.5],[43.8,-49.9],[43.1,-50.1],[42.3,-50.2],[41.6,-50.4],[41.3,-51],[41.3,-52.1],[41.6,-53.5],[42.1,-55.1],[42.6,-56.9],[43,-58.8],[43.4,-60.7],[43.5,-62.7],[43.5,-64.7],[43.4,-66.6],[43.1,-68.6],[42.8,-70.5],[42.3,-72.5],[41.8,-74.4],[41.2,-76.3],[40.7,-78.1],[40.1,-79.9],[39.6,-81.4],[39.3,-82.5],[39,-83.1],[39,-83.2],[39.1,-82.8],[39.2,-82.1]]},{name:`남강`,half:3.4,line:[[-56.6,-23.6],[-55.8,-23.7],[-54.9,-23.7],[-54.1,-23.4],[-53.7,-22.8],[-53.6,-21.8],[-53.9,-20.5],[-54.5,-19.1],[-55.1,-17.5],[-55.6,-15.9],[-56.1,-14.2],[-56.2,-12.4],[-56.1,-10.7],[-55.7,-9.2],[-55,-7.8],[-54.1,-6.5],[-53.3,-5.4],[-52.6,-4.4],[-51.8,-3.6],[-50.8,-2.9],[-49.7,-2.2],[-48.6,-1.5],[-47.5,-.6],[-46.7,.5],[-46.2,1.6],[-45.8,2.6],[-45.5,3.7],[-45.1,4.8],[-44.7,6],[-44.2,7.1],[-43.6,8.3],[-42.9,9.3],[-42.1,10.4],[-41.1,11.4],[-40.1,12.5],[-39.2,13.5],[-38.4,14.4],[-37.8,15.3],[-37.3,16.1],[-37.2,17],[-37.4,18.2],[-38,19.5],[-38.8,21.1],[-39.6,22.8],[-40.5,24.5],[-41.3,26.1],[-41.9,27.7],[-42.4,29],[-42.5,30],[-42.5,30.9],[-42.3,31.9],[-42.2,33],[-42.1,34.5],[-42,36.1],[-41.7,37.7],[-41.2,39.2],[-40.6,40.7],[-39.9,42.1],[-39.1,43.7],[-38.3,45.3],[-37.6,47.1],[-36.7,48.8],[-35.8,50.5],[-34.6,52.1],[-33.4,53.6],[-31.9,54.9],[-30.4,56],[-28.7,57],[-27,57.8],[-25.3,58.3],[-23.6,58.8],[-22,59.1],[-20.2,59.3],[-18.4,59.4],[-16.6,59.5],[-14.6,59.5],[-12.7,59.4],[-10.8,59.1],[-8.9,58.6],[-7.2,57.9],[-5.4,57],[-3.8,56],[-2.1,54.8],[-.5,53.7],[1,52.4],[2.3,51.1],[3.5,49.6],[4.4,48],[5.2,46.2],[5.8,44.4],[6.3,42.5],[6.8,40.6],[7.2,38.9],[7.6,37.5],[8,36.7],[8.3,36.6],[8.5,37.3],[8.7,38.6],[8.7,40.2],[8.5,42.1],[8.2,44],[7.7,45.9],[7.1,47.7],[6.5,49.3],[6.1,50.5],[5.9,51.3],[6.2,51.4],[6.8,50.9],[7.7,49.8],[8.6,48.4],[9.5,46.7],[10.1,44.9],[10.6,43],[10.9,41.1],[11.1,39.1],[11,37.1],[10.8,35.2],[10.5,33.2],[10.1,31.3],[9.5,29.4],[8.8,27.6],[8.2,25.9],[7.6,24.5],[7.4,23.4],[7.6,23],[8.2,23.1],[9.1,23.9],[10.2,25],[11.3,26.4],[12.3,28],[13.3,29.5],[14.2,30.8],[15.1,31.8],[15.7,32.1],[16,31.9],[16,31],[15.7,29.8],[15.3,28.6],[15,27.6],[15,27],[15.4,26.9],[16.1,27.2],[17,27.4],[17.7,27.3],[18.3,26.7],[18.6,25.7],[18.8,24.5],[18.9,23.1],[19,21.6],[19.3,20.2],[19.7,19],[20.5,18.2],[21.5,17.9],[22.8,18.1],[24.3,18.6],[25.7,19.1],[27.1,19.4],[28.3,19.3],[29.2,18.9],[30,18.2],[30.8,17.5],[31.8,16.7],[32.8,16],[33.7,15.2],[34.5,14.3],[35.2,13.4],[35.7,12.7]]},{name:`황강`,half:2.2,line:[[-40.3,-44.1],[-39.7,-43.3],[-39,-42.4],[-38.1,-41.4],[-37.3,-40.2],[-36.7,-38.9],[-36.3,-37.3],[-35.9,-35.7],[-35.4,-34],[-34.8,-32.4],[-34.1,-30.7],[-33.4,-29.1],[-32.5,-27.6],[-31.5,-26.3],[-30.3,-25.5],[-28.9,-25],[-27.4,-24.7],[-25.7,-24.5],[-24,-24.4],[-22.4,-24.2],[-21.2,-23.7],[-20.5,-22.8],[-20.2,-21.5],[-20.3,-20],[-20.4,-18.3],[-20.5,-16.7],[-20.9,-15.4],[-21.3,-14.2],[-21.7,-13.2],[-21.8,-12.1],[-21.3,-11.3],[-20.4,-10.9],[-19.1,-10.8],[-17.6,-10.8],[-16.1,-10.8],[-14.6,-10.6],[-13.1,-10.4],[-11.8,-10.4],[-10.5,-10.8],[-9.4,-11.7],[-8.2,-12.6],[-6.9,-13.4],[-5.5,-13.8],[-4.1,-14],[-2.7,-14.4],[-1.6,-15.1],[-.5,-15.9],[.6,-16.5],[1.7,-16.8],[2.8,-16.8],[3.9,-17],[4.8,-17.8],[5.6,-18.9],[6.2,-20.1],[7,-20.9],[7.8,-21.2],[8.8,-20.8],[9.9,-20],[10.8,-19.1],[11.6,-18.2],[12.3,-17.3],[13.3,-16.6],[14.5,-16],[16,-15.7],[17.6,-15.6],[19.2,-15.5],[20.8,-15.5],[22.3,-15.6],[23.5,-15.8]]},{name:`대가천`,half:1.7,line:[[-22.1,-60.8],[-22.2,-61.8],[-22.2,-63],[-21.9,-64.1],[-21.4,-65],[-20.8,-65.8],[-20.1,-66.3],[-19.4,-66.6],[-18.7,-66.6],[-18.1,-66.1],[-17.6,-65.3],[-17.1,-64.2],[-16.6,-62.8],[-16.1,-61.2],[-15.5,-59.4],[-14.9,-57.6],[-14.1,-55.8],[-13.3,-54],[-12.4,-52.2],[-11.4,-50.5],[-10.5,-48.8],[-9.5,-47.2],[-8.3,-45.6],[-7.1,-44.1],[-5.8,-42.6],[-4.4,-41.3],[-2.9,-40.1],[-1.3,-38.9],[.3,-37.9],[2.1,-37],[3.8,-36.2],[5.7,-35.5],[7.5,-35],[9.2,-34.6],[10.6,-34.4]]}],roads:[[[-19,80],[-18.8,76.9],[-18,74],[-17.1,71],[-16.2,68],[-14.8,65],[-14.1,62],[-14,59],[-14,56.2],[-14,54]],[[-19,80],[-18.8,76.9],[-18,74],[-17.1,71],[-16.1,68.1],[-13.9,65.9],[-11,65.1],[-8,65],[-5,64.9],[-2,64.3],[1,62.6],[4,60.1],[7,57.9],[10,57.1],[13,57.2],[16,58.5],[19,60.8],[21.5,63.3],[22.7,66],[22.8,69],[22,71.5],[21,73]],[[-14,54],[-14,57.1],[-14,60],[-13.5,62.8],[-11.8,64.5],[-9,65],[-6,65],[-3,64.6],[-0,63.3],[3,61],[6,58.4],[9,56.3],[11.7,53.9],[14.2,51],[16.5,48],[17.8,45],[18,42],[18.5,39],[20.1,36],[22,33],[22.5,30.2],[22,28]],[[21,73],[22.6,69.9],[22.9,67],[22.1,64.1],[19.9,61.6],[17.1,58.9],[14.8,56],[14,53],[15.2,50],[17.1,47],[17.9,44],[18.1,41],[18.9,38],[21.1,35.1],[24,32.9],[27,32.1],[30,31.9],[32.5,31.6],[34,31]],[[22,28],[23.7,30.6],[26.1,31.8],[29,32],[31.8,31.7],[34,31]],[[-14,54],[-17.1,53.1],[-20,52.3],[-23,51.2],[-25.9,49.5],[-28.5,47],[-30.5,44],[-31.6,41],[-32,38],[-32,35],[-32,32],[-32,29],[-32,26],[-31.9,23],[-31.4,20],[-31.3,17],[-31.3,14.2],[-31,12]],[[22,28],[22.5,31.1],[21.5,34],[19.5,37],[18.2,40],[18,43],[17.5,46],[15.8,49],[13.4,52],[10.9,54.8],[8,57],[5,59.2],[2,61.8],[-1,63.9],[-4,64.8],[-7,65],[-10,64.9],[-12.5,64.1],[-13.8,61.9],[-14,59],[-14.2,56.1],[-15.5,53.9],[-18,52.9],[-21,52],[-24,50.7],[-26.8,48.8],[-29.2,46],[-31,43],[-31.8,40],[-32,37],[-32,34],[-32,31],[-32,28],[-32,25],[-31.5,22.1],[-29.8,19.9],[-27,19.1],[-24,18.9],[-21,18.1],[-18,15.9],[-15.1,13],[-12.7,10],[-10.8,7.2],[-9,5]],[[-31,12],[-31.2,15.1],[-30.2,17.5],[-27.9,18.8],[-25,19],[-22,18.5],[-19,16.8],[-16,14],[-13.4,11],[-11.4,8.1],[-9,5]],[[-9,5],[-6.4,3.5],[-4.8,1],[-3.4,-2],[-2.1,-5],[-.8,-8],[.8,-11],[1.8,-14],[1.9,-17],[1.3,-19.5],[0,-21]],[[0,-21],[2.9,-23.2],[4.7,-25.9],[6.5,-28.3],[8.8,-29.8],[10.5,-31],[11,-32]],[[11,-32],[12.9,-31.9],[14.1,-34.1],[14.2,-37],[14,-40],[14,-42.9],[14,-46]],[[0,-21],[-3.1,-19.7],[-6,-18.4],[-9,-17.1],[-12,-15.8],[-15,-16],[-18,-17.6],[-21,-19.2],[-24,-20.7],[-27,-21.8],[-30,-22.6],[-33,-24],[-35.8,-25.7],[-37.7,-28.1],[-38.3,-30.8],[-38,-33]],[[11,-32],[8.8,-30],[6.5,-28.4],[4.7,-25.9],[2.8,-23.2],[-0,-21.2],[-3,-19.7],[-6,-18.4],[-9,-17.1],[-12,-15.8],[-14.9,-16],[-17.2,-18.1],[-18.1,-21],[-18.9,-23.9],[-20.9,-26.4],[-22.5,-29.1],[-23.1,-32],[-23.7,-35],[-24.5,-38],[-24.1,-41],[-22.4,-43.5],[-21,-45]],[[11,-32],[13.2,-31.1],[16,-31],[18.8,-30.1],[21,-27.9],[22.5,-25.1],[24.4,-22.4],[27,-19.9],[29.9,-17.9],[32.5,-17.9],[34.5,-20.1],[35.9,-23],[37.5,-26],[39.9,-28.5],[43,-30]],[[43,-30],[39.9,-28.5],[37.5,-26],[36.1,-23],[36.2,-20],[38.1,-17],[40.9,-14.1],[44,-11]],[[14,-46],[10.9,-47.1],[8,-48.1],[5,-49.3],[2.1,-50.9],[-.5,-53.2],[-2.5,-56],[-3.6,-59],[-4,-62],[-4.5,-65],[-6.2,-68],[-9,-70.8],[-11.9,-72.5],[-15,-73]]],bridges:[{x:-14.02,z:59.49,a:.063,half:3.4,river:`남강`},{x:1.89,z:-16.76,a:.032,half:2.2,river:`황강`},{x:-20.34,z:-18.87,a:-1.632,half:2.2,river:`황강`},{x:26.68,z:-20.26,a:.987,half:4.4,river:`낙동강`}],place:{sacheon:[-18.7,80.1],goseong:[21.3,73.2],jeongam:[22,28],haman:[34.1,31.4],danseong:[-31,12],samga:[-9,5.3],hapcheon:[0,-21.4],geochang:[-37.7,-32.7],goryeong:[11.1,-31.7],haeinsa:[-21,-45],hyeonpung:[43,-30],changnyeong:[44.1,-11.3],dogyong:[-15,-73],jinju:[-14,38],seongju:[14,-62]}},hl={x0:-84,z0:-116,nx:169,nz:233,hill:"((((*-034441.-/1343236:>@ACGLKE@CKOJ>3,)((((((*-/0-*)((((((((((((*19<70/5?JUcuw]E::?CFNZfkha][]YOC930-+*,./-*),4<AFQdxt^J:.)()-8J^haO=326:=>BL^t((()*-145641.-02432126:=>>@DJJFCFNSOC6.)(((((()+--,*)))((((((((((*/584//6@LXfvs[H??CGJQ]glh_WUVSK@72/-,+*+,*)),4=BEN_r~lVC5,)(),7I^jeTA6248<>BNbx(()*,/357751.-0331//158:;;<AGIGDGOURH;0*((((((()*+****)((((((((((),120/27?JUbp{~ykZOJIIJMT^hlg]QLKIC;40/.-+))))()-5?DFM]mzv_J:/*))*-6G]jiZH:4369=DRh}(()+-046653/,,/21/,-035678:?DGECEKQRJ>3,)((((((()))*++)((((((())))*,-.27<?DKU`ilh`[YZWRNOT^gkeXKC@>:620//-+)(((()-7AGJOZit{~~jQ>2+)*-/06EXhj`QB856:>GXo}yyyv(()+-03432/,*+.0/,*+.12347<@CDB@AEKMH>4,)(((((((((*,-+)(((((()+++*)*+/7?B@>AHPVXWW]fli_UPR[dhaSE<97520///.+)(((().8DLORYdnv|u]D4,)),1338DVgmh]L?;=AFQdx|rlif(()*-/10/-+*)*-.-*)*,.0149?BCA?==?CFC;2+)((((((((),./,)((((()+-//.,+,1<EHC=<BINMMR_oyym^SQV^b[NA954310.//-+)((((*/:GRXY[bmx|hN9.)(),035:FXjtshWIFKQV`r}nb]Y(()*,..,+*)((),-,*)*,-/26<ACA><<=>>>;5.*(((((((()+.12.*((((()+.1331//4>HKF@=AHLLKQ_rxhYRTY[UI=743320.---+*))))*0<JYaddisoWA2*(()*-15=J]n{}tcTS]chq}~l]TR(()*,,+*)(((()+,,,,-./159>AA>;;>@@>94/+)((((((((),0441,)((()*,.2565226>FJGB?BGLMMR_qqaWTVVOD;53332/,+++**+++*+2>N_lqrt|v`H7-)(((),/5?M]o~}m^_jty~~kYRR(()*+*)((((((()+.144446:>@@=:89?EFB:2,)(((((((()*-2552-)((()*,.1465325;BFEB@AEJMNS^n|ug]XWTLA94211/-**)))*,-.--3ARdt}{hP<0*(((()+/5?L[m}uhhs~|hXSU((()))(((((((()-39==;:<?BB?:647@HLH>3,)((((((()*+.1440,)((()*+-/2320/27=AA@>?BGKNR[ht||tia]XSJ?830.-,*))))))+..--3@Pct}mWC4,)(((()+/5>JYj{{pnxxdVUY((((((((((((((*08@DCBACDC@<7315=HNLB6.*(((((())*+-/10.*(((())*+-./.-,.38<==<=?DHJNV`jqspjd_YRI?83/,+)))))))*+,,++/9HXiyyl[H9/*((((()+/6?L]m}wt{q^SUZ(((((((((((((),2;CGHGGGEA=940/29CKJB7/+)(((((())*+,--+)(((((())*+++**-158:;;<>@CEHOW_eijhea[SIA:50,*))+,,--,,+*))+1;GVgu|qeWI<2+)(((((),2;GUfv~z}}jWORX(((((((((((((*.4<DIKKKID=851.-/4<CD?70,*)(((((()))***)(((((((((())))*-158:;;;<<=?CIPUZ^bddb]ULC<72-*)*-/1221/,*)()+07BPaq}}vj]OE;3-)((((()+09FVfuvbPKQX(((((((((((()+18>EJMMLG@941/-,-16;=;72.+)(((((((((((((((((((((((((()+.38<>?=;988:?EJNQUZ`ddaZQH?82.+)+.246752/,*(()*.4?M^nwvmbUI@93.*((((()*.6BThw}kWIGPZ(((((((((((()-3:@FKMMIC=61/.---/269:950+)((((((((((((((((()))(((()*+-16=BED@:6457<BGJLPW_fihaXMB92.+)+/37:<:62/+)()*+.4>L]hh^QF=72.+)((())*-2;J`ut_MCCMY(((((((((((()-39?DIKIE?941......037;<92,)(((((((((((((())*+++*)((*-0249@FIHB:5448>DHKMRYclqqj_RE:2-*)+/5;ACA<83.*)*+++.4>M[^VI>72/,*))))**,/5?Pg|~{jVF>>FP((((((((((()*.27;@DEC?;630.....-.05:=:4.*)(((((((((((()+,./0/,)()+0567:?EHGA;767;AHMPSYajrwwpcUF:2-*),19CLOLG@91+)+--++.6CRYSG<50-+))**+,-.17CUl||~~yn]M@98=D(((((((((()*,/247:<==;731/--..,++.28;94/+)(((((((((()*+-02342.*(),27766:>AA>;98:>ELPTY_gotwuncTF;3.+*.6BP]_[RH>4,)+--,*,2>NWTI=50-+**+,,-/14;GZq~ywvtrnh^RE;4259)((((((())+-023235678740.,++,+*)*,157630,)((((((((()*+-/146640+)),15411369:::::<AIOSW]cioqqni^QE;4/,,1<L_mogZL?3,)*+,,++0;JVVK>61-+++,-./148?L`v~wsokga[TKA81./2+)((((()*+-034201223441-+*))*)))*,03431/,)(((((((((*+,-/146751,))+/0/-,.1358:<=?FNSVZ^cilljhcZNB:4/-.5CWkxzo^M=2+))+,,+,/8GTVL?61.-,,-./037<DQexysoke]UOG>5.+-0.+)(((()*+-0220..//010.+)((((())+-011/.,*)(((((((()*+,-.035762-*)*,-+*+-0358;>@ELRUWY]aegecb^UJ?83/-09J^p{|r`L;0+*+++++,.6DRTL?62/.../0125:@IUgzzwtk_SJC;2,*-12.*)(((())*,--,++,,---+)(((((()+,-//.,+*)(((((()))))*,-/135774/*))**))+/2568;>CIOSRRTX]__][]YQF<51..1<M_mwyq`L;0--.,+*++.5BPSK?7422111358;@ELYj|}ucSH@7.**-131-*((((((())))))******)((((()*+,,--,*)((((((()+,+***-/24678860+(()))),035556:@GMMJIKOTVVUTWWPE;40..2<KZgpsm^J:1/11/+**+-5BOSK@:898656:>CGIJOZm~z{{hWJ@5,))+.541,)((((((((((((()))))(((((()*+++***)((((((((*-0/,++.269;==<81+(((((),/1210028?CC@?BGLOOPRWYSG;30..19ESalpiYG811330,))*.6DQSKB?BDB><>EOWZWQPYk}wu{~m[OB5,)()*884/*(((((((((((((((())(((((())**)))(((((((((),043/--049>CEEB<3,)(((()*,--,++,05999:>DILNQV[]WI<40/.05>L]jogVC602440,))+/9HUUMFHOROHFJVdnpiZQTdu}{smr~n]OA4,)(((=;6/*((((((((((((((((((((((()))))(((((((((((()-26520/26<CJMMH@5-)((((()*+****+-0358<CINQUZ_bbYK>731013:EVfmgVC50242/+)),1=NYXNJPZ_[SQZixvcSQ[gmkfgs{jYK>4-*)((@;5.*(((((((((((((((((((((()))))((((((((((((()-26742137=DKNMH?5-)((())*++++,,-.048>FNVZ^bhlmh]OD<753237@M[dbUD60120,*)*.5CS]XOMT_eb]^iy|fSMRX[]_jytcSG>72/,*)@:3-)(((((((((((((((((((((())((((((((((((((((),15642236:@EFD@:2,)())*+,,-,,-./037>GQZafjqw{yqeXNF@:7667<CLTUNA5///-*)*,1;JX]WONU_fgfjvycNGILPU`qzm^RJFA=83.+<60+))))((((((((((((((((((((((((((((((((((((()+.232001358;;963/+)()*,,,--,,--/148@KW_dipyzoe^VLD>;::;;>AB?81-,,+*+-07BQ]]VOPV^dhkr}rZG@ADJTdxyoe]YXTNF=5051,)))*))(((((((((((((((((((((((((((((((((((()*,.//---./111/.-,*)()*+++++**++,/27>IT[_clv~wrnh]QHDB@<73221.+**+,-/26=HT][VRSW]aeir~|hRD?>@GTg|zuqpokcWI>6.,*)(())(((((((((((((((((((((((((((((((((((((()*,,+*****+++****)((()***))))))*+.2:CNUX]fqy~}||xoaUNKG?5.+**)))+-/257;AIRWWUUWZ]]_cjwr]NHGCBGTi~~ufTD:+**)((((((((((((((((((((((((((((((((((((((((((()))))(((())(((((((((()))((((((()*-3=GQX_is{{oaXSMC7.)(()*+.158:<=?DJNQTX[^^][]`ly|tcRMPQLGJWlpZF9..-+*)(((((((((((()))(((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*.6BO]hr|~sh^XRG:0*))+-0369;==;;=@EJQX_dda]XW_ikaQHKTWQKN]pw_G8:951-+)))***)(((()*+*)(((((((((((((((((((((((((((((((((((())))))***))((((((((((()+1=Napz~xoe]UOE:1,*+-0368:;;:878:=BKVajliaXSUZYPD?EORNKRbu|fL<MIC;50-+,-.-+)(((*-/.*)(((((((((((((((((((((((((((((((((())*++++,,+*)(((((((((((().9J^oy{rjbZQJE>6/,++-/134566555567;DRbovti]RPQND<9>EGFITgynUDd^TH?720122/,)(((+042-)((((((((((((((((((((((((((((((((())*+,,,---,*)((((((((((((),5DTblv~zrh^VOHA<83/,*))*++,-.//0123325>Mas~}q_RMKF>647:<>DSg{s]NyrfWJ@85442/+)(((+3992,)((((((((((((((((((((((((((((((((())*+++,,,+)((((((((((((((+2<FNV`krqkbXOGA<730.,*)(((((()))**+,.//03;J^tuaQJGA9201359BRi}~wtux|vcVsbRF>9640,*(((),5?A;1+)((((((((((((((((((((((((((((((((()))))***))((((((((((((((*/5:=BIQVUNF?:630-+*))((((((((((((())*+,-19EXn~xeTKE?70--028BTlylfegnxwiaveTIC>:3.*)((().9GLF9/*)(()))**))(((((((((((((((((((((((((((((((((((((((((((((((),01247;=<840.,+*))((((((((((((((((((())+.5@Ocv|l[OHA80-.039EYqvfZUW^iw}uq}qaSJFC<4-)((((*0=LUPA4-+))*+,,,+)((((((((((((((((((((((((((((((((((((((((((((((()+,,,,-.//-+*))((((((((((((((((((((((((()+08EVix}scUMD:2/158=H^vyeULJOYhw{vk]PIFB;2,)((((*0<LUQD80-+*+-...,*((((((((((((((((((((((((((((((((((((((((((((((()***))))**))((((((((((((((((((((((((((((()+1:H[lxvgXMD:226;?DOd{|iVICDJUdq|{wl]OFA<60,+)((().7DLJ@71/-,,-..-+)((((((((((((((((((((((((((((((((((((((((((((((())))(((((((((((((((((((((((((((((((((((((()+1<K^mrgVH?6128@GOZl|jXKB=>EP^n}taOC;730/-+)(()+1:@?9310/.--,,+*)(((((((((((((((((((((((((((((((((((((((((((((())))((((((((((((((((((((((((((((((((((((((((),3>N_haQB81/29CN[hwyj]RF<8:BObvydO@84210.+)(((*.48730/111/,+**)((((((((((((((((((((((((((((((((((((((((((((((()))(((((((((((((((((((((((((((((((((((((((((()-5APZWJ;1,,08DRcsyog]N@76:EXot_J<520/.,*((((*-243/-.0330,*)((((((((((((((((((((((((((((((((((((((((((((((((()(((((((((((((((((((((((((((((((((((((((((((((*/8BKKB5-*+08DTfx{uiVF=88?Odu}ueQ@50-,,+*)((()+/342.,-0441-*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),18>?90*),1:GVhzq^OF@:;ETdth^PA5.+*))))((((),16751..1552-*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*-2551,**-3=JZl|yhZQI?8;DRew~OI?5.*)(((((((((),28;950/2441,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))((((((((((((((((((((((((((((((((((((()+.0/,++,.4>L]m|tg]QD837BThsqkA>93-*)(()))(((()+07:9620132/+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*)((((((((((((((((((((((((((((((((((((((*,-,+,/015=IXhv~}pdXI;1/6EU][UAA?:3.+**++*)(((()-145421110-*((((((((((((((((((((((((((((((((((((((((((((((((((((((((()***(((((((((((((((((((((((((((((((((((((()+,++.3567<FSalsx{}obXL>2-/8DJIFKMMH?71.-..,*)(((()+-/11110.+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((*++*)((((((((((((((((((((((((((((((((((((()*+*+/59;<?GUcloqwwfYRK@4..5>DDAUZ]YPE<6210-+)((((()*,/121/,*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,,*)((((((((((((((((((((((((((((((((((((())**+/5;?BEN^nvvv{s_ROLD;56>GMKF^dihaVJ@940.+)(((((()+-010.+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+--+)(((((((((((((((((((((((((((((((((((((()))+/5;AFLVizt`UUUPGBEOXZSKjorpi`TI>72/,)(((((()*,/0/-*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+--+)(((((((((((((((((((((((((((((((((((((((()+05;BHP]oxg_cf_VRU^d`UJyzxqh^TJ@941.*)(((((()+-.-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*--,*)(((((((((((((((((((((((((((((((((((((((),17<BIR_qykipsk`[]bd^QGxl_TKD>963/+)(((((((*+,,*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,-,*)(((((((((((((((((((((((((((((((((((((((),17=DKS`q}qghrwoc[Y[[UKBwun`RG?;8642.+)((((((()****)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*+*)(((((((((((((((((((((((((((((((((((((((()+/5=DLUar|utz~xmaY^ioi]TOONJB;_^YOC:53220/,*)(((((((()**)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))(((((((((((((((((((((((((((((((((((((((((),29BJTaq}wmegpy{vneZPKOY_]TKGGFB:4EEB<50../.-,+))(((((((())*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+/5=EO]jsri_]amwwnaULD@BIOPMIIKJB7/332/,**,-,+*)))(((((()))**)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-17?HT^dc^Z]gt|{p_OE=9:?FKNQVZVH8-++**)()+,,+))(((((((())***)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,/4:AJRWZ]ajuvcPC;66:CLT]eh_L8,((((((),//-+)(((((((()*++*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,.16;BIR[epz|iTF<658AMXbii]G4+*))(((*.353/,*)(((((()+,,*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+-037=FScs~o]L@958?JU]`[N</*/.,*))*07;940-*)(((((),.,*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*+-04:FWl}ucSF=9;BLTXUL?3-,<940,*+08>=83/+)(((((),-,*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*+.2:FYnviZLCBGP[aaWG8004SMD;3.,/8?@<60,)((((()*+*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()((((((((((()*-18DUhyzrkaUMNXfqwq`I728@neXI<2-/9CGD<3-)(((((()))(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))))(((((((((((),06?L[kx}unllibZ]hxybG65?JxhTA3,/:HQOE:0+(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))))))(((((((((((()+.29BN[gqxxriehotqkjuw]A35BNpYB2+.9IUWNA5,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))***))((((((((((((((*,/3:CMV^figccit}{y~pT;04@KywmYC2++4BOTNC6-)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))((((((((((())))**+**))(((((((((((((()*,/4:AHOW^cgkr{{gK6-1;Cac_RA2+)-6@FE=3,)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))((((((((())))*++++*)(((((((((((((((()*,/38=FSaltz~{oZB1,/8?FJKF<1*()-27850+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))((((((())))))*+,,,+))((((((((((((((((()*+-17DWl{~xtrm`L9.,3<D36:94-)(()+.00.+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))))*++,,+*)(((((((((((((((((((()*-4CZr{rkge_RA3.1;GP+,./-*)((()*+-.,*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))))**++,+*))((((((((((((((((((((()+1?Ul|tia]ZTH;33:DPY())*)((((((()+,,*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()((()))***+++++*))(((((((((((((((((((((()-8J_p}ti`YTMB87<DLU]((((((((((((()**)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))))))))**+++++**))(((((((((((((((((((((((*1>Oap}}sh]RH=8<EMSZ`(((((((((((((())((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))))))(((((((())))))))**++,,++*))((((((((((((((((((((((((),3AQap|saOA88@LU[bh(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+,,*)))(((((((()))))))**+,,,,+*))((((((((((((((((((((((((((),4AP`o{xaI937BOX`iq((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+/10-*)(((()((((())***+++,--,+*))(((((((((((((((((((((((((((()-4@O^lv|{oW@206BLU^jt(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*.4850,)(((())(((())*++,----,+*))((((((((((((((((((((((((((((((),3?LYchfZF5--4>ELVcm((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),3:=:4.*((((((((())**+,-..-,+*))((((((((((((((((((((((((((((((((),2;FMPMC7-*,18>ENY`(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((().5<>;5.*(((((((()****+,---,+*))(((((((((((((((((((((((((((((((((()+/6;=;5.*)*/5<ENV[(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((().48962-)((((((()*++*)*++++**)((((((((((((((((((((((((((((((((((((((*,010-*(()-4=IU]`(()))))(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),/120-*)((((((()*+*)))))*)))(((((((((((((((((((((()*))(((((((((((((()*++)(((),3=KXbg()*,,,*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+,,+*)(((((((())))(((()))(((((((((((((((((((((())+,,*)((((((((((((((((((((()*/8DP]c)+.//.+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))(((((((((((((((((((((((((((((((((((((((((()*,/0.+))(((((((((((((((((((((),19CLR+/342.+)(((((())((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,0552-+*))((((((((((((((((((()+/5;?A.3773.*(((((()++*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,06;:40..-+)(((((((((((((((((()-4;?>;.2662-)(((((),/0/,*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,/6=A=734530-+)((((((((((((((((+1=HNKE+.00-*)(((((*.3540,)(((((((((((())((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*.4=EFA:8=@>841-*)(((((((((((((),7GW`^V)****)((((((*/4652-*)))((((((((())))((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+09DMMF>>ELKC=;70+)(((((((((((().<Ocpog((((((((((()+/5762.+++*)(((((((()**))((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-4?MVUKCDNWWOHFD=4-*(((((((((((*1@Uk{{t(((((((((((),28;:50---,*)(((((((()**)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),09GV_[PJNXa`XPOQLB80+)(((((((()-6G]rz(((((((((((*.6>CB;4/..-*)(((((((())**)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*.4?PahbXU]gli_VV[]UI=4.*)(((((),2>Qgz~(((((())(()+09DKI@6/,++)(((((((((())**)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*+/8FZmsmdeoxysf]Zbjg]PD8/*((()*-2:I^t((((()*))()+09DKI@4-*))(((((((((((()*+*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,1;Mexzuw~|ob^fruodWG8.*()*-29CTi|((((()))(((*-4=CA90+)(((((((((((((()*++*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,2?Tnyleiu~}viVA3,*),18@L]o~((((((((((()+.3751,)(((((((((((((((()*++)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),3B[uvnmwt^H80,+-3;DQ_nx}~|y((((((((((())*,--+)(((((((((((((((((()++*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))))((((((((((((((((((),4E_x~vrvt]I<4/+-2:CO]hortts((((((((((()(()))(((((((((((((((((((()***)((((((((((((((((((((((((((((((((())(((((((((((((((((((((((((())**))((((((((((((((((((),6Hax|vty|mXG=70++/4<HVbimqtv((((((((((((((((((((((((((((((((((((())**))((((((((((((((((((((((((((((()))*))((((((((((((((((((((((((())**))(((((((((((((((((().8JavyqqvugTF?91+)+/6BRamty|(((((((((((((((((((((((((((((((((((((()***))(((((((((((((((((((((((((()))***))((((((((((((((((((((((((()))))(((((((((((((((((((*0;L^pznilmcTHC=4,*,05@Qdt~(((((((((((((((((((((((((((((((((((((()****)((((((((((((((((((((((((())****))(((((((((((((((((((((((((((()((((((((((((((((((((),2>LYhxwjccd^SLHB8/,059APcu(((((((((((((((((((((((((((((((((((((()*++*))((((((((((((((((((()))))**++*))(((((((((((((((((((((((((((((((((((((((((((((((((()-4>IR`r|ti`[YUOLJE:0.3:?DN]m|((((((((((((((((((((((((((((((((((((((()++**))(((((((((((((((()*++++*++,,+)((((((((((((((((((((((((((((((((((((((((((((((((((().5=ELXk|{vmbXPKHGHD:0-3<DJQZer|((((((((((((((((((((((((((((((((((((((()*++**)((((((((((((((()*,.//.----,+)((((((((((((((((((((((((((((((((((((((((((((((((((()-3:@GRat|xrgZMEBBC@8/,0;GS]bfkry(((((((((((((((((((((((((((((((((((((((*,--,+*)((((((((((((((),/12211/.-,+))((((((((((((((((((((((((((((((((((((((((((((((((((),17>DLYj{{wtpi]PGCA?;4-*-8I]lrpllqw((((((((((((((((((((((((((((((((((((((),/110-*)((((((((((((()+.0232221/-,+**))(((((((((((()))))(((((((((((((((())((((((((((((()+/6=CISbu|voifec]SMJE>70+),7Ldx}vpps((((((((((((((((((((((((((((((((((((((*.25640,)((((((((((()*+-02221221.,++,-,*)((((((((((())**)((((((((((((((()**))((((((((((()+/5=CHP]oyslc[VUVTRSSMA6.*),8Mg|yus((((((((((((((((((((((((((((((((((((()*.36751,)(((((((((()*,-023310110-*)+-0/-*)((((((((((()**)((((((((((((((()+,+**)))((((((()*/5=DJQ]l|}wslbUKGFGLTYSD6-))-9Lcx~{((((((((((((((((((((((((((((((((((((((*-2553/,)(((((((((()+-/02320//0/,*)+.221.+)(((((((((())*)(((((((((((((((*,..-,+*))(((((()+/6>EMU_mz~|ztgVG>;<DPWQB3+)).8GYn~(((((((((((((((((((((((((((((((((((((()-1430-*)(((((((((()*,./00/.-.//.+*+.2552.*((((((((((()))(((((((((((((()*-0331.,+*)((((()+/5=FP[fpx{{{}~ykXF933;FMI=1*)*.7DTgx(((((((((((((((((((((((((((((((((((((()+021-*)(((((((((((()*+,--,+*,.00/,,.15861+)((((((((((((((((((((((((((()+/5;>:40-+*((((()*.5=HUcnturpptwthVD6/-2;CB;1+)+0;J[kx(((((((((((((((((((((((((((((((((((((((*-/.+)(((((((((((((()*++*)))*,/11/-.04882,)(((((((((((((((((((((((((()*.4=FIC:40-*)(((((*/6@M]ktvqicbdfe]O@4-*-5>C?5.+-4BVjx((((((((((((((((((((((((((((((((((((((()*,,*)((((((((((((((()**)((((*-011/.03662,)((((((((((((((((((((((((((*-3=IRSJ@82.+)(((()+1:GVeqvtlcZUSSRMD;2,)+3>FD:1.19Jbx(((((((((((((((((((((((((((((((((((((((()**)((((((((((((((((())((((()*-/11112440,)(((((((((((((((((((((((()*-3=IV][QF=5/+)(((()-5AQapxwof]VOIEB>94/*),4?FE=414;Le{(((((((((((((((((((((((((((((((((((((((((()(((((((((((((((((((((((((()*-03543320,)((((((((((((((((((((((()*-4=IV`d`VKA80+)(((().9HZky}xlb[UNE>951.+)+09AEC;425<J`u(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())),06:97420,)(((((((((((((((((((((()*.4>JW`ee_VLB91+)((((*/;K^p}{od]WPF=60,*)).8CHGA8226<FVhv})(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()***,17==9530-*(((((((((((((((((((())*.3=IVaghe^TJA80+)((((*/9I[m{ui_XQH?82,)(*2AORLB8126<BLYfr~*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))())+---.17<<9531/+)(((((((((((((((())))*,18AMYcjnldYOC8/*(((((*.7DUgx{obXPHB=5.)(+5FV[TH;3159>DM[k{+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*++++++-/123368864331-*((((((((((((((())****,06=FP[emplcXJ;0*((((()-4AQdvwj]RJE?8/*)+5FYb`TD71258=FUi|*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+-/000//15898886545651,)(((((((((((((())*))*+-04:AKVajmi`P>1*(((((*-5ARevwi[OG?6.*)+4F]kndQ?3025:CRgz)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+.24653126;===<:7678860+)((((((((((((())))))))*,.3:COZcfaR?1*(((()+08EUfuvfVH=3,)(+5H`u|t`I81038AObt{{z{((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*,157862259<>@@?;889;;70+)(((((((((((((((((((((()+.5?JT]]P>0*((((*.5?LYfr~|lZI;0*((,6Icy~mVB6116>JYgnnmn(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-1565201369<>>;879=@=5.*(((((((((((((((((((((((()-3=HRUL=0*((((+2=IT^fozxiWG9/*((,6IbzzfP>3/28@LW]^]]((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-021/--./24777547=B?7/*)(((((((((((((((((((((((()-5?JNH<0*((((,6DR]cfjrz~|uj]OB6-)((,5G`xu`J8/-16>GMNML(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,--,+**+,-.00003:><5.*((((((((((((((((((((((((((*09DJF;1*(((),7HXdhedgklhaXNE;3-)((+4D]tmU?2,,.39>@?>(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()**)))()))**+,,/475/+)(((((((((((((((((((((((((()-5?GE<1+((((,7I[hke^[YWSNHB;50,)((+3BWpt]F6.++-15788(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())*,/0.+)((((((((((((((((((((((((((((+0:CD;1+((((+6H[imf[SMJGC?:62/,*))+3AUlt^H:1-+-0358:(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*+*)(((((((((((((((((((((((((((((()-4<?91+((((+4DVdhcXOJGD@=952/.,*)+4CVl~pZG;3/.059<>@((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())(((((((((((((((((((((((((((((((()+/586/*((((*0<JV[XRNKJHEC@;742/+),7G[p~kVE;5116=DHII((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),032.*(((()-4=EIJJKNPRSRNG?:73-+.:Mdy~kUF=976<GQXWT(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*,/0.+)((()*.269=AGOX`ed^RG?:4.,1?TmlWIDC@=ALZdeb((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+-..,)(((()*+,/39BN]ltqgXJA;5/-3BXpmYNMNKDCL[ioo(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+--,*)(((((()*,1;I]oyugVH@;4/.5BWn|kZRTWSKEJWgrw(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*+++)(((((((((),3BUivsdRE=83//5BUlzk^XXZVOIKTbow((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())*))(((((((((().9L`ooaPA830.07DVm}tlc]XTPMOU^ho((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()(((((((((((((*3CWfi^M>4.-.3<HZo|seYQOPTX]ac((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((().<M[_WJ;1++08BN^r}n]QNRW]^]Z(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),6DOTOE9/*,3?KVctq^QOSZ_`]X((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((+3>GJG@6.*-7FS]hu}n]QOU]_`^]((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((+3=CDA;3,*/:JXajwueWONSWZ]^`(((()***)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()-5>BA<60+*0<KXakwyk]SMLLMNQW]((()+./.+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*/:BC?93-*+1<JV`jv|rfZQLHEBACIO(()+/352-*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),4@GG@81,*,2<HT^hqz|wodZQJE@;77;?**+-2784/+)((((((((((((((()))((((((((((((((((((((((((((((((((((((((((())))((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*0;FMLD:2,+.4<FPX_gpwyxwupf[PHB>94013./014774/*)((((((((((((((*++*)((((((((((((((((((((((((((((((((((((((())**)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((*.7BMSQI?5/-05;BIOSYbjosvxuk^QF@=93.,-24544552-*(((((((((((((()+./.,*)((((((((((((((()))((((((((((((((((((()*++)(((((((((((((((((((((((((((((((((((((((((((((((((((((((()-4@LTWTLC:3026:>BFJOW_gpx|{rcRE>;71,**3686432/,)((((((((((((((*-0220-+)((((((((((((()*++*((((((((((((((((()*+,+*((((((((((((((((((((((((((((((((((((((((((((((((((((((()+1;JV[ZUNG?62257:>BFKRZdpz}scQB:63.*))158741/-*)((((((((((((()*-03430.+)(((((((((((()+--,*(((((((((((((((()*,-,)(((((((((((((((((((((((((((((((((((((((((((((((((((((((),5CTac]UNIB932358<AFKRZepy{vk[J=62.+)((-14420-+)(((((((((((((()*,/12210-*((((((((((((),./.*)((((((((((((((()+,-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((*.9J^klcWNHA:53457:>DJRZclqoh]NA940,*)((*,/0/-,*)((((((((((((((()+,-./00.+)(((((((((()*,./.*)((((((((((((((()*,,+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((*0;Ncrtk]PG@:76789:=BIQX^bc`WLB;8630-+)(()*+++*)(((((((((((((((())***+,--*)((((((((()*+-..-*(((((((((((((((())*+*)((((((((((((((((((((((((((((((((((((((((((((()(((((((((*0<OdtxreVJA;9:;;<<>BHMQSUTPIA;9;<:862-)((()))(((((((((((((((())**))())**)(((((((((()*+-..,*((((((((((((((((())))((((((((((((((((((((((((((((((((((((((((((((())(((((((((*0<Nbqxvl_QF><<===>?CGIIHHGEA<9;AEEDB=3+((((((((((((((((((((()*++*)(((((((((()((((((()*+--,*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))((((((((*0;L^muvpfYLC?=====>BDECBBCB?<;@HNOONH:.((((((((((((((((((((()*++*)((((((((()*))((((())*+,,+*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*))(((((((*0<L[istqk`SHB@??>=>ADEDDFHHFCBFOUVUTM>1(((((((((((((((((((((()**))((((((((()++)(((()))))+,,*))))(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*+*)(((((((*0<L[hqsqldXMEBBBBAAEJMMOQTTRNKMSXXVSK>2(((((((((((((((((((((((()((((((((((()**)(((()*)()*,-,*)))(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+,+)(((((((*0<LZgoqnjdZOHEEGHGHOW[]_bcdb]VTWZYUNE:2((((((((((((((((((((((((((((((((((((()))(((()*)((*-/.,**)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+,+)(((((((*/9HVbkmid_WOJGGIKMQZelmorssph_XX[]VLA83(((((((((((((((((((((((((((((((((((((((((((())(()+/11/,+)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*,,+)((((((()-6BNZdhd^XRMJIIJLPVcpxz|~~{uj^VUX]XNA96((((((((((((((((((((((((((((((((((((((((((((((()*-2552/,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,,+)(((((((),3<FQ]c`YRMIHIJJLPYft|xm`TLKOUVNC:8(((((((((((((((((((((((((((((((((((((((((((((()*-27:962-*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+,,*)(((((((),18@KX`_XPIFFIKLNS[grz~xj]OE??CJNLC;7((((((((((((((((((((((((((((((((((((((((((((()+.28<=<93.*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+-,*)(((((((),05=HV_aZQHCCGLPTX^elrvzwjZK@9559AHIC:4(((((((((((((((((((((((((((((((((((((((((((()+.27;>><83-*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*+-,*(((((((()+.4<GU`b]SHA?CKT[_`behmpk]L?61//3;CFB82((((((((((((((((((((((((((((((((((((((((((()+.159;<<;72-*(((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*+,+)(((((((((*-2:FT^`ZQG?=AJV`ffdbcgicTD92.,,06>A=5/(((((((((((((((((((((((((((((((((((((((((()+.03578:;;72,)(((((((((((((())(((((((((((((((((((((((((((((((((((((((((()*++*)((((((((()+/7COXYTLD>=BLXdlnkgfhiaRB71.++-16861,((((((((((((((((((((((((((((((((((((((((((*-/012348;;81,)((((((((((((()**)(((((((((((((((((((((((((((((((((((((((())*++)((((((((((()-3>IQRMGA=?FP[hrwuqnnmcSB72.+**,/0/,*((((((((((((((((((((((((((((((((((((((((()*,.----059:71+)((((((((((((()+,+)((((((((((((((((((((((((((((((((((((((())*+*)((((((((((((*/9CJKHD?=BKVanx~|yvqeTC82.,*))***)((((((((((((((((((((((((((((((((((((((((((()++*))*-1574/+))((((((((((()*,--+)((((((((((((((((((((((((((((((((((((())*++*)(((((((((((()-4>DFDA>>DP]is||qaPB71.,+))((((((((((((((((((((((((((((((((((((((((((((((()))((()*.120-+*)((((((((((((*+--+)(((((((((((((((((((((((((((((((((((()))*+*)((((((((((((((+19?AA@>>ETdqyzjXH=4/,,,+*))***(((((((((((((((((((((((((((((((((((((((((((((((((),-.-,+*)(((((((((((()*,,+)((((((((((((((((((((((((((((((((()))))****)((((((((((((((*/5:===<=EUhws`M?60--.//.--...((((((((((((((((((((((((((((((((((((((((((((((((()*++****)((((((((((((()***)((((((((((((((((((((((((((((((()))))))***)((((((((((((((()-269::9:BRgzmWE92.-/366445664((((((((((((((((((((((((((((((((((((((((((((((((())))))))(((((((((((((((())((((((((((((((((((((((((((((()))))))))***))(((((((((((((((),0357767>Mav~lUC70-.4<@@>=?@=9(((((((((((((((((((((((((((((((((((((((((((((()))*))((((((((((((((((((((((((((((((((((((((((((((((((((()))))********)(((((((((((((((()+.135434:GZpqZF91.19DKKIJLIA:((((((((((((((((((((((((((((((((((((((((((((()*+,,,*)((((((((((((((((((((((((((((((((((((((((((((((()))))******++**))(((((((((((((((()+-/132128DTgxxcM>3/2=KTWXZYQD:((((((((((((((((((((((((((((((((((((((((((((()+,./.+)(((((((((((((((((((((((((((((((((((((((((((((()))))*****+,,,+*))((((((((((((((()*,-/121027AN^ltw{~lVC603?O]cfhdWF:((((((((((((((((((((((((((((((((((((((((((((()*,-.-+)((((((((((((((((((((((((((((((((((((((((((((((()))*****+,--,+*)((((((((((((((()*+-.0231026>IUailtr]I:25BUforogWE9(((((((((((((((((((((((((((((((((((((((((((((()*+++)(((((((((((((((((((((((((((((((((((((((((((((((()))))**+,--,+*))(((((((((((((()*+-./1453126<FPY_clyr`N>69H^qywnaQB8((((((((((((((((((((((((((((((((((((((((((((((())))((((((((((((((((((((((((((((((((((((((((((((((((((())))*+,,,+*)((((((((((((((())+-./03675237=FNTWZcq{ym_QD;?Phz~ufXK?8(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))((((((((((((((((((())*+,,+))((((((((((((((())*,././2675338@HMPPRYfone]SJCFXo~qaSH@:(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()**)((((((((((((((((((()*+,,*)((((((((((((())))*+,..-,/354238?FIIHJQ]dd]WUPKM]p~}qaTJB>((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*+++)(((((((((((((((((())++,+)((((((((((((())))**,-,**,022126<@BBBEKT[]VRRROOYivxqeYOGA((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+-.-+)(((((((((((((((((()*++*)(((((((((((((())))****)*,0232259<>>@CIQVVOJKLKJQ]ionh`WNG((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+.00-*)((((((((((((((((())**))(((((((((((((((((()))*+.1488768<?@@ACHNSQIB@AABGQ[dhhf`VN(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),0341-*)((((((((((((((((())))(((((((((((((((((((()*-269=??==?DGHFCBEKNKC:7669@IR[bhie[R(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*,05740,*(((((((((((((((((((((((((((((((((((((((((*-4;@CEFDBBFLPPKC??CFC<40/04;DNYbhie]S(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),/4762.+)(((((((((((((((((((((((((((((((((((((()*,2;DKMLIEBDKQTRJ@98:<94/-,,07AM[gkibZS(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())((((((((((()+.1553/,*)(((((((((((((((((((((((((((((((((((()+-18BLTVRKDADKQRME:31232/,++,/6AO`nqj`XS((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())(((((((((((),.1330-*)((((((((((((((((((((((((((((((((((()*.27>HT[]UJA>BIMKE<3-,-//--,,-07CSguwmaWR(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))((((((((()*,/121.+)(((((((((((((((((((((((((((((((((((),17=EOZ_]SG=:>EGC<4.**,.00////29DVk{}rdYQ(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))(((((((((()*,/11/,*)((((((((((((((((((((((((((((((((((*.4<CKU]^WL@87;@A<5/*))+/2321124:EVk{}uh[R((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))(((((((((((((((()*,/00-*)((((((((((((((((((((((((((((((((()+08@HPW[WNC9337;;60+)()+/3432247<ESerupfZP((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))((((((((((((((((()*,..-*)(((((((((((((((((((((((((((((((((*-2:CKRWWPE:3//3640,*(()+.1210149@HR^gif_TK(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()**)(((((((((((((((((()*+,+*)((((((((((((((((((((((((((((((((),/4;CKRVULA6.+,.0/-+*)*+-/00//15;CLU[^^]WNF))(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()**)((((((((((((((((((()))))((((((((((((((((()(((((((((((((()+.25:@GOUTL?4,))+,--,,,-03531..04;DOWZXVUQIB+*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*++*(((((((((((((((((((((((((((((((((((((((()))(((((((((((()+.0247<CLTTL>2+(()*-/00025:<:50/14:CMTUROOKE@,*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()***)(((((((((((((((((((((((((((((((((((((((()))((((((((((()*,/1235:AKRRH;0*(()*.233358>CC<51249@GLKHGGEA>**)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))((((((((((((((((((((((((((((((((((((((((((((((())((((())+-/0136;BJOMC7.)(()+/355458?HJC:4357<@BA>>@@?>)((((((((((((((((()(((((((((((((((((((((((((((((((((((((((((((())((((((((((((((((((((((((((((((((((((((((((((((((()))((())*+,.0149>CHJF=3,)(((*.244336>HMG=64579;;978<@CE((((((((((((((((()*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))))))**+-/38>CEED?70+)(((*.133213:EKG=6568886448?FLO((((((((((((((((()**)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))))*****,/4:AEDA=83.+)(((*.1221/06@GD<645775337?IQVW((((((((((((((((()++))(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()***)))+/3:ACA<73/-+)(()+/110/.-2;BA:42233238ALV[[Y((((((((((((((((()***)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))))()+-28=?<73/-,+)(()+/10.-++.6<=71---./4?MY__ZU**))(((((((((((((()***)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))))((((((((((((((((((((((((())((()*-058862/-,+*)(()+//.+*)),1672-*)*+.7EU_`[SM//-+)((((((((((((()***)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))))(((((((((((((((((((((((((((((()+-/2330.,+***)(()+..,*)((*-00-*(((*/9GU[YRKF763.*(((((((((((((()**)((((((((((((((((((((((((((((((((((((((((((((())((((((((((((((((((()))))((((((((((((((((((((((((((((()*+-.//.,+**)))((()*,,*)((((*++*((()+09ENQNIEC<<81+(((((((((((((()))(((((((((((((((((((((((((((((((((((((((((((((())((((((((((((((((((())))(((((((((((((((((((((((((((((()*++,,,+*))(((((((()**)()))(())((()*-28?DFFEDD<<81+((((((((((()((())(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())(((((((((((((((((((((((((((((()))*****)(((((((((((((())*+*)((((()+.37:;=@DHJK563.*(((((((((()*))(((((()))(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))))((((((((((((((()*,..-+)((()*.4;?><=AGNRT./.+)((((((((()*+*)((((((*++)(((((((((((((((((((((((((((((((((((((((((((((((((((())))(((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-/00/,*)))*-18AFD@@CJQVY***)(((((((((()*+*)((((()*,,*)(((((((((((((((((((((((((((((((((((((((((((((((((())))))(((((((((((((((((((((((((((((((((((((((((((((((((((((((((*-0221/-++,-/26<DJIEDFINSV((((((((((((((()))(((((()*,-+)(((((((((((((((((((((((((((((((((((((((((((((((((()))))(((((((((((((((((((((((((((((((((((((((((((((((((((((((((),/221/.--.159=>AGLLKKKJKNP(((((((((((((((((((((((((*+,+)(((((((((((((((((((((((((((((((((((((((((((((((((()))(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*-011/.../27?GKIHJNPQRROMNP()))(((((((((((((((((((())*+*)(((((((((((((((((((((((((((()))((((((((((((((((((())((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*,/////..05>ITXTNNRTVXYWUUW)*++)(((((((((((((((((()*++*)(((((((((((((((((((((((((((())*)((((((((((((((((((())((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),.//000/28CQ^c]TSWZ[^aa_`b-//.+)(((((((((((((((()+--,*)(((((((((((((((((((((((((()))***((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+./011113:GWfjbYX]abekmlln2442-*((((((((((((((()*.00.+)(((((((((((((((((((((((()*++++*)(((((((((((((((((((((((((((((((((()((((((((((((((((((((((((((((((((((((((((()))()*,-//00126>L^lph^]bgjow{{z{69:83-)((((((()*)(((()+/21.+)((((((((((((((())*)(((()*-//.,*)(((((((((((((((((((((((((((((((()*+*)((((((((((((((((((((((((((((((((((((((()**)))+,--./039CRdswpfbgnsy9=AA;2,)((((()*++)(((),032/+))((((((((((((((*++*)(((),0330-*(((((((((((((((((((((((((((((((()*-..+)((((((((((((((((((((((((((((((((()(((()*+*)))***+-05=JZm{{qknu|;BIJD8/*((((()+-,*)((),143/,**))((((((((((()*,,+)((()-1440,)(((((((((((((((((((((((((()))(((),/21-*((((((((((((((((((((()((((((((()***)(()+,+))((()*,08EUgw}wy~<ENQI<1*((((()+-.+)((),1540-,,+*(((((())))((*,-,+)((),021.+)(((((((((((((((((((((((((()))(((*-021-*(((((((((((((((((((()*))(((((((*+--+)()+,,*))(((),3?Qev<DMPI>2+((((()+-.,*((),0441/..,*)(((()*+,*)()+---+)()*-..,*((((((((((((((((((((((((((()))(((*-//-+)((((((((((((((((((()***)((((())+-00-*))*,,+**))))-6G^u}xwx9@GJF=3,)(((()+-/-+)()*.2320/.,*((((()+-.,*)*,.//-+))*+,+*)(((((((((((((((((((((((((((()((((*+,+*)(((((((((((((((((((()***)(((()*+-/231-*))+,,++***+/9Mg}unmo6:?BA<4,)(((()+./.,+))),0220.-+)((((()+./.,+,-/11/-++,,,+)(((((((((((((((((((((((((((((((((())))((((((((((((((((((((((()**)((()*,./2564/+))*+++++,,-1<Qjymdce468:;82,)((()*-/0//-+))+.010/-*)((((()*-/00//02331/../.-+)((((((((((((((((((((((((((((((((((((((((((((((((((((((()*))))*+*)(((),/0137961+)())**+,-.05?Qh||yqe]YZ322232.*((((*,/12210-*)),/111/+)((((((),/2344444421011/-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((()*++***+++)(((*-13457860+(((())*+.039CRdu~wroi_UQQ0/.-,,*)(((),/345542/+))*-1442-)((((())+/3577665543211/-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((()+,,,,---,*(()*.3676762-*(((((()+.27?IUamv~}tnibYPLL--,+*)(((((*.26888640,)(*-1574.*(((()**,/2578877655320.,*)((((((((((((((((((((((((((((((((((((((((()))))))(((((()*,-.///.,*(()+/599852/+)((((((),05<FR]ekqzxqj`TKGH+++*)((((()+/49;<:840,)()-2785/*((()*,,-/1468887665420.+)(((((((((((((((((((((((((((((((((((((((()*+,,,+**)(((((()+-/011/,*(()+06::73/,)((())**+/4;DNZfmps{}{wobSHBA*++*)((((()+/5:=><950-*)*-3895.*(()*+-./02357887544320.+)((((((((((((((((((((((((((((((((((((((()+/3531/-,+))(((()*+.010.,)(()+/37741-+)(()*,-./4<FPYbmvy{|wuvvqeVH=9*++*)(((()*-17<??=:62/,*+.4994.*))**+./023456775322220.,*(((((((((((((((((((((((((((((((((((()))+08@B?9520.,*)(((()*+-//-+)(((),/1220.+*)(),/235:FUagks}wojjlkdXH:2*++*)((((),/4:>@?=9630.+,06:83-**++*+,/1357777631//00/.,*)((((())(((((((((((((((((((((((((((())*-5BMPJA;852/,*)(((()*+-.-,*)((()+-/00/-+))*.379:AOcquuywld___]SE7.*+,+*)(((*-16<@A?<9631.+,17:72,*+,,**+-037998762/--...-+*)(((())))(((((((((((((((((((((((((((()+/9IVYQG@=:62.+)()))))+-..-+)(((()+-/00.,*)+06;=>EVl|}~{nbZVUSL@3+",rivers:[{name:`한강`,half:4.4,line:[[72.8,-27.3],[72.2,-27.1],[71.3,-27],[70.3,-27.3],[69,-27.8],[67.7,-28.6],[66.3,-29.6],[64.8,-30.7],[63.3,-31.9],[61.9,-33.1],[60.5,-34.5],[59.2,-35.8],[57.8,-37.2],[56.5,-38.4],[55.1,-39.5],[53.6,-40.2],[52,-40.5],[50.5,-40.4],[49.1,-39.9],[47.8,-39.1],[46.6,-38],[45.6,-36.7],[44.6,-35.5],[43.8,-34.5],[42.9,-33.8],[42.2,-33.6],[41.5,-33.7],[40.8,-34],[40,-34.3],[39.1,-34.3],[38.1,-33.9],[37,-33.1],[35.7,-32.1],[34.4,-30.9],[32.9,-29.6],[31.5,-28.3],[29.9,-27.1],[28.3,-26.1],[26.6,-25.2],[24.9,-24.5],[23.2,-24.1],[21.4,-24],[19.7,-24.2],[18.1,-24.5],[16.4,-24.9],[14.7,-25.2],[13,-25.3],[11.2,-25.4],[9.3,-25.4],[7.4,-25.3],[5.5,-25.3],[3.6,-25.2],[1.6,-25.1],[-.3,-24.9],[-2.3,-24.5],[-4.2,-24.1],[-6.1,-23.6],[-8,-23],[-9.9,-22.4],[-11.8,-21.8],[-13.7,-21.1],[-15.6,-20.5],[-17.5,-19.9],[-19.4,-19.4],[-21.3,-19],[-23.1,-18.8],[-24.9,-18.9],[-26.7,-19.2],[-28.5,-19.7],[-30.3,-20.5],[-32,-21.3],[-33.7,-22.3],[-35.4,-23.3],[-37.2,-24.3],[-38.9,-25.3],[-40.6,-26.3],[-42.3,-27.4],[-43.9,-28.4],[-45.5,-29.6],[-46.9,-30.8],[-48.2,-32.2],[-49.2,-33.7],[-50.1,-35.3],[-50.8,-37.1],[-51.4,-38.9],[-51.9,-40.8],[-52.3,-42.8],[-52.7,-44.7],[-52.9,-46.7],[-53,-48.6],[-52.9,-50.6],[-52.8,-52.5],[-52.4,-54.4],[-52,-56.3],[-51.6,-58.1],[-51.1,-59.9],[-50.6,-61.6],[-50,-63.3],[-49.3,-65],[-48.5,-66.7],[-47.6,-68.4],[-46.7,-70.1],[-45.6,-71.7],[-44.6,-73.4],[-43.7,-75],[-42.9,-76.7],[-42.4,-78.4],[-42.3,-80],[-42.6,-81.5],[-43.3,-82.9],[-44.3,-84],[-45.6,-84.8],[-47.1,-85.1],[-48.7,-85.1],[-50.3,-84.8],[-52,-84.3],[-53.5,-83.7],[-55,-83.3],[-56.4,-83],[-57.5,-82.9]]},{name:`안양천`,half:1.9,line:[[4,-.8],[3.1,-1.1],[1.9,-1.5],[.9,-1.9],[.1,-2.5],[-.3,-3.4],[-.5,-4.6],[-1,-5.9],[-1.9,-7.1],[-3,-8.2],[-4,-9.4],[-4.4,-10.7],[-4.2,-12.1],[-3.4,-13.5],[-2.4,-14.9],[-1.4,-16.4],[-.6,-17.9],[-.2,-19.5],[0,-21.1],[.2,-22.6],[.4,-23.9]]},{name:`황구지천`,half:1.8,line:[[4,14.9],[3.9,14.9],[3.7,15],[3.4,15.1],[3,15.2],[3.1,15.2],[3.7,15],[4.9,14.6],[6.5,14.2],[8.4,13.8],[10.4,13.5],[12.3,13.5],[14.3,13.5],[16.2,13.8],[18,14.3],[19.8,15],[21.4,15.8],[22.8,16.7],[23.8,17.4],[24,17.8],[23.5,17.7],[22.3,17.3],[20.6,16.8],[18.8,16.2],[16.9,15.8],[14.9,15.5],[13,15.4],[11,15.5],[9,15.8],[7.1,16.3],[5.2,16.9],[3.4,17.7],[1.7,18.7],[.1,19.8],[-1.4,21.1],[-2.9,22.4],[-4.2,23.8],[-5.4,25.3],[-6.3,27],[-7,28.8],[-7.6,30.7],[-8,32.6],[-8.5,34.5],[-8.9,36.5],[-9.2,38.4],[-9.5,40.4],[-9.5,42.3],[-9.4,44.3],[-9,46.2],[-8.4,48.1],[-7.7,49.9],[-6.8,51.6],[-5.7,53.3],[-4.4,54.8],[-3.1,56.3],[-1.6,57.6],[-.2,58.9],[1.3,60.2],[2.8,61.5],[4.4,62.7],[5.9,63.8],[7.5,64.9],[8.9,66],[9.9,67.1],[10.5,68.4],[10.9,69.7],[11.3,71.1],[11.8,72.5],[12.4,73.7]]},{name:`탄천`,half:1.7,line:[[38.6,14.5],[38.8,13.6],[38.9,12.4],[38.7,11],[38.5,9.4],[38.3,7.7],[38.4,6],[38.8,4.3],[39.3,2.5],[39.7,.7],[39.9,-1.1],[39.8,-3],[39.6,-4.9],[39.4,-6.9],[39.3,-8.8],[39.3,-10.7],[39.4,-12.7],[39.4,-14.5],[39.3,-16.4],[39,-18.2],[38.7,-20],[38.4,-21.8],[38.3,-23.6],[38.3,-25.4],[38.7,-27.2],[39.2,-28.8],[39.8,-30.2]]},{name:`창릉천`,half:1.6,line:[[15.3,-75.4],[14.3,-75.4],[12.8,-75.2],[11.1,-74.8],[9.3,-74.2],[7.5,-73.5],[5.7,-72.8],[4,-72.2],[2.7,-71.8],[2.1,-71.6],[2.3,-71.9],[2.9,-72.6],[3.6,-73.4],[3.8,-74],[3.7,-74.2],[3.2,-73.7],[2.5,-72.6],[1.7,-71.2],[1,-69.7],[.4,-68.2],[-.1,-66.7],[-.5,-65],[-.9,-63.2],[-1.1,-61.2],[-1.3,-59.2],[-1.4,-57.2],[-1.5,-55.2],[-1.6,-53.2],[-1.6,-51.2],[-1.7,-49.2],[-1.9,-47.2],[-2.1,-45.3],[-2.5,-43.3],[-3,-41.4],[-3.5,-39.5],[-4.1,-37.5],[-4.6,-35.6],[-5.2,-33.7],[-5.8,-31.8],[-6.4,-29.9],[-7.1,-28],[-7.9,-26.2],[-8.9,-24.5],[-10.1,-23],[-11.5,-21.7],[-13.1,-20.8],[-14.9,-20],[-16.8,-19.5],[-18.7,-18.9],[-20.6,-18.5],[-22.3,-18],[-23.6,-17.7]]}],roads:[[[35,72],[31.9,72],[29,72],[26,72],[23,71.8],[20,70.5],[17,68],[14,65.1],[11,62.4],[8.5,59.9],[7.8,57.1],[9.2,54.9],[12,54]],[[35,72],[34.1,68.9],[34,66],[34.2,63],[35.5,60],[38,57.2],[40.5,55.5],[42,55]],[[35,72],[31.9,72],[29,72],[26,72],[23,72.2],[20,73.1],[17,75.1],[14,77.6],[11,79.9],[8,81.5],[5,81.9],[2.1,81.1],[-.6,78.9],[-3.1,76],[-5.5,73],[-7.5,70],[-8.7,67],[-9.4,64.5],[-10,63]],[[-10,63],[-12.2,60.3],[-15,58.3],[-18,55.9],[-21,53],[-23.5,50],[-24.2,47],[-22.8,44.5],[-20.2,43.2],[-18,43]],[[42,55],[40.4,52.8],[40.1,50],[40.3,47],[40.7,44],[41,41],[41,38],[41,35],[41,32],[41.1,29],[41.7,26.2],[43,24]],[[-10,63],[-9,66.1],[-8,69],[-6.2,72],[-3.9,75],[-1.4,78],[1.1,80.5],[4,81.7],[7,81.7],[10,80.6],[13,78.4],[16,75.9],[18.5,73.4],[19,70.9],[16.9,68],[14,65.1],[11,62.4],[8.5,59.9],[7.8,57.1],[9.2,54.9],[12,54]],[[12,54],[15.1,52.9],[18,51.9],[21,50.7],[23.9,49.1],[26.5,46.8],[28.5,44],[29.6,41],[29.9,38],[29.7,35],[28.6,32],[26.9,29],[25.6,26],[25.9,23],[27.1,20],[27.4,17.1],[25.8,14.9],[23.5,13.7],[22,13]],[[22,13],[25,14.4],[27.1,16.2],[28.4,19],[30.2,22],[33,25],[36,27.4],[38.8,27.8],[41.2,26.1],[43,24]],[[22,13],[18.9,12.3],[16,11.4],[13,10.1],[10.4,7.9],[8.6,5],[6.7,2.5],[4,1]],[[-18,43],[-20.6,42.1],[-21.7,39.9],[-21.6,37],[-21.1,34],[-21,31],[-20.5,28],[-18.8,25],[-16,22],[-13.5,19.5],[-12,18]],[[-12,18],[-8.9,19.3],[-6,19],[-3,17.1],[-0,14.8],[3,12.9],[5.9,11.3],[8.2,8.9],[8.7,6],[7.4,3.2],[5.4,1.5],[4,1]],[[4,1],[5.3,-.4],[4.6,-2.6],[2.9,-5.1],[2.1,-8],[2.2,-11],[3.5,-13.9],[6,-16.3],[8.8,-17.4],[11,-17]],[[4,1],[7.1,1.1],[10,.6],[12.9,-1.2],[15.5,-3.9],[18,-7]],[[18,-7],[21.1,-9.9],[24,-12.2],[26.7,-14.2],[29.2,-15.9],[31.5,-15.9],[33,-15]],[[11,-17],[7.9,-17.2],[5.1,-15.6],[2.9,-13],[2.1,-10],[2.2,-7],[3.4,-4.3],[5.2,-1.7],[6.6,1],[8,4],[8.7,7],[7.6,9.8],[5,11.8],[2,13.5],[-1,15.5],[-4,17.8],[-7,19.3],[-10,19],[-13,17.6],[-16,16.5],[-19,15.6],[-22,13.8],[-25,11],[-27.5,8],[-29.3,5],[-31.1,2],[-33.1,-1],[-33.9,-4],[-33.8,-7],[-33.2,-9.9],[-31.7,-12.2],[-29.9,-13.6],[-29,-15]],[[-29,-15],[-31.2,-13.7],[-33.9,-14.3],[-36.2,-16.2],[-36.4,-19],[-34.7,-22],[-32,-24.7],[-29,-26.8],[-26.5,-28.7],[-25,-30]],[[-25,-30],[-21.9,-31],[-19,-31.9],[-16,-33.3],[-13.1,-34.9],[-10.5,-37.2],[-8.5,-40],[-7.4,-43],[-7,-46],[-6.8,-48.9],[-5.5,-51.1],[-3,-51.9],[-.5,-52],[1,-52]],[[1,-52],[4.1,-51.9],[7,-51.6],[10,-51.9],[13,-52.7],[16,-52.8],[19,-52.3],[22,-51.4],[24.5,-50.7],[26,-50]],[[1,-52],[-2.1,-52.1],[-4.7,-52.9],[-7,-55.1],[-8.5,-58],[-9,-61],[-9.4,-64],[-9.9,-67],[-10.4,-70],[-11.3,-73],[-11.7,-75.9],[-10.7,-78.1],[-9,-79]],[[-9,-79],[-11.3,-77.5],[-12.8,-75.5],[-15.1,-74.2],[-18,-74],[-21,-74.1],[-24,-74.4],[-27,-74.9],[-30,-75.1],[-32.8,-75.7],[-35,-77]],[[26,-50],[29.1,-51.1],[32,-52.1],[35,-53.3],[38,-54.7],[41,-55.6],[43.8,-55.5],[46.2,-53.8],[47.7,-51],[47.9,-48],[46.7,-45.1],[45,-42]]],bridges:[{x:-34.12,z:-22.51,a:2.62,half:4.4,river:`한강`},{x:-1.61,z:-51.95,a:-1.608,half:1.6,river:`창릉천`}],place:{jinwi:[35.4,72.5],osan:[42,55],namyang:[-18.1,43.4],balan:[-9.7,63.4],suwon:[21.6,12.9],yongin:[43,24],ansan:[-12.4,17.7],anyang:[4.5,1.4],gwacheon:[18,-6.6],songpa:[33,-15],noryang:[11.3,-16.7],yangcheon:[-28.9,-14.6],goyang:[-35,-77],byeokje:[-9,-79],hyeeum:[1,-52],nowon:[45,-42],doksan:[12,38],haengju:[-25,-46],hanseong:[26,-66]}},gl=Math.PI*2,_l=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},vl=(e,t,n)=>{let r=1e9;for(let i=1;i<n.length;i++){let a=n[i-1],o=n[i],s=o[0]-a[0],c=o[1]-a[1],l=e-a[0],u=t-a[1];if(r<1e8){let e=Math.sqrt(r)+Math.abs(s)+Math.abs(c);if(l>e||l<-e||u>e||u<-e)continue}let d=(l*s+u*c)/(s*s+c*c||1);d=d<0?0:d>1?1:d;let f=l-s*d,p=u-c*d,m=f*f+p*p;m<r&&(r=m)}return Math.sqrt(r)},yl={pine1:[.35],pine2:[.4],oak:[.4],stump:[.6,!1],rock1:[.85],rock2:[2],jangseung:[.3],haystack:[.95],cart:[1],tent:[1.55],crates:[.95],tower:[1.45],grave:[1.25,!1],pagoda:[.9],jars:[.75,!1],turret:[2.5],turretB:[2.5],rubble:[1.1,!1],snag:[.35],arbor:[3.4],boat:[1.3,!1],beacon:[1.7],brazier:[.35,!1],fire:[.5,!1],lantern:[.4,!1]},bl={choga:[5.2,3.6],ruin:[5,3.4],wall:[2.4,.7],curtain:[8.5,.5],spikes:[2.4,.6,!1],gatehouse:[12,2.6],rampart:[6,2.4],hanok:[9.6,4.4],hall:[13.2,5.6],rail:[3,.3,!1],chogaB:[5.2,3.6],chogaC:[5.2,3.6],gatehouseB:[12,2.6],rampartB:[6,2.4],rampartC:[6,2.4],hanokB:[9.6,4.4],hallB:[13.2,5.6]};function xl(e,t){let n=_l(501),r=[];for(let i of e)if(!t(i)){if(i.k===`choga`){let e=n();i.k=e<.3?`choga`:e<.58?`chogaB`:e<.84?`chogaC`:`ruin`}/^(choga[BC]|hanokB|hallB|ruin)$/.test(i.k)&&r.push({x:i.x,z:i.z,r:{hallB:6.4,hanokB:4.8}[i.k]||3.6,hot:n()<(i.k===`hallB`?1:.5)})}return r}var Sl=e=>e.filter(e=>e.hot).map(e=>({x:e.x+e.r*.22,z:e.z+.3,y:e.r>5?1.35:.7}));function Cl(e){let t=Math.cos(e.a||0),n=Math.sin(e.a||0),r=e.s||1;if(yl[e.k]){let[t,n=!0]=yl[e.k];return[{x:e.x,z:e.z,r:t*r,tall:n}]}if(!bl[e.k])return[];let[i,a,o=!0]=bl[e.k],s=a/2+.15,c=Math.max(1,Math.ceil((i-a)/1.1));return Array.from({length:c+1},(r,l)=>{let u=-(i-a)/2+(i-a)*l/c;return{x:e.x+u*t,z:e.z-u*n,r:s,tall:o}})}function wl(e,t,n,r,i){let a=_l(t),o=[54,86],s=[],c=(e,t,n,r=0,i=1)=>s.push({k:e,x:t,z:n,a:r,s:i}),l=e.place,u=e.roads,d=e.rivers.map(e=>({...e,line:r(e)})),f=e.bridges,p=(t,n)=>{let r=Math.max(0,Math.min(e.nx-1.001,t-e.x0)),i=Math.max(0,Math.min(e.nz-1.001,n-e.z0)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=(t,n)=>(e.hill.charCodeAt(n*e.nx+t)-40)/60;return(l(a,o)*(1-s)+l(a+1,o)*s)*(1-c)+(l(a,o+1)*(1-s)+l(a+1,o+1)*s)*c},m=Object.entries(n).map(([e,t])=>({id:e,name:t,x:l[e][0],z:l[e][1]+11.5,w:28,d:23})),h=(e,t)=>Math.min(...d.map(n=>vl(e,t,n.line)-n.half)),g=(e,t)=>Math.min(...u.map(n=>vl(e,t,n))),_=(e,t,n)=>m.some(r=>Math.hypot((e-r.x)/(r.w/2+n),(t-r.z+r.d/2)/(r.d/2+n))<1.06),v=i({r:a,at:l,castles:m,P:c,bank:(e,t,n)=>{let r=null,i=1e9;for(let a of d)if(!n||a.name===n)for(let n of a.line){let o=Math.hypot(n[0]-e,n[1]-t);o<i&&(i=o,r={x:e+(n[0]-e)*(o-a.half)/o,z:t+(n[1]-t)*(o-a.half)/o,a:Math.atan2(n[0]-e,n[1]-t)})}return r},town:([e,t],n)=>{for(let[r,i,a,o,s]of n){let n=e+i,l=t+a;g(n,l)>(r===`choga`?4.7:2.1)*(s||1)&&h(n,l)>2.4&&c(r,n,l,o,s||1)}},way:g,wetAt:h}),{packs:y,chests:b,rests:x,areas:S}=v;for(let e of m){c(`gatehouseB`,e.x,e.z);let t=e.w/2,n=e.d/2,r=e.z-n,i=[];for(let a=0;a<=720;a++){let o=Math.PI/2+a/720*gl,s=Math.cos(o),c=Math.sin(o),l=e=>Math.sign(e)*Math.abs(e)**.78;i.push([e.x+t*l(s),r+n*l(c)-(c>.9?0:.5*Math.sin(o*5))])}let a=i.filter(([t,n])=>!(n>r&&Math.abs(t-e.x)<5.9));a.unshift([e.x-5.9,e.z]),a.push([e.x+5.9,e.z]);let o=0,s=a.map((e,t)=>t?o+=Math.hypot(e[0]-a[t-1][0],e[1]-a[t-1][1]):0),l=Math.round(o/5.6),u=e=>{let t=Math.max(1,s.findIndex(t=>t>=e-1e-6)),n=(e-s[t-1])/(s[t]-s[t-1]||1);return[a[t-1][0]+(a[t][0]-a[t-1][0])*n,a[t-1][1]+(a[t][1]-a[t-1][1])*n]};for(let e=0;e<l;e++){let[t,n]=u(o*e/l),[r,i]=u(o*(e+1)/l),a=-Math.atan2(i-n,r-t);c(e%5==3?`rampartB`:e%2?`rampartC`:`rampart`,(t+r)/2,(n+i)/2,a),e&&e%4==2&&c(e%8==2?`turretB`:`turret`,t,n,a)}for(let t of[-1,1])c(`gateflag`,e.x+t*6.6,e.z+2),c(`brazier`,e.x+t*3.6,e.z+2.6)}v.dress();for(let e=s.length;e--;){let t=s[e];!/^(jetty|boat|arbor|rock|pine|gate|ramp|turret)/.test(t.k)&&h(t.x,t.z)<({choga:2.6,hall:4,hanok:3}[t.k]||.7)*t.s&&s.splice(e,1)}let C=Object.values(l),w=[],T=Array.from({length:6e3},()=>[(a()*2-1)*47,(a()*2-1)*78,2.6+a()*3,2.4+a()*2.2]);for(let[e,t,n,r]of[...v.fields,...T])w.length<17&&w.every(i=>Math.abs(i[0]-e)>i[2]+n+.5||Math.abs(i[1]-t)>i[3]+r+.5)&&g(e,t)<17&&[[0,0],[n,r],[-n,r],[n,-r],[-n,-r],[n,0],[-n,0],[0,r],[0,-r]].every(([n,r])=>p(e+n,t+r)<.07&&Math.abs(t)<74&&h(e+n,t+r)>1.4&&g(e+n,t+r)>2.2&&!_(e+n,t+r,2.4)&&C.every(i=>Math.hypot(i[0]-e-n,i[1]-t-r)>7))&&w.push([e,t,n,r]);for(let[e,t,n,r]of w)a()<.28&&w.every(r=>Math.abs(r[0]-e-n-3.4)>r[2]+3||Math.abs(r[1]-t)>r[3]+2.4)&&g(e+n+3.4,t)>4.6&&p(e+n+3.4,t)<.1&&h(e+n+3.4,t)>3&&c(`choga`,e+n+3.4,t,1.4+a()*.5,.85),c(`rice`,e,t);for(let e of f)if(e.half<3)c(`bridge`,e.x,e.z,e.a,1.06);else{let t=u.reduce((t,n)=>vl(e.x,e.z,n)<vl(e.x,e.z,t)?n:t),n=d.find(t=>t.name===e.river),r=1.6;for(let i=1;i<t.length;i++){let[a,o]=t[i-1],[s,l]=t[i],u=Math.hypot(s-a,l-o)||1;for(let t=0;t<u;t+=.2,r+=.2){let i=a+(s-a)*t/u,d=o+(l-o)*t/u;r<3.2||Math.hypot(i-e.x,d-e.z)>16||vl(i,d,n.line)>n.half+.4||(r=0,c(`bridge`,i,d,Math.atan2(s-a,l-o),1.06))}}}for(let e of x)c(`fire`,e.x,e.z);let E=xl(s,()=>!1),D=s.flatMap(Cl);for(let e=-56;e<57;e+=1.9)for(let t=-88;t<89;t+=1.9)p(e,t)>.24&&g(e,t)>3&&D.push({x:e,z:t,r:1.35,tall:!0});for(let e of d)for(let t=1;t<e.line.length;t++){let[n,r]=e.line[t-1],[i,a]=e.line[t],o=Math.hypot(i-n,a-r)||1,s=Math.ceil(o/1.1),c=e.half>3?[-e.half+1.3,0,e.half-1.3]:[0];for(let t=0;t<s;t++)for(let l of c){let c=n+(i-n)*t/s-(a-r)/o*l,u=r+(a-r)*t/s+(i-n)/o*l;Math.abs(c)<57&&Math.abs(u)<89&&f.every(t=>t.half>3?t.river!==e.name||Math.hypot(t.x-c,t.z-u)>18||g(c,u)>3.3:Math.hypot(t.x-c,t.z-u)>e.half+1.5)&&D.push({x:c,z:u,r:e.half>3?2:e.half-.2,tall:!1})}}let O=[...v.open,...y.map(e=>[e.x,e.z,e.r]),...b.map(e=>[e.x,e.z,1.8]),...x.map(e=>[e.x,e.z,2.6])],ee=(e,t,n)=>g(e,t)>2.3+n&&h(e,t)>.8+n*.4&&!_(e,t,2.2)&&p(e,t)<.3&&O.every(([r,i,a])=>Math.hypot(e-r,t-i)>a+n*.5)&&w.every(([n,r,i,a])=>Math.abs(e-n)>i+.8||Math.abs(t-r)>a+.8)&&D.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+n*.8),k=(e,t,n,r,i=.8,o=1.3)=>{for(let c=0;c<e;c++){let e=(a()*2-1)*53,c=(a()*2-1)*84;if(!r(e,c)||!ee(e,c,n))continue;let l={k:t[Math.floor(a()*t.length)],x:e,z:c,a:a()*gl,s:i+a()*(o-i)};s.push(l),D.push(...Cl(l))}};k(2600,[`pine1`,`oak`,`pine2`],1.3,(e,t)=>p(e,t)>.04||ru(e*.09,t*.09)>.66),k(300,[`oak`],2.6,()=>!0,1,1.45),k(150,[`rock1`],1.3,()=>!0,.5,1.2),k(60,[`stump`],1.2,(e,t)=>p(e,t)>.03,.8,1.1),k(420,[`bush`],.7,(e,t)=>ru(e*.14+5,t*.14)>.5,.8,1.3);for(let e of y)(e.must||e.captive)&&D.push({x:e.x,z:e.z,r:e.beacon?1.7:1.05,tall:!0});for(let e of b)D.push({x:e.x,z:e.z,r:.55,tall:!1});let te=[...O.map(([e,t,n])=>[e,t,n*.7]),...m.flatMap(e=>[[e.x,e.z+4,4.5],[e.x,e.z-e.d/2,e.d*.34],[e.x-5,e.z-e.d/2,e.d*.28],[e.x+5,e.z-e.d/2,e.d*.28]])];return{hill:p,burn:E,size:o,roads:u,packs:y,chests:b,rests:x,areas:S,put:s,soft:s.length,solids:D,water:d[0].line,waters:d,castles:m,paddies:w,clear:te,bridges:f,gates:m.map(e=>({x:e.x,z:e.z})),fires:[...s.filter(e=>e.k===`brazier`||e.k===`fire`).map(e=>({x:e.x,z:e.z,y:e.k===`fire`?.35:1.3})),...Sl(E)],kegs:[]}}var Tl={jeolla:function(){let e=_l(77),t=[42,72],n=[],r=(e,t,r,i=0,a=1)=>n.push({k:e,x:t,z:r,a:i,s:a}),i=e=>15+2.5*Math.sin(e*.13),a=e=>-28+2*Math.sin(e*.2),o=[[[0,71],[0,60],[-1,52],[5,44],[13,37],[14,29],[6,22],[0,18],[0,12],[-4,7],[-11,3],[-15,-6],[-8,-14],[4,-19],[8,-27],[8,-34],[2,-42],[-4,-50],[0,-58],[0,-68]],[[13,37],[24,38],[32,33],[33,24],[31,17],[31,9],[28,2],[31,-8],[22,-16],[4,-19]],[[-11,3],[-24,6],[-33,0],[-35,-13]],[[2,-42],[-16,-44],[-30,-38]],[[2,-42],[20,-45],[30.5,-46.5],[32,-52]]],s=[0,31].map(e=>({x:e,z:i(e)})),c=[{x:13,z:34,r:5,foes:{yari:6,sam:1}},{x:31,z:32,r:6,foes:{yari:4,sam:3,shield:2},more:{yari:5,sam:2}},{x:-2,z:6.5,r:5,foes:{yari:7,gun:2},more:{yari:3,sam:3}},{x:-13.5,z:-5,r:5,foes:{yari:6,sam:4},ambush:!0},{x:-33,z:0,r:7,foes:{yari:4,gun:2,bomb:2},more:{sam:4}},{x:-35,z:-14,r:5,foes:{sam:5},ambush:!0},{x:31,z:-9,r:7.5,foes:{yari:5,sam:3,gun:2,shield:2},more:{yari:6,sam:4},must:!0},{x:8,z:-29,r:6,foes:{yari:6,sam:4,gun:2,bomb:1,captain:1},more:{yari:7,sam:4},must:!0},{x:-30,z:-38,r:7,foes:{yari:6,sam:4},more:{yari:4,gun:2},captive:!0},{x:32,z:-52,r:6.5,foes:{yari:4,gun:2,shield:2,bomb:1},more:{sam:4}},{x:-4,z:-49,r:5,foes:{yari:4,sam:4,captain:1},more:{yari:6,gun:1}},{x:5.5,z:24,r:4,foes:{yari:5,sam:2}},{x:31.5,z:11,r:4,foes:{yari:5,sam:3}},{x:19,z:-17,r:4.5,foes:{yari:4,sam:4},ambush:!0},{x:-15,z:-44,r:4.5,foes:{yari:5,sam:3},ambush:!0},{x:19,z:-46,r:4.5,foes:{yari:6,sam:2,gun:1}}].map((e,t)=>({...e,n:t})),l=[{x:34.5,z:30.2},{x:-36,z:-2.2},{x:-37.6,z:-17.4,point:1},{x:34.6,z:-54.4},{x:-9.5,z:56.5},{x:17,z:10.5}].map((e,t)=>({...e,n:t})),u=[{x:3.4,z:61,name:`마지막 고을`},{x:8.8,z:19.4,name:`개울가`},{x:.5,z:-15.6,name:`고개 아래`},{x:5.6,z:-40.5,name:`금산 길목`}].map((e,t)=>({...e,n:t})),d=[[27.4,31.2],[34.4,36],[27,-5.4],[35.4,-6],[11.6,-23.4],[4.8,-28],[5.4,-21.4],[-26.4,-34.6],[29,-49],[35.4,-51.6],[31.2,-56.2],[-7.4,-47],[3.4,-61],[-3.6,-60]],f=[{x:0,z:60,r:13,name:`마지막 고을`},{x:13,z:36,r:8,name:`묵은 논길`},{x:31,z:32,r:8,name:`불탄 마을`},{x:0,z:13,r:6,name:`돌다리 개울`},{x:-14,z:-4,r:8,name:`솔숲`},{x:-33,z:-1,r:8,name:`무너진 절터`},{x:-36,z:-15,r:6,name:`옛 무덤`},{x:31,z:-9,r:9,name:`골짜기 진지`},{x:8,z:-28,r:6,name:`웅치 고개`},{x:-30,z:-38,r:9,name:`포로 우리`},{x:32,z:-52,r:9,name:`군량 터`},{x:0,z:-62,r:9,name:`금산성 앞`}];r(`choga`,-8,63,.25),r(`choga`,9.5,58,-.35),r(`choga`,-9.5,52.5,.1),r(`choga`,16.5,64,-.1),r(`choga`,-18.5,60,.5),r(`jars`,-4.6,60.4),r(`jars`,5.8,55.6),r(`haystack`,13.6,53.6),r(`haystack`,-15.4,55.2,1,.85),r(`cart`,-4.4,49.4,2.2),r(`jangseung`,-2.6,46.6),r(`jangseung`,1.2,45.2,.2);for(let[e,t,n]of[[-12.2,66.6,0],[-14.6,66.4,.05],[5.4,62.6,1.5],[12.4,60.8,0],[-5.4,54.2,1.5],[-13.4,57.2,.1],[-15.6,48.6,.3]])r(`wall`,e,t,n);let p=[[21,47,6.5,5],[22,28.5,5,4.2],[-9,36,6.5,5],[-23.5,38,6,5.5],[-11,25.5,6.5,3.6],[-26,25.5,6,4]];for(let[t,n,i,a]of p)for(let o=-i+.7;o<i-.3;o+=.95)for(let i=-a+.7;i<a-.3;i+=.95)e()<.93&&r(`rice`,t+o+e()*.16,n+i+e()*.16,e()*6,.8+e()*.35);r(`ruin`,28,27.4,.3),r(`ruin`,37,27,-.5),r(`ruin`,36.8,38.6,1.3),r(`ruin`,27.4,43.4,-.2),r(`jars`,36,29),r(`cart`,26.4,34.4,.8),r(`wall`,32.4,41.6,.1),r(`crates`,36.8,32.4,.4),r(`pagoda`,-29.6,-5.8),r(`pagoda`,-38.4,-5.4,0,.7),r(`lantern`,-30.4,3.4),r(`lantern`,-36,3.6),r(`wall`,-38.4,1.6,1.4),r(`wall`,-38.6,-1.2,1.6),r(`ruin`,-36.6,7.8,.15);for(let[t,n,i]of[[-32.8,-17.4,1],[-37.8,-13.6,.85],[-34.8,-20.6,1.1],[-39,-20,.9]])r(`grave`,t,n,e()*6,i);let m=(e,t,n)=>{r(`curtain`,e-n,t-4.8),r(`tent`,e-n*5,t-1.4,n*1.5),r(`banner`,e+n*3.8,t-4.3),r(`banner`,e-n*6.2,t-4.6),r(`brazier`,e+n*3.2,t+2)};m(31,-9,-1),m(-30,-38,1),m(32,-52,-1),r(`crates`,37,-49.4,.5),r(`crates`,28.4,-55.6,-.3),r(`tower`,14.6,-21.6),r(`banner`,4.4,-30.2),r(`banner`,11.8,-30.2),r(`brazier`,4.6,-24.8),r(`brazier`,11.4,-25.2),r(`spikes`,2.6,-24.2,.3),r(`spikes`,13.6,-31.2,-.4),r(`spikes`,-4.6,9.8,.1),r(`spikes`,4.6,9.4,-.15);for(let[e,t,n]of[[-6,-62.6,.1],[8.4,-63.4,-.2],[-12.6,-62,.05],[13.6,-62.4,.1]])r(`spikes`,e,t,n);r(`brazier`,-4.2,-67.6),r(`brazier`,4.2,-67.6),r(`banner`,-8,-56),r(`banner`,7.4,-55);for(let e of s)r(`bridge`,e.x,e.z);for(let e of u)r(`fire`,e.x,e.z);for(let t=-45;t<46;t+=2.7)(t<3||t>13.2)&&(r(`rock2`,t,a(t)+e()-.5,e()*6,.95+e()*.3),r(`rock2`,t+1.3,a(t)-3.1+e(),e()*6,.8+e()*.45),e()<.5&&r(`pine1`,t+1,a(t)+3+e(),e()*6,.8+e()*.3));for(let t=-68;t<74;t+=3.2)for(let n of[-1,1])r(`rock2`,n*(43+e()),t,e()*6,.7+e()*.5),r(e()<.6?`pine2`:`oak`,n*(46+e()*2),t+e()*2,e()*6,.9+e()*.3),r(`pine2`,n*(50+e()*3),t+e()*2,e()*6,1+e()*.3);for(let t of[-1,1])for(let n=23.5;n<44;n+=2.8)r(`rock2`,t*n,-69.4+e(),e()*6,.95+e()*.4);let h=xl(n,e=>e.z>46),g=n.flatMap(Cl),_=(e,t)=>Math.min(...o.map(n=>vl(e,t,n))),v=[[0,60,9],[0,-60,15],...c.map(e=>[e.x,e.z,e.r]),...l.map(e=>[e.x,e.z,1.8]),...u.map(e=>[e.x,e.z,2.6]),...d.map(([e,t])=>[e,t,1.3])],y=(e,t,n)=>_(e,t)>2+n&&Math.abs(t-i(e))>3+n*.4&&v.every(([r,i,a])=>Math.hypot(e-r,t-i)>a+n*.5)&&p.every(([n,r,i,a])=>Math.abs(e-n)>i+.4||Math.abs(t-r)>a+.4)&&g.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+n),b=(t,r,i,a,o=.8,s=1.25)=>{for(let c=0;c<t;c++){let t=(e()*2-1)*41,c=(e()*2-1)*70;if(!a(t,c)||!y(t,c,i))continue;let l={k:r[Math.floor(e()*r.length)],x:t,z:c,a:e()*gl,s:o+e()*(s-o)};n.push(l),g.push(...Cl(l))}};b(900,[`pine1`,`pine2`,`pine1`,`oak`],1.5,(e,t)=>t<9&&t>-26&&e<24),b(420,[`pine1`,`oak`,`oak`],1.9,(e,t)=>t<-31),b(260,[`oak`,`oak`,`pine1`],2.6,(e,t)=>t>18||e>20),b(160,[`rock1`],1.3,()=>!0,.6,1.3),b(60,[`stump`],1.2,(e,t)=>t<9,.8,1.15);let x=n.length;for(let t=0;t<1500;t++){let t=(e()*2-1)*42,n=(e()*2-1)*71;_(t,n)>1.9&&Math.abs(n-i(t))>2.3&&p.every(([e,r,i,a])=>Math.abs(t-e)>i||Math.abs(n-r)>a)&&v.slice(2,18).every(([e,r,i])=>Math.hypot(t-e,n-r)>i*.75)&&d.every(([e,r])=>Math.hypot(t-e,n-r)>1.2)&&g.every(e=>Math.hypot(e.x-t,e.z-n)>e.r+.2)&&r(e()<.16?`bush`:`tuft`,t,n,e()*6,.7+e()*.7)}for(let[e,t]of[[-43,-3.2],[3.2,27.8],[34.2,43]])for(let n=e,r=Math.ceil((t-e)/1.3),a=0;a<=r;a++)n=e+(t-e)*a/r,g.push({x:n,z:i(n),r:1.5,tall:!1});for(let e of c)(e.must||e.captive)&&g.push({x:e.x,z:e.z,r:e.beacon?1.7:1.05,tall:!0});for(let e of l)g.push({x:e.x,z:e.z,r:.55,tall:!1});let S=Array.from({length:63},(e,t)=>[-56+t*1.8,i(-56+t*1.8)]),C=[...v.slice(0,-d.length).map(([e,t,n],r)=>r?[e,t,n*.8]:[e,t,7])];return{ridge:{at:a,gap:[3,13.2]},burn:h,size:t,roads:o,packs:c,chests:l,rests:u,areas:f,put:n,soft:x,solids:g,water:S,paddies:p,clear:C,wall:-70,bridges:s,fires:[...n.filter(e=>e.k===`brazier`||e.k===`fire`).map(e=>({x:e.x,z:e.z,y:e.k===`fire`?.35:1.3})),...Sl(h)],kegs:d}},chungcheong:()=>wl(pl,131,{cheongju:`청주성`,chungju:`충주성`},e=>e.name===`달천`?e.line.filter(e=>Math.hypot(e[0]-pl.place.beopjusa[0],e[1]-pl.place.beopjusa[1])>17):e.line,({r:e,at:t,castles:n,P:r,bank:i,town:a,way:o,wetAt:s})=>{let[c,l]=t.naru,u=t.tangeum,d=t.beopjusa,f=t.sangdang,p=t.jeungpyeong,m=t.bulsan,h=t.dalcheon,g=t.goesan,_=t.suanbo,v=t.eumseong,y=t.jincheon;return{packs:[{x:-20,z:50,r:4.5,foes:{yari:6,sam:1}},{x:n[0].x+7,z:n[0].z+5.5,r:4.5,foes:{yari:6,gun:2,sam:1,shield:1},more:{yari:5,sam:4},must:!0},{x:2,z:58,r:5,foes:{yari:6,sam:2},ambush:!0},{x:f[0],z:f[1]-1,r:6,foes:{yari:6,sam:4,bomb:1,captain:1},more:{yari:4,gun:3,sam:3},must:!0},{x:p[0]+3,z:p[1]-3,r:6,foes:{yari:5,sam:3,bomb:2,shield:2},more:{yari:6,sam:3}},{x:y[0]+1,z:y[1]+1,r:6,foes:{yari:7,gun:3},more:{yari:5,sam:4},must:!0,captive:!0},{x:0,z:-30,r:5,foes:{yari:6,sam:4},ambush:!0},{x:v[0],z:v[1]+1,r:5,foes:{yari:6,sam:3,gun:2},more:{yari:5,sam:3}},{x:m[0]-1,z:m[1],r:5,foes:{yari:5,sam:3,gun:2,shield:1,captain:1},more:{yari:6,sam:4},must:!0,captive:!0},{x:g[0],z:g[1],r:5,foes:{yari:6,sam:4},more:{yari:5,gun:2}},{x:h[0]+4,z:h[1]-1,r:6,foes:{yari:8,sam:5},more:{yari:6,sam:4}},{x:_[0]-2,z:_[1],r:6,foes:{yari:6,sam:4,gun:2},more:{yari:5,sam:3},must:!0,captive:!0},{x:u[0]+1,z:u[1]+3,r:5,foes:{sam:6,gun:3},more:{yari:6}}].map((e,t)=>({...e,n:t})),chests:[{x:d[0]+6,z:d[1]-5},{x:f[0]+4,z:f[1]-4,point:1},{x:u[0]-2.5,z:u[1]+5,point:1},{x:_[0]+3,z:_[1]-4},{x:y[0]-5,z:y[1]-4},{x:g[0]-3.4,z:g[1]+3.6}].map((e,t)=>({...e,n:t})),rests:[{x:c+4,z:l-1.5,name:`금강 나루`},{x:d[0]-4,z:d[1]+4.5,name:`법주사`},{x:p[0]-4.4,z:p[1]+2,name:`증평 주막`},{x:m[0]-5,z:m[1]-3.6,name:`달천 들머리`},{x:-25,z:41,name:`청주성 앞`}].map((e,t)=>({...e,n:t})),areas:[{x:c,z:l,r:9,name:`금강 나루`},{x:d[0],z:d[1],r:10,name:`속리산 법주사`},{x:-19,z:45,r:5,name:`남석교`},{x:n[0].x,z:n[0].z+4,r:8,name:`청주성 앞`},{x:f[0],z:f[1],r:8,name:`상당산성`},{x:p[0],z:p[1],r:8,name:`증평 장터`},{x:y[0],z:y[1],r:8,name:`진천 들`},{x:0,z:-30,r:6,name:`모래재`},{x:v[0],z:v[1],r:7,name:`음성 골짜기`},{x:g[0],z:g[1],r:7,name:`괴산 고을`},{x:h[0]+3,z:h[1],r:7,name:`달천 들판`},{x:_[0],z:_[1],r:8,name:`수안보 말 우리`},{x:u[0],z:u[1],r:8,name:`탄금대`},{x:n[1].x,z:n[1].z+4,r:7,name:`충주성 앞`}],dress:()=>{{let[e,n]=t.cheongju;r(`hallB`,e,n-5.6),r(`hanokB`,e-8.6,n+.6,Math.PI/2-.25,.82),r(`hanok`,e+8.6,n+.6,-Math.PI/2+.25,.82),r(`lantern`,e-3,n),r(`lantern`,e+3,n),r(`jars`,e-6.6,n+6.4),r(`snag`,e+6,n+6.4,1,1.1),r(`crates`,e+3.4,n+7,.4),r(`rubble`,e-2.6,n+4.4,1,.8),r(`rubble`,e+9.6,n+6,3)}{let[e,n]=t.chungju;r(`hallB`,e,n-5.6),r(`hanokB`,e-8.6,n+.4,Math.PI/2-.25,.82),r(`tent`,e+7.6,n-.6,-1.3),r(`tent`,e+6.4,n+4.4,-1.1),r(`tower`,e-6.8,n+6.6);for(let t of[-4,-2,2,4])r(`banner`,e+t,n-.8);r(`cart`,e+1,n+5.6,1.1),r(`rubble`,e-3.4,n+4.4,2,.9),r(`rubble`,e+9.8,n+7.6,4,.9)}{let e=i(c,l,`금강`),t=Math.sin(e.a),n=Math.cos(e.a);r(`jetty`,e.x-t*.6,e.z-n*.6,e.a),r(`boat`,e.x+t*1.2+n*3,e.z+n*1.2-t*3,e.a+1.3),r(`boat`,e.x+t*1.8-n*4,e.z+n*1.8+t*4,e.a+1.9),r(`choga`,c-7.6,l-2.4,.5),r(`choga`,c+14,l-2,-.5,.9),r(`jars`,c-3.6,l-4.4),r(`cart`,c+6.4,l+1,2),r(`jangseung`,c+2,l-7),r(`jangseung`,c+11.4,l-7,.3),r(`haystack`,c-9.4,l+2.6)}{let[e,t]=d;r(`hall`,e+1,t-7.4,0,.95),r(`hanok`,e+9.4,t+1,-Math.PI/2,.9),r(`hanokB`,e-9.6,t-3,Math.PI/2,.8),r(`pagoda`,e+1,t+.6,0,1.35),r(`lantern`,e-2.4,t-3),r(`lantern`,e+4.4,t-3),r(`oak`,e-6.6,t+3,0,1.2)}{let[e,t]=f;for(let n=0;n<6;n++){let i=-.5+n*.62;r([`rampartC`,`rampart`,`rampartB`,`rampartC`,`rampartB`,`rampartC`][n],e+Math.cos(i)*8.6,t-1-Math.sin(i)*8.6,Math.PI/2+i)}r(`beacon`,e+1.4,t-4.6),r(`banner`,e-3.6,t-3),r(`crates`,e+4,t+.4,.5),r(`brazier`,e-3.4,t+3.4)}a(p,[[`choga`,-6.6,-3.4,.4],[`choga`,6.6,2.4,-.5,.9],[`choga`,-3,7.4,.1,.85],[`choga`,9.6,-5,.9,.9],[`jars`,-4,-.6,0],[`cart`,4,4.6,.7],[`haystack`,8.4,-1.4,0,.8],[`wall`,-8,1.4,1.2],[`crates`,1.6,-6.4,.3],[`jangseung`,-2.6,3.6,0]]),a(g,[[`choga`,-6.4,-2,.5],[`choga`,-3.6,6.8,-.2,.9],[`ruin`,4.6,5.4,.4],[`choga`,5.4,-4.4,-.6,.9],[`jars`,-3.2,2.4,0],[`haystack`,-7,2.6,0,.8],[`wall`,1.4,7.6,.1]]),a(v,[[`choga`,-5.6,-1.6,1.1,.9],[`choga`,2,-6,.1,.9],[`haystack`,5,-3.6,0,.8],[`spikes`,3.4,3.2,.4]]),a(y,[[`tent`,-5,-2,1.5],[`banner`,3.8,-3.8,0],[`brazier`,3.4,2.6,0],[`curtain`,0,-5.4,0],[`crates`,-4.4,3.4,.4]]),a(m,[[`tent`,-5.6,2.2,1.3],[`banner`,2.6,-4.2,0],[`brazier`,-3.6,3.4,0],[`spikes`,-2.4,-4.6,.3]]);for(let t=0;t<26;t++){let t=h[0]+4+(e()*2-1)*9,n=h[1]-1+(e()*2-1)*6;o(t,n)>2&&s(t,n)>1.4&&r(`spears`,t,n,e()*6,.8+e()*.4)}{let[e,t]=_;for(let[n,i,a,o]of[[e+1.4,t-6.6,9,5]]){for(let e=-a/2+1.5;e<a/2;e+=3)r(`rail`,n+e,i-o/2),Math.abs(e)>1&&r(`rail`,n+e,i+o/2);for(let e=-o/2+1.25;e<o/2;e+=2.5)r(`rail`,n-a/2,i+e,Math.PI/2,.83),r(`rail`,n+a/2,i+e,Math.PI/2,.83);r(`haystack`,n-2.6,i-.8,1,.7)}r(`tent`,e+4.6,t+2.4,-1.4),r(`brazier`,e-4.4,t+3)}for(let[e,t,n]of[[-7.4,-23,.1],[-1,-23.6,-.1],[-18.6,-24.8,.5],[-13.4,-22.6,.4]])r(`spikes`,e,t,n);{let[e,t]=u,n=i(e,t);r(`arbor`,e,t-1.6,.35),r(`rock2`,e-5.6,t-2.4,1,1),r(`rock2`,e+5.6,t-3.4,3,.9),r(`rock2`,e-3,t-5.4,5,1.1),r(`pine2`,e+6.4,t-.4,0,1.1),r(`pine2`,e-6.4,t+1,2,1),r(`boat`,n.x+Math.sin(n.a)*2.4,n.z+Math.cos(n.a)*2.4,n.a+1.4)}},fields:[[-40,53,6,4],[-33,52,5,3.4],[-8.6,51.6,5.4,3],[8,53,5,3],[-41,4,4.6,6],[-38,-12,5.6,4.6],[-18,-18,5,3.4],[-34,-42,5.6,5],[-11,-46,5,4],[-44,-30,5,4.4],[8,-40,4.6,3],[12,-9,4,4.4],[-6,-58,6,4],[-3,21,3,4.6]],open:[[c,l,7],[d[0],d[1],8],[f[0],f[1],7],[7.5,-25,3.4]]}}),"gyeongsang-west":()=>wl(ml,257,{jinju:`진주성`,seongju:`성주성`},e=>e.line,({r:e,at:t,castles:n,P:r,bank:i,town:a,way:o,wetAt:s})=>{let[c,l]=t.sacheon,u=t.goseong,d=t.jeongam,f=t.haman,p=t.danseong,m=t.samga,h=t.hapcheon,g=t.geochang,_=t.goryeong,v=t.haeinsa,y=t.hyeonpung,b=t.changnyeong,x=t.dogyong;return{packs:[{x:-13,z:64,r:3.4,foes:{yari:6,sam:2},more:{yari:4}},{x:u[0],z:u[1]-1,r:6,foes:{yari:6,sam:3,gun:2,shield:2},more:{yari:6,sam:4},must:!0},{x:p[0],z:p[1],r:6,foes:{yari:6,sam:4,bomb:2,captain:1},more:{yari:6,sam:4},must:!0},{x:f[0],z:f[1],r:6,foes:{yari:6,sam:4,gun:2},more:{sam:4,yari:4}},{x:6,z:64,r:5,foes:{yari:6,sam:4},ambush:!0},{x:-6,z:53.5,r:3.4,foes:{yari:6,gun:2,shield:2}},{x:m[0],z:m[1],r:6,foes:{yari:7,sam:4,shield:2},more:{yari:5,sam:4}},{x:h[0],z:h[1]-1,r:6,foes:{yari:7,sam:4,gun:3},more:{yari:6,sam:4,bomb:1}},{x:g[0],z:g[1],r:6,foes:{yari:6,sam:4,bomb:2,captain:1},more:{yari:6,sam:4},must:!0,captive:!0,beacon:!0},{x:_[0]-1,z:_[1],r:6,foes:{yari:7,sam:4,gun:3,shield:2},more:{yari:6,sam:5},must:!0,captive:!0,beacon:!0},{x:y[0]+1,z:y[1],r:6,foes:{yari:7,sam:5,gun:2,captain:1},more:{yari:6,sam:3},must:!0,captive:!0,beacon:!0},{x:b[0],z:b[1],r:6,foes:{sam:6,gun:3,bomb:1},more:{yari:6,sam:3}},{x:-10,z:-21,r:5,foes:{yari:6,sam:5},ambush:!0},{x:x[0],z:x[1],r:6,foes:{yari:6,sam:5,gun:2},more:{sam:5}},{x:21,z:-43,r:4.5,foes:{yari:6,sam:4,shield:2},more:{gun:3,sam:3}}].map((e,t)=>({...e,n:t})),chests:[{x:d[0]+5,z:d[1]+2},{x:p[0]-4,z:p[1]-4,point:1},{x:f[0]+5,z:f[1]-3},{x:b[0]+4,z:b[1]-4,point:1},{x:v[0]-5,z:v[1]-3},{x:x[0]-4,z:x[1]-3,point:1},{x:g[0]-4,z:g[1]-4}].map((e,t)=>({...e,n:t})),rests:[{x:c+4.4,z:l-3.4,name:`사천 포구`},{x:d[0]-1,z:d[1]+3,name:`정암진`},{x:-20.4,z:53.4,name:`진주성 앞`},{x:m[0]+2.4,z:m[1]-11,name:`삼가 주막`},{x:v[0]+4,z:v[1]+4.4,name:`해인사`},{x:_[0]+7,z:_[1]-8,name:`고령 고개`}].map((e,t)=>({...e,n:t})),areas:[{x:c,z:l,r:9,name:`사천 포구`},{x:u[0],z:u[1],r:8,name:`고성 들`},{x:d[0],z:d[1],r:8,name:`의령 정암진`},{x:f[0],z:f[1],r:7,name:`함안 고을`},{x:p[0],z:p[1],r:8,name:`단성`},{x:n[0].x,z:n[0].z+4,r:7,name:`진주성 앞`},{x:-14,z:60,r:4,name:`남강 다리`},{x:m[0],z:m[1],r:8,name:`삼가 장터`},{x:h[0],z:h[1],r:7,name:`합천`},{x:g[0],z:g[1],r:8,name:`거창 봉수대`},{x:v[0],z:v[1],r:9,name:`가야산 해인사`},{x:_[0],z:_[1],r:7,name:`고령 봉수대`},{x:y[0],z:y[1],r:8,name:`현풍 봉수대`},{x:b[0],z:b[1],r:8,name:`창녕`},{x:x[0],z:x[1],r:8,name:`독용산성`},{x:n[1].x,z:n[1].z+4,r:7,name:`성주성 앞`}],dress:()=>{{let[e,n]=t.jinju;r(`hallB`,e,n-5.6),r(`hanokB`,e+8.6,n+.4,-Math.PI/2+.25,.82),r(`hanok`,e-8.6,n+.6,Math.PI/2-.25,.82),r(`arbor`,e+3.4,n+5,.2,.8),r(`rubble`,e-3,n+5,1,.8),r(`snag`,e-6,n+6.6,1,1.1),r(`jars`,e+7,n+6)}{let[e,n]=t.seongju;r(`hallB`,e,n-5.6),r(`hanokB`,e-8.6,n+.4,Math.PI/2-.25,.82),r(`hanokB`,e+8.6,n+.4,-Math.PI/2+.25,.82),r(`haystack`,e-3,n+4.6),r(`haystack`,e+4.4,n+5.4,0,.8);for(let t of[-2.4,2.4])r(`banner`,e+t,n-.8);r(`crates`,e+.6,n+7,.4),r(`rubble`,e-7,n+7,3)}{let e=i(-14,70,`남강`);r(`jetty`,c-2.6,l+1.4,-1.9),r(`boat`,c-7,l+.6,.5),r(`choga`,c-6,l-7.4,.5),r(`choga`,c+11.6,l-6,-.5,.9),r(`jars`,c+8,l-.6),r(`cart`,c+1,l-8.4,2),r(`jangseung`,c+6.6,l-9.4),r(`haystack`,c+12.6,l-.6),r(`boat`,e.x+6,e.z-1.2,1.9)}a(u,[[`tent`,-5.4,-3,1.4],[`tent`,5,-4,-1.2],[`banner`,3.6,-4.8,0],[`curtain`,0,-6.4,0],[`brazier`,-3.6,3,0],[`crates`,5,2.6,.5],[`choga`,-7.4,4.6,.8,.85]]);{let[e,t]=d,n=i(e,t,`남강`);r(`arbor`,e-6,t-1.4,.4,.9),r(`boat`,n.x+Math.sin(n.a)*1.8,n.z+Math.cos(n.a)*1.8,n.a+1.5),r(`tent`,e+3.4,t-4,1.2),r(`haystack`,e+6.4,t-1.6,0,.8),r(`lantern`,e+1.6,t+5.6),r(`banner`,e-3.4,t-4.4)}a(f,[[`choga`,-6,-3,.5],[`choga`,5.6,3.6,-.4,.9],[`ruin`,-4.4,6,.3],[`jars`,3.6,-4,0],[`haystack`,-7,1.6,0,.8]]),a(p,[[`tent`,5,-3,-1.3],[`tent`,-5.4,2.4,1.3],[`banner`,-3.6,-4.4,0],[`spikes`,3,4.8,.3],[`brazier`,3.8,1.6,0],[`tower`,-6.4,-4.4,0]]),a(m,[[`choga`,-6.4,-3,.4],[`choga`,6.4,2.6,-.5,.9],[`choga`,-4,6.8,.1,.85],[`jars`,4,-4.6,0],[`cart`,-3.8,2.6,.7],[`jangseung`,3,6.4,0],[`wall`,7.4,-3,1.2]]),a(h,[[`choga`,-6.4,-2.4,.5],[`ruin`,5.6,-3.6,.3],[`choga`,5.6,4,-.6,.9],[`haystack`,-6,3.6,0,.8],[`crates`,3,-5.6,.3]]);for(let[e,t]of[[g,1],[_,-1],[y,1]])a(e,[[`tent`,t*5.6,-2,-t*1.3],[`banner`,-t*3.8,-4.2,0],[`spikes`,t*2.4,5,.3],[`brazier`,-t*3.8,2.6,0],[`crates`,-t*5.4,-.6,.4]]);{let[e,t]=v;r(`hall`,e-1,t-7.2,0,.95),r(`hanok`,e-9.4,t+1,Math.PI/2,.9),r(`hanokB`,e+9.2,t-3,-Math.PI/2,.8),r(`pagoda`,e-1,t+.4,0,1.35),r(`lantern`,e-4,t-3),r(`lantern`,e+2.4,t-3)}a(b,[[`choga`,-6,3.4,.5],[`choga`,6,3,-.6,.9],[`pagoda`,-4.4,-4,0,.9],[`jars`,4,-4.4,0],[`ruin`,-7,-2,1.1]]);{let[e,t]=x;for(let n=0;n<6;n++){let i=2.6+n*.62;r([`rampartC`,`rampart`,`rampartB`,`rampartC`,`rampartB`,`rampart`][n],e+Math.cos(i)*8.4,t-1+Math.sin(i)*8.4,Math.PI/2-i)}r(`banner`,e+3.4,t-3),r(`crates`,e+3.6,t+1,.5),r(`brazier`,e-2.6,t+3.6)}for(let[e,t,n]of[[-10.4,1,.1],[-5.6,.6,-.1]])r(`spikes`,e+0,t+9,n)},fields:[[-32,70,5,3.4],[8,78,5,3],[30,60,5,4],[42,44,4.6,4],[-40,30,5,4],[2,12,4.6,3.4],[-22,6,4.4,3.4],[10,-10,4,4],[22,-24,5,3],[32,-60,5,4],[34,-72,5,3.4],[-36,-8,5,4]],open:[[c,l,8],[d[0],d[1],6],[v[0],v[1],8],[m[0],m[1]-9,3]]}}),gyeonggi:()=>wl(hl,389,{doksan:`독산성`,haengju:`행주산성`,hanseong:`한성`},e=>e.line,({r:e,at:t,castles:n,P:r,bank:i,town:a,way:o,wetAt:s})=>{let[c,l]=t.jinwi,u=t.osan,d=t.namyang,f=t.balan,p=t.suwon,m=t.yongin,h=t.ansan,g=t.anyang,_=t.gwacheon,v=t.songpa,y=t.noryang,b=t.yangcheon,x=t.hyeeum,S=t.byeokje,C=t.goyang,w=t.nowon,[T,E,D]=n;return{packs:[{x:21,z:69,r:4.5,foes:{yari:7,sam:3},more:{yari:4}},{x:u[0],z:u[1],r:6,foes:{yari:7,sam:4,gun:2,shield:2},more:{yari:6,sam:4},must:!0},{x:d[0],z:d[1],r:6,foes:{yari:7,sam:4,bomb:2,captain:1},more:{yari:6,sam:4},must:!0},{x:f[0],z:f[1],r:6,foes:{yari:6,sam:4,gun:2},more:{sam:4,yari:4}},{x:T.x+3,z:T.z+8,r:4,foes:{yari:6,gun:3,shield:2}},{x:m[0],z:m[1],r:6,foes:{yari:7,sam:5,gun:3,captain:1},more:{yari:6,sam:4}},{x:h[0],z:h[1],r:6,foes:{yari:7,sam:5,bomb:2},more:{yari:6,sam:4}},{x:g[0],z:g[1],r:6,foes:{yari:8,sam:5,gun:2,shield:2},more:{yari:6,sam:5},must:!0},{x:y[0],z:y[1]+.6,r:5.4,foes:{yari:7,sam:5,gun:2,captain:1},more:{yari:7,sam:4},must:!0},{x:v[0],z:v[1],r:6,foes:{sam:6,gun:3,bomb:1},more:{yari:6,sam:3}},{x:b[0],z:b[1],r:5,foes:{yari:8,sam:4,gun:3,shield:2},more:{yari:6}},{x:x[0]+2,z:x[1],r:5,foes:{yari:7,sam:6},ambush:!0},{x:S[0],z:S[1]+1,r:6,foes:{yari:8,sam:6,gun:3,captain:1},more:{yari:7,sam:5},must:!0,captive:!0},{x:C[0],z:C[1],r:6,foes:{yari:7,sam:5,gun:2,bomb:2},more:{yari:6,sam:4},must:!0,captive:!0},{x:w[0]-3,z:w[1]-4,r:5,foes:{yari:7,sam:6,shield:3},more:{yari:6,sam:4},must:!0,captive:!0},{x:D.x-1,z:D.z+7,r:4,foes:{yari:7,gun:3,shield:3,captain:1}}].map((e,t)=>({...e,n:t})),chests:[{x:u[0]+4,z:u[1]-4},{x:d[0]-4,z:d[1]-4,point:1},{x:m[0]+4,z:m[1]-4},{x:h[0]-5,z:h[1]-3,point:1},{x:v[0]+1,z:v[1]-5,point:1},{x:S[0]+5,z:S[1]-2},{x:C[0]-3,z:C[1]-4,point:1},{x:w[0]-1,z:w[1]-8}].map((e,t)=>({...e,n:t})),rests:[{x:c-3.6,z:l-3.4,name:`진위 나루`},{x:T.x-6,z:T.z+6.4,name:`독산성 앞`},{x:p[0]+6.6,z:p[1]-5,name:`수원 역참`},{x:E.x+5.6,z:E.z+6.4,name:`행주산성 앞`},{x:_[0]+2.6,z:_[1]+4.6,name:`과천 고개`},{x:x[0]+1,z:x[1]-5,name:`혜음령`}].map((e,t)=>({...e,n:t})),areas:[{x:c,z:l,r:9,name:`진위`},{x:u[0],z:u[1],r:8,name:`오산 들`},{x:d[0],z:d[1],r:8,name:`남양 고을`},{x:f[0],z:f[1],r:8,name:`발안 장터`},{x:T.x,z:T.z+4,r:8,name:`독산성 앞`},{x:p[0],z:p[1],r:8,name:`수원`},{x:m[0],z:m[1],r:8,name:`용인 광교산`},{x:h[0],z:h[1],r:7,name:`안산`},{x:g[0],z:g[1],r:8,name:`안양`},{x:_[0],z:_[1],r:7,name:`과천`},{x:y[0],z:y[1],r:7,name:`노량진`},{x:v[0],z:v[1],r:8,name:`삼전도`},{x:b[0],z:b[1],r:6,name:`양천 나루`},{x:E.x,z:E.z+4,r:7,name:`행주산성 앞`},{x:x[0],z:x[1],r:7,name:`혜음령`},{x:S[0],z:S[1],r:8,name:`벽제관`},{x:C[0],z:C[1],r:8,name:`고양`},{x:w[0],z:w[1],r:7,name:`노원`},{x:D.x,z:D.z+4,r:7,name:`숭례문 앞`}],dress:()=>{{let[e,n]=t.doksan;r(`hallB`,e,n-5.6),r(`arbor`,e+7.6,n+1,.3,.9),r(`choga`,e-8,n+1,.9,.85),r(`crates`,e+3,n+6.4,.4),r(`rubble`,e-3,n+5,1,.8),r(`pine2`,e-5,n+7,0,.9)}{let[e,n]=t.haengju;r(`hallB`,e,n-5.6),r(`tent`,e-7.6,n,1.3),r(`tent`,e+7.6,n+.6,-1.3);for(let t of[-3,3])r(`banner`,e+t,n-.8);r(`haystack`,e+3.6,n+5.4,0,.8),r(`rubble`,e-4,n+5.6,2,.9)}{let[e,n]=t.hanseong;r(`hallB`,e,n-6.2,0,1.12),r(`hanokB`,e-8.8,n+.4,Math.PI/2-.25,.84),r(`hanokB`,e+8.8,n+.4,-Math.PI/2+.25,.84),r(`lantern`,e-3,n),r(`lantern`,e+3,n),r(`pagoda`,e+4.6,n+5.6,0,1.1),r(`rubble`,e-3,n+5,3),r(`snag`,e-7,n+7,1,1.1)}r(`choga`,c-7.4,l-4,.5),r(`choga`,c+7,l-3,-.5,.9),r(`choga`,c-6,l+5.4,.2,.9),r(`jars`,c+3.4,l-5.4),r(`cart`,c+1,l+5,2),r(`jangseung`,c-8.4,l+.4),r(`haystack`,c+8.4,l+2.6),a(u,[[`tent`,-5.4,-3,1.4],[`tent`,5,3.4,-1.2],[`banner`,3.6,-4.8,0],[`curtain`,0,-6.4,0],[`brazier`,-3.6,3,0],[`crates`,-5.6,2.4,.5],[`choga`,7,-4.4,-.8,.85]]),a(d,[[`choga`,-6.4,-2.4,.5],[`ruin`,5.6,-3.4,.3],[`tent`,5.4,3.6,-1.2],[`banner`,-3.4,4.6,0],[`brazier`,3.4,5.4,0],[`jars`,-5.6,3.6,0]]),a(f,[[`choga`,-6,-3.4,.5],[`choga`,6.2,3,-.5,.9],[`choga`,-3.6,6.8,.1,.85],[`jangseung`,2.8,-5.6,0],[`cart`,4.2,-3.8,.7],[`haystack`,-7.4,1.8,0,.8],[`wall`,7.2,-1.8,1.2]]),a(p,[[`choga`,-6.6,4.4,.4],[`choga`,7.4,1.4,-.6,.9],[`hanok`,0,-7.6,0,.8],[`jars`,3.4,-4.4,0],[`cart`,-4,-4.2,.7],[`jangseung`,9.6,-5.6,0]]),a(m,[[`tent`,-5.4,-3,1.3],[`banner`,3.8,-4.4,0],[`spikes`,-3,5,.3],[`brazier`,-4,2.8,0],[`tent`,5.4,2.4,-1.4],[`crates`,5,-2,.4]]),a(h,[[`choga`,-6.2,3,.6],[`choga`,5.8,4,-.5,.9],[`haystack`,-6.4,-2.6,0,.8],[`ruin`,5.4,-4,.3]]),a(g,[[`choga`,-6.4,-3.6,.4],[`choga`,7,-2.4,-.5,.9],[`ruin`,6.4,5,1.1],[`tent`,-5.4,4.4,1.3],[`banner`,3,-5,0],[`brazier`,3.6,4.4,0],[`crates`,-4,-5.8,.3]]),a(_,[[`choga`,-5.6,-3.4,.5],[`pagoda`,5,-3.4,0,.9],[`jangseung`,-3.4,3.6,0],[`choga`,6.6,3.4,-.6,.85]]),a(v,[[`tent`,-4.6,3.4,1.2],[`banner`,3.6,3.4,0],[`crates`,4.6,.6,.4],[`brazier`,-3.6,-3.2,0],[`spikes`,0,5.6,.1]]);{let e=i(y[0],y[1],`한강`),t=i(b[0],b[1],`한강`);r(`jetty`,e.x-Math.sin(e.a)*.6,e.z-Math.cos(e.a)*.6,e.a),r(`boat`,e.x+Math.sin(e.a)*1.8+3.4,e.z+Math.cos(e.a)*1.8,e.a+1.4),r(`boat`,e.x+Math.sin(e.a)*1.6-3.6,e.z+Math.cos(e.a)*1.6,e.a+1.8),r(`boat`,t.x+Math.sin(t.a)*1.8+4,t.z+Math.cos(t.a)*1.8,t.a+1.5),a(y,[[`choga`,-5.8,3.4,.5,.9],[`tent`,5.4,2.8,-1.2],[`banner`,-3.4,4.6,0],[`crates`,4.6,5.4,.4],[`brazier`,3.4,5.6,0]]),a(b,[[`choga`,6.4,3.4,-.5,.9],[`tent`,4.6,-1.4,-1.2],[`banner`,3.2,4.4,0],[`brazier`,-3.4,3.8,0]])}a(x,[[`jangseung`,-3.4,3.4,0],[`choga`,6.4,4,-.6,.85],[`spikes`,4.4,-4,.3],[`rock1`,-4.6,-3,0,1.2]]);{let[e,t]=S;r(`hall`,e,t-5.6,0,.85),r(`hanokB`,e-8.6,t+1,Math.PI/2,.8),r(`lantern`,e-3,t-1.6),r(`lantern`,e+3,t-1.6),r(`banner`,e+4.4,t+3.4),r(`tent`,e+7.4,t+3.6,-1.3),r(`brazier`,e-3.8,t+4.2)}a(C,[[`choga`,-5.6,3.4,.5],[`choga`,6,4,-.6,.9],[`tent`,5.4,-2,-1.3],[`banner`,2.6,-5,0],[`ruin`,-4.4,-4.4,.4],[`brazier`,3.4,3,0]]),a(w,[[`tent`,-8.4,-4,1.3],[`banner`,1.4,-5.4,0],[`spikes`,-4,1.4,.3],[`brazier`,-6.4,-.6,0],[`choga`,3.6,-6.4,-.7,.85]]);for(let[e,t,n]of[[25.4,27,.2],[-18.4,27.4,.1]])r(`spikes`,e,t,n)},fields:[[-38,66,5,4],[-30,58,5,3.4],[-40,34,5,4],[2,76,4.6,3],[20,60,3,2.6],[-30,8,5,4],[-42,-4,4.6,4],[-14,-4,4.4,3.4],[-22,26,4,3.4],[33,66,3,3],[-20,-72,4.6,3]],open:[[c,l,8],[p[0]+5,p[1]-4,5],[x[0],x[1],6],[_[0],_[1]+3,5]]}})},El={},eu=e=>El[e]||=ou(Tl[e]()),tu=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e),nu=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},ru=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=tu(e-n),a=tu(t-r);return(nu(n,r)*(1-i)+nu(n+1,r)*i)*(1-a)+(nu(n,r+1)*(1-i)+nu(n+1,r+1)*i)*a},iu=e=>e.waters||[{line:e.water,half:1.95}],au=(e,t,[n,r,i,a])=>{let o=Math.abs(e-n)-i+1.3,s=Math.abs(t-r)-a+1.3;return Math.hypot(Math.max(0,o),Math.max(0,s))+Math.min(0,Math.max(o,s))-1.3+(ru(e*.5+9,t*.5)-.5)*.7};function ou(e){let[t,n]=e.size,r=iu(e),i=(e,t)=>{let n=99;for(let i of r)n=Math.min(n,vl(e,t,i.line)-i.half);return n};e.height=(r,a)=>{if(e.hill){let o=e.hill(r,a),s=Math.max(Math.abs(r)-t,Math.abs(a)-n),c=i(r,a),l=ru(r*.17,a*.17)-.5,u=tu((o-.05)/.22)*(.7+o*7.5)*(1+l*.7);return s>0&&(u=(u*1.5+tu(s/10)*3+s*.1)*(a>n?.35:1)),u*=tu((c-.6)/5),c<.5?u-.6*tu((.5-c)/1.6):u}let o=Math.abs(r)-t+.6,s=-a-n-(e.wall===void 0?0:Math.abs(r)<26?9:2),c=a-n-1,l=i(r,a),u=0,d=Math.max(o,s),f=ru(r*.07,a*.07)*.65+ru(r*.19,a*.19)*.35;d>0&&(u+=(1-Math.exp(-((d/9)**1.5)))*(3.5+9*f)+d*.16*(1+f)),c>0&&(u+=tu(c/12)*1.6*f);let p=a-e.ridge.at(r)+1.5,[m,h]=e.ridge.gap,g=Math.max(m-r,r-h);return g>-1&&(u=Math.max(u,tu(1-Math.abs(p)/5.2)*tu((g+1)/5)*(2.6+2.4*f))),u*=tu((l-1)/9),l<.5&&(u-=.6*tu((.5-l)/1.6)),u};let a=_l(909),o=[],s=e=>Math.abs(e.x)>t-.5||e.z<-n+.5||e.z>n+2;for(let t of e.put){if(t.k===`tuft`||t.k===`rice`||s(t)&&/^(rock2|pine|oak)/.test(t.k))continue;let n=e.height(t.x,t.z);if(t.k===`rock2`&&n>.6){if(a()<.45)continue;o.push({...t,y:n-.5-a()*.5,s:t.s*(.65+a()*.55)})}else o.push(n>.12&&/^(pine|oak|bush|rock)/.test(t.k)?{...t,y:n-.1}:t)}for(let r=0;r<5200;r++){let r=(a()*2-1)*(t+30),s=(a()*2-1)*(n+26),c=e.height(r,s),l=Math.max(Math.abs(r)-t,-s-n,s-n);if(c<.5&&(l<3||e.hill)||i(r,s)<1.5||a()>(l>14?.34:.62)*(.35+ru(r*.11+40,s*.11))||l<2.5&&l>-1&&a()<.5)continue;let u=a(),d=ru(r*.06,s*.06+7)>.5?u<.75?`pine2`:`pine1`:u<.7?`oak`:`pine1`;o.push(a()<.09?{k:`rock2`,x:r,z:s,y:c-.7,a:a()*gl,s:(l>4?.6:.3)+a()*(l>4?.8:.35)}:a()<.16?{k:`bush`,x:r,z:s,y:c-.05,a:a()*gl,s:.9+a()*.8}:{k:d,x:r,z:s,y:c-.15,a:a()*gl,s:.85+a()*.65})}for(let t of e.paddies){let[e,n,r,i]=t;for(let s=-r;s<r;s+=.56)for(let r=-i;r<i;r+=.5){let i=e+s+a()*.1,c=n+r+a()*.1;au(i,c,t)<-.55&&a()<.96&&o.push({k:`rice`,x:i,z:c,a:a()*6,s:.72+a()*.3})}}let c=(t,n)=>e.roads.every(e=>vl(t,n,e)>2.2);for(let e of r)for(let n=1;n<e.line.length;n++){let[r,s]=e.line[n-1],[l,u]=e.line[n],d=Math.hypot(l-r,u-s)||1;for(let n=0;n<d*1.6;n++){let n=a(),f=(a()<.5?-1:1)*(e.half+.25+a()*a()*1.5),p=r+(l-r)*n-(u-s)/d*f,m=s+(u-s)*n+(l-r)/d*f;Math.abs(p)>t+20||!c(p,m)||i(p,m)<.1||o.push(a()<.2?{k:`rock1`,x:p,z:m,y:-.12,a:a()*6,s:.16+a()*.3}:{k:`reed`,x:p,z:m,y:-.12,a:a()*6,s:.8+a()*.7})}}{let t=_l(77);for(let r of o)if(/^(pine|oak)/.test(r.k)){let i=99;for(let t of e.burn)i=Math.min(i,Math.hypot(t.x-r.x,t.z-r.z));let a=(e.castles||[]).some(e=>Math.hypot((r.x-e.x)/(e.w/2+8),(r.z-e.z+e.d/2)/(e.d/2+9))<1);t()<(a?.8:i<13?.5:.1)*(r.z>n-24&&e.ridge?.3:1)&&(r.k=`snag`,r.s=Math.min(1.35,r.s*1.05))}}return e.show=o,e}var su={hp:100,speed:5.4,radius:.38,arrows:12,maxArrows:12,slash:[{clip:`slash1`,dur:.42,hit:.15,chain:.24,range:2.15,arc:1.25,dmg:16,push:1.6,step:1.1,stop:.045},{clip:`slash2`,dur:.42,hit:.15,chain:.24,range:2.15,arc:1.25,dmg:16,push:1.6,step:1.1,stop:.045},{clip:`slash3`,dur:.62,hit:.27,chain:.46,range:2.75,arc:1.75,dmg:34,push:5,step:1.6,stop:.09,heavy:!0},{clip:`spin`,dur:.74,hit:.22,chain:.6,range:3.1,arc:3.2,dmg:38,push:6.5,step:.8,stop:.1,heavy:!0,spin:!0,name:`회오리 베기`}],kick:{clip:`kick`,dur:.5,hit:.16,chain:.34,range:2.1,arc:.95,dmg:14,push:24,step:.9,stop:.08,heavy:!0,launch:!0,name:`밀어차기`},leap:{dur:.56,at:.2,dist:3.6,safe:.3,arrows:3,fan:.17,dmg:26,name:`물러나 쏘기`},pierce:{clip:`pierce`,dur:.56,hit:.15,chain:.4,range:3.4,arc:.42,dmg:52,push:7,step:3,stop:.1,heavy:!0,through:!0,name:`꿰뚫기`},guard:{dur:.42,window:.22,daze:1.3,spirit:12,boss:2},counter:{clip:`rise`,dur:.56,hit:.13,chain:.36,range:3.2,arc:.9,dmg:92,push:7,step:2.8,stop:.13,heavy:!0,through:!0,name:`되받아 베기`},brink:{window:.22,slow:.75,keep:1.4},crash:{speed:4.5,dmg:16,wall:22},dash:{clip:`dash`,dur:.46,hit:.13,chain:.28,range:2.6,arc:1.2,dmg:26,push:3.2,step:3.2,stop:.06,heavy:!0},bow:{full:.8,min:.22,dmgMin:10,dmgMax:42,speedMin:17,speedMax:34,turn:.45,release:.34},roll:{dur:.46,safe:.35,dist:4.2,dashWindow:.25},hurt:{dur:.3,safe:.7},spirit:{max:100,hit:3,kill:7,arrow:4},call:{dur:.84,go:.4,free:.56,kind:`rain`,radius:6.5,waves:5,gap:.16,dmg:22},arrowPerKill:2,mend:{wave:.35,counter:.07}},cu=(e,t)=>su.slash.map(n=>({...n,dmg:Math.round(n.dmg*e),range:n.range+t})),lu={sword:{...su,id:`sword`,name:`검사`,title:`환도를 든 의병`,note:`단단하고 칼이 길다. 적진 한가운데로 뛰어든다`,bars:{체력:5,칼:5,활:0,빠르기:3},hp:120,speed:5.3,arrows:0,maxArrows:0,arrowPerKill:0,slash:cu(1.15,.2),guard:{...su.guard,window:.25},leap:null,quake:{clip:`slash3`,dur:.64,hit:.27,chain:.48,range:3.3,arc:3.2,dmg:44,push:9,step:.3,stop:.1,heavy:!0,slam:!0,name:`땅 가르기`},bow:{...su.bow,gale:!0,full:.7,min:.22,dmgMin:20,dmgMax:72,far:[3,9],wide:.95,speed:22,turn:.35,release:.46},words:{skill:[`환도`,`칼바람`],hold:`칼바람`,two:`땅 가르기`,twoNote:`둘레의 적을 한꺼번에 날립니다`,lesson:`<kbd>오른쪽 버튼</kbd> 을 누르고 있다가 칼이 반짝이면 놓으세요. 칼바람이 나갑니다`,wall:`성벽 위의 조총병은 화살비로 쓰러뜨릴 수 있습니다`}},bow:{...su,id:`bow`,name:`궁수`,title:`활을 든 의병`,note:`빠르고 멀리 쏜다. 적을 누르면 그 자리에서 활을 쏜다`,bars:{체력:3,칼:2,활:5,빠르기:5},hp:112,speed:5.9,arrows:24,maxArrows:24,refill:.85,slash:cu(.9,0),shoots:10.5,quick:.5,leap:{...su.leap,arrows:5,fan:.15,dmg:36},bow:{...su.bow,full:.58,min:.16,dmgMin:24,dmgMax:78,speedMin:24,speedMax:38,turn:.7,release:.22},words:{skill:[`환도`,`활`],hold:`활`,two:`물러나 쏘기`,twoNote:`화살 다섯 발`,lesson:`먼 적을 <kbd>왼쪽 클릭</kbd> 하면 바로 쏩니다. <kbd>오른쪽 버튼</kbd> 을 누르고 있다가 활이 반짝이면 놓으세요. 꿰뚫는 화살이 나갑니다`,wall:`성벽 위의 조총병은 활로 쏠 수 있습니다`}}};su.words=lu.bow.words;var uu={yari:{model:`yari`,name:`창병`,hp:56,speed:2.9,radius:.36,keep:2.1,front:.45,atk:[{clip:`thrust`,hitClip:.62,dur:1.15,windup:.72,range:2.9,arc:.32,dmg:13,lunge:.9,pick:1.2},{clip:`thrust`,hitClip:.62,dur:.92,windup:.66,range:2.9,arc:.3,dmg:10,lunge:.6,next:2,pick:.8},{clip:`thrust`,hitClip:.62,dur:1.1,windup:.44,range:3,arc:.3,dmg:11,lunge:1.1},{clip:`sweep`,hitClip:.5,dur:1.45,windup:.85,range:2.7,arc:1.25,dmg:14,lunge:.3,firm:!0,pick:.6}],rest:[.8,1.6],weight:1},sam:{model:`sam`,name:`사무라이`,hp:78,speed:3.6,radius:.38,keep:1.7,guard:.55,atk:[{clip:`slash1`,hitClip:.15,dur:.95,windup:.55,range:2,arc:1,dmg:12,lunge:.8},{clip:`slash3`,hitClip:.27,dur:1.35,windup:.85,range:2.4,arc:.9,dmg:20,lunge:1.4,firm:!0},{clip:`slash1`,hitClip:.15,dur:1.55,windup:.7,range:1.5,arc:.8,dmg:16,lunge:4.4,rush:!0,pick:.7}],rest:[.6,1.3],weight:1.2},gun:{model:`gun`,name:`조총병`,hp:30,speed:2.6,radius:.36,keep:9,flee:4.2,shoot:{aim:.9,lock:.22,dmg:18,range:16,after:2.6},rest:[.6,1.4],weight:.9},shield:{model:`yari`,name:`방패병`,scale:1.04,hp:64,speed:2.5,radius:.42,keep:1.9,board:3,wide:1.05,turn:2,atk:[{clip:`bash`,hitClip:.42,dur:1.25,windup:.7,range:1.7,arc:.8,dmg:12,lunge:1.6},{clip:`thrust`,hitClip:.62,dur:1.25,windup:.8,range:2.8,arc:.3,dmg:13,lunge:.4}],rest:[.9,1.7],weight:1.8},bomb:{model:`yari`,name:`화약병`,hp:34,speed:2.8,radius:.36,keep:7.5,flee:4.5,rest:[1.4,2.8],weight:.9,toss:{windup:.85,dur:1.5,range:11,fly:.95,r:1.9,dmg:14,burn:2.8,tick:3}},captain:{model:`sam`,name:`깃발 대장`,scale:1.08,hp:150,speed:3.2,radius:.42,keep:4.8,guard:.4,atk:[{clip:`slash1`,hitClip:.15,dur:.95,windup:.52,range:2.2,arc:1,dmg:14,lunge:.9,next:1},{clip:`slash2`,hitClip:.15,dur:1.2,windup:.42,range:2.3,arc:1,dmg:14,lunge:1.1}],rest:[.7,1.4],weight:1.7,order:{every:6.5,windup:1.1,r:8,fire:4.5,speed:1.25},fall:{r:9,daze:1.3}},vanguard:{model:`boss`,name:`다치바나 무네시게`,title:`선봉장`,boss:!0,scale:1.22,hp:1250,speed:3.9,radius:.5,keep:2.2,weight:6,rest:[.55,1.1],atk:[{clip:`slash1`,hitClip:.15,dur:.9,windup:.5,range:2.7,arc:1.1,dmg:14,lunge:1.6,next:1},{clip:`slash2`,hitClip:.15,dur:1.05,windup:.42,range:2.7,arc:1.1,dmg:14,lunge:1.6},{clip:`slash3`,hitClip:.27,dur:2.3,windup:1.05,range:4.6,arc:.55,dmg:30,lunge:.4,wave:!0,open:1.1,pick:2},{clip:`slash3`,hitClip:.27,dur:1.9,windup:.95,range:3.1,arc:3.2,dmg:24,lunge:0,spin:!0,open:.8,pick:1.4}]}};Object.assign(uu,{spearlord:{model:`yari`,name:`고바야카와 다카카게`,title:`쌍창 장수`,boss:!0,scale:1.22,hp:1100,speed:3.5,radius:.5,keep:2.6,weight:6,front:.7,turn:3.2,rest:[.5,1],hint:`앞은 막힙니다. 옆과 뒤를 노리세요`,atk:[{clip:`thrust`,hitClip:.62,dur:1,windup:.6,range:3.7,arc:.3,dmg:13,lunge:.8,next:1},{clip:`thrust`,hitClip:.62,dur:1.2,windup:.48,range:3.7,arc:.3,dmg:13,lunge:1},{clip:`thrust`,hitClip:.62,dur:2.6,windup:1,range:2.2,arc:.8,dmg:23,lunge:7.5,rush:!0,open:1.5,pick:1.8},{clip:`sweep`,hitClip:.5,dur:1.9,windup:.9,range:3.6,arc:3.2,dmg:20,lunge:0,spin:!0,open:.7,pick:1.1}]},gunlord:{model:`gun`,name:`하치스카 이에마사`,title:`철포 대장`,boss:!0,scale:1.22,hp:1200,speed:3.2,radius:.5,keep:8.5,flee:5,weight:5,rest:[.4,.9],hint:`나무 상자 뒤에 숨으면 총알이 막힙니다`,shoot:{aim:1.15,lock:.3,dmg:14,range:20,after:2,fan:[-.17,0,.17]}}}),Object.assign(uu,{rider:{model:`yari`,name:`고니시 유키나가`,title:`기마 장수`,boss:!0,scale:1.2,hp:1450,speed:5.2,radius:.7,keep:6.5,weight:8,turn:3.4,rest:[.5,1],hint:`돌기둥이나 벽을 등지고 돌진을 꾀어내세요`,ride:{windup:.95,lock:.24,speed:15,max:15,width:1.15,dmg:22,brake:.7,thrown:2.8,foot:13,mount:.9,armour:.55,wall:90},stomp:{clip:`ride`,hitClip:.4,dur:1.5,windup:.85,range:3.4,arc:3.2,dmg:20,lunge:0,spin:!0,stomp:!0,open:.4},atk:[{clip:`thrust`,hitClip:.62,dur:1,windup:.52,range:3.6,arc:.32,dmg:15,lunge:1.4,next:1},{clip:`thrust`,hitClip:.62,dur:1.2,windup:.42,range:3.6,arc:.32,dmg:15,lunge:1.2},{clip:`sweep`,hitClip:.5,dur:1.8,windup:.85,range:3.5,arc:3.2,dmg:20,lunge:0,spin:!0,open:.8}]}});var du=(e,t)=>[...uu[e].atk,...t];uu.vanguard.rage={speed:4.4,rest:[.35,.8],call:{yari:3,sam:1},text:`칼바람이 세 갈래로 갈라집니다`,atk:du(`vanguard`,[{clip:`slash1`,hitClip:.15,dur:.75,windup:.5,range:2.7,arc:1.1,dmg:13,lunge:1.8,next:5,pick:1.4},{clip:`slash2`,hitClip:.15,dur:.75,windup:.42,range:2.7,arc:1.1,dmg:13,lunge:1.8,next:6},{clip:`slash3`,hitClip:.27,dur:1.9,windup:.62,range:3.1,arc:3.2,dmg:22,lunge:0,spin:!0,open:1},{clip:`slash3`,hitClip:.27,dur:2.4,windup:1.1,range:4.6,arc:.75,dmg:28,lunge:.4,wave:!0,fan:[-.42,0,.42],open:1.3,pick:2.2}])},uu.spearlord.rage={speed:3.9,rest:[.3,.7],call:{yari:2,shield:1},text:`돌진이 두 번 이어집니다`,atk:du(`spearlord`,[{clip:`thrust`,hitClip:.62,dur:1.5,windup:.95,range:2.2,arc:.8,dmg:22,lunge:7,rush:!0,next:5,pick:2.4},{clip:`thrust`,hitClip:.62,dur:2.5,windup:.8,range:2.2,arc:.8,dmg:20,lunge:7,rush:!0,open:1.7}])},uu.gunlord.rage={rest:[.3,.7],call:{gun:2,shield:1},text:`총구가 다섯으로 늘고 화약 항아리를 던집니다`,shoot:{...uu.gunlord.shoot,aim:1.05,after:1.7,fan:[-.34,-.17,0,.17,.34]},toss:{windup:.8,dur:1.3,range:13,fly:.95,r:2.1,dmg:18,burn:3.2,tick:4}},uu.rider.rage={speed:5.6,rest:[.35,.8],call:{yari:3,sam:1},text:`돌진이 두 번 이어집니다`,ride:{...uu.rider.ride,windup:.9,speed:16.5,twice:!0}},Object.assign(uu,{siegelord:{model:`sam`,name:`호소카와 다다오키`,title:`공성 대장`,boss:!0,scale:1.38,hp:1240,speed:3.5,radius:.5,keep:4.2,weight:6,guard:.35,rest:[.55,1.1],hint:`항아리가 부채꼴로 날아옵니다. 사이로 파고들어 붙으세요`,toss:{windup:.85,dur:1.4,range:13,fly:1,r:1.9,dmg:13,burn:2.8,tick:3,fan:[-.5,0,.5]},atk:[{clip:`slash1`,hitClip:.15,dur:.95,windup:.5,range:2.7,arc:1.1,dmg:15,lunge:1.8,next:1},{clip:`slash2`,hitClip:.15,dur:1.1,windup:.42,range:2.7,arc:1.1,dmg:15,lunge:1.8},{clip:`slash3`,hitClip:.27,dur:2.2,windup:1,range:3.2,arc:3.2,dmg:26,lunge:0,spin:!0,open:1.1,pick:1.5},{clip:`slash1`,hitClip:.15,dur:1.9,windup:.85,range:1.9,arc:.8,dmg:20,lunge:6.4,rush:!0,open:.9,pick:1.2}]},twinA:{model:`sam`,name:`깃카와 히로이에`,title:`쌍검 장수`,boss:!0,pair:!0,scale:1.27,hp:680,speed:4.5,radius:.45,keep:2.2,weight:4,guard:.35,rest:[.6,1.2],hint:`빠른 쪽과 무거운 쪽이 번갈아 칩니다. 하나를 쓰러뜨리면 남은 하나가 사나워집니다`,atk:[{clip:`slash1`,hitClip:.15,dur:.72,windup:.46,range:2.4,arc:1,dmg:12,lunge:1.8,next:1},{clip:`slash2`,hitClip:.15,dur:.72,windup:.43,range:2.4,arc:1,dmg:12,lunge:1.8,next:2},{clip:`slash1`,hitClip:.15,dur:1.5,windup:.42,range:2.4,arc:1,dmg:14,lunge:2,open:.7},{clip:`slash1`,hitClip:.15,dur:1.8,windup:.75,range:1.8,arc:.8,dmg:17,lunge:6.6,rush:!0,open:.9,pick:1.6}]},twinB:{model:`sam`,name:`모리 모토야스`,title:`쌍검 장수`,boss:!0,pair:!0,scale:1.4,hp:800,speed:3.4,radius:.5,keep:2.4,weight:6,guard:.5,rest:[1,1.8],atk:[{clip:`slash3`,hitClip:.27,dur:2,windup:.95,range:4.4,arc:.55,dmg:24,lunge:.4,wave:!0,open:1,pick:1.8},{clip:`slash1`,hitClip:.15,dur:1.2,windup:.62,range:2.8,arc:1.1,dmg:17,lunge:1.4},{clip:`slash3`,hitClip:.27,dur:1.9,windup:.95,range:3.1,arc:3.2,dmg:22,lunge:0,spin:!0,open:.8}]}}),uu.siegelord.rage={speed:4,rest:[.35,.8],call:{shield:2,bomb:1},text:`항아리가 다섯으로 늘어납니다`,toss:{...uu.siegelord.toss,windup:.7,fan:[-.9,-.45,0,.45,.9]}},uu.twinA.rage={speed:5,rest:[.3,.7],call:{},text:`남은 하나가 미친 듯이 달려듭니다`},uu.twinB.rage={speed:4.1,rest:[.5,1],call:{},text:`칼바람이 세 갈래로 갈라집니다`,atk:du(`twinB`,[{clip:`slash3`,hitClip:.27,dur:2.2,windup:1,range:4.6,arc:.7,dmg:24,lunge:.4,wave:!0,fan:[-.42,0,.42],open:1.2,pick:2.4}])},Object.assign(uu,{damlord:{model:`sam`,name:`우키타 히데이에`,title:`물길을 쥔 장수`,boss:!0,scale:1.34,hp:1160,speed:3.9,radius:.5,keep:2.6,weight:6,rest:[.55,1.1],hint:`칼바람이 물결처럼 두 번 밀려옵니다. 첫 물결 뒤에 바로 움직이지 마세요`,atk:[{clip:`slash1`,hitClip:.15,dur:.9,windup:.48,range:2.7,arc:1.1,dmg:15,lunge:1.7,next:1},{clip:`slash2`,hitClip:.15,dur:1.05,windup:.42,range:2.7,arc:1.1,dmg:15,lunge:1.7},{clip:`slash3`,hitClip:.27,dur:1.25,windup:.95,range:4.6,arc:.6,dmg:20,lunge:.3,wave:!0,fan:[-.36,0,.36],next:3,pick:2.2},{clip:`slash3`,hitClip:.27,dur:2.3,windup:.85,range:4.6,arc:.6,dmg:20,lunge:.3,wave:!0,fan:[-.18,.18],open:1.3},{clip:`slash3`,hitClip:.27,dur:1.9,windup:.95,range:3.2,arc:3.2,dmg:24,lunge:0,spin:!0,open:.8,pick:1.2}]},hordelord:{model:`gun`,name:`이시다 미쓰나리`,title:`물량 대장`,boss:!0,scale:1.3,hp:1500,speed:3.4,radius:.5,keep:7.5,flee:4.2,weight:5,rest:[.5,1],hint:`북을 치면 둘레의 적이 사나워집니다. 적을 뚫고 대장에게 붙으세요`,order:{every:9,windup:1.2,r:11,fire:5,speed:1.25},shoot:{aim:1.1,lock:.3,dmg:14,range:20,after:2.2,fan:[-.1,.1]}},righthand:{model:`sam`,name:`오타니 요시쓰구`,title:`총대장의 오른팔`,boss:!0,scale:1.4,hp:1050,speed:4.1,radius:.5,keep:2.6,weight:7,guard:.45,rest:[.45,.95],hint:`돌진 뒤에 한 번 더 돌진합니다. 두 번째를 피한 뒤가 빈틈입니다`,atk:[{clip:`slash1`,hitClip:.15,dur:.78,windup:.48,range:2.8,arc:1.1,dmg:15,lunge:1.8,next:1},{clip:`slash2`,hitClip:.15,dur:.78,windup:.42,range:2.8,arc:1.1,dmg:15,lunge:1.8,next:2},{clip:`slash3`,hitClip:.27,dur:1.9,windup:.62,range:3.2,arc:1.2,dmg:22,lunge:1.4,open:.9},{clip:`slash1`,hitClip:.15,dur:1.2,windup:.8,range:2,arc:.8,dmg:17,lunge:6.8,rush:!0,next:4,pick:1.8},{clip:`slash2`,hitClip:.15,dur:2,windup:.58,range:2,arc:.8,dmg:17,lunge:6.8,rush:!0,open:1.5},{clip:`slash3`,hitClip:.27,dur:2.2,windup:1,range:4.6,arc:.6,dmg:24,lunge:.4,wave:!0,fan:[-.42,0,.42],open:1,pick:1.4}]}}),uu.damlord.rage={speed:4.4,rest:[.35,.8],call:{gun:2,sam:1},text:`물결이 다섯 갈래로 갈라집니다`,atk:du(`damlord`,[{clip:`slash3`,hitClip:.27,dur:2.4,windup:1.05,range:4.6,arc:.8,dmg:24,lunge:.4,wave:!0,fan:[-.8,-.4,0,.4,.8],open:1.4,pick:2.6}])},uu.hordelord.rage={rest:[.35,.8],call:{yari:4,sam:2,shield:1},text:`부하를 끝없이 불러냅니다`,order:{...uu.hordelord.order,every:6.5},shoot:{...uu.hordelord.shoot,fan:[-.22,0,.22],after:1.9}},uu.righthand.rage={speed:4.7,rest:[.3,.65],call:{captain:1,sam:1},text:`두건을 벗어 던지고 쉴 새 없이 몰아칩니다`,atk:du(`righthand`,[{clip:`slash3`,hitClip:.27,dur:1.9,windup:.9,range:3.3,arc:3.2,dmg:25,lunge:0,spin:!0,next:7,pick:2},{clip:`slash1`,hitClip:.15,dur:2.1,windup:.6,range:2,arc:.8,dmg:20,lunge:7.2,rush:!0,open:1.3}])};var fu={yari:[.05],gun:[.05],sam:[.08],shield:[.09],bomb:[.08],captain:[.6,2,1],boss:[1,5,2],chest:[1,2,1],reach:1.25},pu={at:.5,dur:1.5,armour:.35};Object.assign(uu,{banner:{prop:!0,name:`왜군 깃대`,hp:170,radius:.36,speed:0,weight:99,rest:[9,9],aura:6.5},store:{prop:!0,name:`화약 더미`,hp:130,radius:.8,speed:0,weight:99,rest:[9,9],blast:{r:3.8,dmg:95,hurt:24,fuse:1}},dam:{prop:!0,name:`물막이 둑`,hp:150,radius:1,speed:0,weight:99,rest:[9,9],blast:{r:5.4,dmg:70,hurt:0,fuse:.45,water:!0}},climb:{prop:!0,name:`공성 사다리`,hp:150,radius:.7,speed:0,weight:99,rest:[9,9]},horseman:{model:`yari`,name:`기마병`,hp:90,speed:5,radius:.55,keep:6,weight:3,turn:3.4,rest:[.9,1.9],ride:{windup:1.05,lock:.3,speed:14,max:15,width:1,dmg:17,brake:.8,thrown:2,foot:1e9,mount:1,armour:.35,wall:40},stomp:{...uu.rider.stomp,dmg:12,range:2.8},atk:uu.yari.atk}});var mu={banners:{prop:`banner`,say:`적의 깃대 셋을 베어 넘겨라`,sub:`깃대 둘레의 적은 더 거셉니다. 깃대가 서 있는 동안 적이 더 몰려옵니다`,line:`깃대를 베어 넘기세요`,done:`깃대가 모두 쓰러졌다`},stores:{prop:`store`,say:`화약 더미 셋을 터뜨려라`,sub:`성벽 뒤 조총대가 줄지어 쏩니다. 붉은 줄에서 비키거나 상자 뒤로 숨으세요`,line:`화약 더미를 터뜨리세요`,done:`화약이 모두 날아갔다`,salvo:{every:6.2,wait:1.4,gap:3.2,wide:.5,dmg:13}},climbs:{prop:`climb`,say:`성벽에 걸린 사다리 셋을 부숴라`,sub:`사다리가 남아 있는 동안 적이 그리로 계속 넘어옵니다`,line:`사다리를 부수세요`,done:`사다리가 모두 무너졌다`,climb:6.5},dams:{prop:`dam`,say:`물길을 막은 둑 셋을 터뜨려라`,sub:`둑이 터지면 물살이 둘레의 적을 휩쓸어 갑니다. 적이 모였을 때 터뜨리세요`,line:`둑을 터뜨리세요`,done:`산성에 다시 물이 흐른다`},hwacha:{engine:`hwacha`,need:1.5,times:2,pause:5,r:1,say:`화차를 쏘아 언덕을 지켜라`,sub:`화차 곁에 잠시 서 있으면 불이 붙습니다. 화차마다 두 번씩 쏘세요`,line:`화차를 쏘세요`,done:`화살이 언덕을 뒤덮었다`},bell:{engine:`bell`,need:1.9,times:3,pause:7,r:1.3,ring:13,say:`종루의 큰 종을 세 번 울려라`,sub:`종 곁에 잠시 서 있으면 울립니다. 울릴 때마다 적이 비틀거리고 숨은 백성이 달려옵니다`,line:`종을 울리세요`,done:`한성이 깨어났다`},captains:{say:`깃발 대장 셋을 쓰러뜨려라`,sub:`대장이 북을 치면 둘레의 적이 사나워집니다. 대장부터 노리세요`,line:`깃발 대장을 쓰러뜨리세요`,done:`적의 지휘가 무너졌다`,ride:`captain`,most:1,every:5},horsemen:{say:`기마병을 말에서 떨어뜨려라`,sub:`돌기둥을 등지고 돌진을 꾀거나, 세게 치거나, 끝까지 당긴 활로 쏘세요`,line:`기마병을 떨어뜨리세요`,done:`기마대가 무너졌다`,ride:`horseman`,most:2,every:3.4}},hu={militia:{name:`의병`,model:`militia`,speed:4.9,radius:.36,near:3,see:9,atk:{clip:`thrust`,hitClip:.62,dur:1,hit:.42,range:2.7,arc:.4,dmg:9,push:1.4},gap:1.1},monk:{name:`승병`,model:`monk`,speed:5,radius:.4,near:2.4,see:8,atk:{clip:`slash1`,dur:.75,hit:.32,range:2.5,arc:1.3,dmg:15,push:2.4},gap:.7,skill:{clip:`slash3`,dur:1,hit:.5,radius:4.2,dmg:34,push:7,cool:14}},hong:{name:`홍의장군`,full:`홍의장군 곽재우`,model:`militia`,look:`hong`,speed:5.4,radius:.4,near:2.6,see:10,atk:{clip:`thrust`,hitClip:.62,dur:.86,hit:.38,range:3,arc:.5,dmg:19,push:2.6},gap:.7,skill:{clip:`thrust`,hitClip:.62,dur:.9,hit:.45,radius:5,dmg:40,push:8,cool:13,say:`몰아치기`}},gwon:{name:`권율`,full:`도원수 권율`,model:`militia`,look:`gwon`,speed:5,radius:.4,near:2.6,see:10,atk:{clip:`thrust`,hitClip:.62,dur:.9,hit:.4,range:3,arc:.6,dmg:22,push:3},gap:.7,skill:{clip:`thrust`,hitClip:.62,dur:.95,hit:.45,radius:5.4,dmg:44,push:9,cool:13,say:`일갈`}}},gu={near:2,set:2.4,fuse:3.4,radius:6.2,hurt:40,dmg:400},_u={r:.34,radius:3.4,dmg:75,hurt:22,fuse:.28,roll:10},vu={see:7.5,ambush:2},yu={attackers:3,shooters:2,throwers:2},bu={wake:30,leave:24,back:13,ambush:6,chest:{hp:.35,spirit:35},rest:2.6,calm:14},U={"last-fortress":{kegs:[[-5.5,-5],[5.8,-4.2],[-10.5,2.5],[9.8,4.6]],name:`마지막 산성`,scene:`fortress`,mood:`dusk`,note:`성문과 사다리로 밀려드는 적을 막아 내세요. 공세를 네 번 버티면 이깁니다.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},solids:[],ladders:[{x:-9.4,z:-9.3},{x:9.4,z:-9.3}],waves:[{yari:10,sam:2,most:7,every:.7},{yari:11,sam:4,gun:3,most:9,every:.6,ladders:!0},{yari:12,sam:6,gun:3,most:10,every:.6,ladders:!0},{vanguard:1,yari:6,sam:1,gun:1,most:4,every:3.6}]},jeolla:{name:`전라도`,land:`jeolla`,mood:`morning`,next:`geumsan`,note:``,size:[42,72],front:-68.3,start:64,edge:16.4,tip:`길은 여러 갈래입니다. 먼저 화약을 빼앗으세요`,gate:{x:0,z:-70,w:1.6},plant:{x:0,z:-66.9},wall:[-7.5,7.5],help:{yari:12,sam:5,most:9,every:.7}},"cheongju-out":{name:`충청도 서쪽`,land:`chungcheong`,mood:`morning`,next:`cheongju`,note:``,tip:`법주사의 승병이 도우려 기다립니다. 화약은 두 곳에 있습니다`,packs:[0,1,2,3,4],rest:0,meet:{rest:1,kind:`monk`},stop:[`적이 길을 막고 있다`,`청주성을 되찾아야 북쪽으로 갈 수 있습니다`],quiet:[4],size:[54,86],front:-21,door:37.2,walk:34.5,start:64,startX:-25,edge:15,gate:{x:-19,z:35.5,w:1.6},plant:{x:-19,z:38.6},wall:[-7.5,7.5],help:{yari:9,sam:5,gun:2,most:9,every:.8}},geumsan:{kegs:[[-4.6,-5.6],[4.8,-5],[9.8,-1],[-9,4.4]],name:`금산성`,before:`jeolla`,start:10,scene:`in-mountain`,mood:`morning`,note:`마을을 나서 개울과 웅치 고개를 지나 금산성까지 걸어갑니다. 성 안에서는 적의 깃대 셋을 베어야 합니다.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-6.2,z:-9.9},{x:6.2,z:-9.9},{x:-11,z:-4.4},{x:11,z:-1.6}],waves:[{yari:11,shield:2,most:8,every:.6},{yari:7,sam:2,gun:1,shield:1,most:7,every:.8,ladders:!0,task:`banners`,at:[[-10,8.5],[9,-6],[8,8.5]],more:[`yari`,`yari`,`sam`]},{spearlord:1,yari:5,most:3,every:3.6}]},cheongju:{kegs:[[-6.4,-5.4],[6.2,-5.8],[9.2,2.6],[-9.4,1.6]],name:`청주성`,before:`cheongju-out`,start:10.5,scene:`in-town`,mood:`night`,ally:`monk`,note:`금강 나루에서 청주성까지 걸어갑니다. 성 안에서는 승병이 함께 싸웁니다. 성벽 뒤 조총대의 일제사격을 피하며 화약 더미 셋을 터뜨리세요.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-7.4,z:-9.9},{x:7.4,z:-9.9},{x:-11.8,z:-4},{x:11.8,z:-2}],waves:[{gun:4,yari:8,bomb:2,shield:2,most:11,every:.5},{sam:6,yari:7,bomb:2,shield:3,captain:1,most:9,every:.65,ladders:!0,task:`stores`,at:[[-11,-7],[10.5,-6.5],[.5,9]],more:[`yari`,`shield`,`sam`]},{gunlord:1,gun:2,sam:5,shield:3,bomb:1,most:5,every:2.8}]},"chungju-out":{name:`충청도 북쪽`,land:`chungcheong`,mood:`dusk`,mission:`rescue`,next:`chungju`,ally:[`monk`],note:``,tip:`세 우리에 갇힌 의병을 풀어 주세요`,packs:[4,5,6,7,8,9,10,11,12],rest:4,size:[54,86],front:-85,door:-41.8,walk:-44.5,start:43,startX:-22.5,edge:15,gate:{x:34,z:-43.5,w:1.6},plant:{x:34,z:-40.4},wall:[-7.5,7.5],help:{yari:10,sam:6,gun:2,most:10,every:.7}},chungju:{kegs:[[-9.8,-1.5],[9.6,-1],[-3.2,8.4],[3.6,8]],name:`충주성`,before:`chungju-out`,start:10,scene:`in-drill`,mood:`morning`,ally:[`monk`],note:`청주에서 증평과 달천을 지나 충주까지 걸어갑니다. 세 우리에 갇힌 의병을 풀어 주면 함께 싸웁니다. 성 안에서는 기마대가 달려듭니다. 돌기둥으로 꾀어 떨어뜨리세요.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-12.8,z:1},{x:-8.4,z:-9.9},{x:8.4,z:-9.9}],waves:[{yari:10,gun:3,sam:2,bomb:2,shield:3,captain:1,most:12,every:.48},{yari:10,sam:10,gun:4,bomb:4,shield:4,captain:1,most:7,every:.9,ladders:!0,task:`horsemen`,count:8,more:[`yari`,`yari`,`gun`]},{rider:1,yari:6,sam:5,gun:1,bomb:2,most:6,every:2.5}]},"jinju-out":{name:`경상도 남쪽`,land:`gyeongsang-west`,mood:`morning`,next:`jinju`,note:``,tip:`의령 정암진에서 홍의장군이 기다립니다. 화약은 고성과 단성에 있습니다`,packs:[0,1,2,3,4,5],rest:0,meet:{rest:1,kind:`hong`},stop:[`적이 길을 막고 있다`,`진주성을 되찾아야 북쪽으로 갈 수 있습니다`],quiet:[2],size:[54,86],front:6,door:51.2,walk:48.5,start:78,startX:-16,edge:15,gate:{x:-14,z:49.5,w:1.6},plant:{x:-14,z:52.6},wall:[-7.5,7.5],help:{yari:10,sam:6,gun:2,shield:1,most:10,every:.7}},jinju:{kegs:[[-4.6,-6.4],[6.6,-5.2],[7.6,3.4],[-6,7.2]],name:`진주성`,before:`jinju-out`,start:10,scene:`in-river`,mood:`morning`,ally:`hong`,note:`사천에서 남강 다리를 건너 진주성까지 걸어갑니다. 의령에서 홍의장군을 만나세요. 성 안에서는 성벽에 걸린 사다리 셋을 부숴야 합니다.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-7.8,z:-9.7},{x:7.8,z:-9.7},{x:12.6,z:1.6}],waves:[{yari:10,gun:2,shield:3,sam:3,captain:1,most:10,every:.55},{yari:9,sam:3,bomb:2,shield:2,most:7,every:.85,ladders:!0,task:`climbs`,at:[[-7.8,-9.2],[7.8,-9.2],[12.2,1.6]],more:[`yari`,`sam`,`yari`,`yari`]},{siegelord:1,yari:6,shield:2,bomb:1,sam:3,most:5,every:3}]},"seongju-out":{name:`경상도 북쪽`,land:`gyeongsang-west`,mood:`dusk`,mission:`rescue`,next:`seongju`,ally:[`hong`],note:``,tip:`봉수대 세 곳을 되찾아 봉화를 올리면 의병이 모입니다`,line:`봉수대를 되찾아 봉화를 올리세요`,packs:[6,7,8,9,10,11,12,13,14],rest:2,meet:{rest:4,kind:`monk`},size:[54,86],front:-85,door:-48.8,walk:-51.5,start:55,startX:-19,edge:15,gate:{x:14,z:-50.5,w:1.6},plant:{x:14,z:-47.4},wall:[-7.5,7.5],help:{yari:9,sam:5,gun:2,most:9,every:.8}},seongju:{kegs:[[-6,-6],[6.2,-6.4],[-8.4,3],[8.8,5]],name:`성주성`,before:`seongju-out`,start:10,scene:`in-store`,mood:`night`,ally:[`hong`],note:`진주에서 합천과 고령을 지나 성주까지 걸어갑니다. 봉수대 세 곳에 봉화를 올리면 의병이 모입니다. 성 안에서는 쌍검 장수 둘이 한꺼번에 덤빕니다.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-6.8,z:-9.9},{x:6.8,z:-9.9}],waves:[{yari:10,sam:4,gun:3,bomb:2,shield:2,most:10,every:.55},{yari:9,sam:4,gun:2,shield:2,most:7,every:.9,ladders:!0,task:`captains`,count:3,more:[`yari`,`sam`,`gun`]},{twinA:1,twinB:1,yari:6,sam:3,gun:1,most:4,every:3.2}]},"doksan-out":{name:`경기도 남쪽`,land:`gyeonggi`,mood:`morning`,next:`doksan`,note:``,tip:`산성의 물길이 끊겼습니다. 화약은 오산과 남양에 있습니다`,packs:[0,1,2,3,4],rest:0,stop:[`적이 길을 막고 있다`,`독산성을 되찾아야 북쪽으로 갈 수 있습니다`],size:[54,86],front:8,door:51.2,walk:48.5,start:74,startX:31,edge:15,gate:{x:12,z:49.5,w:1.6},plant:{x:12,z:52.6},wall:[-7.5,7.5],help:{yari:10,sam:6,gun:2,shield:1,most:10,every:.7}},doksan:{kegs:[[-6.8,-4.4],[6.4,-6.2],[9.4,7.6],[-6,9.4]],name:`독산성`,before:`doksan-out`,start:10,scene:`in-hill`,mood:`morning`,note:`진위에서 오산을 지나 독산성까지 걸어갑니다. 성 안에서는 적이 물길을 막은 둑 셋을 터뜨려야 합니다.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-7.2,z:-9.9},{x:7.2,z:-9.9}],waves:[{yari:11,sam:4,gun:3,shield:2,captain:1,most:10,every:.55},{yari:9,sam:4,gun:2,bomb:2,most:7,every:.8,ladders:!0,task:`dams`,at:[[-10.6,4.4],[9,-5.4],[1.4,6.2]],more:[`yari`,`yari`,`sam`,`gun`]},{damlord:1,yari:7,sam:4,gun:1,most:5,every:2.8}]},"haengju-out":{name:`한강 남쪽`,land:`gyeonggi`,mood:`dusk`,next:`haengju`,note:``,tip:`수원에서 권율 장군이 기다립니다. 화약은 안양과 노량진에 있습니다`,packs:[5,6,7,8,9,10],rest:1,meet:{rest:2,kind:`gwon`},stop:[`적이 길을 막고 있다`,`행주산성을 되찾아야 한성으로 갈 수 있습니다`],size:[54,86],front:-42,door:-32.8,walk:-35.5,start:53,startX:7,edge:15,gate:{x:-25,z:-34.5,w:1.6},plant:{x:-25,z:-31.4},wall:[-7.5,7.5],help:{yari:10,sam:6,gun:2,bomb:1,most:10,every:.7}},haengju:{kegs:[[-2.6,7.4],[3.4,5.4],[-6.6,-5],[7.6,-4.6]],name:`행주산성`,before:`haengju-out`,start:10,scene:`in-ridge`,mood:`dusk`,ally:[`gwon`],note:`독산성에서 수원과 안양을 지나 한강을 건넙니다. 수원에서 권율 장군을 만나세요. 성 안에서는 화차를 쏘아 몰려드는 적을 막습니다.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-6.4,z:-9.9},{x:6.8,z:-9.9}],waves:[{yari:15,sam:7,gun:3,shield:3,captain:1,most:13,every:.42},{yari:16,sam:8,gun:2,bomb:2,shield:3,captain:1,most:13,every:.5,ladders:!0,task:`hwacha`,at:[[-7.2,1.8],[7,2.2],[0,6.4]],more:[`yari`,`yari`,`sam`,`yari`,`shield`]},{hordelord:1,yari:13,sam:7,shield:2,bomb:1,most:9,every:1.5}]},"hanseong-out":{name:`한성 가는 길`,land:`gyeonggi`,mood:`dusk`,mission:`rescue`,next:`hanseong`,ally:[`gwon`],note:``,tip:`벽제관과 고양, 노원에 갇힌 백성을 풀어 주면 함께 성문을 밉니다`,line:`갇힌 백성을 풀어 주세요`,packs:[11,12,13,14,15],rest:3,size:[54,86],front:-85,door:-52.8,walk:-55.5,start:-28,startX:-22,edge:15,gate:{x:26,z:-54.5,w:1.6},plant:{x:26,z:-51.4},wall:[-7.5,7.5],help:{yari:9,sam:6,gun:2,captain:1,most:10,every:.7}},hanseong:{kegs:[[-7.4,-5.6],[7.2,-4.8],[-8.2,6.6],[6.4,7]],name:`한성`,before:`hanseong-out`,start:10,scene:`in-palace`,mood:`night`,ally:[`gwon`],note:`행주산성에서 혜음령을 넘어 한성까지 걸어갑니다. 불탄 궁궐 마당에서 종루의 큰 종을 세 번 울리면 숨은 백성이 일어섭니다.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-7,z:-9.9},{x:7.6,z:-9.9}],waves:[{yari:11,sam:3,gun:3,bomb:1,shield:2,captain:1,most:9,every:.65},{yari:11,sam:4,gun:1,shield:2,most:7,every:.9,ladders:!0,task:`bell`,at:[[0,2]],more:[`yari`,`sam`,`yari`,`gun`]},{righthand:1,yari:7,sam:2,most:4,every:3.8}]},yard:{name:`빈 마당`,size:[15,11],waves:[{yari:5,sam:2,gun:1},{yari:7,sam:3,gun:3},{yari:4,sam:2,gun:2,vanguard:1}]}},xu=[{yari:9,sam:4,gun:3,shield:3,most:11,every:.5,ladders:!0},{yari:9,sam:8,gun:4,bomb:2,shield:2,captain:1,most:14,every:.42,ladders:!0}];for(let e of[`last-fortress`,`geumsan`,`cheongju`,`chungju`,`jinju`,`seongju`,`doksan`,`haengju`,`hanseong`])U[e+`-raid`]={...U[e],before:void 0,raid:!0,mood:`dusk`,start:3,waves:xu,note:`되찾은 성에 적이 다시 쳐들어왔습니다. 공세를 두 번 막아 내세요.`};for(let e of Object.values(U))if(e.land){let t=eu(e.land);Object.assign(e,{door:e.front,walk:e.front-1.1,...e,camps:t.packs,solids:t.solids,kegs:t.kegs})}var Su=[{name:`평범한`,color:`#d8d2c4`,iron:1},{name:`좋은`,color:`#74abff`,iron:3},{name:`귀한`,color:`#ffd24a`,iron:8},{name:`이름난`,color:`#ff8a3c`,iron:20}],Cu={weapon:`무기`,armor:`갑옷`,hat:`모자`,charm:`장신구`},wu={sword:[{n:`환도`,m:`s_hwando`,about:`군영에서 나눠 주는 곧은 칼. 쇠 코등이에 가죽을 감았다`},{n:`예도`,m:`s_yedo`,feel:{swift:1.12,hard:.95},way:`가볍다: 베기가 12% 빠릅니다`,about:`날이 가늘고 많이 휘었다. 푸른 끈을 감고 매화 코등이를 달았다`},{n:`쌍수도`,m:`s_ssangsu`,feel:{swift:.93,reach:.45,hard:1.08},way:`길고 무겁다: 더 멀리, 더 세게, 조금 느리게`,about:`두 손으로 쥐는 큰 칼. 왜구를 막으려고 길게 벼렸다`},{n:`운검`,m:`s_ungeom`,feel:{swift:1.05,reach:.12},way:`균형이 좋다: 조금 빠르고 조금 깁니다`,about:`임금 곁을 지키는 무관의 칼. 어피 자루에 금 코등이`}],bow:[{n:`목궁`,m:`b_mok`,feel:{draw:.8,hard:.95},way:`부드럽다: 시위가 20% 빨리 당겨집니다`,q:`q_plain`,about:`산뽕나무 하나로 깎은 활. 짚 화살통이 딸렸다`},{n:`각궁`,m:`b_gak`,q:`q_black`,about:`물소 뿔과 소 힘줄을 붙인 조선의 활`},{n:`예궁`,m:`b_ye`,feel:{draw:.92,hard:1.03},way:`탄력이 좋다: 조금 빠르고 조금 셉니다`,q:`q_red`,about:`붉은 칠에 금테를 두른, 큰 활쏘기에 쓰는 활`},{n:`정량궁`,m:`b_jeong`,feel:{draw:1.2,hard:1.18},way:`뻣뻣하다: 늦게 당겨지지만 훨씬 셉니다`,q:`q_iron`,about:`무과에서 힘을 재던 무거운 활. 쇠테로 묶었다`}],armor:[{n:`지갑`,m:`ji`,about:`옻칠한 종이를 겹겹이 접어 누빈 갑옷. 가볍고 질기다`,look:{arm:`#8a7a5c`,cloth:`#6a5f4c`}},{n:`찰갑`,m:`chal`,about:`쇠 미늘을 끈으로 엮은 갑옷. 끈 색이 등급을 말한다`,look:{arm:`#33363d`,cloth:`#26304a`}},{n:`쇄자갑`,m:`swae`,about:`쇠고리를 엮은 옷. 앞뒤에 호심경을 달았다`,look:{arm:`#6f7680`,cloth:`#3a3f33`}},{n:`두정갑`,m:`du`,about:`붉은 천 안에 쇳조각을 대고 놋쇠 못을 박았다. 어깨에 용이 있다`,look:{arm:`#6e2a20`,cloth:`#7a2f26`,trim:`#c09a48`}}],hat:[{n:`전립`,about:`챙이 넓은 무관의 모자`,look:{hat:`own`}},{n:`패랭이`,m:`paeraengi`,about:`대오리로 엮어 목화송이를 단 모자`,look:{hat:`paeraengi`}},{n:`삿갓`,m:`satgat`,about:`비와 화살을 함께 가린다`,look:{hat:`satgat`}},{n:`벙거지`,m:`beonggeoji`,about:`털을 다져 만든 군졸의 모자`,look:{hat:`beonggeoji`}}],charm:[{n:`호패`,m:`c_hopae`,about:`이름과 난 해를 새긴 나무패`},{n:`노리개`,m:`c_norigae`,about:`떠나올 때 받은 삼작노리개`},{n:`부적`,m:`c_bujeok`,about:`절에서 써 준 누런 종이`},{n:`마패`,m:`c_mapae`,about:`말 세 필이 새겨진 놋쇠 패`}]},Tu={sword:{n:`사인검`,m:`s_sain`,feel:{swift:1.05,reach:.2},about:`범의 해, 범의 달, 범의 날, 범의 시에 벼린 칼. 날에 북두칠성을 새겼다`,fx:`tide`,says:`세 번째 베기에 칼바람이 따라 나갑니다`},bow:{n:`백호 각궁`,m:`b_baekho`,feel:{draw:.88},q:`q_tiger`,about:`흰 뿔에 검은 줄이 범 가죽 같다. 시위가 푸르게 빛난다`,fx:`split`,says:`화살이 맞으면 두 갈래로 나뉘어 옆의 적을 칩니다`},armor:{n:`두석린 갑옷`,m:`duseok`,about:`놋쇠 비늘을 물고기처럼 겹치고 털로 단을 둘렀다. 대장군의 갑옷`,fx:`rise`,says:`싸움마다 한 번, 쓰러질 상처를 입어도 체력 40%로 버팁니다`,look:{arm:`#b98a34`,cloth:`#5a1d1a`,trim:`#e0c070`}},hat:{n:`봉황 전립`,m:`h_phoenix`,about:`금 봉황에 두 갈래 깃, 옥구슬 끈`,fx:`echo`,says:`쳐내면 둘레의 적이 모두 비틀거립니다`,look:{hat:`h_phoenix`}},charm:{n:`산군의 발톱`,m:`c_claw`,about:`산을 지키던 범이 남긴 발톱 한 쌍`,fx:`hunt`,says:`다치지 않은 적을 처음 칠 때 60% 더 아픕니다`}},Eu={power:{text:e=>`공격 +${e}%`,at:e=>[3+e*.7,6+e*1.1]},hp:{text:e=>`체력 +${e}`,at:e=>[3+e*.9,5+e*1.4]},guard:{text:e=>`받는 피해 -${e}%`,at:e=>[1.5+e*.25,3+e*.4]},crit:{text:e=>`급소 확률 +${e}%`,at:e=>[3+e*.25,6+e*.4]},speed:{text:e=>`빠르기 +${e}%`,at:()=>[2,5]},leech:{text:e=>`쓰러뜨리면 체력 +${e}`,at:e=>[1,2+e*.15]},spirit:{text:e=>`기세 +${e}%`,at:e=>[5+e*.6,10+e]},call:{text:e=>`화살비 피해 +${e}%`,at:e=>[8+e,16+e*2]}},ed={weapon:[`power`,1.7],armor:[`hp`,1.8],hat:[`guard`,1.7],charm:[`spirit`,1.4]},td={weapon:[`crit`,`leech`,`hp`,`spirit`,`call`],armor:[`guard`,`speed`,`leech`,`hp`],hat:[`crit`,`hp`,`spirit`,`speed`],charm:[`power`,`crit`,`speed`,`leech`,`call`]},nd=(e,t)=>e===`weapon`?t===`bow`?`bow`:`sword`:e,rd=e=>e.r===3?Tu[nd(e.slot,e.hero)]:wu[nd(e.slot,e.hero)][e.b],id=e=>e.r===3?rd(e).n:`${Su[e.r].name} ${rd(e).n}`,ad=e=>e.a.map(([e,t])=>Eu[e].text(t));function od(e,t,n,r=0,i=1){let a=0,o=e()/i;a=o<.018?3:o<.1?2:+(o<.38),a=Math.max(a,r);let s=Object.keys(Cu)[e()*4|0],c=(n,r=1)=>{let[i,a]=Eu[n].at(t);return[n,Math.max(1,Math.round((i+(a-i)*e())*r))]},l=[c(ed[s][0],ed[s][1]*(1+a*.18))],u=[...td[s]];for(let t=[0,1,2,3][a];t>0;t--){let t=u.splice(e()*u.length|0,1)[0],n=l.find(e=>e[0]===t),r=c(t);n?n[1]+=r[1]:l.push(r)}return{slot:s,hero:n===`bow`?`bow`:`sword`,b:e()*4|0,r:a,lv:t,a:l}}var sd={power:1,hp:.55,guard:1.7,crit:.75,speed:1.1,leech:3,spirit:.35,call:.22},cd=e=>e?Math.round(e.a.reduce((e,[t,n])=>e+sd[t]*n,0)+(e.r===3?12:0)):0;function ld(e){let t=Object.fromEntries(Object.keys(Eu).map(e=>[e,0])),n={};for(let r of Object.values(e||{}))if(r){for(let[e,n]of r.a)t[e]+=n;r.r===3&&(n[rd(r).fx]=!0)}let r=e?.weapon&&rd(e.weapon).feel||{};return{swift:r.swift||1,reach:r.reach||0,draw:r.draw||1,power:(1+t.power/100)*(r.hard||1),hp:t.hp,take:1-Math.min(.5,t.guard/100),crit:Math.min(.6,t.crit/100),speed:1+Math.min(.25,t.speed/100),leech:t.leech,spirit:1+t.spirit/100,call:1+t.call/100,fx:n}}var ud=[`#6f5b40`,`#2f5fa8`,`#c8953a`,`#d9622a`],dd=e=>{let t=rd(e);return{names:e.slot===`armor`?[`chest`,`hips`,`arm_l`,`arm_r`,`leg_l`,`leg_r`].map(e=>`a_${t.m}_${e}`):e.slot===`hat`?[t.m||`h_own`]:[t.m],look:{...t.look||{},trim:ud[e.r]}}},fd=e=>{let t=e||{},n=Object.assign({},...[`armor`,`hat`].map(e=>t[e]&&rd(t[e]).look||{})),r=[],i=[];if(t.armor&&(r.push(...dd(t.armor).names),n.trim=ud[t.armor.r]),t.weapon){let e=rd(t.weapon);r.push(e.m),e.q?(r.push(e.q),i.push(9)):i.push(7)}return t.charm&&r.push(rd(t.charm).m),t.weapon?.r>1&&(n.shine=t.weapon.r>2?`#8fe0ff`:`#ffd98a`),{...n,gear:r,hide:i}},pd=e=>!!e&&typeof e==`object`&&e.slot in Cu&&[`sword`,`bow`].includes(e.hero)&&[0,1,2,3].includes(e.r)&&[0,1,2,3].includes(e.b)&&Array.isArray(e.a)&&e.a.length>0&&e.a.length<6&&e.a.every(e=>Array.isArray(e)&&e[0]in Eu&&Number.isFinite(e[1])&&e[1]>0&&e[1]<200),md=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],hd=4,gd=1.7,_d=[],vd=class{constructor(e){this.m=new Map;for(let t of e){let e=t.r+gd,n=e=>Math.floor(e/hd);for(let r=n(t.x-e);r<=n(t.x+e);r++)for(let i=n(t.z-e);i<=n(t.z+e);i++){let e=r*4096+i,n=this.m.get(e);n||this.m.set(e,n=[]),n.push(t)}}}at(e,t){return this.m.get(Math.floor(e/hd)*4096+Math.floor(t/hd))||_d}},yd=class{constructor(e,[t,n],r=-n){this.solids=e,this.near=new vd(e),this.sx=t,this.sz=n,this.w=t*2+1,this.h=n*2+1,this.shut=new Uint8Array(this.w*this.h),this.made=new Map;for(let e=0;e<this.h;e++)for(let i=0;i<this.w;i++)(e-n<r+.35||Math.abs(i-t)>t-.35||this.near.at(i-t,e-n).some(r=>Math.hypot(r.x-i+t,r.z-e+n)<r.r+.42))&&(this.shut[e*this.w+i]=1)}cell(e){return Math.max(0,Math.min(this.h-1,Math.round(e.z+this.sz)))*this.w+Math.max(0,Math.min(this.w-1,Math.round(e.x+this.sx)))}clear(e,t,n=.4){let r=t.x-e.x,i=t.z-e.z,a=r*r+i*i||1e-6,o=Math.ceil(Math.sqrt(a)/2),s=t=>{let o=Math.max(0,Math.min(1,((t.x-e.x)*r+(t.z-e.z)*i)/a));return o!==0&&Math.hypot(e.x+r*o-t.x,e.z+i*o-t.z)<t.r+n},c=null;for(let t=0;t<=o;t++){let n=this.near.at(e.x+r*t/(o||1),e.z+i*t/(o||1));if(n!==c&&n.some(s))return!1;c=n}return!0}open(e,t){let n={x:Math.max(.5-this.sx,Math.min(this.sx-.5,e.x)),z:Math.max(.5-this.sz,Math.min(this.sz-.5,e.z))};if(!this.shut[this.cell(n)])return n;let r=Math.round(n.x+this.sx),i=Math.round(n.z+this.sz),a=t&&this.field(t),o=n,s=1e9;for(let e=-5;e<=5;e++)for(let c=-5;c<=5;c++){let l=r+c,u=i+e;if(l<0||u<0||l>=this.w||u>=this.h||this.shut[u*this.w+l])continue;let d={x:l-this.sx,z:u-this.sz},f=Math.hypot(d.x-n.x,d.z-n.z)+(a?Math.max(0,a[u*this.w+l]-1.3*Math.hypot(d.x-t.x,d.z-t.z))*.5:0);f<s&&(s=f,o=d)}return o}field(e){let t=this.cell(e),n=this.made.get(t);if(n)return n;let r=this.shut[t]?this.cell(this.open(e)):t;n=new Float32Array(this.w*this.h).fill(1e9),n[t]=n[r]=0;let i=[r];for(let e=0;e<i.length;e++){let t=i[e],r=t%this.w,a=t/this.w|0;for(let[e,o]of md){let s=r+e,c=a+o;if(s<0||c<0||s>=this.w||c>=this.h)continue;let l=c*this.w+s,u=n[t]+(e&&o?1.41:1);this.shut[l]||e&&o&&(this.shut[a*this.w+s]||this.shut[c*this.w+r])||u>=n[l]-.001||(n[l]=u,i.push(l))}}return this.made.size>40&&this.made.delete(this.made.keys().next().value),this.made.set(t,n),n}turn(e,t){let n=Math.atan2(t.x-e.x,t.z-e.z);if(this.clear(e,t))return n;let r=this.field(t),i=Math.round(e.x+this.sx),a=Math.round(e.z+this.sz),o=1e9,s=null,c=r.via||=new WeakMap,l=c.get(e);for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++){let c=i+n,u=a+t;if(c<0||u<0||c>=this.w||u>=this.h)continue;let d=u*this.w+c,f={x:c-this.sx,z:u-this.sz},p=Math.hypot(f.x-e.x,f.z-e.z),m=r[d]+p-(p>.9&&d===l?.3:0);p<=.3||m>=o||(this.clear(e,f,.4)?(o=m,s=f):m+1.5<o&&this.clear(e,f,.3)&&(o=m+1.5,s=f))}if(!s)return n;c.set(e,this.cell(s));let u=Math.atan2(s.x-e.x,s.z-e.z);for(let t of this.near.at(e.x,e.z)){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r);if(i<t.r+.45&&Math.sin(u)*n+Math.cos(u)*r>.05*i){let e=Math.atan2(n,r);u=e+(Math.atan2(Math.sin(u-e),Math.cos(u-e))<0?-1:1)*Math.PI/2}}return u}},bd=Math.PI*2,xd=(e,t,n)=>Math.max(t,Math.min(n,e)),Sd=(e,t,n)=>e+(t-e)*n,Cd=e=>((e=(e+Math.PI)%bd)<0?e+bd:e)-Math.PI,wd=(e,t,n)=>e+xd(Cd(t-e),-n,n),W=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),G=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z);function Td(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var Ed=()=>({skill:!1,mx:0,mz:0,aim:0,slash:!1,bow:!1,roll:!1,call:!1,guard:!1,trick:!1});function ef(e,t,n,r,i){let a=Math.sin(r),o=Math.cos(r),s=i;for(let r of e){if(!r.tall)continue;let e=r.x-t,i=r.z-n,c=e*a+i*o;if(c<0)continue;let l=e*e+i*i-c*c;l<r.r*r.r&&(s=Math.min(s,Math.max(0,c-Math.sqrt(r.r*r.r-l))))}return s}var tf=class{constructor(e=`yard`,t=1,n={},r=null,i=null){this.P=lu[n.hero]||su,this.mods={melee:1,bow:1,arrows:0,call:1,spirit:1,hp:0,foe:1,hurt:1,attackers:yu.attackers,speed:1,swift:1,reach:0,draw:1,crit:0,leech:0,fx:{},lv:0,host:[],ally:1,...n},this.loot=[],this.luck=Td(t*31+7);let a=this.mods;this.maxHp=this.P.hp+a.hp,this.maxArrows=this.P.maxArrows+a.arrows,this.stage=U[e],this.rnd=Td(t),this.events=[],this.time=0,this.freeze=0,this.wave=-1,this.pause=1.2,this.over=null,this.id=0,this.slow=0,this.kegs=(this.stage.kegs||[]).map(([e,t],n)=>({n,x:e,z:t,vx:0,vz:0,fuse:0,gone:!1})),this.enemies=[],this.arrows=[],this.zones=[];let o=[...this.stage.solids||[],...(this.stage.cover||[]).map(([e,t])=>({x:e,z:t,r:.85,tall:!0}))];this.solids=o,this.queue=[],this.allies=[];let s=[this.stage.ally||[],r?.friends||[]].flat(),c=this.stage.land?[]:this.mods.host.filter(e=>!s.includes(e));for(let e of[...s,...c])this.join(e,(this.stage.startX||0)+(this.allies.length%2?-1:1)*(1.6+this.allies.length*.5),(this.stage.start??3)+1);this.p={x:this.stage.startX||0,z:this.stage.start??3,dir:Math.PI,hp:this.maxHp,arrows:this.maxArrows,spirit:0,state:`move`,t:0,safe:0,combo:0,buffer:null,moving:0,pull:0,kx:0,kz:0,dash:0,kills:0,counter:0,chain:0,chainT:0},r?(this.p.hp=Math.min(this.maxHp,Math.max(r.hp,0)+Math.round(this.maxHp*.4)),this.p.spirit=r.spirit,this.p.kills=r.kills,this.before=r.time):this.before=0,this.stage.camps&&this.settle(i)}set solids(e){this.blocks=e,this.routes=new yd(e,this.stage.size,this.stage.front),this.near=this.routes.near}get solids(){return this.blocks}join(e,t,n){let r=this.allies.length,i={kind:e,n:r,d:hu[e],x:t,z:n,dir:Math.PI,state:`move`,t:0,gap:1+r*.3,cool:3,moving:0};return this.allies.push(i),i}emit(e,t={}){this.events.push({type:e,...t})}range(e,t){return e+(t-e)*this.rnd()}spawn(e,t,n){let r=uu[e],i={id:++this.id,kind:e,d:r,x:t,z:n,dir:G({x:t,z:n},this.p),hp:Math.round(r.hp*this.mods.foe),maxHp:Math.round(r.hp*this.mods.foe),state:`come`,t:0,rest:this.range(.2,1),kx:0,kz:0,side:this.rnd()<.5?-1:1,moving:0,atk:null,fired:0};return r.board&&(i.board=r.board),r.order&&(i.cry=this.range(2,4)),r.ride&&(i.mounted=!0,i.radius=1),this.enemies.push(i),this.emit(`spawn`,{e:i}),i}nextWave(){this.wave++;let e=this.stage.waves[this.wave];if(!e){this.over=`win`,this.emit(`win`);return}this.wave>0&&this.mend(this.P.mend.wave);let[t,n]=this.stage.size,r=Object.entries(e).filter(([e])=>uu[e]).flatMap(([e,t])=>Array(t).fill(e)),i=r.length;if(!this.stage.gate)r.forEach((e,r)=>this.spawn(e,uu[e].boss?0:Sd(-t+2,t-2,(r+.5)/i),-n+this.range(.6,2.4)));else{let t=r.filter(e=>uu[e].boss),n=r.filter(e=>!uu[e].boss);for(let e=n.length-1;e>0;e--){let t=Math.floor(this.rnd()*(e+1));[n[e],n[t]]=[n[t],n[e]]}this.queue=[...t,...n],this.next=0,this.plan=e}e.task&&this.charge(e),this.emit(`wave`,{n:this.wave+1,of:this.stage.waves.length,boss:Object.keys(e).some(e=>uu[e]?.boss),lords:Object.keys(e).filter(e=>uu[e]?.boss)})}charge(e){let t=mu[e.task];if(t.engine)return this.muster(e,t);this.task={...t,kind:e.task,w:e,t:0,fresh:0,next:2.5,left:e.count||e.at.length},this.task.of=this.task.left;for(let[n,r]of e.at||[]){let e=this.routes.open({x:n,z:r}),i=this.spawn(t.prop,e.x,e.z);Object.assign(i,{inside:!0,x0:e.x,z0:e.z})}}muster(e,t){this.engines=e.at.map(([e,n])=>({x:e,z:n,kind:t.engine,t:0,left:t.times,of:t.times,rest:0})),this.solids=[...this.solids,...this.engines.map(e=>({x:e.x,z:e.z,r:t.r,tall:!1}))],this.task={...t,kind:e.task,w:e,t:0,fresh:0,next:2.5,left:e.at.length*t.times},this.task.of=this.task.left,this.emit(`muster`,{engines:this.engines})}work(e,t){let n=this.p,r=![`roll`,`hurt`,`dead`,`leap`].includes(n.state);e.on=null;for(let i of this.engines)if(i.rest=Math.max(0,i.rest-t),i.left&&!i.rest){if(!r||W(i,n)>e.r+1.35)i.t=Math.max(0,i.t-t*.6);else if(e.on=i,!((i.t+=t)<e.need)){if(i.t=0,i.left--,i.rest=e.pause,this.gain(14),this.emit(`engine`,{x:i.x,z:i.z,kind:i.kind,left:i.left}),e.engine===`hwacha`)this.rain(i,6,.9);else{for(let t of this.alive())!t.perch&&!t.d.boss&&W(t,i)<e.ring&&(t.mounted&&t.d.ride?this.unhorse(t):this.set(t,`stagger`,{long:this.range(1.6,2.6)}));if(this.allies.length<4){let e=this.routes.open({x:i.x+(i.left%2?1.8:-1.8),z:i.z+1.6});this.emit(`joined`,{a:this.join(`militia`,e.x,e.z)})}}}}e.left=this.engines.reduce((e,t)=>e+t.left,0)}toil(e){let t=this.task;if(t.t+=e,this.over)return;let n=this.alive().filter(e=>!e.d.prop);if(t.engine)this.work(t,e);else if(t.prop)t.left=this.enemies.filter(e=>e.d.prop&&e.state!==`dead`).length;else{for(let e of this.enemies)e.kind!==t.ride||e.told||e.mounted&&e.state!==`dead`||(e.told=!0,t.left--,this.emit(`unhorsed`,{e,left:Math.max(0,t.left)}));let r=n.filter(e=>e.kind===t.ride&&(e.mounted||!e.d.ride)).length;(t.next-=e)<=0&&r<Math.min(t.most,t.left)&&(t.next=t.every,this.enter(t.ride))}if(t.left<=0){this.task=null,this.queue=[],this.zones=this.zones.filter(e=>e.kind!==`salvo`);for(let e of n)e.perch||(e.fired=0,e.mounted&&e.d.ride&&!e.d.boss?this.unhorse(e):this.set(e,`stagger`,{long:this.range(1.2,2)}));this.emit(`taskdone`,{text:t.done})}else{if(t.climb&&n.length<t.w.most&&(t.up=(t.up??3)-e)<=0&&(t.over=(t.over||0)+1)<=7){t.up=t.climb;let e=this.enemies.filter(e=>e.d.prop&&e.state!==`dead`),n=e[Math.floor(this.rnd()*e.length)],r=this.routes.open({x:n.x,z:n.z+1.4}),i=this.spawn(this.rnd()<.6?`yari`:`sam`,r.x,r.z);Object.assign(i,{state:`drop`,t:0,dir:0,inside:!0}),this.emit(`drop`,{x:r.x,z:r.z})}if(!this.queue.length&&n.length<4&&(t.sent||0)<4?(t.fresh+=e)>3.5&&(t.fresh=0,t.sent=(t.sent||0)+1,this.queue=[...t.w.more]):t.fresh=0,t.salvo&&(t.gun=(t.gun??3)-e)<=0){let e=t.salvo,n=this.p,r=this.stage.front+.3,i=[];t.gun=e.every;for(let t=-10;t<=10;t++){let a=n.x+t*e.gap+(t?this.range(-.35,.35):0);Math.abs(a)<this.stage.size[0]-.6&&i.push({x:a,z:r,len:ef(this.solids,a,r,0,23)})}this.zones.push({kind:`salvo`,lanes:i,t:0,...e}),this.emit(`salvo`,{lanes:i,t:e.wait})}}}unhorse(e){e.mounted=!1,e.foot=0,e.d={...e.d,speed:3,keep:2.1},this.set(e,`thrown`),this.emit(`thrown`,{x:e.x,z:e.z,dir:e.dir,e})}step(e,t){if(this.freeze>0){this.freeze-=e,t.slash&&this.want(`slash`,t),t.roll&&this.want(`roll`,t),t.trick&&this.want(`trick`,t),t.guard&&this.want(`guard`,t),t.call&&this.want(`call`,t);return}this.time+=e,this.over!==`lose`&&this.player(e,t),this.slow=Math.max(0,this.slow-e);let n=this.slow>0?e*.22:e;for(let e of this.enemies)this.enemy(e,n);this.powder(e);for(let n of this.allies)this.friend(n,e,t.skill);this.shots(e),this.fields(e),this.crowd();for(let e of[this.p,...this.allies,...this.alive()])this.bound(e,e.d?.radius||this.P.radius);this.enemies=this.enemies.filter(e=>e.state!==`dead`||e.t<4),this.loot.length&&this.gather(e,this.over===`win`),this.task&&this.toil(e),this.arrive(e),this.goal?this.quest(e):this.over||this.task||this.queue.length||this.enemies.some(e=>e.state!==`dead`)||(this.pause-=e,this.pause<=0&&(this.pause=1.6,this.nextWave()))}enter(e){let t=this.stage.gate;return t?this.spawn(e,t.x+this.range(-t.w,t.w),t.z-this.range(1.5,4)):this.spawn(e,this.range(-4,4),-this.stage.size[1]+1)}arrive(e){if(!this.queue.length||this.over||(this.next-=e,this.next>0||this.alive().filter(e=>!e.d.prop&&e.kind!==`horseman`).length>=this.plan.most))return;if(this.stage.edge){let e=this.rnd()<.5?-1:1,t=this.spawn(this.queue.shift(),...this.aside(e,this.range(-1,7)));t.inside=!0,this.next=this.plan.every*this.range(.6,1.4);return}let t=this.queue.shift(),n=this.stage.gate,r=this.plan.ladders&&!uu[t].boss&&this.rnd()<.45?this.stage.ladders[Math.floor(this.rnd()*this.stage.ladders.length)]:null;this.next=this.plan.every*this.range(.6,1.4);let i=r?this.spawn(t,r.x+this.range(-.3,.3),r.z):this.spawn(t,uu[t].boss?n.x:n.x+this.range(-n.w,n.w),n.z-this.range(1.5,4));r&&(i.state=`drop`,i.t=0,i.dir=0,i.inside=!0,this.emit(`drop`,{x:i.x,z:i.z}))}aside(e,t){let n=this.stage,r=this.routes.field(this.p),i;for(let a of[1,.75,.5,.3])if(i=this.routes.open({x:n.gate.x+e*n.edge*a,z:xd(this.p.z+t,n.front+4,n.size[1]-2)}),r[this.routes.cell(i)]<45)break;return[i.x,i.z]}settle(e){let t=this.stage,n=this.land=eu(t.land);this.goal=`camps`,this.set_=0,this.gateOpen=!1,this.areas=new Set,this.chests=n.chests.map(e=>({...e,open:!1})),this.rests=n.rests.map(e=>({...e,lit:!1})),this.rest=this.rests[t.rest||0],this.rest.lit=!0,this.camps=t.camps.map((e,n)=>t.packs&&!t.packs.includes(n)?{...e,n,must:!1,captive:!1,set:!0,taken:!0,away:!0}:{...e,n,set:!1,taken:!1}),e&&this.resume(e);for(let e of t.wall){let n=this.spawn(`gun`,t.gate.x+e,t.walk);Object.assign(n,{perch:3.1,inside:!0,dir:0})}}note(){let e=this.p,t=(e,t)=>e.filter(e=>e[t]).map(e=>e.n);return{land:this.stage.land,taken:this.camps.filter(e=>e.taken&&!e.away).map(e=>e.n),open:t(this.chests,`open`),lit:t(this.rests,`lit`),rest:this.rest.n,met:!!this.met,friends:this.allies.filter(e=>e.kind===`militia`).length,kills:e.kills,time:Math.round(this.time+this.before),spirit:Math.round(e.spirit),hp:e.hp}}resume(e){let t=this.p;for(let t of e.past||[]){let e=this.camps[t];e&&!e.must&&Object.assign(e,{set:!0,taken:!0,away:!0,captive:!1})}if(e.taken){for(let t of e.taken)this.camps[t]&&Object.assign(this.camps[t],{set:!0,taken:!0});for(let t of e.open)this.chests[t]&&(this.chests[t].open=!0);for(let t of e.lit)this.rests[t]&&(this.rests[t].lit=!0);this.rest=this.rests[e.rest]||this.rest,this.rest.lit=!0,Object.assign(t,{x:this.rest.x,z:this.rest.z+1.6,kills:e.kills,spirit:Math.min(this.P.spirit.max,e.spirit)}),this.before=e.time,this.met=e.met,this.back=!0,this.allies.forEach((e,n)=>{e.x=t.x+(n?-1.5:1.5),e.z=t.z+1}),e.met&&this.stage.meet&&this.join(this.stage.meet.kind,t.x+1.5,t.z+1);for(let n=0;n<Math.min(3,e.friends);n++)this.join(`militia`,t.x+(n-1)*1.2,t.z+2);this.camps.every(e=>e.taken||!e.must)&&(this.goal=`plant`)}}pitch(e){e.set=!0;let t=Object.entries(e.foes).flatMap(([e,t])=>Array(t).fill(e));t.forEach((n,r)=>{let i=r/t.length*bd+e.n,a=(e.ambush?4.6:2.2)+r%3*.75,o=this.routes.open({x:e.x+Math.cos(i)*a,z:e.z+.6+Math.sin(i)*a*.8}),s=this.spawn(n,o.x,o.z);Object.assign(s,{state:e.ambush?`drop`:`watch`,camp:e.n,inside:!0,home:o,dir:Math.atan2(Math.cos(i),Math.sin(i)+.4)}),e.ambush&&(s.t=0,this.emit(`drop`,{x:o.x,z:o.z}))}),e.ambush&&(e.up=!0,this.emit(`ambush`,{x:e.x,z:e.z}))}roam(){let e=this.p,t=this.land;if(e.state===`dead`)return;for(let t of this.camps){let n=W(t,e);if(!t.set){n<(t.ambush?bu.ambush:bu.wake)&&this.pitch(t);continue}if(t.taken)continue;let r=this.enemies.filter(e=>e.camp===t.n&&e.state!==`dead`).length;t.more&&t.up&&!t.out&&r<=3?(t.out=!0,Object.entries(t.more).flatMap(([e,t])=>Array(t).fill(e)).forEach((e,n)=>{let r=this.routes.open({x:t.x+(n%4-1.5)*1.1,z:t.z-3}),i=this.spawn(e,r.x,r.z);Object.assign(i,{inside:!0,camp:t.n,home:r}),this.set(i,`come`,{rest:this.range(.5,1.6)})}),this.emit(`more`,{x:t.x,z:t.z})):r||t.more&&!t.out||(t.taken=!0,this.won=(this.won||0)+1,t.must||t.captive?(e.hp=Math.min(this.maxHp,e.hp+Math.round(this.maxHp*.25)),e.arrows=this.maxArrows,t.captive&&this.emit(`joined`,{a:this.join(`militia`,t.x,t.z+1.6)}),this.emit(`taken`,{x:t.x,z:t.z,n:t.n,captive:!!t.captive,beacon:!!t.beacon,left:this.camps.filter(e=>e.must&&!e.taken).length})):this.emit(`clear`,{x:t.x,z:t.z,n:t.n}),this.goal===`camps`&&this.camps.every(e=>e.taken||!e.must)&&(this.goal=`plant`,this.emit(`goal`,{goal:`plant`})))}for(let t of this.chests)!t.open&&W(t,e)<1.55&&(t.open=!0,e.hp=Math.min(this.maxHp,e.hp+Math.round(this.maxHp*bu.chest.hp)),e.arrows=this.maxArrows,e.spirit=Math.min(this.P.spirit.max,e.spirit+bu.chest.spirit),this.emit(`chest`,{x:t.x,z:t.z,n:t.n,point:t.point||0}),this.leave(t.x,t.z+1,`chest`,2));for(let t of this.rests)if(W(t,e)<bu.rest&&this.rest!==t&&!this.enemies.some(t=>t.state!==`dead`&&t.state!==`watch`&&!t.perch&&W(t,e)<12)){this.rest=t;let n=!t.lit;t.lit=!0,n&&(e.hp=this.maxHp,e.arrows=this.maxArrows),this.emit(`rest`,{x:t.x,z:t.z,n:t.n,name:t.name,first:n})}let n=this.stage,r=n.meet;if(r&&!this.met&&W(this.rests[r.rest],e)<5){this.met=!0;let e=this.rests[r.rest],t=this.routes.open({x:e.x+2,z:e.z-1});this.emit(`joined`,{a:this.join(r.kind,t.x,t.z),met:!0})}n.stop&&(e.z<n.front+1.6&&!this.told?(this.told=!0,this.emit(`stop`,{text:n.stop})):e.z>n.front+9&&(this.told=!1));for(let n of t.areas)!this.areas.has(n.name)&&W(n,e)<n.r&&(this.areas.add(n.name),this.emit(`area`,{name:n.name}))}bar(e){let t=this.rests?.[e],n=this.p;return!t||!t.lit?`아직 불을 피우지 않은 곳입니다`:this.over||n.state!==`move`||this.goal===`fuse`||this.goal===`enter`?`지금은 갈 수 없습니다`:this.alive().some(e=>e.state!==`watch`&&!e.perch&&W(e,n)<bu.calm)?`적이 가까이 있으면 갈 수 없습니다`:W(t,n)<4?`지금 있는 곳입니다`:``}travel(e){let t=this.bar(e);if(t)return t;let n=this.rests[e],r=this.p,i=this.routes.open({x:n.x,z:n.z+1.9});return Object.assign(r,{x:i.x,z:i.z,dir:Math.PI,kx:0,kz:0,buffer:null,chain:0}),this.arrows=[],this.zones=[],this.rest=n,this.allies.forEach((e,t)=>{let n=this.routes.open({x:i.x+(t%2?-1:1)*(1.2+(t>>1)*.8),z:i.z+.8});e.x=n.x,e.z=n.z,this.set(e,`move`)}),this.emit(`travel`,{x:i.x,z:i.z,n:e,name:n.name}),``}revive(){if(!this.land)return!1;let e=this.p,t=this.rest;this.over=null,this.freeze=this.slow=0,this.zones=[],this.arrows=[],this.queue=[],this.goal===`plant`&&(this.called=!1,this.set_=0),Object.assign(e,{x:t.x,z:t.z+1.6,hp:this.maxHp,arrows:this.maxArrows,kx:0,kz:0,combo:0,buffer:null,safe:1.5,chain:0}),this.set(e,`move`),this.allies.forEach((t,n)=>{t.x=e.x+(n?-1.5:1.5),t.z=e.z+1,this.set(t,`move`)}),this.enemies=this.enemies.filter(e=>e.state!==`dead`&&(e.home||e.perch));for(let e of this.enemies)e.home&&(e.x=e.home.x,e.z=e.home.z,e.away=!1,e.kx=e.kz=0,e.hp=e.maxHp,this.set(e,`watch`),this.camps[e.camp].up=!1);return this.emit(`revive`,{x:e.x,z:e.z}),!0}homeward(e,t,n){if(n>bu.leave?e.away=!0:n<bu.back&&(e.away=!1),!e.away)return!1;if(W(e,e.home)<1.2)return e.away=!1,this.set(e,`watch`),this.enemies.some(t=>t.camp===e.camp&&t.state!==`dead`&&t.state!==`watch`)||(this.camps[e.camp].up=!1),!0;let r=this.routes.turn(e,e.home);return e.dir=wd(e.dir,r,9*t),e.x+=Math.sin(r)*e.d.speed*t,e.z+=Math.cos(r)*e.d.speed*t,e.moving=1,this.bound(e,e.d.radius),!0}wake(e){this.camps[e].up=!0;for(let t of this.enemies)t.camp===e&&t.state===`watch`&&this.set(t,`come`,{rest:this.range(.3,1.3)});this.emit(`alarm`,{x:this.camps[e].x,z:this.camps[e].z,n:e})}target(){if(this.task?.engine){let e=this.engines.filter(e=>e.left),t=e=>W(e,this.p)+e.rest*6-(e===this.last_?2:0);return this.last_=e.length?e.reduce((e,n)=>t(e)<t(n)?e:n):null}if(this.task?.prop){let e=this.alive().filter(e=>e.d.prop);return e.length?e.reduce((e,t)=>W(e,this.p)<W(t,this.p)?e:t):null}if(this.goal===`camps`){let e=this.camps.filter(e=>!e.taken&&e.must),t=this.routes,n=t.cell(this.p),r=e=>t.field(e)[n],i=e.reduce((e,t)=>r(e)<r(t)?e:t);return(!e.includes(this.next_)||r(i)+6<r(this.next_))&&(this.next_=i),this.next_}return this.goal===`plant`?this.stage.plant:this.goal===`enter`?{x:this.stage.gate.x,z:this.stage.door}:null}quest(e){if(this.over)return;let t=this.stage,n=this.p;if(this.roam(),this.goal===`plant`){let r=W(n,t.plant)<gu.near;if(r&&!this.called){this.called=!0,this.queue=Object.entries(t.help).filter(([e])=>uu[e]).flatMap(([e,t])=>Array(t).fill(e));for(let e=this.queue.length-1;e>0;e--){let t=Math.floor(this.rnd()*(e+1));[this.queue[e],this.queue[t]]=[this.queue[t],this.queue[e]]}this.plan=t.help,this.next=.6,this.emit(`help`)}if(r&&n.state===`move`&&(this.set_+=e),this.set_>=gu.set){this.goal=`fuse`;let e=t.mission===`rescue`;this.fuse=e?.05:gu.fuse,e||this.emit(`fuse`,{x:t.plant.x,z:t.door,r:gu.radius,t:gu.fuse})}}else if(this.goal===`fuse`){if(this.fuse-=e,this.fuse>0)return;let r={x:t.gate.x,z:t.door};this.goal=`enter`,this.gateOpen=!0,this.queue=[];let i=t.mission===`rescue`;if(this.emit(`gate`,{...r,r:gu.radius,ram:i}),i)return;for(let e of this.alive())W(e,r)<gu.radius&&this.hurt(e,gu.dmg,G(r,e),9,{heavy:!0});W(n,r)<gu.radius&&this.harm(gu.hurt,G(r,n),null),this.freeze=Math.max(this.freeze,.08)}else this.goal===`enter`&&Math.abs(n.x-t.gate.x)<2&&n.z<t.door+1.5&&n.z>t.door-4&&this.p.state!==`dead`&&(this.over=`next`,this.gather(0,!0),this.emit(`next`,{to:t.next}))}want(e,t){let n=this.p,r=n.buffer;e===`slash`&&r&&r.what!==`slash`&&r.until>=this.time||e===`call`&&n.spirit<this.P.spirit.max||(n.buffer={what:e,aim:t.aim,mx:t.mx,mz:t.mz,until:this.time+(e===`call`?.7:.28)})}set(e,t,n){e.d?.prop&&t!==`dead`||(e.state=t,e.t=0,Object.assign(e,n))}player(e,t){let n=this.p,r=this.P,i=this.mods;n.t+=n.state===`slash`?e*i.swift:e,n.swift=i.swift,n.safe=Math.max(0,n.safe-e),n.dash=Math.max(0,n.dash-e),t.slash&&this.want(`slash`,t),t.roll&&this.want(`roll`,t),t.trick&&this.want(`trick`,t),t.guard&&this.want(`guard`,t),t.call&&this.want(`call`,t),n.counter=Math.max(0,n.counter-e),n.chainT>0&&(n.chainT-=e)<=0&&(n.chain=0),n.buffer&&n.buffer.until<this.time&&(n.buffer=null),r.refill&&n.arrows<this.maxArrows&&(n.fill=(n.fill||0)+e)>r.refill&&(n.fill=0,n.arrows++);let a=Math.hypot(t.mx,t.mz),o=a>.01?t.mx/Math.max(1,a):0,s=a>.01?t.mz/Math.max(1,a):0,c=0,l=0;n.moving=0;let u=n.state===`move`||n.state===`draw`||(n.state===`slash`||n.state===`guard`)&&(n.t>(n.atk?.hit??.1)+.05||n.t<.07);if(n.buffer?.what===`roll`&&u){let e=n.buffer;n.buffer=null;let t=Math.hypot(e.mx,e.mz)>.1?Math.atan2(e.mx,e.mz):n.dir;n.rolls=(n.rolls||0)+1,this.set(n,`roll`,{dir:t,combo:0}),this.emit(`roll`,{x:n.x,z:n.z,dir:t})}else if(n.buffer?.what===`guard`&&(n.state===`move`||n.state===`draw`||n.state===`slash`&&(n.t>n.atk.hit+.03||n.t<.08))){let e=n.buffer;n.buffer=null;let t=e.aim,r=3.6;for(let e of this.alive())e.state===`attack`&&!e.done&&W(e,n)<r&&(r=W(e,n),t=G(n,e));this.set(n,`guard`,{dir:t,combo:0}),this.emit(`guard`,{x:n.x,z:n.z,dir:t})}else n.buffer?.what===`trick`&&n.state===`slash`&&n.t>=n.atk.hit+.04&&n.combo>=1&&n.combo<=3?this.trick():n.buffer?.what===`slash`&&(n.state===`guard`&&n.counter>0||n.state===`move`||n.state===`draw`||n.state===`slash`&&n.t>=n.atk.chain)?this.slash():n.buffer?.what===`call`&&(n.state===`move`||n.state===`draw`||n.state===`slash`&&n.t>n.atk.hit+.03)&&(n.buffer=null,n.spirit=0,this.set(n,`call`,{safe:r.call.dur,done:!1}),this.emit(`call`,{x:n.x,z:n.z}));if(n.state===`move`)c=o*r.speed*this.mods.speed,l=s*r.speed*this.mods.speed,n.moving=Math.min(1,a),a>.1&&(n.dir=wd(n.dir,Math.atan2(o,s),14*e)),t.bow?n.arrows>0||r.bow.gale?(this.set(n,`draw`,{pull:0}),this.emit(`draw`)):n.dry||(n.dry=!0,this.emit(`empty`)):n.dry=!1;else if(n.state===`draw`){let a=r.bow,u=n.pull;n.pull=Math.min(1,n.t/(a.full*i.draw)),n.dir=wd(n.dir,t.aim,16*e),c=o*r.speed*a.turn,l=s*r.speed*a.turn,u<1&&n.pull>=1&&this.emit(`full`,{x:n.x,z:n.z}),t.bow||(n.t>=a.min?a.gale?this.gale(t.aim):this.loose(t.aim):this.set(n,`move`))}else if(n.state===`slash`){let t=n.atk;if(n.t-e*i.swift<t.hit+.04){let e=t.step/(t.hit+.04)*i.swift;c=Math.sin(n.dir)*e,l=Math.cos(n.dir)*e}!n.done&&n.t>=t.hit&&(n.done=!0,this.strike(t)),n.t>=t.dur&&this.set(n,`move`,{combo:0})}else if(n.state===`roll`){let e=r.roll,t=n.t/e.dur,i=e.dist/e.dur*(1.5-t);c=Math.sin(n.dir)*i,l=Math.cos(n.dir)*i,n.t>=e.dur&&this.set(n,`move`,{dash:e.dashWindow})}else if(n.state===`guard`)n.t>=r.guard.dur&&this.set(n,`move`);else if(n.state===`leap`){let e=r.leap,t=Math.min(1,n.t/(e.dur*.75)),i=t<1?e.dist/(e.dur*.75)*(1.5-t):0;if(c=-Math.sin(n.dir)*i,l=-Math.cos(n.dir)*i,!n.done&&n.t>=e.at){n.done=!0;let t=Math.min(e.arrows,n.arrows);for(let r=0;r<t;r++){let i=n.dir+(r-(t-1)/2)*e.fan;n.arrows--,this.arrows.push({id:++this.id,x:n.x+Math.sin(i)*.6,z:n.z+Math.cos(i)*.6,dir:i,s:30,dmg:e.dmg*this.mods.bow,pierce:!1,seen:new Set,life:1,rise:0,far:1,gone:0})}this.emit(t?`loose`:`empty`,{x:n.x,z:n.z,dir:n.dir,full:!1})}n.t>=e.dur&&this.set(n,`move`,{dash:r.roll.dashWindow})}else n.state===`release`?n.t>=r.bow.release&&this.set(n,`move`):n.state===`hurt`?n.t>=r.hurt.dur&&this.set(n,`move`):n.state===`call`&&(!n.done&&n.t>=r.call.go&&(n.done=!0,this.rain()),n.t>=r.call.dur||n.done&&n.t>=r.call.free&&(t.mx||t.mz||n.buffer))&&this.set(n,`move`);this.push(n,e),n.x+=c*e,n.z+=l*e,this.bound(n,r.radius)}slash(){let e=this.p,t=e.buffer;e.buffer=null;let n=e.counter>0,r=!n&&e.dash>0,i=r||n?0:e.state===`slash`?e.combo%4:0,a=n?this.P.counter:r?this.P.dash:this.P.slash[i];e.counter=0;let o=t.aim,s=.6;for(let n of this.alive()){if(n.perch)continue;let r=W(e,n),i=Math.abs(Cd(G(e,n)-t.aim));r<a.range+a.step+.4&&i<s&&(s=i,o=G(e,n))}this.set(e,`slash`,{atk:a,done:!1,dir:o,combo:n?0:r?1:i+1,dash:0}),a.name&&this.emit(`word`,{x:e.x,z:e.z,text:a.name}),this.emit(`swing`,{x:e.x,z:e.z,dir:o,n:r||n?3:i,atk:a})}trick(){let e=this.p,t=e.combo;e.buffer=null;let n=e.dir,r=.7;for(let t of this.alive()){if(t.perch)continue;let i=Math.abs(Cd(G(e,t)-e.dir));W(e,t)<5&&i<r&&(r=i,n=G(e,t))}if(t===2&&this.P.leap){this.set(e,`leap`,{dir:n,done:!1,combo:0,safe:Math.max(e.safe,this.P.leap.safe)}),this.emit(`leap`,{x:e.x,z:e.z,dir:n}),this.emit(`word`,{x:e.x,z:e.z,text:this.P.leap.name});return}let i=t===1?this.P.kick:t===2?this.P.quake:this.P.pierce;this.set(e,`slash`,{atk:i,done:!1,dir:n,combo:+(t===1)}),this.emit(`word`,{x:e.x,z:e.z,text:i.name}),this.emit(`swing`,{x:e.x,z:e.z,dir:n,n:3,atk:i})}alive(){return this.enemies.filter(e=>e.state!==`dead`)}strike(e){let t=this.p,n=0;for(let r of this.alive()){let i=W(t,r);r.perch||i>e.range+this.mods.reach+r.d.radius||i>.7&&Math.abs(Cd(G(t,r)-t.dir))>e.arc||(n++,this.hurt(r,e.dmg*this.mods.melee,G(t,r),e.push,{heavy:e.heavy,melee:!0,through:e.through,launch:e.launch}))}for(let r of this.kegs)if(!r.gone&&(e.launch||e.heavy)&&W(t,r)<e.range+.3&&Math.abs(Cd(G(t,r)-t.dir))<e.arc){let i=e.launch?t.dir:G(t,r);r.vx=Math.sin(i)*_u.roll,r.vz=Math.cos(i)*_u.roll,this.light(r,e.launch?.75:.45),n||=1}e===this.P.counter&&this.enemies.some(e=>e.state===`dead`&&e.t===0)&&this.mend(this.P.mend.counter),this.mods.fx.tide&&e===this.P.slash[2]&&this.gust(t.dir,5.5,.8,24*this.mods.melee),e.slam&&this.emit(`slam`,{x:t.x,z:t.z,r:e.range}),n&&(this.freeze=e.stop,this.gain(this.P.spirit.hit*n))}mend(e){let t=this.p,n=t.hp;t.state!==`dead`&&(t.hp=Math.min(this.maxHp,t.hp+Math.round(this.maxHp*e)),t.hp>n&&this.emit(`mend`,{x:t.x,z:t.z,n:t.hp-n}))}gain(e){this.p.spirit=Math.min(this.P.spirit.max,this.p.spirit+e*this.mods.spirit)}leave(e,t,n,r=1){let i=fu[n];if(i&&this.mods.lv){for(let n=0;n<r;n++)if(this.luck()<i[0]){let r=this.luck()*bd,a=this.routes.open({x:e+Math.sin(r)*.7,z:t+Math.cos(r)*.7}),o={x:a.x,z:a.z,t:0,item:od(this.luck,this.mods.lv,this.P.id,n?0:i[2]||0,i[1]||1)};this.loot.push(o),this.emit(`loot`,o)}}}gather(e,t){let n=this.p;for(let r of this.loot)r.t+=e,(t||r.t>.45&&n.state!==`dead`&&W(r,n)<fu.reach)&&(r.got=!0,this.emit(`got`,r));this.loot=this.loot.filter(e=>!e.got)}fit(e){let t=this.p,n=this.maxHp;Object.assign(this.mods,e),this.maxHp=this.P.hp+this.mods.hp,this.maxArrows=Math.max(0,this.P.maxArrows&&this.P.maxArrows+this.mods.arrows),t.hp=t.state===`dead`?0:Math.max(1,Math.min(this.maxHp,Math.round(t.hp*this.maxHp/n))),t.arrows=Math.min(t.arrows,this.maxArrows)}fall(){let e=this.p;if(this.mods.fx.rise&&!this.risen){this.risen=!0,e.hp=Math.round(this.maxHp*.4),e.safe=1.6,this.set(e,`move`,{combo:0}),this.freeze=.12,this.emit(`risen`,{x:e.x,z:e.z});for(let t of this.alive())!t.d.boss&&!t.perch&&W(t,e)<4&&(t.kx+=Math.sin(G(e,t))*9,t.kz+=Math.cos(G(e,t))*9,t.state!==`watch`&&this.set(t,`stagger`,{long:1}));return!1}return this.set(e,`dead`),this.over=`lose`,this.emit(`lose`),!0}sees(e,t){let n=W(e,t);return ef(this.solids,e.x,e.z,G(e,t),n)>=n-.1}gust(e,t,n,r){let i=this.p,a={kind:`gale`,x:i.x,z:i.z,dir:e,len:.6,max:t,s:20,w:n,dmg:r,full:!1,seen:new Set};this.zones.push(a),this.emit(`gale`,{x:i.x,z:i.z,dir:e,len:t,s:a.s,w:n,full:!1})}gale(e){let t=this.p,n=this.P.bow,r=t.pull,i=e,a=.35;for(let o of this.alive()){let s=Math.abs(Cd(G(t,o)-e));!o.perch&&W(t,o)<Sd(...n.far,r)&&s<a&&(a=s,i=G(t,o))}t.dir=i,this.set(t,`release`);let o={kind:`gale`,x:t.x,z:t.z,dir:i,len:.3,max:Sd(...n.far,r),s:n.speed,w:n.wide*Sd(.6,1,r),dmg:Sd(n.dmgMin,n.dmgMax,r)*this.mods.bow,full:r>=1,seen:new Set};this.zones.push(o),this.emit(`gale`,{x:t.x,z:t.z,dir:i,len:o.max,s:o.s,w:o.w,full:o.full})}loose(e){let t=this.p,n=this.P.bow,r=t.pull,i=Sd(n.speedMin,n.speedMax,r),a=null,o=.34;for(let n of this.alive()){let r=Math.abs(Cd(G(t,n)-e));n.perch&&r<o&&W(t,n)<21&&(o=r,a=n)}a&&(e=G(t,a)),t.arrows--,t.dir=e,this.arrows.push({id:++this.id,x:t.x+Math.sin(e)*.7,z:t.z+Math.cos(e)*.7,dir:e,s:i,dmg:Sd(n.dmgMin,n.dmgMax,r)*this.mods.bow,pierce:r>=1,seen:new Set,life:1.4,up:a?.id,rise:a?a.perch:0,far:a?W(t,a)-.7:1,gone:0}),this.set(t,`release`),this.emit(`loose`,{x:t.x,z:t.z,dir:e,full:r>=1})}rain(e=null,t=0,n=1){let r=e||this.p,i=this.P.call,a=null,o=-1;for(let e of this.alive()){let t=this.alive().filter(t=>W(t,e)<i.radius*.7).length-W(r,e)*.05;t>o&&(o=t,a=e)}let s=a||{x:r.x+Math.sin(this.p.dir)*5,z:r.z+Math.cos(this.p.dir)*5};this.zones.push({kind:`rain`,x:s.x,z:s.z,r:i.radius,left:t||i.waves+(this.mods.carts?4:0),next:.35,k:n}),this.emit(`rain`,{x:s.x,z:s.z,r:i.radius,from:{x:r.x,z:r.z,dir:e?G(r,s):r.dir},cart:!!e})}parry(e){let t=this.p,n=this.P.guard;if(e.parried===e.swings)return!1;if(e.parried=e.swings,t.counter=this.P.brink.keep,t.safe=Math.max(t.safe,.45),this.freeze=Math.max(this.freeze,.09),this.gain(n.spirit),this.emit(`parry`,{x:(t.x+e.x)/2,z:(t.z+e.z)/2,dir:G(t,e),e}),this.emit(`word`,{x:t.x,z:t.z,text:`쳐내기`}),this.mods.fx.echo){this.emit(`order`,{x:t.x,z:t.z,r:3.6,mine:!0});for(let n of this.alive())n!==e&&!n.d.boss&&!n.perch&&W(n,t)<3.6&&this.set(n,`stagger`,{long:.9})}return e.mounted&&!e.d.boss?this.unhorse(e):e.d.boss?(e.turned=(e.turned||0)+1,e.turned>=n.boss&&(e.turned=0,this.set(e,`open`,{long:1.7}))):(this.set(e,`stagger`,{long:n.daze}),e.kx+=Math.sin(G(t,e))*2,e.kz+=Math.cos(G(t,e))*2),!1}light(e,t=_u.fuse){!e.gone&&!(e.fuse>0)&&(e.fuse=t,this.emit(`lit`,{k:e}))}powder(e){for(let t of this.kegs){if(t.gone)continue;let n=Math.hypot(t.vx,t.vz);if(n>.1){t.x+=t.vx*e,t.z+=t.vz*e;let r=Math.exp(-1.2*e);t.vx*=r,t.vz*=r;let[i,a]=this.stage.size;n>3&&(this.alive().some(e=>!e.perch&&W(e,t)<e.d.radius+_u.r)||this.near.at(t.x,t.z).some(e=>W(e,t)<e.r+_u.r)||Math.abs(t.x)>i-.4||t.z>a-.4||t.z<(this.stage.front??-a)+.4)&&(t.fuse=Math.min(t.fuse,.001))}if(t.fuse>0&&(t.fuse-=e)<=0){t.gone=!0,this.emit(`boom`,{x:t.x,z:t.z,r:_u.radius,n:t.n});for(let e of this.alive())!e.perch&&W(e,t)<_u.radius&&this.hurt(e,_u.dmg,G(t,e),11,{heavy:!0,launch:!0});W(this.p,t)<_u.radius*.8&&this.harm(_u.hurt,G(t,this.p),null);for(let e of this.kegs)e!==t&&W(e,t)<_u.radius&&this.light(e,.18);this.freeze=Math.max(this.freeze,.06)}}this.kegs=this.kegs.filter(e=>!e.gone)}harm(e,t,n,r=!1){if(this.over)return!1;let i=this.p;if(i.state===`guard`&&i.t<this.P.guard.window&&n&&!r)return this.parry(n);i.state===`roll`&&i.t<this.P.brink.window&&i.brink!==i.rolls&&(i.brink=i.rolls,i.counter=this.P.brink.keep,this.slow=this.P.brink.slow,this.gain(8),this.emit(`brink`,{x:i.x,z:i.z})),e=Math.round(e*(1+Math.max(0,this.mods.foe-1)*.7)*this.mods.hurt);let a=this.p;return this.over||a.safe>0||a.state===`roll`&&a.t<this.P.roll.safe?(a.state===`roll`&&this.emit(`dodge`,{x:a.x,z:a.z}),!1):(a.hp=Math.max(0,a.hp-e),a.kx=Math.sin(t)*4,a.kz=Math.cos(t)*4,a.safe=this.P.hurt.safe,a.buffer=null,this.freeze=Math.max(this.freeze,.05),this.emit(`ouch`,{x:a.x,z:a.z,dir:t,dmg:e,from:n}),a.hp<=0?this.fall():this.set(a,`hurt`,{combo:0}),!0)}friend(e,t,n){let r=e.d,i=this.p,a={x:i.x+[1.5,-1.6,.8,-2.4][e.n%4],z:i.z+[.6,.9,2.2,-.4][e.n%4]},o=this.alive().filter(e=>!e.perch&&e.state!==`watch`);e.t+=t,e.gap-=t,e.cool=Math.max(0,e.cool-t),e.moving=0;let s=null,c=1e9;for(let t of o){let n=W(e,t);n<c&&W(t,a)<r.see&&(c=n,s=t)}if(r.skill&&n&&e.cool<=0&&e.state!==`skill`&&this.over!==`lose`&&(this.set(e,`skill`,{done:!1,cool:r.skill.cool}),this.emit(`skill`,{x:e.x,z:e.z,r:r.skill.radius})),e.state===`skill`){let t=r.skill;if(!e.done&&e.t>=t.hit){e.done=!0,this.emit(`slam`,{x:e.x,z:e.z,r:t.radius});for(let n of o)W(e,n)<t.radius&&this.hurt(n,t.dmg*this.mods.ally,G(e,n),t.push,{heavy:!0})}e.t>=t.dur&&this.set(e,`move`);return}if(e.state===`attack`){let t=r.atk;if(!e.done&&e.t>=t.hit){e.done=!0,this.emit(`aswing`,{x:e.x,z:e.z,dir:e.dir,atk:t,n:0});for(let n of o)W(e,n)<t.range+n.d.radius&&Math.abs(Cd(G(e,n)-e.dir))<t.arc&&this.hurt(n,t.dmg*this.mods.ally,G(e,n),t.push,{ally:!0})}e.t>=t.dur&&this.set(e,`move`,{gap:r.gap});return}let l=null;if(s){if(e.dir=wd(e.dir,G(e,s),9*t),c<r.atk.range*.85){e.gap<=0&&this.set(e,`attack`,{done:!1});return}l=s}else W(e,a)>r.near&&(l=a);if(l){let n=this.routes.turn(e,l);e.dir=wd(e.dir,n,9*t),e.x+=Math.sin(n)*r.speed*t,e.z+=Math.cos(n)*r.speed*t,e.moving=1,this.bound(e,r.radius)}}hurt(e,t,n,r,i={}){let a=Math.abs(Cd(n+Math.PI-e.dir)),o=e.d;if(e.state===`watch`&&(i.rain||(t*=vu.ambush,i.ambush=!0),e.state=`come`,this.wake(e.camp)),i.melee&&o.guard&&e.state===`come`&&a<.9&&!i.heavy&&!i.through&&this.rnd()<o.guard)e.guardT=.3,this.set(e,`guard`),this.emit(`block`,{x:e.x,z:e.z,dir:n,e}),e.kx+=Math.sin(n)*2,e.kz+=Math.cos(n)*2;else if(o.prop)t=Math.round(t*this.range(.92,1.08)),e.hp-=t,this.emit(`hit`,{x:e.x,z:e.z,dir:n,dmg:t,e,heavy:!!i.heavy,arrow:!!i.arrow,dead:!1,prop:!0,y:0}),e.hp<=0&&(this.set(e,`dead`,{dir:n}),this.gain(12),this.leave(e.x,e.z,`captain`),this.emit(`razed`,{x:e.x,z:e.z,dir:n,e}),o.blast&&(this.zones.push({kind:`fuse`,x:e.x,z:e.z,t:0,...o.blast}),this.emit(`fusing`,{x:e.x,z:e.z,r:o.blast.r,t:o.blast.fuse})));else if(e.board>0&&!i.rain&&!i.through&&a<o.wide&&e.state!==`stagger`&&!(e.state===`attack`&&e.done))e.board-=i.launch?3:+!!i.heavy,e.kx+=Math.sin(n)*r*.3/o.weight,e.kz+=Math.cos(n)*r*.3/o.weight,this.emit(`block`,{x:e.x,z:e.z,dir:n,e,board:!0}),e.board<=0&&(this.emit(`broken`,{x:e.x,z:e.z,dir:n,e}),this.set(e,`stagger`,{long:1.4}));else{if(e.state===`rage`&&(t*=pu.armour),o.front&&i.melee&&!i.through&&a<.6&&e.state!==`stagger`&&(t*=1-o.front),o.ride&&e.mounted&&e.state!==`thrown`&&!i.rain&&(t*=1-o.ride.armour),o.boss&&(e.state===`open`||e.state===`thrown`||e.state===`reload`)&&(t*=1.5),!i.ally&&!i.rain&&(this.mods.fx.hunt&&e.hp>=e.maxHp&&(t*=1.6),this.mods.crit&&this.luck()<this.mods.crit&&(t*=1.6,i.crit=!0)),t=Math.round(t*this.range(.92,1.08)),e.hp-=t,!i.ally){let e=this.p;e.chain++,e.chainT=2.4,e.chain>(e.best||0)&&(e.best=e.chain)}if(i.launch&&!o.boss&&(e.fly={t:.5,seen:new Set([e.id])}),e.kx+=Math.sin(n)*r/o.weight,e.kz+=Math.cos(n)*r/o.weight,this.emit(`hit`,{x:e.x,z:e.z,dir:n,dmg:t,e,heavy:!!i.heavy||!!i.crit,arrow:!!i.arrow,crit:!!i.crit,dead:e.hp<=0,ambush:!!i.ambush,y:e.perch||0}),e.hp<=0&&o.pair&&!this.alone&&(this.alone=!0,this.mend(.25)),e.hp<=0){if(e.state===`toss`&&!e.done&&this.pot(e,e,.3),o.fall&&!this.over){for(let t of this.alive())t!==e&&!t.d.boss&&!t.perch&&t.state!==`watch`&&W(t,e)<o.fall.r&&(t.fired=0,this.set(t,`stagger`,{long:o.fall.daze*this.range(.7,1.1)}));this.emit(`lost`,{x:e.x,z:e.z})}this.set(e,`dead`,{dir:n+Math.PI});let t=this.p;if(t.kills++,this.gain(this.P.spirit.kill),this.mods.leech&&!i.ally&&t.state!==`dead`&&(t.hp=Math.min(this.maxHp,t.hp+this.mods.leech)),this.leave(e.x,e.z,o.boss?`boss`:e.kind,o.boss?3:1),i.melee&&(t.arrows=Math.min(this.maxArrows,t.arrows+this.P.arrowPerKill)),this.emit(`kill`,{x:e.x,z:e.z,dir:n,e,last:!this.alive().length}),o.boss&&!this.alive().some(e=>e.d.boss))for(let t of this.alive())this.hurt(t,999,G(e,t),3,{})}else if(e.state!==`attack`||!e.atk.firm||e.done||!i.melee||i.heavy||i.ally){if(o.ride&&!o.boss){if(e.state===`thrown`)return;if(e.mounted){(i.heavy||i.launch)&&this.unhorse(e);return}}o.boss||this.set(e,`stagger`,{long:i.launch?1:i.arrow?.75:i.heavy?.6:.34})}}}enemy(e,t){let n=this.p,r=e.d;if(e.t+=t,e.moving=0,this.push(e,t),e.fly&&this.flight(e,t),e.state===`dead`)return;if(r.prop){if(e.x=e.x0,e.z=e.z0,r.aura&&(e.beat=(e.beat||0)+t)>.5){e.beat=0;for(let t of this.alive())!t.d.prop&&!t.d.boss&&W(t,e)<r.aura&&(t.fired=Math.max(t.fired,.8))}return}let i=W(e,n),a=G(e,n),o=this.over===`lose`;if(e.state===`watch`){i<vu.see&&!o&&this.wake(e.camp);return}if(e.state===`stagger`){e.t>=e.long&&this.set(e,`come`,{rest:Math.max(e.rest,.15)});return}if(e.state===`guard`){e.t>=.3&&(e.rest=0,this.set(e,`come`));return}if(e.state===`drop`){e.t>=.7&&this.set(e,`come`,{rest:.5});return}if(e.fired=Math.max(0,e.fired-t),e.state===`rage`){e.dir=wd(e.dir,a,5*t),e.t>=pu.dur&&this.set(e,`come`,{rest:.2});return}if(r.rage&&!e.raged&&e.state===`come`&&(r.pair?this.alone:e.hp<e.maxHp*pu.at)&&!o&&(!this.stage.gate||e.inside)){e.raged=!0,e.d={...r,...r.rage},this.set(e,`rage`),this.emit(`rage`,{x:e.x,z:e.z,e,text:r.rage.text});for(let[e,t]of Object.entries(r.rage.call))for(let n=0;n<t;n++)this.enter(e);return}if(e.state===`order`){let t=r.order;if(!e.done&&e.t>=t.windup){e.done=!0;for(let n of this.alive())n!==e&&!n.d.boss&&n.state!==`watch`&&W(n,e)<t.r&&(n.fired=t.fire,n.rest=Math.min(n.rest,this.range(.1,.9)));this.emit(`order`,{x:e.x,z:e.z,r:t.r,e})}e.t>=t.windup+.5&&(e.cry=t.every,this.set(e,`come`,{rest:.6}));return}if(e.state===`toss`){let o=r.toss;if(e.done||(e.dir=wd(e.dir,a,6*t)),!e.done&&e.t>=o.windup){e.done=!0;let t=G(e,n);for(let n of o.fan||[0])this.pot(e,{x:e.x+Math.sin(t+n)*i,z:e.z+Math.cos(t+n)*i},o.fly)}e.t>=o.dur&&this.set(e,`come`,{rest:this.range(...r.rest)});return}if(r.ride&&this.horse(e,t,i,a,o))return;if(e.state===`open`){e.t>=e.long&&this.set(e,`come`,{rest:this.range(...r.rest)});return}if(e.state===`attack`){let o=e.atk;if(e.t<o.windup*.8&&(e.dir=wd(e.dir,a,(r.turn||(r.boss?4:3))*t)),o.rush){if(e.t>o.windup&&e.t<o.windup+.5){let i=o.lunge/.5;if(e.x+=Math.sin(e.dir)*i*t,e.z+=Math.cos(e.dir)*i*t,this.bound(e,r.radius),!e.struck&&W(e,n)<o.range){let t=this.harm(o.dmg,e.dir,e);if(e.state!==`attack`)return;e.struck=t}r.boss?this.emit(`crack`,{x:e.x,z:e.z,dir:e.dir}):this.emit(`scuff`,{x:e.x,z:e.z})}}else if(e.t>o.windup-.14&&e.t<o.windup+.05){let n=o.lunge/.19;e.x+=Math.sin(e.dir)*n*t,e.z+=Math.cos(e.dir)*n*t,this.bound(e,r.radius)}if(!e.done&&e.t>=o.windup){if(e.done=!0,this.emit(`eswing`,{x:e.x,z:e.z,dir:e.dir,e,atk:o}),!o.rush&&i<o.range+this.P.radius&&(i<.6||Math.abs(Cd(a-e.dir))<o.arc)&&(this.harm(o.dmg,e.dir,e),e.state!==`attack`))return;if(o.wave)for(let t of o.fan||[0])this.zones.push({kind:`crack`,x:e.x,z:e.z,dir:e.dir+t,s:13,len:0,max:11,w:.75,dmg:20,hit:!1})}e.t>=o.dur&&(o.next!==void 0&&i<r.keep+2.5?this.begin(e,r.atk[o.next]):o.open?this.set(e,`open`,{long:o.open}):this.set(e,`come`,{rest:this.range(...r.rest)}));return}if(e.state===`aim`){let n=r.shoot;if(e.t<n.aim-n.lock&&(e.dir=wd(e.dir,a,3.2*t)),e.t>=n.aim){for(let t of n.fan||[0]){let r=e.dir+t,o=ef(this.solids,e.x,e.z,r,n.range),s=Math.abs(Math.sin(Cd(a-r)))*i,c=i<o&&Math.cos(Cd(a-r))>0&&s<this.P.radius+.08;this.emit(`shot`,{x:e.x,z:e.z,dir:r,len:c?i:o,e,wall:!c&&o<n.range}),c&&this.harm(e.perch?Math.round(n.dmg*.6):n.dmg,r,e,!0);for(let t of this.kegs){let n=(t.x-e.x)*Math.sin(r)+(t.z-e.z)*Math.cos(r);!e.perch&&n>0&&n<(c?i:o)&&Math.abs((t.x-e.x)*Math.cos(r)-(t.z-e.z)*Math.sin(r))<_u.r+.1&&this.light(t)}}this.set(e,`reload`)}return}if(e.state===`reload`){e.t>=r.shoot.after&&this.set(e,`come`,{rest:this.range(...r.rest)});return}if(this.stage.gate&&!e.inside&&e.z<this.stage.front+r.radius+.2){let n=this.stage.gate,i=xd(e.x,n.x-n.w+.3,n.x+n.w-.3),a=Math.atan2(i-e.x,1);e.dir=wd(e.dir,a,7*t),e.x+=Math.sin(a)*r.speed*t,e.z+=Math.cos(a)*r.speed*t,e.moving=1,this.bound(e,r.radius);return}if(e.home&&this.homeward(e,t,i)||(e.rest-=t,e.dir=wd(e.dir,a,(e.board>0?r.turn:7)*t),o))return;if(r.order&&(e.cry-=t)<=0&&i>2.4&&this.alive().some(t=>t!==e&&!t.perch&&t.state!==`watch`&&W(t,e)<r.order.r)){this.set(e,`order`,{done:!1}),this.emit(`cry`,{e});return}if(r.toss&&e.rest<=0&&i<r.toss.range&&i>3&&(!(r.shoot||r.fan||r.boss)||this.rnd()<.5*t*(r.shoot?60:3))&&this.enemies.filter(e=>e.state===`toss`).length<yu.throwers){this.set(e,`toss`,{done:!1}),this.emit(`light`,{e});return}let s=this.enemies.filter(t=>t!==e&&t.state===`attack`).length,c=!r.shoot||!e.camp&&e.camp!==0||ef(this.solids,e.x,e.z,a,i)>=i-.1;if(r.shoot&&c){if(e.rest<=0&&i<r.shoot.range*.8&&(i>2||r.boss)&&(!e.perch||n.z<(this.stage.door??this.stage.front)+11)&&this.enemies.filter(e=>e.state===`aim`).length<yu.shooters){this.set(e,`aim`),this.emit(`aim`,{e});return}}else if(r.atk&&e.rest<=0&&(s<this.mods.attackers+ +(e.fired>0)||r.boss)){let t=r.atk.filter((e,t)=>i<e.range+e.lunge*.8&&!(t&&r.atk[t-1].next===t));if(t.length){let n=t.reduce((e,t)=>e+(t.pick||1),0)*this.rnd(),r=0;for(;r<t.length-1&&(n-=t[r].pick||1)>0;)r++;this.begin(e,t[r]);return}}if(e.perch)return;let l=0,u=0;if(r.flee&&i<r.flee)l=-1;else if(!c||i>r.keep+(e.rest>0&&!r.shoot&&!r.boss?1.1:0))l=1;else{u=e.side*.45;let t=this.enemies.find(t=>t!==e&&t.state===`come`&&!t.perch&&W(t,e)<1.5);t&&(e.side=Cd(G(n,e)-G(n,t))>0?-1:1)}let d=r.speed*(l<0?.8:1)*(e.fired>0?1.25:1),f=l>0?this.routes.turn(e,n):a,p=Math.sin(f)*l+Math.cos(a)*u,m=Math.cos(f)*l-Math.sin(a)*u;l>0&&f!==a&&(e.dir=wd(e.dir,f,9*t)),e.x+=p*d*t,e.z+=m*d*t,e.moving=Math.min(1,Math.hypot(p,m)),this.bound(e,r.radius)}flight(e,t){let n=e.fly,r=this.P.crash;if((n.t-=t)<=0||Math.hypot(e.kx,e.kz)<r.speed*.5){e.fly=null;return}for(let t of this.alive())if(!t.perch&&!n.seen.has(t.id)&&W(t,e)<t.d.radius+e.d.radius+.25){n.seen.add(t.id);let i=Math.atan2(e.kx,e.kz);this.hurt(t,r.dmg,i,5,{heavy:!0}),this.emit(`crash`,{x:t.x,z:t.z})}if(e.state===`dead`)return;let[i,a]=this.stage.size,o=e.x+Math.sign(e.kx)*.3,s=e.z+Math.sign(e.kz)*.3;if(Math.abs(o)>i-e.d.radius||s>a-e.d.radius||s<(this.stage.front??-a)+e.d.radius||this.near.at(e.x,e.z).some(t=>Math.hypot(t.x-e.x,t.z-e.z)<t.r+e.d.radius+.12)){e.fly=null;let t=Math.atan2(-e.kx,-e.kz);e.kx*=-.2,e.kz*=-.2,this.hurt(e,r.wall,t,0,{heavy:!0}),this.emit(`crash`,{x:e.x,z:e.z,wall:!0})}}horse(e,t,n,r,i){let a=e.d.ride,o=this.p;if(e.state===`ready`)return e.t<a.windup-a.lock&&(e.dir=wd(e.dir,r,5*t)),e.t>=a.windup&&(this.set(e,`charge`,{gone:0,hitP:!1}),this.emit(`charge`,{x:e.x,z:e.z,dir:e.dir,e})),!0;if(e.state===`charge`){let n=a.speed*t,r=e.x+Math.sin(e.dir)*n,i=e.z+Math.cos(e.dir)*n,[s,c]=this.stage.size,l=(this.stage.front??-c)+1;e.moving=1,e.gone+=n;let u=this.near.at(r,i).find(e=>Math.hypot(e.x-r,e.z-i)<e.r+.75),d=Math.abs(r)>s-1||i>c-1||i<l;if(u||d)return e.d.boss?(e.mounted=!1,e.foot=0,this.set(e,`thrown`),this.emit(`thrown`,{x:e.x,z:e.z,dir:e.dir,e})):this.unhorse(e),this.hurt(e,a.wall,e.dir+Math.PI,0,{heavy:!0}),this.freeze=Math.max(this.freeze,.1),e.kx=Math.sin(e.dir)*-3,e.kz=Math.cos(e.dir)*-3,!0;e.x=r,e.z=i,this.emit(`hoof`,{x:r,z:i,dir:e.dir});let f=Math.abs((o.x-r)*Math.cos(e.dir)-(o.z-i)*Math.sin(e.dir)),p=Math.abs((o.x-r)*Math.sin(e.dir)+(o.z-i)*Math.cos(e.dir));!e.hitP&&f<a.width&&p<1.6&&(e.hitP=this.harm(a.dmg,e.dir,null)||this.p.state===`roll`);for(let t of this.alive())t!==e&&!t.d.boss&&!t.perch&&!t.fly&&W(t,e)<1.5&&this.hurt(t,12,e.dir+(this.rnd()<.5?.8:-.8),16,{heavy:!0,launch:!0,ally:!0});return e.gone>=a.max&&this.set(e,`brake`),!0}if(e.state===`brake`){let o=a.speed*.45*Math.max(0,1-e.t/a.brake)*t;return e.x+=Math.sin(e.dir)*o,e.z+=Math.cos(e.dir)*o,this.bound(e,1),e.moving=.5,e.t>=a.brake&&a.twice&&!e.again&&!i&&n>3&&n<a.max&&ef(this.solids,e.x,e.z,r,n)>=n-.2?(e.again=!0,e.dir=r,this.set(e,`ready`,{t:0}),this.emit(`ready`,{e,len:a.max,w:a.width,t:a.windup}),!0):(e.t>=a.brake&&(e.again=!1),e.t>=a.brake&&this.set(e,`come`,{rest:this.range(...e.d.rest)}),!0)}if(e.state===`thrown`)return e.t>=a.thrown&&this.set(e,`come`,{rest:.4}),!0;if(e.state===`mount`)return e.t>=a.mount&&(e.mounted=!0,this.set(e,`come`,{rest:.5})),!0;if(!e.mounted)return e.foot+=t,e.foot>a.foot&&e.state===`come`&&!i&&(this.set(e,`mount`),this.emit(`mount`,{x:e.x,z:e.z,e}),!0);if(e.state!==`come`||this.stage.gate&&!e.inside)return!1;if(e.rest-=t,i)return!0;if(e.rest<=0&&n<3)return this.begin(e,e.d.stomp),!0;if(e.rest<=0&&n>4&&n<a.max&&ef(this.solids,e.x,e.z,r,n)>=n-.2)return this.set(e,`ready`),this.emit(`ready`,{e,len:a.max,w:a.width,t:a.windup}),!0;let s=n<e.d.keep-1?-.7:n>e.d.keep+2.5?.8:.12,c=this.routes.turn(e,s>.5?o:{x:e.x+Math.cos(r)*e.side*2+Math.sin(r)*s*2,z:e.z-Math.sin(r)*e.side*2+Math.cos(r)*s*2}),l=e.x,u=e.z;return e.dir=wd(e.dir,c,4.5*t),e.x+=Math.sin(e.dir)*e.d.speed*t,e.z+=Math.cos(e.dir)*e.d.speed*t,this.bound(e,.9),e.moving=1,Math.hypot(e.x-l,e.z-u)<e.d.speed*t*.4&&(e.jam=(e.jam||0)+t,e.jam>.3&&(e.jam=0,e.side*=-1)),!0}follow(e){let t=this.p,n=null,r=4.2;for(let i of this.enemies)i!==e&&i.state===`come`&&i.d.atk&&!i.d.boss&&!i.perch&&W(i,t)<r&&(r=W(i,t),n=i);n&&(n.rest=Math.min(n.rest,this.range(.28,.6)))}pot(e,t,n){let r=e.d.toss;this.zones.push({kind:`pot`,x0:e.x,z0:e.z,x:t.x,z:t.z,t:0,fly:n,r:r.r,dmg:r.dmg,burn:r.burn,tick:r.tick}),this.emit(`tossed`,{x0:e.x,z0:e.z,x:t.x,z:t.z,fly:n,r:r.r})}burn(e){let t=this.p;this.over||t.safe>0||t.state===`roll`||(e=Math.max(1,Math.round(e*this.mods.hurt)),t.hp=Math.max(0,t.hp-e),this.emit(`ouch`,{x:t.x,z:t.z,dir:t.dir,dmg:e,from:null,burn:!0}),t.hp<=0&&this.fall())}begin(e,t){!e.d.boss&&this.rnd()<.6&&this.follow(e),e.swings=(e.swings||0)+1,this.set(e,`attack`,{atk:t,done:!1,struck:!1}),this.emit(`warn`,{e,atk:t})}push(e,t){if(e.perch){e.kx=e.kz=0;return}e.x+=e.kx*t,e.z+=e.kz*t;let n=Math.exp(-7*t);e.kx*=n,e.kz*=n}bound(e,t){if(e.perch)return;let[n,r]=this.stage.size,i=this.stage.gate,a=(this.stage.front??-r)+t,o=e.kind in uu;o&&e.z>=a+.2&&(e.inside=!0),i&&o&&!e.inside&&e.z<a-.05&&Math.abs(e.x-i.x)<i.w+1.2&&(e.x=xd(e.x,i.x-i.w,i.x+i.w));let s=i&&Math.abs(e.x-i.x)<=i.w+.01;e.x=xd(e.x,-n+t,n-t),e.z=xd(e.z,s&&o&&!e.inside?-r-9:a,r-t);for(let n of this.near.at(e.x,e.z)){let r=Math.hypot(e.x-n.x,e.z-n.z),i=n.r+t;if(r<i){let t=r>.001?i/r:1;e.x=n.x+(e.x-n.x)*t,e.z=n.z+(e.z-n.z)*t}}if(e===this.p)for(let i of this.kegs){let o=Math.hypot(e.x-i.x,e.z-i.z),s=_u.r+t;if(o<s&&o>.001){i.x+=(i.x-e.x)/o*(s-o),i.z+=(i.z-e.z)/o*(s-o),i.x=xd(i.x,-n+.5,n-.5),i.z=xd(i.z,a,r-.5);for(let e of this.near.at(i.x,i.z)){let t=Math.hypot(i.x-e.x,i.z-e.z),n=e.r+_u.r;t<n&&t>.001&&(i.x=e.x+(i.x-e.x)*n/t,i.z=e.z+(i.z-e.z)*n/t)}}}}crowd(){let e=this.alive().filter(e=>!e.perch&&e.state!==`watch`);this.p.state!==`roll`&&this.p.state!==`dead`&&e.push(this.p);for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n],a=r.d?.radius||this.P.radius,o=i.d?.radius||this.P.radius,s=i.x-r.x,c=i.z-r.z,l=Math.hypot(s,c)||.001,u=a+o+(r.d&&i.d?.42:.12)-l;if(u<=0)continue;let d=r.d?r.d.weight:2,f=i.d?i.d.weight:2,p=u/l/(d+f);r.x-=s*p*f,r.z-=c*p*f,i.x+=s*p*d,i.z+=c*p*d}}shots(e){for(let t of this.arrows){let n=Math.ceil(t.s*e/.3);for(let r=0;r<n&&t.life>0;r++){t.x+=Math.sin(t.dir)*t.s*e/n,t.z+=Math.cos(t.dir)*t.s*e/n,t.gone+=t.s*e/n;for(let e of this.alive())if(!(t.seen.has(e.id)||e.perch&&t.up!==e.id||t.up&&t.gone>4&&t.gone<t.far-2||Math.hypot(e.x-t.x,e.z-t.z)>e.d.radius+.22)){if(t.seen.add(e.id),this.hurt(e,t.dmg,t.dir,t.pierce?3.4:1.6,{arrow:!0,heavy:t.pierce}),this.gain(this.P.spirit.arrow),this.mods.fx.split&&!t.child)for(let e of[-.55,.55])(this.young||=[]).push({...t,id:++this.id,dir:t.dir+e,dmg:t.dmg*.5,pierce:!1,child:!0,seen:new Set(t.seen),life:.5,up:void 0,rise:0,far:1,gone:0});if(t.pierce)this.freeze=.03;else{t.life=0;break}}}t.life-=e;let[r,i]=this.stage.size;(Math.abs(t.x)>r+.5||Math.abs(t.z)>i+.5||this.stage.camps&&!t.up&&t.z<this.stage.front||this.near.at(t.x,t.z).some(e=>e.tall&&!t.up&&Math.hypot(e.x-t.x,e.z-t.z)<e.r)||!t.up&&this.kegs.some(e=>Math.hypot(e.x-t.x,e.z-t.z)>_u.r+.3?!1:(this.light(e),!0)))&&(t.life>0&&this.emit(`stick`,{x:t.x,z:t.z,dir:t.dir}),t.life=0)}this.arrows=this.arrows.filter(e=>e.life>0),this.young&&=(this.arrows.push(...this.young),null)}fields(e){for(let t of this.zones)if(t.kind===`rain`){if(t.next-=e,t.next<=0&&t.left>0){t.left--,t.next=this.P.call.gap,this.emit(`volley`,{x:t.x,z:t.z,r:t.r});for(let e of this.alive())Math.hypot(e.x-t.x,e.z-t.z)<t.r&&this.hurt(e,this.P.call.dmg*this.mods.call*(t.k||1),G(t,e),.8,{arrow:!0,rain:!0})}t.done=t.left<=0}else if(t.kind===`gale`){t.len+=t.s*e;let n={x:t.x+Math.sin(t.dir)*t.len,z:t.z+Math.cos(t.dir)*t.len};this.emit(`blow`,{...n,dir:t.dir,w:t.w,full:t.full});for(let e of this.alive())!e.perch&&!t.seen.has(e.id)&&W(e,n)<t.w+e.d.radius&&(t.seen.add(e.id),this.hurt(e,t.dmg,t.dir,t.full?5:2.5,{heavy:t.full,melee:!0,through:t.full}),this.gain(this.P.spirit.arrow));for(let e of this.kegs)W(e,n)<t.w+_u.r&&this.light(e);t.done=t.len>=t.max||this.near.at(n.x,n.z).some(e=>e.tall&&Math.hypot(e.x-n.x,e.z-n.z)<e.r)}else if(t.kind===`fuse`){if(t.t+=e,t.t>=t.fuse){t.done=!0,this.emit(`boom`,{x:t.x,z:t.z,r:t.r,water:!!t.water}),this.freeze=Math.max(this.freeze,.06);for(let e of this.alive())!e.perch&&W(e,t)<t.r&&this.hurt(e,t.dmg,G(t,e),11,{heavy:!0,launch:!0});t.hurt&&W(this.p,t)<t.r*.8&&this.harm(t.hurt,G(t,this.p),null,!0);for(let e of this.kegs)W(e,t)<t.r&&this.light(e)}}else if(t.kind===`salvo`){if(t.t+=e,t.t>=t.wait){t.done=!0,this.emit(`volleyed`,{lanes:t.lanes});let e=(e,t,n)=>Math.abs(e.x-t.x)<n&&e.z>t.z&&e.z<t.z+t.len;for(let n of t.lanes){e(this.p,n,t.wide)&&this.harm(t.dmg,0,null,!0);for(let t of this.alive())!t.perch&&!t.d.prop&&!t.d.boss&&e(t,n,.45)&&this.hurt(t,16,0,2,{ally:!0})}}}else if(t.kind===`pot`){if(t.t+=e,t.t>=t.fly){t.kind=`fire`,t.left=t.burn,t.next=.5,this.emit(`burst`,{x:t.x,z:t.z,r:t.r}),W(this.p,t)<t.r+.2&&this.harm(t.dmg,G(t,this.p),null,!0);for(let e of this.alive())!e.perch&&W(e,t)<t.r&&this.hurt(e,26,G(t,e),6,{heavy:!0,ally:!0});for(let e of this.kegs)W(e,t)<t.r&&this.light(e)}}else if(t.kind===`fire`)t.left-=e,t.next-=e,t.next<=0&&(t.next=.45,W(this.p,t)<t.r*.85&&this.burn(t.tick)),t.done=t.left<=0;else{t.len+=t.s*e;let n={x:t.x+Math.sin(t.dir)*t.len,z:t.z+Math.cos(t.dir)*t.len};this.emit(`crack`,{...n,dir:t.dir}),!t.hit&&Math.hypot(this.p.x-n.x,this.p.z-n.z)<t.w+this.P.radius&&this.harm(t.dmg,t.dir,null)&&(t.hit=!0),t.done=t.len>=t.max}this.zones=this.zones.filter(e=>!e.done)}},nf=class{constructor(e){this.scene=e;let t=new rt({color:`#ffd27a`,transparent:!0,opacity:.8,depthWrite:!1}),n=[0,0,.55,-.34,0,-.1,0,0,.1,0,0,.55,0,0,.1,.34,0,-.1],r=new _n;r.setAttribute(`position`,new w(n,3)),t.side=2,this.arrow=new z(r,t),this.arrow.renderOrder=3,this.rm=new Sn({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv*2.-1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float k, t; void main(){ float r = length(u), a = atan(u.x, u.y)/6.2832+.5; if (r > 1.) discard; float rim = smoothstep(.80,.84,r); float on = step(a, k); vec3 c = mix(vec3(1.,.72,.30), vec3(1.6,1.35,.8), on); float al = rim*mix(.45, .95, on) + (1.-rim)*(.07+.05*sin(t*4.)); gl_FragColor = vec4(c, al); }`}),this.ring=new z(new En(2,2).rotateX(-Math.PI/2),this.rm),this.ring.renderOrder=2,e.add(this.arrow,this.ring),this.t=0,this.hide();let i=t=>{let n=new z(new ut(.8,1,36).rotateX(-Math.PI/2),new rt({color:t,transparent:!0,depthWrite:!1}));return n.renderOrder=3,n.visible=!1,e.add(n),n};this.spot=i(`#ffe6b0`),this.foe=i(`#ff5a3c`),this.st=1}hide(){this.arrow.visible=this.ring.visible=!1}click(e){this.spot.position.set(e.x,.08,e.z),this.st=0}point(e,t){this.st=Math.min(1,this.st+t*2.6),this.spot.visible=this.st<1,this.spot.scale.setScalar(.62-this.st*.4),this.spot.material.opacity=.9*(1-this.st),this.foe.visible=!!e,e&&(this.foe.position.set(e.x,.07,e.z),this.foe.scale.setScalar((e.mounted?1.3:e.d.radius)+.32),this.foe.material.opacity=.8)}lords(e){this.under||=[0,1].map(()=>{let e=new z(new ut(.8,.92,48).rotateX(-Math.PI/2),new rt({color:`#ff3a22`,transparent:!0,opacity:.75,depthWrite:!1}));return e.renderOrder=2,e.visible=!1,this.scene.add(e),e});let t=e.enemies.filter(e=>e.d.boss&&e.state!==`dead`);this.under.forEach((e,n)=>{let r=t[n];e.visible=!!r,r&&(e.position.set(r.x,.05,r.z),e.scale.setScalar(r.mounted?1.7:r.d.scale||1.2))})}update(e,t,n,r){this.t+=t;let i=(e.goal||e.task?.prop||e.task?.engine)&&!e.over?e.target():null,a=e.p;if(!i)return this.hide();let o=Math.hypot(i.x-a.x,i.z-a.z),s=e.land&&o>3?e.routes.turn(a,i):Math.atan2(i.x-a.x,i.z-a.z),c=Math.atan2(Math.sin(s-(this.a||0)),Math.cos(s-(this.a||0))),l=this.a=e.land?(this.a||0)+c*Math.min(1,t*7):s,u=1.35+Math.sin(this.t*4)*.09;this.arrow.visible=o>(e.goal===`camps`?6:3),this.arrow.position.set(a.x+Math.sin(l)*u,.09,a.z+Math.cos(l)*u),this.arrow.rotation.y=l;let d=e.goal===`plant`,f=!e.goal&&e.task?.engine;this.ring.visible=d||e.goal===`enter`||!!f,this.ring.position.set(i.x,.06,i.z+(d?0:.6)),f&&(this.ring.position.z=i.z),this.ring.scale.setScalar(f?e.task.r+1.35:d?n:1.6),this.rm.uniforms.k.value=f?i.t/e.task.need:d?e.set_/r:0,this.rm.uniforms.t.value=this.t}};function rf(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`),n=7,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<16;e++){let n=23+r()*9;t.fillStyle=`hsl(${20+r()*7} ${36+r()*10}% ${n}%)`,t.fillRect(e*32,0,32,256);for(let n=0;n<26;n++)t.fillStyle=`rgba(${r()<.6?`20,10,5`:`190,140,90`},${.05+r()*.13})`,t.fillRect(e*32+r()*31,r()*200,1+r()*1.5,30+r()*120);t.fillStyle=`#140b06`,t.fillRect(e*32,0,2,256)}t.globalAlpha=.82,t.fillStyle=`#8a1d12`,t.fillRect(0,96,512,64),t.globalAlpha=1;for(let e=0;e<420;e++)t.fillStyle=`rgba(45,24,14,${.2+r()*.5})`,t.fillRect(r()*512,94+r()*68,1+r()*5,1+r()*3);t.fillStyle=`#e6d6b4`,t.font=`700 54px "AppleMyungjo","Batang","Nanum Myeongjo",serif`,t.textAlign=`center`,t.textBaseline=`middle`;for(let e=0;e<4;e++)t.fillText(`火`,64+e*128,130);for(let e=0;e<16;e++)t.fillStyle=`#140b0690`,t.fillRect(e*32,96,1.6,64);let i=new rn(e);return i.colorSpace=Tn,i.anisotropy=8,i.wrapS=St,i}var af=class{constructor(e){this.scene=e,this.o=new Map;let t=e=>e.map(e=>new g(...e));this.body=new ge(t([[.245,0],[.285,.15],[.31,.38],[.285,.61],[.245,.76]]),20),this.rim=new ge(t([[.245,.76],[.205,.76],[.205,.715]]),20),this.lid=new lt(.21,20).rotateX(-Math.PI/2).translate(0,.72,0),this.foot=new lt(.245,20).rotateX(Math.PI/2),this.fuse=new k(new F([[0,.7,0],[.02,.8,.01],[.1,.83,.03],[.15,.78,.06]].map(e=>new C(...e))),10,.014,6),this.hoops=[.09,.24,.53,.67].map(e=>{let t=.245+.066*(1-((e-.38)/.38)**2);return new xn(t+.006,t+.006,.035,20,1,!0).translate(0,e,0)});let n=e=>new P({roughness:.8,...e});this.wood=n({map:rf()}),this.top=n({color:`#5b3a22`}),this.iron=n({color:`#33343a`,roughness:.55,metalness:.5}),this.rope=n({color:`#b59a63`})}make(){let e=new M,t=new M,n=(e,n)=>t.add(new z(e,n));n(this.body,this.wood),n(this.rim,this.top),n(this.lid,this.top),n(this.foot,this.top),n(this.fuse,this.rope);for(let e of this.hoops)n(e,this.iron);t.position.y=-.38;let r=new M;return r.add(t),r.position.y=.38,e.add(r),e.userData.t=r,e.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),e}update(e,t,n){let r=new Set(e.kegs);for(let[e,t]of this.o)r.has(e)||(t.removeFromParent(),this.o.delete(e));for(let r of e.kegs){let e=this.o.get(r);e||(e=this.make(),this.scene.add(e),this.o.set(r,e));let i=Math.hypot(r.vx,r.vz),a=e.userData.t;e.position.set(r.x,0,r.z),i>.4?(e.rotation.y=Math.atan2(r.vx,r.vz),a.rotation.x+=i*n/.32):a.rotation.x*=Math.exp(-8*n),r.fuse>0&&(t.fizz(r.x,.85,r.z),i>3&&t.dust(r.x,r.z,1,.6))}}},of=128,sf=class{constructor(e){let t=new sn;t.setAttribute(`position`,new w([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.at=new S(new Float32Array(512),4),this.v=new S(new Float32Array(512),4),this.at.setUsage(j),this.v.setUsage(j),t.setAttribute(`at`,this.at),t.setAttribute(`v`,this.v),this.o=new z(t,new Sn({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec4 at, v; varying vec2 q; varying vec4 w; varying float px; void main(){ q = position.xy; w = v; px = at.w; vec4 m = viewMatrix*vec4(at.xyz, 1.); m.xy += position.xy*vec2(at.w, .062); gl_Position = projectionMatrix*m; }`,fragmentShader:`varying vec2 q; varying vec4 w; varying float px; void main(){ float x = q.x*.5 + .5, e = step(1. - .028/px, abs(q.x)) + step(.64, abs(q.y)); vec3 c = x < w.x ? mix(vec3(.42, .045, .035), vec3(.80, .20, .11), smoothstep(-1., .7, q.y)) : x < w.y ? vec3(1., .84, .45) : vec3(.07, .06, .06); if (x < w.x) c = mix(c, vec3(1.), w.w*.7); if (e > .5) c = vec3(.02); gl_FragColor = vec4(c, w.z*(x < w.y || e > .5 ? .95 : .72)); }`})),this.o.frustumCulled=!1,this.o.renderOrder=20,e.add(this.o),this.s=new Map}update(e,t,n){let r=0,i=e.p,a=new Set;for(let o of e.enemies){if(o.d.boss||r>=of)continue;a.add(o.id);let e=this.s.get(o.id),s=Math.max(0,o.hp/o.maxHp);e||this.s.set(o.id,e={k:s,lag:s,a:0,hit:0,wait:0}),s<e.k&&(e.hit=1,e.wait=.28),e.k=s,e.wait>0?e.wait-=t:e.lag=Math.max(s,e.lag-t*1.5),e.hit=Math.max(0,e.hit-t*5);let c=o.state===`dead`?+(o.t<.35):o===n||o.state!==`watch`&&s<1?1:o.state!==`watch`&&Math.hypot(o.x-i.x,o.z-i.z)<7.5?.42:0;if(e.a+=(c-e.a)*Math.min(1,t*(c?14:8)),e.a<.03)continue;let l=o.fly&&!o.perch?Math.sin(Math.min(1,1-o.fly.t/.5)*Math.PI)*.8:0;this.at.setXYZW(r,o.x,2.12+(o.perch||0)+l,o.z,o===n?.56:.46),this.v.setXYZW(r,s,e.lag,e.a,e.hit),r++}for(let e of this.s.keys())a.has(e)||this.s.delete(e);this.o.geometry.instanceCount=r,this.o.visible=r>0,this.at.needsUpdate=this.v.needsUpdate=!0}},cf=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),lf=class{constructor(){this.reset()}reset(){this.to=this.foe=this.was=null,this.once=this.held=!1,this.long=this.stuck=0}over(e,t,n=1){let r=null,i=n;for(let n of e.alive()){if(n.perch)continue;let e=Math.min(cf(n,t),t.body?cf(n,t.body):1e9)-(n.d.radius-.36)-(n.mounted?.6:0);e<i&&(i=e,r=n)}return r}press(e,t){this.held=this.once=!0,this.long=this.stuck=0,this.foe=this.over(e,t),this.to=this.foe?null:e.routes.open(t,e.p)}release(){this.held=!1}stop(){this.to=this.foe=null,this.once=!1}update(e,t,n,r=!1){let i=e.p,a={mx:0,mz:0,slash:!1,aim:Math.atan2(t.x-i.x,t.z-i.z)};this.held&&(this.long+=n);let o=this.held&&this.long>.2;if(r)return a.slash=this.once||o,this.stop(),a;if(this.foe&&!e.alive().includes(this.foe)&&(this.foe=this.held?this.over(e,t,2.2)||this.over(e,i,2.9):null,!this.foe&&this.held&&(this.to={x:i.x,z:i.z})),this.held&&!this.foe&&this.long>.2&&(this.foe=this.over(e,t)),this.foe){let t=this.foe,r=e.P;return a.aim=Math.atan2(t.x-i.x,t.z-i.z),r.shoots&&cf(t,i)>2.6&&cf(t,i)<r.shoots&&(i.arrows>0||i.state===`draw`)&&(this.once||o||i.state===`draw`)&&e.sees(i,t)?(a.bow=!(i.state===`draw`&&i.pull>=r.quick),a.bow||(this.once=!1,this.held||(this.foe=null)),a):cf(t,i)>1.75+t.d.radius+(t.mounted?.5:0)?this.go(e,t,a,n):(a.slash=this.once||o,this.once=!1,this.held||(this.foe=null),a)}return this.once=!1,this.held&&this.to&&cf(t,i)>.6&&(this.to=e.routes.open(t,i)),this.to?cf(this.to,i)<.22?(this.held||(this.to=null),a):this.go(e,this.to,a,n):a}go(e,t,n,r){let i=e.p,a=e.routes.turn(i,t);return n.mx=Math.sin(a),n.mz=Math.cos(a),i.state===`move`&&!this.held?(this.stuck+=r,(!this.was||cf(this.was,i)>.5)&&(this.was={x:i.x,z:i.z},this.stuck=0),this.stuck>.7&&(this.stop(),n.mx=n.mz=0)):this.stuck=0,n}},uf=3,df=e=>document.querySelector(e),ff=class{constructor(e,t){this.go=e,this.bar=t,this.box=df(`#fast`),this.box.hidden=!0,this.c=df(`#mini`),this.g=this.c.getContext(`2d`),this.big=!1,this.t=0,this.c.hidden=!0}clearing(e,t){this.last={x:e,z:t};let[n,r]=this.L.size;this.trail.add(Math.floor((t+r)/6)*64+Math.floor((e+n)/6)),this.wipe(e,t)}wipe(e,t){let[n,r]=this.L.size,i=(e+n)*uf,a=(t+r)*uf,o=this.f.createRadialGradient(i,a,45*.7,i,a,45);o.addColorStop(0,`#000`),o.addColorStop(1,`#0000`),this.f.fillStyle=o,this.f.fillRect(i-45,a-45,90,90)}begin(e,t=[]){if(this.L=e.land||null,this.c.hidden=!this.L,this.size(!1),!this.L)return;let n=this.L,[r,i]=n.size;this.base=document.createElement(`canvas`),this.base.width=r*2*uf,this.base.height=i*2*uf;let a=this.base.getContext(`2d`);a.scale(uf,uf),a.translate(r,i),a.lineCap=a.lineJoin=`round`,a.fillStyle=`#6d6a4c`,a.fillRect(-r,-i,r*2,i*2),a.fillStyle=`#5b6a55`;for(let[e,t,r,i]of n.paddies)a.fillRect(e-r,t-i,r*2,i*2);let o=(e,t,n)=>{a.beginPath(),e.forEach(([e,t],n)=>n?a.lineTo(e,t):a.moveTo(e,t)),a.lineWidth=t,a.strokeStyle=n,a.stroke()};for(let e of n.waters||[{line:n.water,half:1.95}])o(e.line,e.half*2,`#5f8b99`);for(let e of n.roads)o(e,2.8,`#c9b384`);for(let e of n.put){let t={pine1:`#3f4c33`,pine2:`#3f4c33`,oak:`#4b5a37`,rock1:`#4a463f`,rock2:`#3a3733`,choga:`#d9c08a`,ruin:`#2c2622`,tent:`#b9ab8d`,wall:`#8b8375`}[e.k];t&&(a.fillStyle=t,a.beginPath(),a.arc(e.x,e.z,{choga:2.4,ruin:2.3,rock2:1.9*e.s,tent:1.5}[e.k]||1.1,0,7),a.fill())}a.fillStyle=`#2b2723`,n.wall!==void 0&&(a.fillRect(-23,n.wall-1.5,21,3),a.fillRect(2,n.wall-1.5,21,3));for(let e of n.castles||[])a.lineWidth=2.6,a.strokeStyle=`#2b2723`,a.strokeRect(e.x-e.w/2,e.z-e.d,e.w,e.d),a.fillStyle=`#c9b384`,a.fillRect(e.x-1.8,e.z-1.5,3.6,3);this.fog=document.createElement(`canvas`),this.fog.width=this.base.width,this.fog.height=this.base.height;let s=this.f=this.fog.getContext(`2d`);s.fillStyle=`#14110e`,s.fillRect(0,0,this.fog.width,this.fog.height),s.globalCompositeOperation=`destination-out`,this.last=null,this.trail=new Set(t);for(let e of t)this.wipe(e%64*6+3-r,Math.floor(e/64)*6+3-i)}size(e){this.big=e,this.c.classList.toggle(`big`,e);let t=document.body.classList.contains(`touch`),n=Math.min(2,devicePixelRatio),r=e?Math.min(innerHeight*.78,900):t?104:190,i=e?r*(this.L?this.L.size[0]/this.L.size[1]:84/144):t?104:190;this.c.style.width=i+`px`,this.c.style.height=r+`px`,this.c.width=i*n,this.c.height=r*n,this.r=n,this.t=0,this.box.hidden=!e,this.box.style.width=i+`px`,this.box.style.height=r+`px`,e&&this.fires()}fires(){let e=this.L,[t,n]=e.size;this.tags=e.rests.map(e=>{let r=document.createElement(`button`);return r.style.left=`${(e.x+t)/t*50}%`,r.style.top=`${(e.z+n)/n*50}%`,e.x>0&&(r.className=`left`),r.textContent=e.name,r.onclick=()=>this.go(e.n),r});let r=document.createElement(`p`);this.note=r,this.box.replaceChildren(...this.tags,r)}toggle(){this.L&&this.size(!this.big)}seen(e,t){return this.f.getImageData((e+this.L.size[0])*uf,(t+this.L.size[1])*uf,1,1).data[3]<128}update(e,t){if(!this.L||(this.t-=t)>0)return;if(this.t=.1,this.big&&this.tags){let t=!1,n=``;e.rests.forEach((e,r)=>{let i=this.tags[r],a=this.bar(e.n);i.hidden=!e.lit&&!this.open?.has(`r`+e.n),i.disabled=!!a,i.title=a,e.lit&&(t||=!a,/적|지금은/.test(a)&&(n=a))}),this.note.textContent=n||(t?`불 피운 곳을 누르면 바로 갑니다`:`모닥불에 불을 피우면 그곳으로 바로 갈 수 있습니다`)}let n=e.p,r=this.L,[i,a]=r.size,o=this.g,s=this.c.width,c=this.c.height;(!this.last||Math.hypot(n.x-this.last.x,n.z-this.last.z)>1)&&(this.clearing(n.x,n.z),this.open=new Set([...r.chests.filter(e=>this.seen(e.x,e.z)).map(e=>`c`+e.n),...r.packs.filter(e=>this.seen(e.x,e.z)).map(e=>`p`+e.n),...r.rests.filter(e=>this.seen(e.x,e.z)).map(e=>`r`+e.n)]));let l=this.big?c/(a*2):s/52,u=this.big?s/2:s/2-n.x*l,d=this.big?c/2:c/2-n.z*l;o.setTransform(1,0,0,1,0,0),o.fillStyle=`#14110e`,o.fillRect(0,0,s,c),o.setTransform(l,0,0,l,u,d),o.imageSmoothingEnabled=!0,o.drawImage(this.base,-i,-a,i*2,a*2),o.drawImage(this.fog,-i,-a,i*2,a*2);let f=this.r/l,p=(e,t,n,r,i)=>{o.fillStyle=r,o.strokeStyle=`#14110e`,o.lineWidth=1.2*f,o.beginPath(),i?o.rect(e-n*f,t-n*f,n*2*f,n*2*f):o.arc(e,t,n*f,0,7),o.fill(),o.stroke()};for(let t of e.rests)(t.lit||this.open.has(`r`+t.n))&&p(t.x,t.z,4.5,t.lit?`#ff9a3c`:`#8a7b68`);for(let t of e.chests)this.open.has(`c`+t.n)&&!t.open&&p(t.x,t.z,4,`#ffe08a`,!0);for(let t of e.camps)(t.must||t.captive)&&!t.taken&&(t.must||this.open.has(`p`+t.n))&&p(t.x,t.z,6,t.captive?`#8fd08a`:`#e0452f`,!0);for(let t of e.enemies)t.state!==`dead`&&t.state!==`watch`&&!t.perch&&p(t.x,t.z,2.6,`#ff6a50`);for(let t of e.allies)p(t.x,t.z,3,`#9fd0ff`);o.save(),o.translate(n.x,n.z),o.rotate(-n.dir),o.scale(f,f),o.beginPath(),o.moveTo(0,8),o.lineTo(5.5,-6),o.lineTo(0,-3),o.lineTo(-5.5,-6),o.closePath(),o.fillStyle=`#fff`,o.strokeStyle=`#14110e`,o.lineWidth=1.5,o.fill(),o.stroke(),o.restore()}},pf={"models/boss.glb":2203488,"models/fortress.glb":2220826,"models/gear.glb":124354,"models/gun.glb":2181012,"models/hero.glb":3458948,"models/horse.glb":386032,"models/hunter.glb":2799368,"models/in-drill.glb":2153070,"models/in-hill.glb":1231130,"models/in-mountain.glb":1076557,"models/in-palace.glb":3406689,"models/in-ridge.glb":711072,"models/in-river.glb":2473541,"models/in-store.glb":3486382,"models/in-town.glb":3456696,"models/kit.glb":851445,"models/litter.glb":105034,"models/militia.glb":2471372,"models/monk.glb":1985044,"models/nature-leaf.glb":3177756,"models/nature-pine.glb":1509024,"models/nature-rock.glb":2141984,"models/props.glb":6499677,"models/sam.glb":2240040,"models/woman.glb":1887472,"models/yari.glb":2419748,"tex/ash.jpg":527057,"tex/ash_p.jpg":689554,"tex/base-free.jpg":826704,"tex/base-ruin.jpg":460102,"tex/granite.jpg":333764,"tex/granite_p.jpg":514954,"tex/limewash.jpg":271785,"tex/limewash_p.jpg":354504,"tex/park_dirt.jpg":576642,"tex/park_dirt_n.jpg":608592,"tex/thatch.jpg":205727,"tex/thatch_p.jpg":776531,"tex/timber.jpg":168032,"tex/timber_p.jpg":367001,"tex/weather.jpg":395068,"tex/weather_p.jpg":585361,"tex/withered_grass.jpg":598757},mf={},hf=e=>/(?:models|tex)\/[^/?]+$/.exec(e)?.[0],gf=[...Object.keys(pf).filter(e=>e.startsWith(`tex/`)&&!e.includes(`base-`)),...[`fortress`,`litter`,`nature-pine`,`nature-leaf`,`nature-rock`,`hero`,`gear`,`kit`].map(e=>`models/${e}.glb`)],_f=[`yari`,`sam`,`gun`,`monk`,`militia`,`hunter`,`woman`,`boss`],vf=[..._f,`horse`].map(e=>`models/${e}.glb`),yf=e=>[`models/${U[e].land?`props`:U[e].scene}.glb`];te.onProgress=e=>{let t=hf(e);t&&(mf[t]=pf[t])};var bf=e=>{let t=0,n=0;for(let r of e)pf[r]&&(t+=Math.min(mf[r]||0,pf[r]),n+=pf[r]);return n?t/n:1};async function xf(e){for(let t=0;;t++)try{let t=await fetch(e);if(!t.ok)throw Error(`${e} ${t.status}`);let n=hf(e);if(!t.body||!n)return t.arrayBuffer();let r=[],i=t.body.getReader(),a=0;for(let e;!(e=await i.read()).done;)r.push(e.value),a+=e.value.length,mf[n]=a;mf[n]=pf[n];let o=new Uint8Array(a),s=0;for(let e of r)o.set(e,s),s+=e.length;return o.buffer}catch(e){if(t>1)throw e;await new Promise(e=>setTimeout(e,700*(t+1)))}}var Sf={menu:!1},Cf=e=>{if(Sf.menu)return;Sf.menu=!0;let t=document.querySelector(`#start`),n=/WebGL/i.test(String(e?.message||e));document.querySelector(`#load`).classList.add(`bad`),document.querySelector(`#load span`).textContent=n?`이 브라우저는 3D 화면(WebGL)을 켤 수 없습니다. 최신 크롬이나 사파리로 열어 주세요`:`파일을 다 받지 못했습니다. 연결을 확인해 주세요`,t.textContent=`다시 불러오기`,t.disabled=!1,t.onclick=()=>location.reload()};globalThis.document&&(addEventListener(`error`,e=>e.error&&Cf(e.error)),addEventListener(`unhandledrejection`,e=>Cf(e.reason)));async function wf(e,t){let n=await xf(t),r=new Uint8Array(n,0,2);return r[0]===31&&r[1]===139&&(n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()),e.parseAsync(n,t.slice(0,t.lastIndexOf(`/`)+1))}var Tf=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+m.name+`;`+o.toString()+m.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)}function p(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function m(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){f(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,u){return l.length>0?p(e,t,n,c[a],s[u]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[u]]),i})}}})(),Ef={coat:[`#ffffff`,.52,0],mane:[`#1c1613`,.55,0],hoof:[`#2b2420`,.45,0],eye:[`#120a06`,.08,0],silk:[`#a81d14`,.62,0],brocade:[`#5c1420`,.7,0],lacquer:[`#0d0b0c`,.16,.1],leather:[`#241812`,.48,0],gold:[`#d9a441`,.3,1],iron:[`#4a4c52`,.4,.8]},ep={coat:`float a = hn(vP.yz*vec2(26., 210.) + hn(vP.yz*9.)*3.), b = hn(vP.yz*vec2(9., 60.) + 7.), d = hn(vP.yz*13. + vP.x*9.); gC = mix(.80, 1.20, a*.6 + b*.4)*mix(.90, 1.10, d); gH = a*.7 + b*.5;`,mane:`float a = hn(vec2(vP.y*150. + vP.x*170., vP.z*7.)), b = hn(vec2(vP.y*48. + vP.x*60., vP.z*3.)); gC = mix(.45, 1.7, a*b*1.6); gH = a*1.4;`,silk:`float a = abs(sin((vP.x + vP.y*1.1 + vP.z*1.3)*150.)); gC = mix(.55, 1.2, a); gH = a*1.6;`,brocade:`vec2 q = vec2(vP.y, vP.z + abs(vP.x)*.6)*11.; vec2 c = abs(fract(q + vec2(0., .5*mod(floor(q.x), 2.))) - .5); float r = length(c), m = smoothstep(.03, .0, abs(r - .30)) + smoothstep(.10, .07, r) + smoothstep(.03, .0, abs(c.x + c.y - .47)); gM = min(1., m); gC = mix(.8, 1.1, hn(vP.yz*300.)); gH = gM;`,leather:`float a = hn(vP.yz*90. + vP.x*60.); gC = mix(.75, 1.2, a); gH = a*.7;`},tp=e=>{let[t,n,r]=Ef[e.name]||Ef.leather,i=ep[e.name],a=new at({name:e.name,color:t,roughness:n,metalness:r,vertexColors:!0,side:e.name===`mane`?2:0,envMapIntensity:.8});return e.name===`coat`&&(a.sheen=.42,a.sheenRoughness=.38,a.sheenColor.set(`#c98a55`),a.color.setRGB(.98,1.04,1.1)),e.name===`mane`&&(a.sheen=.5,a.sheenRoughness=.4,a.sheenColor.set(`#6a5444`)),e.name===`lacquer`&&(a.clearcoat=1,a.clearcoatRoughness=.08),i&&(a.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP; float gH = 0., gM = 0.; float hh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5); } float hn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
{ float gC = 1.; ${i} diffuseColor.rgb *= gC; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .34, .10)*vColor.r, gM*.85); }`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
#ifdef USE_SHEEN
material.sheenColor *= smoothstep(.02, .14, vColor.r);
#endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{ vec3 X = dFdx(-vViewPosition), Y = dFdy(-vViewPosition), a = cross(Y, normal), b = cross(normal, X); float t = dot(X, a); normal = normalize(abs(t)*normal - sign(t)*(dFdx(gH)*a + dFdy(gH)*b)*.0016); }`)},a.customProgramCacheKey=()=>`horse`+e.name),a},np=[`walk`,`trot`,`gallop`],rp=null,ip=async e=>{let[t,n]=await Promise.all([wf(new mn().setMeshoptDecoder(Tf),`${e}models/horse.glb`),fetch(`${e}models/horse.json`).then(e=>e.json())]);t.scene.traverse(e=>{e.isMesh&&(e.material=tp(e.material),e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1)}),rp={scene:t.scene,clips:t.animations,info:n}},ap=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},op=class{constructor(e,t){this.o=new M,this.body=ln(rp.scene),this.o.add(this.body),this.o.scale.setScalar(t),this.scale=t,e.add(this.o),this.mix=new Ce(this.body),this.a={};for(let e of rp.clips){let t=this.a[e.name]=this.mix.clipAction(e);t.play(),t.setEffectiveWeight(+(e.name===`idle`)),t.timeScale=0}this.saddle=this.body.getObjectByName(`seat`),this.w={idle:1,walk:0,trot:0,gallop:0,rear:0},this.phase=0,this.t=0,this.v=0,this.rear=0,this.away=0,this.home=!0,this.seat={p:new C,pitch:0},this.was=null}gait(e,t){let n=this.o.position,r=this.was?Math.hypot(n.x-this.was.x,n.z-this.was.z):0;e>0&&r<3&&(this.v+=(r/e-this.v)*(1-Math.exp(-e/.09))),this.was={x:n.x,z:n.z},this.t+=e;let i=this.v,a=+!!t,o=ap(.25,.8,i)*(1-a),s=ap(1.7,2.3,i),c=ap(3.4,4.3,i),l={idle:(1-o)*(1-a),walk:o*(1-s),trot:o*s*(1-c),gallop:o*c,rear:a},u=this.w,d=0;for(let t in u)u[t]+=(l[t]-u[t])*(1-Math.exp(-e/(t===`rear`||a?.13:.11))),d+=u[t];let f=0,p=0;for(let e of np){let t=rp.info[e];f+=u[e]*Math.min(1.65,Math.max(.6,i/(t.speed*this.scale)))/t.duration,p+=u[e]}p>.01&&(this.phase=(this.phase+e*f/p)%1);for(let e in u){let t=this.a[e],n=rp.info[e].duration;t.setEffectiveWeight(u[e]/d),t.time=np.includes(e)?this.phase*n:this.t%n}this.mix.update(0),this.rear=u.rear,this.fast=u.gallop,this.go=p,this.o.updateMatrixWorld(!0);let m=this.saddle.matrixWorld.elements,h=this.seat,g=this.o.rotation.y;h.p.set(m[12],m[13],m[14]),h.pitch=Math.atan2((m[4]*Math.sin(g)+m[6]*Math.cos(g))/this.scale,m[5]/this.scale)}drop(){this.mix.stopAllAction(),this.o.removeFromParent()}},sp={lacq:[1,.34,.15],cloth:[2,.86,0],trim:[3,.72,0],flag:[4,.8,0],gold:[`#c8953a`,.32,.9],iron:[`#3d4046`,.42,.7],blade:[`#c3cad2`,.22,.9],straw:[`#8f7038`,.95,0],bamboo:[`#7d6736`,.8,0],wood:[`#5d4126`,.82,0],hair:[`#14110f`,.6,0],felt:[`#1b1a1c`,.85,0],white:[`#a8a294`,.92,0],leather:[`#3a2618`,.62,0],jade:[`#3f8f6c`,.28,.05],red:[`#8f1f16`,.62,0],blue:[`#23467e`,.66,0],paper:[`#b59a63`,.78,0],brass:[`#b8862f`,.36,.85],ray:[`#cfc6ae`,.55,0],mail:[`#6e757d`,.4,.85],fur:[`#5b4630`,.98,0],black:[`#17161a`,.4,.1],glow:[`#cdeaff`,.3,0]},cp=Object.keys(sp),lp={},up=new Cn,dp=new C(0,1,0),fp=new C,pp=e=>new B(e),mp=(e,t)=>{let n=0;for(let[,t]of e)n+=t;let r=t*n;for(let[t,n]of e)if((r-=n)<=0)return t;return e[0][0]},hp=e=>{let t=e*0x9e3779b1>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,(t>>>=0)/4294967296)},gp={red:[`#7c1a13`,`#8e1d16`],black:[`#1a1a1e`,`#23232a`],blue:[`#1d2f57`,`#223a6e`],green:[`#22402f`,`#2a5238`],rust:[`#6b3a18`,`#8a4a1c`]},_p={"last-fortress":`red`,jeolla:`red`,geumsan:`rust`,cheongju:`black`,chungju:`blue`,chungcheong:`black`,jinju:`green`,seongju:`rust`,gyeonggi:`blue`,doksan:`blue`,haengju:`black`,hanseong:`red`},vp=`red`,yp=e=>{vp=_p[e.replace(/-(out|raid)$/,``)]||`red`},bp=[`#26262a`,`#3a3230`,`#4a3a26`,`#2c3340`],xp=[`#3b2a1f`,`#2c3242`,`#4c4436`,`#33402f`,`#55483a`,`#2a2a30`,`#5b3426`],Sp=[[1,1,1],[.86,.8,.76],[1.08,1.04,1.02],[.94,.88,.82],[.78,.7,.64]],Cp=[`#cfc6b2`,`#b9ac90`,`#a8a698`,`#8d8264`,`#6f7f8f`,`#9c8b6a`,`#d8d2c4`],wp=[`#23406e`,`#6e1f1a`,`#4a5a34`,`#3a3026`,`#7a5a22`];function Tp(e,t,n={}){let r=hp(t*7+e.length*131),i=e=>e[r()*e.length|0],a={skin:i(Sp),wide:.95+r()*.11,tall:.97+r()*.065,face:.95+r()*.1,hide:[],gear:[]},o=gp[vp];if(n.boss)return{...a,skin:Sp[0],wide:1,tall:1,...{spearlord:{arm:`#1b1b20`,cloth:`#5c1712`,trim:`#8f6a24`,flag:`#7c1a13`,hide:[5],gear:[`kabuto_horns`,`coat`,`mempo`]},gunlord:{arm:`#22402f`,cloth:`#232a24`,trim:`#b08a3a`,flag:`#22402f`,hide:[5,9],gear:[`kabuto_fan`,`coat`]},rider:{arm:`#5a1412`,cloth:`#1c1c22`,trim:`#c8c0b0`,flag:`#1a1a1e`,hide:[5],gear:[`kabuto_moon`,`mempo`]},siegelord:{arm:`#4a2a14`,cloth:`#20242c`,trim:`#c8953a`,flag:`#22402f`,hide:[5,9],gear:[`kabuto_horns`,`mempo`,`coat`,`basket`]},twinA:{arm:`#7a1f16`,cloth:`#1c1a1e`,trim:`#cfc6b2`,flag:`#7c1a13`,hide:[5,9],gear:[`kabuto_fan`,`mempo`]},damlord:{arm:`#1f3a5c`,cloth:`#1a2230`,trim:`#c9c2ae`,flag:`#1d2f57`,hide:[5,9],gear:[`kabuto_moon`,`mempo`,`coat`]},hordelord:{arm:`#5c1a2a`,cloth:`#201c22`,trim:`#c8953a`,flag:`#1a1a1e`,hide:[5,9],gear:[`kabuto_horns`,`coat`,`banner`]},righthand:{arm:`#26262a`,cloth:`#d6d0c2`,trim:`#8c1a14`,flag:`#d6d0c2`,hide:[5,9],gear:[`towel`,`mempo`,`coat`]},twinB:{arm:`#1d2f57`,cloth:`#23262e`,trim:`#b08a3a`,flag:`#1d2f57`,hide:[5,9],gear:[`kabuto_horns`,`mempo`,`coat`]}}[e]||{}};if(e===`shield`){let e=Tp(`yari`,t),n=e.gear.find(e=>/hat|jingasa|eboshi|hachimaki/.test(e));return{...e,wide:1.04,hide:[5,...e.hide.filter(e=>e===6)],gear:[n||`jingasa`,`tate`]}}if(e===`bomb`){let e=Tp(`yari`,t);return{...e,arm:i(bp),hide:[5,7,...e.hide.filter(e=>e===6)],gear:[i([`hachimaki`,`towel`,`eboshi`]),`basket`,`w_pot`]}}if(e===`captain`)return{...a,arm:o[0],cloth:`#1f1d22`,trim:`#b08a3a`,flag:o[1],hide:[5,9],gear:[`kabuto_fan`,`mempo`,`banner`]};if(e===`yari`||e===`gun`){let t=r()<.62,n=mp([[null,38],[`jingasa`,22],[`hachimaki`,15],[`strawhat`,14],[`eboshi`,7]],r()),s=mp(e===`yari`?[[null,58],[`flag_plain`,9],[`flag_bars`,9],[`flag_half`,8],[`flag_disc`,6],[`mino`,7],[`bundle`,5]]:[[null,50],[`flag_bars`,8],[`flag_disc`,7],[`mino`,6],[`bundle`,10]],r()),c=e===`yari`?mp([[null,52],[`w_naginata`,18],[`w_cross`,18],[`w_pike`,12]],r()):null,l={...a,arm:i(t?o:bp),cloth:i(xp),trim:i(t?o:wp),flag:o[1]};return e===`gun`&&(r()<.5||s)&&l.hide.push(9),n&&(l.hide.push(5),l.gear.push(n)),s&&l.gear.push(s),c&&(l.hide.push(7),l.gear.push(c)),r()<.45&&l.hide.push(6),l}if(e===`sam`){let e=r()<.55,t=mp([[null,34],[`kabuto_moon`,14],[`kabuto_horns`,14],[`kabuto_fan`,14],[`hachimaki`,14],[`eboshi`,6]],r()),n={...a,arm:i(e?o:[`#1c1c20`,`#2e2624`,`#3b2016`,`#20304a`]),cloth:i(xp),trim:i([`#8f6a24`,`#6e1f1a`,`#23406e`,`#cfc6b2`]),flag:o[1]};return t&&(n.hide.push(5,9),n.gear.push(t)),t?.startsWith(`kabuto`)&&r()<.5&&n.gear.push(`mempo`),r()<.16&&n.gear.push(i([`flag_half`,`flag_plain`])),r()<.4&&n.hide.push(6),n}if(e===`militia`){let e=mp([[null,26],[`topknot`,14],[`towel`,14],[`paeraengi`,16],[`satgat`,14],[`beonggeoji`,16]],r()),t=mp([[null,34],[`w_dangpa`,18],[`w_fork`,18],[`w_sickle`,16],[`w_woldo`,14]],r()),n={...a,cloth:i(Cp),trim:i(wp),flag:`#23406e`};return e&&(n.hide.push(5,8),n.gear.push(e)),t&&(n.hide.push(7),n.gear.push(t)),r()<.16&&n.gear.push(`bundle`),r()<.5&&n.hide.push(6),n}if(e===`gwon`)return{...a,skin:Sp[0],wide:1.06,tall:1.05,face:1,cloth:`#1c2f5e`,trim:`#c8953a`,arm:`#5a4a2a`,flag:`#1d3f7a`,hide:[5,7,8],gear:[`beonggeoji`,`w_woldo`]};if(e===`hong`)return{...a,skin:Sp[0],wide:1.04,tall:1.04,face:1,cloth:`#7d0f08`,trim:`#b8923a`,arm:`#7c1a13`,flag:`#b01c12`,hide:[5,7,8],gear:[`beonggeoji`,`w_woldo`]};if(e===`woman`){let e=r()<.24,t=!e&&r()<.38,n=i([[`#cdbf9c`,`#3d5273`,`#6e1f1a`],[`#d6d0c0`,`#6b2a35`,`#23406e`],[`#b8c0b0`,`#4c5b3a`,`#6e1f1a`],[`#c9a9a0`,`#5a4a66`,`#4a2438`],[`#d8d2c4`,`#8a7a5a`,`#6b5a3a`],[`#8fa0a8`,`#39424e`,`#8a7a5a`]]);return{...a,bare:!0,wide:.95+r()*.07,tall:e?.955:.98+r()*.05,face:.97+r()*.05,skin:i(e?[[.84,.78,.72],[.9,.84,.78]]:[[1,1,1],[.92,.87,.82],[1.05,1.02,1],[.86,.8,.74]]),cloth:e?`#cbc5b6`:n[0],arm:e?`#8f897c`:n[1],trim:e?`#8d8264`:n[2],hair:e?i([`#8c8880`,`#6a665f`]):null,hide:[t?5:9]}}return e===`porter`?{...a,cloth:i(Cp),trim:i(wp),hide:[5,6,7,8],gear:[i([`towel`,`paeraengi`]),`jige`]}:e===`elder`?{...a,cloth:`#d2ccbe`,trim:`#8d8264`,hide:[5,7,8],gear:[`topknot`],tall:.95}:e===`farmer`?{...a,cloth:i(Cp),trim:i(wp),hide:[5,7,8,...r()<.5?[6]:[]],gear:[i([`satgat`,`towel`,`paeraengi`,`topknot`])]}:null}var Ep={sword:1.42,bow:1.12},em=e=>e===`bow`?{skin:[1.06,1.03,1],wide:.96,tall:1,face:1,hide:[5],gear:[`topknot`],arm:`#6b4a2b`,cloth:`#5d7354`,trim:`#d8d0bc`}:e===`sword`?{skin:[1,1,1],wide:1.04,tall:1.01,face:1,hide:[9],gear:[],arm:`#30343c`,cloth:`#20283c`,trim:`#a8322a`}:null,tm=(e,t={})=>{let n=em(e);if(!n)return null;let{hat:r,gear:i=[],hide:a=[],...o}=t,s=r?{hide:[...n.hide.filter(e=>e!==5),...r===`own`?[]:[5]],gear:r===`own`?[]:[r]}:n;return{...n,...o,hide:[...s.hide,...a],gear:[...s.gear,...i]}},nm=e=>/^[ws]_/.test(e)?`wr`:e.startsWith(`b_`)?`wl`:/^[qc]_/.test(e)?`hips`:e.startsWith(`a_`)?/_(chest|hips|arm_[lr]|leg_[lr])$/.exec(e)[1]:/^(flag|mino|coat|bundle|jige|tate|banner|basket)/.test(e)?`chest`:`head`,rm=(e,t)=>{let n=new M,r=t===`leg_l`?1:-1;return n.position.x=r*.1,e.bones.hips.add(n),e.flaps.push([n,e.bones[r>0?`thigh_l`:`thigh_r`]]),n};function im(e,t,n,r,i,a=1.35){let o=Array.from({length:10},()=>new cn(1,1,1,0)),s=new Float32Array(10),c=(e,t,r=.92)=>{if(t&&n?.[e]){let i=pp(t),a=i.r*.3+i.g*.6+i.b*.1,s=n[e]/.6,c=e===3||e===4?.28:.1;o[e].set((i.r+(a-i.r)*c)/s,(i.g+(a-i.g)*c)/s,(i.b+(a-i.b)*c)/s,r)}};if(c(2,t.arm),c(5,t.arm),c(3,t.cloth,.9),c(4,t.trim,.85),c(9,t.flag,.8),t.bare){o[5].w=o[9].w=0;for(let e of[5,8,9])c(e,t.hair);for(let e=0;e<3;e++)o[3].setComponent(e,o[3].getComponent(e)*.66),o[8].setComponent(e,o[8].getComponent(e)*.55)}for(let e of t.hide)s[e]=1;let l={pal:{value:o},hide:{value:s},skin:{value:new cn(...t.skin,+!!t.hide.includes(6))},face:{value:new g(t.bare?-99:a,n?.[1]||.2)}};e.o.scale.x*=t.wide,e.o.scale.z*=t.wide,e.o.scale.y*=t.tall,e.bones.head&&e.bones.head.scale.set(t.face,1,t.face);let u=[`#ffffff`,t.arm||`#26262a`,t.skirt||t.cloth||`#55483a`,t.trim||`#6e1f1a`,t.flag||`#7c1a13`].map(pp);e.worn=[],e.flaps=[];for(let n of t.gear){let t=nm(n),a=t.startsWith(`leg_`),o=lp[n],s=a?rm(e,t):e.bones[t];if(!o||!s)continue;let c=new P({vertexColors:!0,side:2,envMapIntensity:.7});c.userData.cols={value:u},i(c);let l=new z(o,c);if(l.castShadow=l.receiveShadow=!0,n.startsWith(`w_`)&&r){let e=r.base||r.a,t=r.tip||r.b;l.quaternion.copy(up.setFromUnitVectors(dp,fp.subVectors(t,e).normalize()))}l.name=n,a&&(l.position.x=t===`leg_l`?-.1:.1),s.add(l),e.mats.push(c),e.worn.push(l)}return l}var am={chest:[0,0,0],hips:[0,-.1,0],arm_l:[.2,.342,-.006],arm_r:[-.2,.342,-.006],leg_l:[0,-.1,0],leg_r:[0,-.1,0]};function om(e,t={}){let n=new M,r=[`#ffffff`,t.arm||`#30343c`,t.cloth||`#20283c`,t.trim||`#a8322a`,t.flag||`#7c1a13`].map(pp);for(let t of e){if(!lp[t])continue;let e=new P({vertexColors:!0,side:2});e.userData.cols={value:r},sm(e);let i=new z(lp[t],e);i.position.set(...am[nm(t)]||[0,0,0]),i.castShadow=i.receiveShadow=!0,n.add(i)}return n}var sm=()=>{},cm=e=>{sm=e},lm={body:{vert:`attribute float _part; varying float vPart; varying vec3 vRest; uniform float uHide[10];`,hide:`
if (uHide[int(_part + .5)] > .5) gl_Position = vec4(2., 2., 2., 1.); vPart = _part; vRest = position;`,frag:`varying float vPart; varying vec3 vRest; uniform vec4 uPal[10]; uniform vec4 uSkin; uniform vec2 uFace;`,paint:`
{ int pn = int(vPart + .5); vec3 c0 = diffuseColor.rgb; if (pn == 1) { float u = (vRest.y - uFace.x)/.26, l = dot(c0, vec3(.3, .6, .1)), dark = 1. - smoothstep(.13, .27, l), at_ = smoothstep(-.02, .06, u)*(1. - smoothstep(.43, .49, u))*max(uSkin.w, smoothstep(.026, .034, abs(vRest.x))); diffuseColor.rgb = mix(c0, vec3(.42, .222, .128), dark*at_*.9)*uSkin.rgb; c0 = diffuseColor.rgb; } vec4 pq = uPal[pn]; if (pq.a > 0.) { float mx = max(c0.r, max(c0.g, c0.b)), mn = min(c0.r, min(c0.g, c0.b)), gr = c0.g/max(c0.r, .001), gilt = pn == 2 || pn == 5 ? smoothstep(.55, .8, (mx - mn)/max(mx, .001))*smoothstep(.25, .4, gr)*(1. - smoothstep(.9, 1., gr)) : 0.; vec3 c1 = pq.rgb*dot(c0, vec3(.3, .6, .1)); diffuseColor.rgb = mix(c0, min(c1, vec3(1.)), pq.a*(1. - gilt)); } }`},gear:{vert:`attribute vec4 kind; varying vec4 vKind; varying vec3 vG;`,set:`
vKind = kind; vG = position;`,frag:`varying vec4 vKind; varying vec3 vG; uniform vec3 uCols[5]; float gr1 = 0.; float gh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5); } float gn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(gh(i), gh(i + vec2(1, 0)), f.x), mix(gh(i + vec2(0, 1)), gh(i + vec2(1, 1)), f.x), f.y); }`,paint:`
diffuseColor.rgb *= uCols[int(vKind.x + .5)]; { int k = int(vKind.w + .5); float ang = atan(vG.x, -vG.z), rad = length(vG.xz), big = gn(vG.xy*9. + vG.z*7.); float g = 1.;
      if (k == 7) { float s = gn(vec2(ang*46., rad*9. + vG.y*7.)), t = gn(vec2(ang*120., rad*16.)); g = mix(.42, 1.35, s*.6 + t*.4); gr1 = s*.8 + t*.6; } else if (k == 8) { float a = sin(ang*70.), b = sin((rad + vG.y)*260.); g = mix(.55, 1.2, step(0., a*b)*.6 + big*.4); gr1 = a*b*.5; }
      else if (k == 1 || k == 3 || k == 12 || k == 2) { float w = gn(vG.xy*vec2(240., 60.)), v = gn(vG.xy*vec2(60., 240.) + 9.), f = gn(vec2(vG.x*22. + vG.z*16., vG.y*3.)); g = mix(.62, 1.18, f*.55 + (w + v)*.22)*mix(.8, 1.08, big); gr1 = (w + v)*.35 + f*2.2; } else if (k == 0) { float d = gn(vG.xy*40. + vG.z*31.); g = mix(.72, 1.12, big)*mix(.86, 1.06, d); gr1 = d*.25; }
      else if (k == 20) { vec2 q = vec2(abs(vG.y) > .6 ? vG.z : ang*rad + vG.x*.15, vG.y)*105.; q.x += .5*mod(floor(q.y), 2.); vec2 f = fract(q) - .5; float r = length(f*vec2(1., 1.15)), e = smoothstep(.17, .28, r)*(1. - smoothstep(.42, .52, r)); g = mix(.22, 1.35, e)*mix(.8, 1.1, big); gr1 = e*2.2; }
      else if (k == 21) { float s = gn(vec2((ang + vG.x*3.)*90., vG.y*70.)), t = gn(vG.xy*vec2(190., 60.) + vG.z*120.); g = mix(.35, 1.7, s*.5 + t*.5)*(gn(vec2(ang*9., vG.y*26.)) > .62 ? .32 : 1.); gr1 = (s + t)*2.4; }
      else if (k == 17) { float s = gn(vG.xy*vec2(70., 30.) + vG.z*40.), t = gn(vG.xy*260.); g = mix(.72, 1.14, s*.6 + big*.4)*mix(.9, 1.06, t); gr1 = t*.6 + s*1.2; }
      else if (k == 19) { float t = gn(vec2(ang*14., vG.y*900.)); g = mix(.7, 1.15, t); gr1 = t*2.; } else if (k == 23) totalEmissiveRadiance += vec3(.30, .75, 1.25)*1.6;
      else if (k == 9 || k == 13) { float s = gn(vec2((vG.x + vG.z)*150., vG.y*9.)); g = mix(.6, 1.25, s); gr1 = s; } else if (k == 10) { float s = gn(vec2(ang*60., vG.y*14.)); g = mix(.5, 2.2, s*s); gr1 = s; } else { float d = gn(vG.xy*55. + vG.z*40.); g = mix(.72, 1.12, d); gr1 = d*.3; }
      diffuseColor.rgb *= g; }`,bump:`
{ vec3 X = dFdx(-vViewPosition), Y = dFdy(-vViewPosition), a = cross(Y, normal), b = cross(normal, X); float t = dot(X, a); normal = normalize(abs(t)*normal - sign(t)*(dFdx(gr1)*a + dFdy(gr1)*b)*.0028); }`}},um=64,dm=class{constructor(e,t=`#dbe8ff`,n=.15){this.life=n,this.s=[];let r=this.g=new _n;this.p=new vt(new Float32Array(384),3),this.a=new vt(new Float32Array(256),2);for(let e of[this.p,this.a])e.setUsage(j);r.setAttribute(`position`,this.p),r.setAttribute(`a`,this.a);let i=[];for(let e=0;e<63;e++)i.push(e*2,e*2+1,e*2+2,e*2+2,e*2+1,e*2+3);r.setIndex(i),this.u={c:{value:new B(t)},k:{value:1}},this.o=new z(r,new Sn({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:this.u,vertexShader:`attribute vec2 a; varying vec2 q; void main(){ q = a; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 q; uniform vec3 c; uniform float k; void main(){ float f = q.y*q.y, e = smoothstep(.72, .98, q.x)*smoothstep(1.02, .97, q.x); float al = f*(smoothstep(.0, 1., q.x)*.42 + e*1.1); gl_FragColor = vec4(mix(c, vec3(1.), e*.7)*(1. + e*1.3), al*k); }`})),this.o.frustumCulled=!1,this.o.renderOrder=6,this.o.visible=!1,e.add(this.o)}color(e,t=1){this.u.c.value.set(e),this.u.k.value=t}add(e,t){this.s.push({b:e.clone(),t:t.clone(),age:0}),this.s.length>um&&this.s.shift()}cut(){this.s.length=0}update(e){for(let t of this.s)t.age+=e;for(;this.s.length&&this.s[0].age>this.life;)this.s.shift();let t=this.s.length;this.o.visible=t>1,t<2||(this.s.forEach((e,t)=>{this.p.setXYZ(t*2,e.b.x,e.b.y,e.b.z),this.p.setXYZ(t*2+1,e.t.x,e.t.y,e.t.z);let n=1-e.age/this.life;this.a.setXY(t*2,0,n),this.a.setXY(t*2+1,1,n)}),this.p.needsUpdate=this.a.needsUpdate=!0,this.g.setDrawRange(0,(t-1)*6))}drop(){this.o.removeFromParent(),this.g.dispose(),this.o.material.dispose()}},fm=8,pm=new C,mm=new C,hm=new Cn,gm=new C;new C(0,1,0);var _m=class{constructor(e,t=150){this.hem=e,this.k=t,this.at=Array.from({length:fm},(t,n)=>{let r=n/fm*Math.PI*2;return new C(Math.cos(r)*e.r,-e.down,-Math.sin(r)*e.r)}),this.p=null,this.u={value:Array.from({length:fm},()=>new C)},this.t=Math.random()*9,this.floor={value:-9},this.ground=0}update(e,t,n){t.updateWorldMatrix(!0,!1),this.t+=e;let r=this.hem.most;this.floor.value=(this.ground-n.position.y)/n.scale.y,hm.copy(n.quaternion).invert(),this.p||=this.at.map(e=>({x:e.clone().applyMatrix4(t.matrixWorld),v:new C,o:null}));let i=e>0?Math.max(1,Math.min(8,Math.ceil(e*120))):0,a=i?e/i:0;for(let o=0;o<fm;o++){let s=this.p[o];pm.copy(this.at[o]).applyMatrix4(t.matrixWorld),s.x.distanceToSquared(pm)>1.4&&(s.x.copy(pm),s.v.set(0,0,0),s.o=null),s.o||=pm.clone();let c=e>1e-4?mm.subVectors(pm,s.o).divideScalar(e).multiplyScalar(.44):mm.set(0,0,0),l=Math.min(6,Math.hypot(c.x,c.z)),u=c.x,d=c.y,f=c.z,p=s.o.x,m=s.o.y,h=s.o.z;for(let e=1;e<=i;e++){let t=e/i,n=Math.sin(this.t*13+o*2.4)*l*1.6;s.v.x+=((p+(pm.x-p)*t-s.x.x)*this.k-(s.v.x-u)*11)*a,s.v.y+=((m+(pm.y-m)*t-s.x.y)*this.k*1.3-(s.v.y-d)*13+n)*a,s.v.z+=((h+(pm.z-h)*t-s.x.z)*this.k-(s.v.z-f)*11)*a,s.x.addScaledVector(s.v,a)}s.o.copy(pm),mm.subVectors(s.x,pm);let g=mm.length();g>r&&(mm.multiplyScalar(r/g),s.x.addVectors(pm,mm),s.v.multiplyScalar(.7)),gm.copy(this.at[o]).setY(0).normalize().transformDirection(t.matrixWorld);let _=mm.dot(gm);_<-.05&&mm.addScaledVector(gm,-(_+.05)*.85),this.u.value[o].copy(mm).applyQuaternion(hm).divideScalar(n.scale.x)}}},vm={head:`attribute vec2 _cloth; uniform vec3 uSway[8]; uniform float uFloor;`,body:`if (_cloth.x > 0.) { float cs = mod(_cloth.y, 8.), cf = fract(cs); int ca = int(floor(cs)); int cb = ca == 7 ? 0 : ca + 1; transformed += mix(uSway[ca], uSway[cb], cf*cf*(3. - 2.*cf))*_cloth.x; transformed.y = max(transformed.y, uFloor + .02*_cloth.x); }`},ym=.765,bm={},xm=new Cn,Sm=new C,Cm=new C(0,1,0),wm=new C,Tm=new C,Em={f:new a,m:new nn,s:new A(new C,3.4),on:!1},eh=e=>{e.updateMatrixWorld(),Em.f.setFromProjectionMatrix(Em.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Em.on=!0},th=(e,[t,n])=>{e.drawRange.start=t,e.drawRange.count=n};function nh(e,t){let n=e.userData.lod;if(!n)return;let r=n[+!t];th(e.geometry,n[0]),e.onBeforeRender=(e,t,n,i)=>th(i,r),e.onAfterRender=(e,t,r,i)=>th(i,n[0]),e.onBeforeShadow=(e,t,r,i,a)=>th(a,n[2]),e.onAfterShadow=(e,t,r,i,a)=>th(a,n[0])}var rh=class{constructor(){this.vx=this.vz=0,this.lean=0}read(e,t){if((this.x===void 0||Math.hypot(e.x-this.x,e.z-this.z)>2)&&(this.x=e.x,this.z=e.z,this.dir=e.dir),t<.003)return this;let n=1-Math.exp(-t/.055);this.vx+=((e.x-this.x)/t-this.vx)*n,this.vz+=((e.z-this.z)/t-this.vz)*n;let r=Math.atan2(Math.sin(e.dir-this.dir),Math.cos(e.dir-this.dir))/t;this.x=e.x,this.z=e.z,this.dir=e.dir,this.v=Math.hypot(this.vx,this.vz);let i=Math.atan2(this.vx,this.vz)-e.dir;i=Math.atan2(Math.sin(i),Math.cos(i)),this.back=this.v>.22&&Math.abs(i)>(this.back?1.45:1.75),this.back&&(i-=Math.sign(i)*Math.PI);let a=this.v>.22?Math.max(-1.5,Math.min(1.5,i)):0;return this.a=(this.a||0)+(a-(this.a||0))*Math.min(1,t*10),this.lean+=(Math.max(-.2,Math.min(.2,-r*.035*Math.min(1,this.v/4)))-this.lean)*Math.min(1,t*9),this}get speed(){return(this.v||0)*(this.back?-1:1)}};function ih(e){let t=0,n=null,r=0,i=null,a=new C;return e.traverse(e=>{if(!e.isSkinnedMesh)return;let o=e.skeleton.bones.findIndex(e=>e.name===`wr`),s=e.geometry,c=s.attributes.position,l=s.attributes.skinIndex,u=s.attributes.skinWeight;if(!(o<0))for(let s=0;s<c.count;s++){let d=0;for(let e=0;e<4;e++)l.getComponent(s,e)===o&&(d+=u.getComponent(s,e));if(d<.9)continue;a.fromBufferAttribute(c,s).applyMatrix4(e.bindMatrix).applyMatrix4(e.skeleton.boneInverses[o]);let f=a.length();f>t&&(t=f,n=a.clone()),a.y>r&&(r=a.y,i=a.clone())}}),i&&r>.55&&(n=i),n&&{tip:n,base:n.clone().multiplyScalar(r>.55?.5:.22)}}async function ah(e,t=``){let n=new mn().setMeshoptDecoder(Tf);await Promise.all(e.map(async e=>{let[r,i]=await Promise.all([wf(n,`${t}models/${e}.glb`),fetch(`${t}models/${e}.json`).then(e=>e.json())]);r.scene.traverse(e=>{if(e.isMesh){e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1,e.material.envMapIntensity=.6;for(let t of[e.material.map,e.material.normalMap,e.material.roughnessMap])t&&(t.anisotropy=8);e.material.normalScale?.setScalar(1.15),e.material.color.setScalar(1.22)}}),bm[e]={tone:i.tone,blade:ih(r.scene),scene:r.scene,clips:Object.fromEntries(r.animations.map(e=>[e.name,e])),info:i}}))}var oh=e=>(e.userData.hit={value:0},e.userData.warn={value:0},e.userData.edge||={value:new cn(1,.55,.38,.1)},e.onBeforeCompile=t=>{t.uniforms.uHit=e.userData.hit,t.uniforms.uWarn=e.userData.warn,t.uniforms.uEdge=e.userData.edge,e.userData.sway&&(t.uniforms.uSway=e.userData.sway,t.uniforms.uFloor=e.userData.floor,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+vm.head).replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
`+vm.body));let n=e.userData.look?lm.body:e.userData.cols?lm.gear:null;e.userData.look&&(t.uniforms.uPal=e.userData.look.pal,t.uniforms.uHide=e.userData.look.hide,t.uniforms.uSkin=e.userData.look.skin,t.uniforms.uFace=e.userData.look.face),e.userData.cols&&(t.uniforms.uCols=e.userData.cols),n&&(t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+n.vert).replace(`#include <project_vertex>`,`#include <project_vertex>`+(n.hide||n.set)),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+n.frag).replace(`#include <color_fragment>`,`#include <color_fragment>`+n.paint),e.userData.cols&&(t.fragmentShader=t.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vKind.y;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vKind.z;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>`+n.bump))),t.fragmentShader=t.fragmentShader.replace(`void main() {`,`uniform float uHit, uWarn; uniform vec4 uEdge;
void main() {`).replace(`#include <opaque_fragment>`,`float fr = pow(1. - min(1., abs(dot(normalize(normal), normalize(vViewPosition)))), 3.); outgoingLight += vec3(.55, .62, .75) * fr * .06 + diffuseColor.rgb * vec3(.17, .18, .20); outgoingLight = mix(outgoingLight, vec3(1.0, .93, .80), uHit) + vec3(1., .86, .6) * fr * uHit * 9.; outgoingLight += uEdge.rgb * uEdge.a * fr * 2.4; outgoingLight += vec3(1., .28, .08) * uWarn * (fr * .85 + .03);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`fighter`+!!e.userData.sway+!!e.userData.look+!!e.userData.cols,e);cm(e=>oh(e));var sh=(e,t)=>{let n=t?new yn:new bt({depthPacking:i});return n.onBeforeCompile=t=>{t.uniforms.uHide=e.hide,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float _part; uniform float uHide[10]; varying float vOff;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vOff = uHide[int(_part + .5)];`),t.fragmentShader=t.fragmentShader.replace(`void main() {`,`varying float vOff;
void main() {
if (vOff > .5) discard;`)},n.customProgramCacheKey=()=>`shade`+!!t,n},ch=class{constructor(e,t=1,n,r){let i=bm[e];this.clips=i.clips,this.blade=i.blade,this.info=i.info.clips,this.o=ln(i.scene),this.o.scale.setScalar(t),this.bones={},this.mats=[],this.cloth=i.info.hem?new _m(i.info.hem,[`yari`,`gun`,`sam`].includes(e)?210:150):null;let a=[];if(this.o.traverse(t=>{t.isBone&&(this.bones[t.name]=t),t.isMesh&&(t.material=t.material.clone(),this.cloth&&t.geometry.attributes._cloth&&(t.material.userData.sway=this.cloth.u,t.material.userData.floor=this.cloth.floor),t.material.userData.look=null,a.push(t.material),n&&t.material.color.set(n),this.mats.push(t.material),nh(t,e===`hero`))}),r){let e=im(this,r,i.tone,i.blade,oh,i.info.joints?.head);for(let t of a)t.userData.look=e;this.o.traverse(t=>{t.isSkinnedMesh&&(t.customDepthMaterial=sh(e),t.customDistanceMaterial=sh(e,!0),this.dark=[t.customDepthMaterial,t.customDistanceMaterial])})}a.forEach(oh),this.mix=new Ce(this.o),this.cur=null,this.flash=0,this.warn=0,this.away=!1,this.owed=0}play(e,{speed:t=1,fade:n=.12,again:r=!1}={}){if(this.name===e&&!r)return this.cur.timeScale=t,this.cur;let i=this.clips[e];if(!i)return this.cur;let a=this.mix.clipAction(i),o=this.info[e].loop,s=this.cur;return a.reset(),a.setLoop(o?ht:dn,1/0),a.clampWhenFinished=!0,a.timeScale=t,a.setEffectiveWeight(1),a.enabled=!0,a.play(),s&&s!==a&&(n>0?s.crossFadeTo(a,n,!1):s.stop()),this.cur=a,this.name=e,a}gait(e,t=1,n=`idle`){let r=e=>this.info[e].events.speed*t,i=Math.abs(e),a=this.name===`run`||this.name===`walk`?this.name:null;if(i<.22)return this.play(n,{fade:.2});let o=i>(a===`run`?.62:.72)*r(`run`)?`run`:`walk`,s=a&&a!==o?this.cur.time/this.info[a].duration:a||(this.lead=!this.lead)?0:.5,c=Math.max(.55,Math.min(1.9,i/r(o)))*Math.sign(e);this.play(o,{speed:c,fade:a?.16:.1}),a!==o&&(this.cur.time=s*this.info[o].duration)}step(){if(this.name!==`run`&&this.name!==`walk`)return this.half=-1,!1;let e=Math.floor(this.cur.time/this.info[this.name].duration*2);if(e===this.half)return!1;let t=this.half>=0;return this.half=e,t}twist(e){if(this.away||Math.abs(e)<.02)return;let t=this.bones.hips,n=this.bones.chest;t.quaternion.premultiply(xm.setFromAxisAngle(Cm,e)),n.quaternion.premultiply(xm.setFromAxisAngle(Cm,-e*.82))}hang(e){if(this.flaps)for(let[e,t]of this.flaps)e.quaternion.identity().slerp(t.quaternion,.85);this.away||this.cloth?.update(e,this.bones.hips,this.o)}at(e,t,n){this.o.position.x=e,this.o.position.z=t,this.o.rotation.y=n}side(e,t,n,r){for(let i of this.mats)i.userData.edge.value.set(e,t,n,r)}sweep(e,t,n){if(!t||!this.blade||e<1e-4)return this.mix.update(e);let r=Math.min(12,Math.max(1,Math.ceil(e*260))),i=this.bones.wr,a=this.o.position.x,o=this.o.position.z,s=t.s.length>0;for(let c=1;c<=r;c++)this.mix.update(e/r),n&&s&&(this.o.position.x=n.x+(a-n.x)*c/r,this.o.position.z=n.z+(o-n.z)*c/r),i.updateWorldMatrix(!0,!1),t.update(e/r),Tm.copy(this.blade.tip).applyMatrix4(i.matrixWorld),wm.copy(this.blade.base).applyMatrix4(i.matrixWorld),t.add(wm,Tm);this.o.position.x=a,this.o.position.z=o}update(e,t,n){if(Em.s.center.copy(this.o.position).y+=1,Em.on&&!Em.f.intersectsSphere(Em.s))this.away||(this.away=!0,this.home=this.o.parent,this.o.removeFromParent()),this.owed+=e,this.flash=0;else{this.away&&(this.away=!1,this.home.add(this.o),this.mix.update(this.owed),this.owed=0,this.cloth&&(this.cloth.p=null),t=null),this.sweep(e,t,n),this.flash=Math.max(0,this.flash-e*13);for(let t of this.mats)t.userData.hit.value=Math.min(.075,this.flash*.08),t.userData.warn.value+=(this.warn-t.userData.warn.value)*Math.min(1,e*14)}}world(e,t){return this.bones[e].updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.bones[e].matrixWorld)}drop(){this.o.removeFromParent(),this.o.traverse(e=>{e.isSkinnedMesh&&e.skeleton.dispose()}),this.mats.forEach(e=>e.dispose()),this.dark?.forEach(e=>e.dispose()),this.mix.stopAllAction()}},lh=class{constructor(e,t,n){this.id=t,this.shine=n?.shine,this.big=Ep[t]||1.25,this.f=new ch(`hero`,1,null,tm(t,n)),e.add(this.f.o),this.key=``,this.pace=new rh,this.tip=0,this.tv=0,this.trail=new dm(e,`#cfe0ff`,.17),this.f.bones.wr.scale.setScalar(this.big),this.f.side(.45,.75,1.3,.2)}drop(){this.f.drop(),this.trail.drop()}sync(e,t,n){let r=this.f,i=this.pace.read(e,t);r.o.rotation.set(0,0,0),r.at(e.x,e.z,e.dir),this.foot=!1;let a=e.state+(e.state===`slash`?e.atk.clip:``),o=a!==this.key||e.t<this.t;if(this.key=a,this.t=e.t,e.state===`move`?(r.gait(e.moving>.1?Math.max(2,i.speed):0,1,this.alert?`ready`:`idle`),this.foot=r.step(),this.went&&!(e.moving>.1)&&(this.tv=1.7),this.went=e.moving>.1):this.went=!1,e.state!==`move`&&o){let t=e.state;t===`slash`?r.play(e.atk.clip,{fade:.05,again:!0,speed:e.swift||1}):t===`guard`?r.play(`parry`,{fade:.03,again:!0}):t===`leap`?r.play(`leap`,{fade:.04,again:!0}):t===`draw`?this.id===`sword`?r.play(`slash3`,{fade:.1,again:!0,speed:.55}):r.play(`draw`,{fade:.08,again:!0,speed:this.id===`bow`?1.3:1}):t===`release`?this.id===`sword`&&r.cur?(r.cur.time=.2,r.cur.timeScale=1.1):r.play(`release`,{fade:.02,again:!0}):t===`roll`?r.play(`roll`,{fade:.04,again:!0,speed:1}):t===`hurt`?r.play(`hit`,{fade:.04,again:!0}):t===`call`?(this.sent=!1,this.id===`sword`?r.play(`slash3`,{fade:.14,again:!0,speed:.8}):r.play(`draw`,{fade:.08,again:!0,speed:2.2})):t===`dead`&&r.play(`fall`,{fade:.06,again:!0})}e.state===`call`&&(!this.sent&&e.t<.3?this.id===`sword`&&r.cur.time>.17&&(r.cur.time=.17,r.cur.timeScale=0):this.sent||(this.sent=!0,this.id===`sword`?(r.cur.time=.17,r.cur.timeScale=1):r.play(`release`,{fade:.03,again:!0,speed:.8})));{let t=e.atk,n=0;if(e.state===`slash`&&t.spin){let r=Math.max(0,Math.min(1,(e.t-t.hit*.7)/(t.dur*.62-t.hit*.7)));n=-Math.PI*2*(1-(1-r)**2)}r.o.rotation.y=e.dir+n,r.o.position.y=e.state===`leap`?Math.sin(Math.min(1,e.t/.42)*Math.PI)*.75:0}this.id===`sword`&&e.state===`draw`&&r.cur.time>.17&&(r.cur.time=.17,r.cur.timeScale=0);let s=this.id!==`sword`&&(e.state===`leap`||e.state===`draw`||e.state===`release`||e.state===`call`);r.bones.wr.scale.setScalar(s?.001:this.big);let c=e.atk,l=this.id===`sword`&&(e.state===`release`&&e.t<.24||e.state===`call`&&e.t>.32&&e.t<.54)||e.state===`slash`&&c.clip!==`kick`&&e.t>c.hit-(c.spin?.1:c.clip===`slash3`?.085:.07)&&e.t<c.hit+(c.spin?.3:.13);o&&(this.trail.cut(),e.state===`slash`&&this.trail.color(c.clip===`rise`?`#8fd0ff`:this.shine||(c.heavy?`#ffd890`:`#cfe0ff`),c.heavy?1.15:.95)),r.update(t,l?this.trail:null,this.was),l||this.trail.update(t),this.was={x:r.o.position.x,z:r.o.position.z},this.tv+=(-170*this.tip-17*this.tv)*Math.min(t,.02),this.tip+=this.tv*Math.min(t,.02),e.state===`move`&&(r.o.quaternion.multiply(xm.setFromAxisAngle(Sm.set(0,0,1),i.lean)),r.o.quaternion.multiply(xm.setFromAxisAngle(Sm.set(1,0,0),this.tip))),r.hang(t)}},uh=class{constructor(e,t){this.scene=e,this.f=new ch(t.d.model,1,null,Tp(t.d.look||t.d.model,t.id??t.x*13|0)),this.f.side(.55,1,.7,.11),e.add(this.f.o),this.key=``,this.t=0,this.pace=new rh}sync(e,t){let n=this.f,r=this.pace.read(e,t);n.at(e.x,e.z,e.dir);let i=e.state!==this.key||e.t<this.t;if(this.key=e.state,this.t=e.t,e.state===`move`)n.gait(r.speed);else if(i){let t=e.state===`skill`?e.d.skill:e.d.atk;n.play(t.clip,{again:!0,fade:.08,speed:(t.hitClip||(t.clip===`slash3`?.27:.15))/t.hit})}else e.done&&(n.cur.timeScale=.8);let a=e.state===`attack`?e.d.atk:e.state===`skill`?e.d.skill:null,o=a&&a.clip!==`thrust`&&e.t>a.hit-.16&&e.t<a.hit+.14;o&&!this.trail&&(this.trail=new dm(this.scene,`#dfe6cf`,.15)),i&&this.trail?.cut(),n.update(t,o?this.trail:null,this.was),o||this.trail?.update(t),this.was={x:n.o.position.x,z:n.o.position.z},e.state===`move`&&n.twist(r.a),n.hang(t)}drop(){this.f.drop(),this.trail?.drop()}},dh=class{horse(e,t){let n=this.h,r=n.o;if(e.mounted&&e.state!==`dead`){r.position.set(e.x,0,e.z),r.rotation.y=e.dir,n.home=!0,n.away=0,n.gait(t,e.state===`attack`&&e.t<e.atk.windup||e.state===`ready`&&e.t<.45);return}if(n.home&&(n.home=!1,n.away=0,n.turn=r.rotation.y+1.9),n.away+=t,e.state===`mount`){let i=(1-Math.min(1,e.t/e.d.ride.mount))*9;r.position.set(e.x-Math.sin(e.dir)*i,0,e.z-Math.cos(e.dir)*i),r.rotation.y=e.dir,r.visible=!0,n.gait(t,!1);return}r.rotation.y+=(n.turn-r.rotation.y)*Math.min(1,t*5);let i=n.away<.35?0:9;r.position.x+=Math.sin(r.rotation.y)*i*t,r.position.z+=Math.cos(r.rotation.y)*i*t,n.gait(t,n.away<.5),r.visible=n.away<2.6}rider(e,t){let n=this.f,r=e.d,i=e.state!==this.key;if(this.key=e.state,this.t=e.t,n.warn=e.state===`ready`?e.t/r.ride.windup:e.state===`attack`&&e.t<e.atk.windup?e.t/e.atk.windup:0,e.mounted&&e.state!==`dead`){let t=this.h,r=e.state===`charge`||t.fast>.5?`charge`:t.go>.5?`trot`:`ride`;n.play(r,{fade:.16,speed:+(r===`ride`)}),r!==`ride`&&(n.cur.time=t.phase*n.info[r].duration);let i=t.seat,a=i.pitch*.55,o=ym*this.size;n.o.rotation.order=`YXZ`,n.at(i.p.x-Math.sin(e.dir)*Math.sin(a)*o,i.p.z-Math.cos(e.dir)*Math.sin(a)*o,e.dir),n.o.position.y=i.p.y-Math.cos(a)*o,n.o.rotation.x=a}else if(e.state===`thrown`){i&&n.play(`flung`,{fade:.05,again:!0});let t=Math.min(1,e.t/.5);n.at(e.x,e.z,e.dir),n.o.rotation.x=0,n.o.position.y=(1-t)*.74+Math.sin(t*Math.PI)*.7,e.t>r.ride.thrown-.5&&n.play(`idle`,{fade:.4})}else{n.at(e.x,e.z,e.dir),n.o.rotation.x=0;let t=Math.max(0,(e.t/r.ride.mount-.6)/.4);n.o.position.y=t*.74,n.play(t>.4?`ride`:`idle`,{fade:.2})}n.update(t),n.hang(t)}constructor(e,t){let n=t.d;this.f=new ch(n.model,n.scale||1,n.tint,n.model===`boss`?null:Tp(t.kind,t.id,n)),this.f.o.scale.multiplyScalar(n.boss?1:.97+t.id*7%7*.01),e.add(this.f.o),this.key=``,this.t=0,this.boss=!!n.boss,this.scene=e,n.model===`sam`&&this.f.bones.wr.scale.setScalar(1.18),this.pace=new rh,this.size=this.f.o.scale.x,this.f.mix.setTime(t.id*.37%2),n.ride&&(this.h=new op(e,1.16))}drop(){this.f.drop(),this.h?.drop(),this.trail?.drop()}jolt(e,t){this.j={x:Math.sin(e),z:Math.cos(e),a:this.j?.a>0?this.j.a:0,v:7.5*t/(this.boss?3:1)}}sway(e){let t=this.j;if(t){for(let n=Math.max(1,Math.ceil(e*120)),r=0;r<n;r++)t.v+=(-190*t.a-15*t.v)*e/n,t.a+=t.v*e/n;Math.abs(t.a)<.003&&Math.abs(t.v)<.05?this.j=null:this.f.o.quaternion.premultiply(xm.setFromAxisAngle(Sm.set(t.z,0,-t.x),t.a))}}sync(e,t){if(e.board!==void 0||e.d.toss)for(let t of this.f.worn||[])t.name===`tate`&&(t.visible=e.board>0),t.name===`w_pot`&&(t.visible=!(e.state===`toss`&&e.done)&&e.state!==`dead`&&!(e.state===`come`&&e.rest>1.1));if(this.h&&this.horse(e,t),this.h&&(e.mounted||e.state===`thrown`||e.state===`mount`))return this.rider(e,t);let n=this.f,r=this.pace.read(e,t);n.o.rotation.set(0,0,0),n.at(e.x,e.z,e.dir);let i=e.state+(e.atk?.clip||``),a=i!==this.key||e.t<this.t-1e-6;if(this.key=i,this.t=e.t,n.warn=0,e.state===`watch`)n.play(`idle`,{fade:.16});else if(e.state===`come`)n.gait(r.speed,this.size,`ready`);else if(e.state===`attack`){let t=e.atk;a&&n.play(t.clip,{speed:t.hitClip/t.windup,fade:.1,again:!0}),e.t>=t.windup&&(n.cur.timeScale=(n.info[t.clip].duration-t.hitClip)/(t.dur-t.windup)*.9+.1),n.warn=e.t<t.windup?Math.min(1,e.t/t.windup*1.3):0}else if(e.state===`toss`){let t=e.d.toss;a&&n.play(`throw`,{speed:.56/t.windup,fade:.12,again:!0}),e.t>=t.windup&&(n.cur.timeScale=.44/(t.dur-t.windup)),n.warn=e.done?0:e.t/t.windup}else if(e.state===`order`){let t=e.d.order;a&&n.play(`slash3`,{speed:.25/t.windup,fade:.2,again:!0}),e.t>=t.windup&&(n.cur.timeScale=.7),n.warn=e.done?0:e.t/t.windup*.6}else e.state===`rage`?(a&&n.play(`hit`,{speed:.35,fade:.15,again:!0}),e.t>.8&&n.play(`ready`,{fade:.3}),n.warn=.5+.5*Math.sin(e.t*18)):a&&(e.state===`aim`?n.play(`aim`,{fade:.1,again:!0}):e.state===`reload`?(n.play(`fire`,{fade:.02,again:!0}),this.re=.45):e.state===`stagger`?n.play((this.n=(this.n||e.id)+1)%2?`hit`:`hit2`,{fade:.03,again:!0,speed:.36/Math.min(e.long,.7)}):e.state===`guard`?n.play(`slash2`in n.clips?`slash2`:`hit`,{fade:.04,again:!0,speed:.4}):e.state===`open`?n.play(`hit`,{fade:.2,again:!0,speed:.3}):e.state===`dead`&&(this.high=Math.min(1.1,Math.hypot(e.kx,e.kz)*.11)*+!e.perch,this.spin=this.high>.35?(e.id*7%5-2)*.5:0,n.play(this.high>=.35&&n.info.flung?`flung`:e.id%2?`fall2`:`fall`,{fade:.05,again:!0})));e.state===`reload`&&this.re>0&&(this.re-=t)<=0&&n.play(`reload`,{fade:.15,again:!0,speed:1.6/Math.max(.6,e.d.shoot.after-.45)}),e.state===`aim`&&(n.warn=Math.min(1,e.t/e.d.shoot.aim)),e.state===`drop`?(n.o.position.y=Math.max(0,1-e.t/.55)**1*2.6,a&&n.play(`walk`,{again:!0})):e.state!==`dead`&&(n.o.position.y=e.perch||0),e.fly&&!e.perch&&(n.o.position.y+=Math.sin(Math.min(1,1-e.fly.t/.5)*Math.PI)*.8),n.o.rotation.x=e.fly&&e.state!==`dead`?-.55*Math.sin(Math.min(1,1-e.fly.t/.5)*Math.PI):0,e.state===`dead`&&(n.o.position.y=(e.perch||0)-Math.max(0,e.t-2.6)*.45+this.high*Math.sin(Math.min(1,e.t/.5)*Math.PI)),e.state===`dead`&&(n.o.rotation.y+=this.spin*Math.min(1,e.t/.5)),this.sway(t);let o=e.state===`attack`&&(e.atk.clip.startsWith(`slash`)||e.atk.clip===`sweep`)&&e.t>e.atk.windup-.2&&e.t<e.atk.windup+.16;o&&(this.trail||=new dm(this.scene,this.boss?`#ff8a50`:`#ff9d6e`,.16)),n.update(t,o?this.trail:null,this.was),o||this.trail?.update(t),this.was={x:n.o.position.x,z:n.o.position.z},e.state===`come`&&n.twist(r.a),n.hang(t)}},fh={near:8.5,safe:13,wait:2.5,far:17},ph=(e,t,n)=>Math.hypot(e.x-t,e.z-n),mh=e=>e.enemies.filter(e=>e.state!==`dead`&&e.state!==`watch`&&!e.away&&!e.perch),hh=(e,t,n)=>{let r=null,i=1/0;for(let a of e){let e=ph(a,t,n);e<i&&(i=e,r=a)}return{e:r,d:i}},gh=(e,t,n,r=.35)=>Math.abs(t)<e.stage.size[0]-1&&Math.abs(n)<e.stage.size[1]-1&&!e.near.at(t,n).some(e=>ph(e,t,n)<e.r+r);function _h(e,t,n,r,i){let a=Math.ceil(Math.hypot(r-t,i-n)/.5);for(let o=1;o<=a;o++)if(!gh(e,t+(r-t)*o/a,n+(i-n)*o/a))return!1;return!0}function vh(e,t,n,r=[]){let i=null,a=-1/0;for(let o of[7,4.5,2.5])for(let s=0;s<20;s++){let c=s/20*Math.PI*2,l=t.x+Math.sin(c)*o,u=t.z+Math.cos(c)*o,d=Math.min(14,hh(n,l,u).d)+Math.min(6,hh(n,(l+t.x)/2,(u+t.z)/2).d)-Math.max(0,ph(t.home,l,u)-9)*.9;r.some(e=>ph(e,l,u)<1.2)&&(d-=4),d>a&&ph(t.home,l,u)<fh.far&&_h(e,t.x,t.z,l,u)&&(a=d,i={x:l,z:u})}return i&&hh(n,i.x,i.z).d>hh(n,t.x,t.z).d+1?i:null}function yh(e,t,n,r,i,a){let{d:o}=hh(n,t.x,t.z);if(!t.mood&&o>fh.near)return null;if(o<fh.near&&t.mood!==`flee`&&!(t.stuck>0)&&(t.goal=vh(e,t,n,a),t.mood=t.goal?`flee`:`cower`,t.stuck=t.goal?0:.8,t.trail||=[{x:t.x,z:t.z}]),t.stuck=Math.max(0,(t.stuck||0)-r),t.calm=o>fh.safe?(t.calm||0)+r:0,t.mood===`cower`&&t.calm>fh.wait&&(t.mood=`back`,t.goal=null),t.mood===`cower`)return`cower`;if(t.mood===`back`&&(t.goal||=t.trail.pop(),!t.goal))return t.mood=null,t.trail=null,null;let s=ph(t.goal,t.x,t.z),c=i[t.mood]*r;return s<=c?(t.x=t.goal.x,t.z=t.goal.z,t.mood===`flee`&&(t.trail.push({...t.goal}),t.mood=`cower`),t.goal=null,t.mood):(t.face=Math.atan2(t.goal.x-t.x,t.goal.z-t.z),t.x+=Math.sin(t.face)*c,t.z+=Math.cos(t.face)*c,t.mood)}var bh={"jeolla:0":[`살아 있었구먼. 이 고을 말고는 모두 넘어갔다오`,`아들이 금산으로 갔는데 소식이 없어요`,`왜놈들은 화약을 길가 진지 두 곳에 쌓아 뒀네`,`이 짚신이라도 신고 가시오`,`물 한 모금 하고 가. 길이 멀어`,`웅치 고개는 밤에 넘지 마시게. 숨어 있는 놈들이 있어`,`우리가 농사를 지어야 군사도 먹지요`,`꼭 돌아오세요`],jeolla:[`여기까지 불이 번질 줄은 몰랐네`,`깃대가 서 있으면 놈들이 미친 듯이 덤벼. 깃대부터 베게`,`성벽 위 조총이 제일 무섭더군`],"cheongju-out:0":[`금강을 건너온 게 자네인가. 전라도가 살았다지`,`법주사 스님들이 낫을 버리고 칼을 들었다오`,`상당산성에 화약이 산더미요`,`배는 다 타 버렸소. 이제 다리로만 건넌다오`,`이 북쪽은 아직 놈들 땅이라오`,`아이들은 절에 맡겼어요`,`밤이면 청주성 불빛이 여기까지 보인다네`,`이번에는 이길 수 있을까요`],"cheongju-out":[`부처님께 빌다가 이제는 칼을 간다오`,`산길로 돌면 상자가 하나 있을 텐데`,`성안 놈들은 줄지어 총을 쏘네. 붉은 줄에서 비켜서게`],"chungju-out:4":[`성문에 푸른 기가 걸리다니, 꿈만 같소`,`충주로 간 의병들이 우리에 갇혔답니다`,`달천 벌판에서 우리 기병이 다 죽었어. 그 말들을 놈들이 타고 있지`,`이 떡 좀 가져가세요`,`집을 다시 지어야지요. 기와부터 모으는 중이오`,`탄금대에 가거든 술 한 잔 올려 주시게`,`말 탄 놈은 돌기둥으로 꾀어내게`,`우리 애 이름을 청주라고 지을까 봐요`],"chungju-out":[`우리에 갇힌 이들이 우리 마을 사람이오`,`놈들 말발굽 소리에 잠을 못 자`,`괴산 장터도 다 비었다오`],"jinju-out:0":[`진주성은 두 번 싸웠소. 한 번 이기고, 한 번은 다 죽었지`,`붉은 옷 입은 장군이 의령에서 사람을 모은답니다`,`남강 다리 앞에 놈들이 지키고 섰네`,`촉석루에 올라 본 게 언제인지`,`사다리를 그냥 두면 끝도 없이 넘어온다오`,`고성 쪽 들에 화약이 쌓였다 하오`,`바다는 통제사 영감이 막고 계시지`,`강물이 붉었던 날을 잊지 못해요`],"jinju-out":[`홍의장군 깃발만 봐도 놈들이 달아난다네`,`정암진 늪에 말뚝을 박아 놈들을 빠뜨렸지`,`이 길로 전라도까지 쌀이 간다오. 여길 지켜야 해`],"doksan-out:0":[`독산성은 물이 없어 못 버틴다고들 했지`,`권율 장군이 산꼭대기에서 말을 쌀로 씻겼다오. 멀리서 보면 물 같았거든`,`적이 개울에 둑을 쌓아 물길을 끊었소`,`둑이 터지면 곁에 선 놈들이 다 쓸려 갈 거요`,`오산 들과 남양에 화약을 쌓아 두었답니다`,`여기서 한성이 이틀 길인데, 돌아갈 날이 올까요`,`우키타라는 젊은 대장이 칼바람을 물결처럼 보낸다 하오`,`아이들 먹일 죽이라도 끓였으면`],"haengju-out:1":[`산성에 다시 물이 흐르오. 고맙소`,`수원 역참에 권율 장군이 와 계신다오`,`행주 언덕에는 화차가 숨겨져 있다지`,`화차 하나가 화살 백 발을 한꺼번에 쏜답니다`,`한강은 양천 나루로 건너시오. 다른 길은 없소`,`아낙들이 앞치마로 돌을 나른다 하더이다`,`이시다는 북만 치오. 그놈부터 잡아야 하오`],"haengju-out":[`안양 고개에 적의 짐수레가 끝도 없이 지나갔소`,`강바람이 차구려. 불 곁에 앉으시오`,`용인에서는 우리 군사가 크게 졌었지. 그 원수를 갚아 주오`],"hanseong-out:3":[`행주에서 이겼다는 소식이 벌써 한성까지 갔답니다`,`벽제관에 붙잡힌 사람이 많소`,`혜음령 고갯길에 숨은 놈들이 있을 거요`,`종루의 종이 울리면 숨어 있던 사람이 다 나올 겁니다`,`궁궐이 다 탔소. 기둥만 서 있더이다`,`흰 두건 쓴 장수는 두 번 연달아 달려든다 하오`,`숭례문을 다시 볼 줄은 몰랐네`],"hanseong-out":[`도성 사람들은 밤마다 종소리를 기다린다오`,`임금님은 의주에 계시다던데`,`노원 쪽 백성들이 돌팔매로 버티고 있소`],"seongju-out:2":[`진주가 살았소. 돌아가신 분들도 보고 계시겠지`,`봉화가 오르면 산에 숨은 사람들이 모두 내려올 거요`,`북쪽 봉수대 셋이 다 꺼졌다네`,`강 건너 현풍까지 가야 한다오`,`성주에는 쌍칼 쓰는 장수가 둘이라 하오`,`촉석루 기와를 다시 올리는 중이오`,`하나를 쓰러뜨리면 남은 하나가 미쳐 날뛴다더군`,`이 노래 들어 보셨어요? 쾌지나 칭칭 나네`],"seongju-out":[`해인사 큰 경판은 스님들이 목숨으로 지켰다오`,`합천 길에는 숨어 있는 놈들이 많네`,`봉화 연기를 본 게 석 달 만이오`]},xh=(e,t,n,r=0)=>{let i=bh[`${e}:${t}`]||bh[e];return i?i[(n+r*3)%i.length]:``},Sh=[[`woman`,`talk`],[`elder`,`talk`],[`farmer`,`work`],[`porter`,`fold`],[`woman`,`rest`],[`hunter`,`rest`],[`farmer`,`stroll`],[`woman`,`stroll`]],Ch=[[`hunter`,`fold`],[`farmer`,`work`],[`elder`,`rest`]],wh=(e,t,n,r)=>e.solids.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+r),Th=class{constructor(e){this.scene=e,this.L=[]}drop(){for(let e of this.L)e.f.drop();this.L=[]}settle(e,t){if(this.id=t,this.talk=null,this.drop(),!e.land)return;let n=40,r=e.stage.rest||0;for(let[t,i]of e.land.rests.entries()){if(e.stage.quiet?.includes(t))continue;let a=t===r?Sh:Ch,o=1.1+t*1.7,s=null;for(let[r,c]of a){n++;let a,l,u=!1;c===`talk`&&s&&(a=s.x+Math.sin(s.a0+1.4)*1.05,l=s.z+Math.cos(s.a0+1.4)*1.05,u=!wh(e,a,l,.4));for(let t=0;t<24&&!u;t++){o+=.62;let r=c===`stroll`?5.6:c===`work`?2:2.7+(t+n)%4*.55;a=i.x+Math.sin(o)*r,l=i.z+Math.cos(o)*r,u=!wh(e,a,l,.5)&&this.L.every(e=>Math.hypot(e.x-a,e.z-l)>1.1)&&(c!==`stroll`||!wh(e,i.x+Math.sin(o+.9)*r,i.z+Math.cos(o+.9)*r,.5))}if(!u)continue;let d=r===`hunter`?{...Tp(`elder`,n),cloth:null,trim:null,hide:[7],gear:[],tall:1,skin:[1,1,1]}:Tp(r,n),f=new ch(r===`hunter`||r===`woman`?r:`militia`,r===`hunter`?.92:1,null,d),p={f,x:a,z:l,a0:o,home:i,does:c,kind:r,n:t,k:this.L.filter(e=>e.n===t).length,told:0,dir:Math.atan2(i.x-a,i.z-l),way:1,t:n};c===`talk`&&(s?(p.dir=Math.atan2(s.x-a,s.z-l),s.dir=p.dir+Math.PI,s=null):s=p),p.face=p.dir,f.play(c,{fade:0}),f.mix.update(n*.73%3),f.at(a,l,p.dir),this.scene.add(f.o),this.L.push(p)}}}speak(e,t,n,r){let i=this.talk;if(i&&((i.left-=e)<0||n.length||Math.hypot(t.p.x-i.p.x,t.p.z-i.p.z)>5)&&(this.talk=null,this.hush=1.2),this.talk||(this.hush=(this.hush||0)-e)>0||n.length)return;let a=null,o=2.5;for(let e of this.L){let n=Math.hypot(t.p.x-e.x,t.p.z-e.z);n<o&&!e.mood&&!(e.again>t.time)&&(o=n,a=e)}if(!a)return;let s=xh(r,a.n,a.k,a.told++);s&&(a.again=t.time+25,this.talk={p:a,text:s,left:2.2+s.length*.09})}update(e,t){let n=t.over?[]:mh(t);this.speak(e,t,n.filter(e=>Math.hypot(e.x-t.p.x,e.z-t.p.z)<14),this.id);for(let r of this.L){let i=Math.hypot(t.p.x-r.x,t.p.z-r.z);if(r.f.o.visible=i<34,!r.f.o.visible)continue;let a=r.f.info,o=r.mood,s=yh(t,r,n,e,{flee:a.flee.events.speed,back:a.stroll.events.speed},this.L.filter(e=>e!==r&&e.mood));if(s){if(s===`cower`){let{e}=hh(n,r.x,r.z);e&&(r.face=Math.atan2(e.x-r.x,e.z-r.z))}r.f.play({flee:`flee`,cower:`cower`,back:`stroll`}[s],{fade:s===`flee`?.16:.35})}else if(r.does===`stroll`){let n=i<1.5;if(n)r.face=Math.atan2(t.p.x-r.x,t.p.z-r.z);else{let t=5.6,n=r.f.info.stroll.events.speed;r.a=(r.a??0)+r.way*n/t*e,Math.abs(r.a-.45)>.45&&(r.way=r.a>.45?-1:1,r.a=Math.min(.9,Math.max(0,r.a)));let i=r.a0+r.a;r.x=r.home.x+Math.sin(i)*t,r.z=r.home.z+Math.cos(i)*t,r.face=i+r.way*Math.PI/2}r.f.play(n?`rest`:`stroll`,{fade:.3})}else o&&r.f.play(r.does,{fade:.4}),r.face=i<2.6&&r.does!==`work`?Math.atan2(t.p.x-r.x,t.p.z-r.z):r.dir;let c=Math.atan2(Math.sin(r.face-r.f.o.rotation.y),Math.cos(r.face-r.f.o.rotation.y));r.f.at(r.x,r.z,r.f.o.rotation.y+c*Math.min(1,e*(r.mood===`flee`?11:4))),r.f.update(e),r.f.hang(e)}}},Eh=2600;new C;var eg=e=>{let t=document.createElement(`canvas`);return t.width=t.height=64,e(t.getContext(`2d`)),new rn(t)},tg=()=>eg(e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`#fff`),t.addColorStop(.35,`#fffa`),t.addColorStop(1,`#fff0`),e.fillStyle=t,e.fillRect(0,0,64,64)}),ng=()=>eg(e=>{for(let t=0;t<26;t++){let n=t*2.4,r=Math.sqrt(t/26)*17,i=32+Math.cos(n)*r,a=32+Math.sin(n)*r,o=e.createRadialGradient(i,a,0,i,a,14);o.addColorStop(0,`#ffffff2e`),o.addColorStop(1,`#fff0`),e.fillStyle=o,e.fillRect(0,0,64,64)}}),rg=new Map,ig=e=>{let t=e.type+(e.fragmentShader||``)+!!e.map;rg.has(t)&&rg.get(t)!==e?e.dispose():rg.set(t,e)},ag=class{constructor(e,t,n){let r=this.g=new _n;this.n=0,this.p=new Float32Array(Eh*3),this.c=new Float32Array(Eh*4),this.s=new Float32Array(Eh),this.v=new Float32Array(Eh*3),this.l=new Float32Array(Eh*2),this.k=new Float32Array(Eh*4),this.a=new Float32Array(Eh),r.setAttribute(`position`,new vt(this.p,3)),r.setAttribute(`color`,new vt(this.c,4)),r.setAttribute(`size`,new vt(this.s,1)),this.m=new Sn({uniforms:{map:{value:t},H:{value:900}},transparent:!0,depthWrite:!1,blending:n,vertexShader:`attribute float size; attribute vec4 color; varying vec4 c; uniform float H; void main(){ c = color; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = size * H * projectionMatrix[1][1] * .5 / gl_Position.w; }`,fragmentShader:`uniform sampler2D map; varying vec4 c; void main(){ float a = texture2D(map, gl_PointCoord).a * c.a; if(a < .003) discard; gl_FragColor = vec4(c.rgb, a);
#include <colorspace_fragment>
}`}),this.o=new c(r,this.m),this.o.frustumCulled=!1,this.o.renderOrder=5,e.add(this.o)}add(e,t,n,r,i,a,o,s,c,l,u,d=1,f=0){if(this.few?.()&&Math.random()<.5)return;let p=this.n<Eh?this.n++:Math.random()*Eh|0;this.p.set([e,t,n],p*3),this.v.set([r,i,a],p*3),this.c.set([o.r,o.g,o.b,s],p*4),this.a[p]=s,this.l.set([c,c],p*2),this.k.set([l,u,d,f],p*4)}update(e){for(let t=0;t<this.n;t++){if(this.l[t*2]-=e,this.l[t*2]<=0){let e=--this.n;if(t!==e)for(let[n,r]of[[this.p,3],[this.v,3],[this.c,4],[this.l,2],[this.k,4],[this.a,1]])n.copyWithin(t*r,e*r,e*r+r);t--;continue}let n=1-this.l[t*2]/this.l[t*2+1],r=Math.exp(-this.k[t*4+2]*e);for(let n=0;n<3;n++)this.v[t*3+n]*=r,this.p[t*3+n]+=this.v[t*3+n]*e;this.v[t*3+1]-=this.k[t*4+3]*e,this.p[t*3+1]<.03&&(this.p[t*3+1]=.03,this.v[t*3+1]*=-.35),this.s[t]=this.k[t*4]+(this.k[t*4+1]-this.k[t*4])*Math.sqrt(n),this.c[t*4+3]=this.a[t]*Math.min(1,(1-n)*1.6)}this.g.setDrawRange(0,this.n);for(let e of[`position`,`color`,`size`])this.g.attributes[e].needsUpdate=!0}},og=e=>new B(e),K=(e,t)=>e+Math.random()*(t-e),q={fire:og(`#ffb14a`),hot:og(`#fff0c0`),dust:og(`#a58b66`),smoke:og(`#b9b3aa`),ink:og(`#0d0c10`),blue:og(`#9cc8ff`),red:og(`#ff4a26`),earth:og(`#5d482f`)};q.fire.multiplyScalar(2.2),q.hot.multiplyScalar(3);var sg=new Sn({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},c:{value:og(`#dfeaff`)},w:{value:1},l:{value:1}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t, w, l; uniform vec3 c; void main(){ float head = t*1.5, a = smoothstep(head-.75, head, u.x)*step(u.x, head); float v = clamp(u.y, 0., 1.), edge = pow(max(v, 1e-4), 2.2)*(1. - smoothstep(.93, 1., v)); float fade = 1.-smoothstep(.55, 1., t); float line = smoothstep(.86, .95, v)*(1. - smoothstep(.97, 1., v))*l; gl_FragColor = vec4(c*(edge*.75+line*1.8)*w, a*fade*(edge*.8+line)); }`});function cg(e,t,n,r=40){let i=[],a=[],o=[];for(let s=0;s<=r;s++){let c=s/r,l=n-2*n*c;for(let[n,r]of[[e,0],[t,1]])i.push(Math.sin(l)*n,0,Math.cos(l)*n),a.push(c,r);if(s<r){let e=s*2;o.push(e,e+1,e+2,e+1,e+3,e+2)}}let s=new _n;return s.setAttribute(`position`,new w(i,3)),s.setAttribute(`uv`,new w(a,2)),s.setIndex(o),s}var lg=new En(2,2).rotateX(-Math.PI/2);function ug(){let e=[],t=(t,n)=>{(t=t.index?t.toNonIndexed():t).deleteAttribute(`uv`);let r=t.attributes.position.count,i=new B(n),a=new Float32Array(r*3);for(let e=0;e<r;e++)a.set([i.r,i.g,i.b],e*3);t.setAttribute(`color`,new vt(a,3)),e.push(t)};t(new xn(.011,.012,.7,6).rotateX(Math.PI/2),`#8d6f45`),t(new Te(.024,.1,4).rotateX(Math.PI/2).translate(0,0,.39),`#3a3d44`),t(new xn(.015,.015,.05,6).rotateX(Math.PI/2).translate(0,0,-.17),`#7c1a13`);for(let e=0;e<3;e++){let n=new ue;n.moveTo(0,-.34),n.lineTo(.052,-.36),n.lineTo(.048,-.24),n.lineTo(0,-.19),t(new d(n).rotateX(Math.PI/2).scale(1,1,1).rotateZ(e*2.094),e?`#d8d0bc`:`#8e2c1e`)}return wt(e)}var dg=class{constructor(e){this.scene=e,this.glow=new ag(e,tg(),2),this.mist=new ag(e,ng(),1),this.glow.o.renderOrder=6,this.live=[],this.few=!1,this.glow.few=this.mist.few=()=>this.few,this.shake=0,this.arrowGeo=ug(),this.arrowMat=new P({vertexColors:!0,roughness:.7,side:2}),this.stuck=[],this.lights=[0,1,2].map(()=>{let t=new ce(`#ffb060`,0,9,1.8);return t.position.y=1.2,e.add(t),t}),this.lamp=new ce(`#cfe0ff`,0,7.5,1.5),e.add(this.lamp),this.ink=eg(e=>{e.fillStyle=`#fff`;for(let t=0;t<40;t++){let t=Math.random()*7,n=Math.random()**1.6*28,r=(1-n/32)*K(2,9);e.beginPath(),e.ellipse(32+Math.cos(t)*n,32+Math.sin(t)*n,r,r*K(.5,1),t,0,7),e.fill()}})}mark(e,t,n){if(!this.foot){let e=new Sn({transparent:!0,depthWrite:!1,blending:2,uniforms:{k:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv*2. - 1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform float k; void main(){ float r = length(u), a = smoothstep(.74, .84, r)*(1. - smoothstep(.88, .98, r)) + .16*(1. - smoothstep(.1, .86, r)); gl_FragColor = vec4(vec3(.42, .72, 1.25), a*k); }`});this.foot=new z(lg,e),this.foot.position.y=.075,this.foot.scale.setScalar(.72),this.foot.renderOrder=1,this.scene.add(this.foot)}let r=e&&e.state!==`dead`,i=this.foot.material.uniforms.k,a=this.lamp;i.value+=((r?.3+.3*t:0)-i.value)*Math.min(1,n*6),this.foot.visible=i.value>.01,a.intensity+=((r?7*t:0)-a.intensity)*Math.min(1,n*4),e&&(this.foot.position.x=e.x,this.foot.position.z=e.z,a.position.set(e.x,2.7,e.z+.9))}put(e,t,n,r){return this.scene.add(e),this.live.push({o:e,t:0,life:t,fn:n,end:r}),e}light(e,t,n,r,i,a=`#ffb060`){let o=this.lights.reduce((e,t)=>e.intensity<t.intensity?e:t);o.position.set(e,t,n),o.color.set(a),o.intensity=r,o.userData={power:r,life:i,t:0}}dust(e,t,n=6,r=1,i=.1){for(let a=0;a<n;a++){let n=Math.random()*7,a=K(.3,1.5)*r;this.mist.add(e,i,t,Math.cos(n)*a,K(.2,.8)*r,Math.sin(n)*a,q.dust,K(.18,.34),K(.4,.8),.22*r,.95*r,3)}}sparks(e,t,n,r,i=12,a=1){for(let o=0;o<i;o++){let i=r+K(-.9,.9),o=K(2,8)*a;this.glow.add(e,t,n,Math.sin(i)*o,K(.5,5)*a,Math.cos(i)*o,Math.random()<.4?q.hot:q.fire,1,K(.12,.38),K(.05,.11),.02,3,12)}}flame(e,t,n){this.glow.add(e+K(-.13,.13),t+K(-.05,.1),n+K(-.13,.13),K(-.1,.1),K(.9,1.7),K(-.1,.1),Math.random()<.3?q.fire:q.red,.75,K(.3,.6),K(.32,.5),.06,.6),Math.random()<.12&&this.glow.add(e,t+.4,n,K(-.4,.4),K(1.5,3),K(-.4,.4),q.hot,1,K(.6,1.3),.04,.02,.4,-.3)}swing(e){let t=e.atk,n=sg.clone();n.uniforms.l.value=e.foe||t.spin?1:.15,n.uniforms.w.value=t.heavy?1.7:1,n.uniforms.c.value=og(e.foe?`#ff9a6a`:t.heavy?`#fff0c8`:`#d8e6ff`).multiplyScalar(t.spin?.55:t.clip===`slash3`?.1:.12);let r=new z(cg(t.range*.42,t.range*(e.k||1),Math.min(t.arc,3)+.15),n),i=new M;i.add(r),i.position.set(e.x,e.y||1.05,e.z),i.rotation.y=e.dir,r.rotation.set(e.n===2?.3:.05,0,(e.n%2?-1:1)*(e.n===2?.05:.16)),e.n%2&&(r.scale.x=-1),this.put(i,t.heavy?.26:.2,e=>n.uniforms.t.value=e,()=>{r.geometry.dispose(),ig(n)})}hit(e){let t=1.1+(e.y||0),n=performance.now(),r=n-(this.lastHit||0)<30?++this.run:this.run=0,i=r?.35:1;this.lastHit=n,this.sparks(e.x,t,e.z,e.dir,Math.ceil((e.heavy?20:11)*i),e.heavy?1.25:.9),this.glow.add(e.x,t+.1,e.z,0,0,0,q.fire,.34*i,.1,e.heavy?.55:.35,e.heavy?1:.6);for(let n=0;n<(e.dead?16:5)*!e.y;n++){let n=e.dir+K(-.6,.6),r=K(1,5);this.mist.add(e.x,t,e.z,Math.sin(n)*r,K(0,3),Math.cos(n)*r,q.ink,.8,K(.25,.55),K(.06,.16),K(.12,.3),3,9)}e.y||this.dust(e.x,e.z,e.heavy?7:3,e.heavy?1.2:.8),e.heavy&&!r&&this.light(e.x,1.4,e.z,9,.14)}kill(e){if(e.e.perch)return;let t=new rt({map:this.ink,color:`#100d0d`,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),n=new z(lg,t);n.position.set(e.x+Math.sin(e.dir)*.9,.015+Math.random()*.01,e.z+Math.cos(e.dir)*.9),n.rotation.y=Math.random()*7;let r=K(.7,1.1);this.put(n,9,e=>{n.scale.setScalar(r*Math.min(1,e*60)),t.opacity=.55*Math.min(1,(1-e)*3)},()=>ig(t)),setTimeout(()=>this.dust(e.x+Math.sin(e.dir)*.6,e.z+Math.cos(e.dir)*.6,12,1.3),560)}block(e){this.sparks(e.x-Math.sin(e.dir)*.4,1.25,e.z-Math.cos(e.dir)*.4,e.dir+Math.PI,20,1),this.light(e.x,1.3,e.z,10,.1,`#ffe0a0`)}aimLine(e,t,n,r,i,a=[0]){let o=new rt({color:`#ff3a1c`,transparent:!0,opacity:0,depthWrite:!1,blending:2}),s=new M,c=new En(1,r).rotateX(-Math.PI/2).translate(0,0,r/2),l=a.map(e=>{let t=new z(c,o),n=new M;return n.rotation.y=e,n.add(t),s.add(n),t});return s.position.set(e,.06,t),s.rotation.y=n,this.put(s,i,e=>{for(let t of l)t.scale.x=.2*(1-e)+.03;o.opacity=.25+.75*e**2},()=>{ig(o),c.dispose()})}lane(e,t,n,r,i,a){let o=new Sn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float y = 1. - u.y, e = abs(u.x - .5)*2.; float rim = smoothstep(.88,.96,e), a = fract(y*5. - t*3. - e*.45), arrow = smoothstep(.62,.70,a)*smoothstep(1.,.92,a); float fill = step(y, t)*.20 + .08; gl_FragColor = vec4(1.,.27,.12, max(max(fill, rim*.8), arrow*.45)*smoothstep(0.,.12,t)*smoothstep(1.,.86,y)); }`}),s=new En(i*2,r).rotateX(-Math.PI/2).translate(0,0,r/2),c=new z(s,o);return c.position.set(e,.05,t),c.rotation.y=n,c.renderOrder=2,this.put(c,a,e=>o.uniforms.t.value=e,()=>{ig(o),s.dispose()})}hoof(e){let t=Math.random()<.5?.3:-.3;this.dust(e.x-Math.sin(e.dir)*.9+Math.cos(e.dir)*t,e.z-Math.cos(e.dir)*.9-Math.sin(e.dir)*t,1,1.7),Math.random()<.3&&this.mist.add(e.x,.1,e.z,K(-2,2),K(2,5),K(-2,2),q.earth,.9,.5,.08,.16,2,12),this.shake=Math.max(this.shake,.05)}thrown(e){this.crash({x:e.x+Math.sin(e.dir)*.9,z:e.z+Math.cos(e.dir)*.9,wall:!0}),this.dust(e.x,e.z,26,2.2),this.sparks(e.x+Math.sin(e.dir),1.2,e.z+Math.cos(e.dir),e.dir+Math.PI,26,1.4),this.shake=Math.max(this.shake,.55),this.light(e.x,1.6,e.z,24,.2)}pot(e){this.sector(e.x,e.z,0,e.r,3.2,e.fly),this.potGeo||=new _t(.12,10,8).scale(1,.92,1),this.potMat||=new P({color:`#4a2f20`,roughness:.7});let t=new z(this.potGeo,this.potMat);t.castShadow=!0;let n=e.fly*2.6;this.put(t,e.fly,r=>{let i=e.x0+(e.x-e.x0)*r,a=e.z0+(e.z-e.z0)*r,o=1.6*(1-r)+.1+Math.sin(r*Math.PI)*n;t.position.set(i,o,a),t.rotation.set(r*9,0,r*5),Math.random()<.7&&this.glow.add(i,o+.12,a,K(-.4,.4),K(.2,1),K(-.4,.4),q.fire,.9,K(.15,.3),.14,.03)})}burst(e){this.boom({...e,r:e.r}),this.shake=Math.min(this.shake,.3)}blaze(e,t,n){this.glow.add(e+K(-.15,.15),t+K(-.02,.08),n+.1,K(-.05,.05),K(1,2.1),0,Math.random()<.55?q.fire:q.red,.95,K(.35,.62),K(.42,.62),.05,.5),Math.random()<.14&&this.glow.add(e+K(-.1,.1),t+.4,n+.1,K(-.5,.3),K(1.2,2.8),K(-.2,.4),q.hot,1,K(.9,2.2),.05,.02,.3,-.25)}signal(e){for(let t=0;t<26;t++){let n=t/26;this.glow.add(e.x+Math.sin(e.dir)*n*2.4,1.7+n*9,e.z+Math.cos(e.dir)*n*2.4,0,1.2,0,t%4?q.fire:q.hot,.95,.16+n*.42,.2,.03,1)}}burning(e,t){for(let n=e.r*e.r*16*t*Math.min(1,e.left);n>0;n--)if(Math.random()<n){let t=K(0,6.3),n=Math.sqrt(Math.random())*e.r*.9;this.flame(e.x+Math.cos(t)*n,.14,e.z+Math.sin(t)*n)}}splinter(e){this.sparks(e.x,1,e.z,e.dir,14),this.dust(e.x,e.z,14,1.5),this.wood||=new P({color:`#5d4126`,roughness:.85}),this.chip||=new et(.09,.5,.025);for(let t=0;t<9;t++){let t=new z(this.chip,this.wood),n=e.dir+K(-1.1,1.1),r=K(1.5,5),i=K(2,5),a=[K(-9,9),K(-9,9),K(-9,9)],o=K(.5,1.1);t.scale.set(K(.6,1.4),o,1),t.castShadow=!0,this.put(t,2.6,o=>{let s=o*2.6;Math.min(s,.2*i);let c=Math.max(.03,1+i*s-7*s*s),l=c>.03?s:Math.min(s,(i+Math.sqrt(i*i+28))/14);t.position.set(e.x+Math.sin(n)*r*l,c-Math.max(0,s-2)*.2,e.z+Math.cos(n)*r*l),c>.031?t.rotation.set(a[0]*s,a[1]*s,a[2]*s):t.rotation.x=Math.PI/2})}}gale(e){this.windMat||=new Sn({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},k:{value:1}},vertexShader:`varying vec2 u; void main(){ u = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform float t, k; void main(){ float r = length(u), a = abs(atan(u.x, u.y))/1.45; if (r > 1. || a > 1.) discard; float th = .42*(1. - a*a), e = smoothstep(1. - th, 1. - th*.25, r)*smoothstep(1., .97, r); vec3 c = mix(vec3(.35, .6, 1.3), vec3(1.7, 1.9, 2.2), pow(e, 2.)); gl_FragColor = vec4(c, e*(1. - a*a)*k*smoothstep(0., .08, t)*smoothstep(1., .7, t)); }`});let t=this.windMat.clone(),n=new M;t.uniforms.k.value=e.full?1:.6;for(let[r,i,a]of[[.35,1,0],[.85,.92,.5]]){let o=new z(lg,t);o.position.y=r,o.scale.setScalar(i*e.w*1.7),o.rotation.x+=a*.35,n.add(o)}n.rotation.y=e.dir+Math.PI,this.put(n,e.len/e.s,r=>{t.uniforms.t.value=r,n.position.set(e.x+Math.sin(e.dir)*e.len*r,0,e.z+Math.cos(e.dir)*e.len*r)},()=>t.dispose())}blow(e){if(Math.random()<.6){let t=Math.random()*2-1;this.dust(e.x+Math.cos(e.dir)*t*e.w,e.z-Math.sin(e.dir)*t*e.w,1,1.1),this.sparks(e.x,.3,e.z,e.dir,1,.5)}}salvo(e){let t=new Sn({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float w = abs(u.x - .5)*2., e = smoothstep(1. - t*.9, 1. - t*.9 + .12, w)*(1. - smoothstep(.92, 1., w)); float core = 1. - smoothstep(0., .1 + .1*t, w); gl_FragColor = vec4(1.3, .22, .08, (core*.75 + e*.5 + .10)*smoothstep(0., .1, t)*(.6 + .4*step(.75, t)*step(.5, fract(t*24.)))); }`}),n=new M;for(let r of e.lanes){let e=new z(lg,t);e.scale.set(.5,1,r.len/2),e.position.set(r.x,.07,r.z+r.len/2),n.add(e)}this.put(n,e.t,e=>t.uniforms.t.value=e,()=>t.dispose())}volleyed(e){for(let t of e.lanes){for(let e=0;e<7;e++)this.mist.add(t.x+K(-.2,.2),K(1.4,2.3),t.z+K(0,.8),K(-.5,.5),K(.2,.9),K(1,5),new B(.55,.53,.5),.5,K(.7,1.4),.35,K(1.1,1.9),2.2,-.4);this.glow.add(t.x,1.7,t.z+.3,0,0,2,q.hot,1,.1,.9,.3);for(let e=0;e<6;e++)this.glow.add(t.x,1.1,t.z+e/6*t.len,0,0,34,q.fire,.8,.1,.2,.05);this.dust(t.x,t.z+t.len-.3,5,1.1),this.sparks(t.x,.5,t.z+t.len-.2,Math.PI,4,.7)}this.light(0,2.4,e.lanes[0].z+1,26,.16,`#ffcf90`)}order(e){this.sector(e.x,e.z,0,e.r,3.2,.5,`#ffc14a`);for(let t=0;t<30;t++){let n=t/30*6.283;this.glow.add(e.x+Math.cos(n)*.6,1.2,e.z+Math.sin(n)*.6,Math.cos(n)*9,.4,Math.sin(n)*9,q.fire,.8,.5,.3,.05,3)}}rage(e){this.sector(e.x,e.z,0,5,3.2,.6,`#ff2c14`),this.light(e.x,2,e.z,34,.6,`#ff4020`),this.shake=Math.max(this.shake,.35);for(let t=0;t<60;t++){let t=K(0,6.3),n=K(1,8);this.glow.add(e.x,K(.3,2),e.z,Math.cos(t)*n,K(1,6),Math.sin(t)*n,Math.random()<.5?q.fire:q.red,1,K(.3,.8),.3,.04,2)}this.dust(e.x,e.z,24,2.4)}sector(e,t,n,r,i,a,o=`#ff4a22`){let s=new Sn({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},c:{value:og(o)},hw:{value:i}},vertexShader:`varying vec2 u; void main(){ u = uv*2.-1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t, hw; uniform vec3 c; void main(){ float r = length(u), a = abs(atan(u.x, -u.y)); if(r > 1. || a > hw) discard; float rim = smoothstep(.94,.985,r) + (hw < 3.1 ? smoothstep(.045, .0, (hw-a)*r) : 0.); float fill = step(r, t)*.22 + .07; gl_FragColor = vec4(c, max(fill, rim*.8)*smoothstep(0.,.12,t)); }`}),c=new z(lg,s);return c.position.set(e,.05,t),c.scale.set(r,1,r),c.rotation.y=n,c.renderOrder=2,this.put(c,a,e=>s.uniforms.t.value=e,()=>ig(s))}shot(e){let t=e.e.perch||0,n=1.32+t,r=e.x+Math.sin(e.dir)*1.1,i=e.z+Math.cos(e.dir)*1.1;for(let t=0;t<16;t++){let t=e.dir+K(-.22,.22),a=K(1,7);this.mist.add(r,n,i,Math.sin(t)*a,K(-.2,.7),Math.cos(t)*a,q.smoke,K(.25,.5),K(.6,1.5),.16,K(.7,1.3),4,-.4)}this.sparks(r,n,i,e.dir,14,1.1),this.glow.add(r,n,i,Math.sin(e.dir)*6,0,Math.cos(e.dir)*6,q.fire,.85,.07,.34,.62),this.glow.add(r,n,i,0,0,0,q.hot,.8,.05,.16,.3),this.light(r,n,i,14,.1);let a=new rt({color:`#ffd9a0`,transparent:!0,blending:2,depthWrite:!1}),o=new z(new et(.03,.03,Math.hypot(e.len,t)).translate(0,0,Math.hypot(e.len,t)/2),a);o.position.set(e.x,1.3+t,e.z),o.rotation.set(Math.atan2(t,e.len),e.dir,0,`YXZ`),this.put(o,.09,e=>a.opacity=1-e,()=>{ig(a),o.geometry.dispose()})}ring(e,t,n,r,i,a,o=null){let s=new Sn({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},c:{value:og(a)}},vertexShader:`varying vec2 u; void main(){ u = uv*2. - 1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform float t; uniform vec3 c; void main(){ float r = length(u), h = 1. - pow(1. - t, 3.), w = .05 + .16*(1. - t), d = (h - r)/w; if (r > 1. || d < 0.) discard; float a = exp(-d*2.2)*smoothstep(0., .12, d); gl_FragColor = vec4(c*(1. + a), a*(1. - t)*(1. - t)); }`}),c=new z(lg,s);c.position.set(e,t,n),c.scale.setScalar(r),o!==null&&(c.rotation.order=`YXZ`,c.rotation.set(Math.PI/2,o,0)),this.put(c,i,e=>s.uniforms.t.value=e,()=>s.dispose())}cracks(e,t,n,r,i){this.split||=[!1,!0].map(e=>{let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`);n.strokeStyle=`#fff`,n.lineCap=`round`;let r=(t,i,a,o,s)=>{for(;o>0&&s>.35;){let c=8+Math.random()*16,l=t+Math.cos(a)*c,u=i+Math.sin(a)*c;n.lineWidth=s,n.beginPath(),n.moveTo(t,i),n.lineTo(l,u),n.stroke(),Math.random()<.3&&r(l,u,a+(Math.random()<.5?-1:1)*(.5+Math.random()*.7),o*.4,s*.5),t=l,i=u,o-=c,a+=(Math.random()-.5)*(e?.7:1.1),s*=.955}};if(e)r(256,500,-Math.PI/2,470,8),r(262,420,-Math.PI/2+.35,200,4),r(250,380,-Math.PI/2-.4,180,4);else for(let e=0;e<13;e++){let t=e/13*6.283+Math.random()*.4,n=20+Math.random()*50;r(256+Math.cos(t)*n,256+Math.sin(t)*n,t,90+Math.random()*110,3+Math.random()*3)}let i=new rn(t);return i.anisotropy=4,i});let a=new rt({map:this.split[+i],color:`#120d0a`,transparent:!0,opacity:.58,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),o=new z(lg,a);o.position.set(e,.022,t),o.rotation.y=n+Math.PI,o.scale.set(i?r*.55:r,1,r),this.put(o,4,e=>a.opacity=.58*Math.min(1,(1-e)*2.5),()=>a.dispose())}cleave(e){let t=e.atk.range,n=Math.sin(e.dir),r=Math.cos(e.dir);this.soon(.075,()=>{e.atk.slam||this.cracks(e.x+n*(t*.5+.4),e.z+r*(t*.5+.4),e.dir,t*.55,!0),this.ring(e.x+n*t*.72,.07,e.z+r*t*.72,1.7,.32,`#ffd9a0`),this.sparks(e.x+n*t*.72,.15,e.z+r*t*.72,e.dir,18,1.1),this.light(e.x+n*t*.7,.8,e.z+r*t*.7,14,.16,`#ffd8a0`);let i=new Sn({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float y = 1. - u.y, w = abs(u.x - .5)*2., h = min(1., t*3.), th = (1. - y*.8)*(1. - t*.7); float a = (1. - smoothstep(0., max(th, .01), w))*step(y, h)*(1. - t)*smoothstep(0., .08, y); gl_FragColor = vec4(mix(vec3(1.8, .95, .35), vec3(3.2, 2.7, 1.9), 1. - w/max(th, .01)), a); }`}),a=new z(new En(1.5,t*1.15).rotateX(-Math.PI/2).translate(0,0,t*.575),i);a.position.set(e.x+n*.4,.06,e.z+r*.4),a.rotation.y=e.dir,this.put(a,.3,e=>i.uniforms.t.value=e,()=>{i.dispose(),a.geometry.dispose()});for(let i=0;i<14;i++){let a=K(.8,t),o=Math.random()<.5?1:-1;this.mist.add(e.x+n*a,.1,e.z+r*a,r*o*K(1,3)+n,K(1.5,4.4),-n*o*K(1,3)+r,i%2?q.earth:q.dust,.8,K(.35,.7),i%2?.08:.2,i%2?K(.12,.24):K(.5,1),1.6,11)}})}soon(e,t){(this.wait||=[]).push({t:e,fn:t})}slam(e){this.ring(e.x,.06,e.z,e.r*1.05,.42,`#ffcf8a`),this.ring(e.x,.1,e.z,e.r*.62,.3,`#fff2d0`),this.cracks(e.x,e.z,K(0,6),e.r*.82,!1);for(let t=0;t<40;t++){let n=t/40*6.283,r=K(5,9);this.mist.add(e.x+Math.cos(n)*.6,.12,e.z+Math.sin(n)*.6,Math.cos(n)*r,K(.3,1.6),Math.sin(n)*r,q.dust,.5,K(.4,.7),.3,1.3,3.4)}for(let t=0;t<26;t++){let t=K(0,6.3),n=K(.5,e.r*.8);this.mist.add(e.x+Math.cos(t)*n,.1,e.z+Math.sin(t)*n,Math.cos(t)*2,K(2.5,6),Math.sin(t)*2,q.earth,.9,K(.4,.8),.09,K(.12,.26),1.2,13)}this.sparks(e.x,.3,e.z,0,24,1.2),this.light(e.x,1.3,e.z,22,.25,`#ffd28a`),this.shake=Math.max(this.shake,.32)}rain(e){this.sector(e.x,e.z,0,e.r,3.2,.38,`#a9c4e8`)}volley(e){for(let t=0;t<26;t++){let t=Math.random()*7,n=Math.sqrt(Math.random())*e.r,r=e.x+Math.cos(t)*n,i=e.z+Math.sin(t)*n,a=new z(this.arrowGeo,this.arrowMat),o=Math.random()*.12;a.rotation.set(K(.95,1.2),K(-.5,.5),0),this.put(a,.22+o,(e,t)=>{let n=Math.max(0,1-Math.max(0,t-o)/.22);a.position.set(r,.28+n*9,i-n*3)},()=>{this.dust(r,i,1,.8),this.sparks(r,.15,i,t,2,.5),this.stick(r,i,a.rotation.x,a.rotation.y,.28)})}this.shake=Math.max(this.shake,.16)}stick(e,t,n,r,i){let a=new z(this.arrowGeo,this.arrowMat);a.position.set(e,i,t),a.rotation.set(n,r,0,`YXZ`),a.userData.t=0,this.scene.add(a),this.stuck.push(a),this.stuck.length>46&&this.stuck.shift().removeFromParent()}parry(e){let t=new Sn({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv*2.-1.; vec4 c = modelViewMatrix * vec4(0.,0.,0.,1.); gl_Position = projectionMatrix * (c + vec4(position.xy*2.4, 0., 0.)); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float r = length(u), a = atan(u.y, u.x); float ring = smoothstep(.10, 0., abs(r - .25 - t*.65)); float star = pow(max(0., cos(a*2.+.6)), 40.)*smoothstep(1., 0., r)*1.6 + pow(max(0., sin(a*3.)), 60.)*smoothstep(.7, 0., r); float k = 1.-t; gl_FragColor = vec4(vec3(1.7,1.6,1.25)*(ring + star*k), (ring*.8 + star)*k*k); }`}),n=new z(new En(1,1),t);n.position.set(e.x,1.3,e.z),n.renderOrder=5,this.put(n,.3,e=>t.uniforms.t.value=e,()=>{ig(t),n.geometry.dispose()}),this.sparks(e.x,1.3,e.z,e.dir+1.57,20,1.3),this.sparks(e.x,1.3,e.z,e.dir-1.57,20,1.3),this.light(e.x,1.6,e.z,30,.18,`#fff0d0`),this.shake=Math.max(this.shake,.2)}brink(e){for(let t=0;t<34;t++){let n=t/34*6.283;this.glow.add(e.x+Math.cos(n)*.5,.5,e.z+Math.sin(n)*.5,Math.cos(n)*6,0,Math.sin(n)*6,q.blue,.7,.45,.35,.05,4)}}kick(e){let t=e.x+Math.sin(e.dir)*1.3,n=e.z+Math.cos(e.dir)*1.3;for(let r=0;r<18;r++){let r=e.dir+K(-.5,.5),i=K(4,11);this.mist.add(t,K(.6,1.2),n,Math.sin(r)*i,K(0,1.2),Math.cos(r)*i,q.dust,.5,K(.2,.45),.2,K(.6,1.1),5)}this.dust(e.x,e.z,6,1),this.soon(.05,()=>{this.ring(t,.95,n,1.25,.26,`#ffe2b0`,e.dir),this.ring(t+Math.sin(e.dir)*.5,.95,n+Math.cos(e.dir)*.5,.8,.22,`#fff4dc`,e.dir)})}jab(e,t,n=`#ffb98a`){let r=new Sn({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},c:{value:og(n)}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t; uniform vec3 c; void main(){ float y = 1. - u.y, w = abs(u.x - .5)*2., h = min(1., t*3.2 + .25); gl_FragColor = vec4(c*1.3, smoothstep(h - .7, h, y)*step(y, h)*smoothstep(1., .2, w)*(1. - smoothstep(.25, 1., t))); }`}),i=new z(new En(.16,t).rotateX(-Math.PI/2).translate(0,0,t/2+.5),r);i.position.set(e.x,e.y||1.2,e.z),i.rotation.y=e.dir,this.put(i,.2,e=>r.uniforms.t.value=e,()=>{ig(r),i.geometry.dispose()})}streak(e,t){{let n=new Sn({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float h = min(1., t*2.4), w = abs(u.x - .5)*2., y = 1. - u.y; float body = smoothstep(h - .8, h, y)*step(y, h)*(1. - smoothstep(0., .25 + .75*(h - y) , w)); gl_FragColor = vec4(vec3(1.4,1.55,1.9), body*(1. - smoothstep(.5, 1., t))); }`}),r=new z(new En(.9,t+1.2).rotateX(-Math.PI/2).translate(0,0,(t+1.2)/2),n);r.position.set(e.x,1.15,e.z),r.rotation.y=e.dir,this.put(r,.3,e=>n.uniforms.t.value=e,()=>{ig(n),r.geometry.dispose()})}for(let n=0;n<26;n++){let n=K(0,t),r=K(-.25,.25);this.glow.add(e.x+Math.sin(e.dir)*n+Math.cos(e.dir)*r,K(1,1.35),e.z+Math.cos(e.dir)*n-Math.sin(e.dir)*r,Math.sin(e.dir)*5,0,Math.cos(e.dir)*5,Math.random()<.5?q.blue:q.hot,.55,K(.12,.28),K(.12,.3),.02,4)}}ghost(e,t,n){for(let n=0;n<5;n++)this.glow.add(e+K(-.2,.2),.3+n*.32,t+K(-.2,.2),0,0,0,q.blue,.16,.3,.7,.4)}crash(e){this.sparks(e.x,1,e.z,0,10,.9),this.dust(e.x,e.z,e.wall?16:8,1.5),this.shake=Math.max(this.shake,e.wall?.24:.12)}burst_(e){this.sector(e.x,e.z,0,e.r,3.2,.5,`#8fc4d8`),this.shake=Math.max(this.shake,.42);for(let t=0;t<90;t++){let t=K(0,6.3),n=K(2,11),r=Math.random();this.mist.add(e.x+Math.cos(t)*.6,K(.1,.9),e.z+Math.sin(t)*.6,Math.cos(t)*n,K(1,6.5)*(1-r*.6),Math.sin(t)*n,new B(.2+r*.34,.34+r*.36,.42+r*.36),.5,K(.4,.9),K(.1,.26),K(.4,1),1.6,8)}for(let t=0;t<40;t++){let t=K(0,6.3),n=K(3,9);this.glow.add(e.x,K(.4,1.6),e.z,Math.cos(t)*n,K(2,7),Math.sin(t)*n,new B(.7,.9,1),.7,K(.4,.9),.07,.03,1,11)}}hwacha(e){let t=e.from,n=Math.sin(t.dir),r=Math.cos(t.dir);this.shake=Math.max(this.shake,.3),this.light(t.x,1.8,t.z,30,.4);for(let e=0;e<44;e++)setTimeout(()=>{let i=K(17,24),a=K(-.55,.55),o=t.x+r*a,s=t.z-n*a;this.glow.add(o,1.5,s,n*i+K(-1,1),K(6,10),r*i+K(-1,1),q.hot,1,K(.5,.8),.16,.05,.2,9),e%2&&this.mist.add(o,1.4,s,-n*K(1,4),K(.2,1.2),-r*K(1,4),new B(.5,.47,.43),.5,K(.7,1.4),.4,1.6,2)},e*14)}toll(e,t=13){for(let n=0;n<3;n++)setTimeout(()=>this.ring(e.x,.12,e.z,t*(.5+n*.25),.8,`#ffe2a0`),n*170);this.shake=Math.max(this.shake,.22)}boom(e){if(e.water)return this.burst_(e);this.sector(e.x,e.z,0,e.r,3.2,.22,`#ffb45a`),this.glow.add(e.x,2.1,e.z,0,0,0,q.hot,.8,.1,2.6,3.6),this.light(e.x,1.8,e.z,44,.45),this.shake=Math.max(this.shake,.6);for(let t=0;t<46;t++){let t=K(0,6.3),n=K(1,9),r=Math.random();this.mist.add(e.x,K(.2,1.1),e.z,Math.cos(t)*n,K(.5,6),Math.sin(t)*n,new B(1.35-r*.55,.36-r*.26,.035),.9,K(.22,.6),K(.5,1),K(1.1,2.1),3.4,-1)}setTimeout(()=>{for(let t=0;t<22;t++){let t=K(0,6.3),n=K(.5,5),r=K(.1,.24);this.mist.add(e.x,K(.3,1.4),e.z,Math.cos(t)*n,K(.8,3.4),Math.sin(t)*n,new B(r,r*.9,r*.82),.55,K(.9,1.9),.6,K(1.6,2.8),2.4,-.7)}},170),this.sparks(e.x,.8,e.z,0,40,1.6);let t=new rt({map:this.ink,color:`#0c0a09`,transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),n=new z(lg,t);n.position.set(e.x,.018,e.z),n.scale.setScalar(1.7),this.put(n,40,e=>t.opacity=.58*Math.min(1,(1-e)*4),()=>ig(t))}taken(e){for(let t=0;t<36;t++){let t=Math.random()*7,n=K(.5,3);this.glow.add(e.x+Math.cos(t)*.7,K(.1,1),e.z+Math.sin(t)*.7,Math.cos(t)*n*.4,K(1.5,4.5),Math.sin(t)*n*.4,q.fire,.8,K(.5,1.1),.1,.02,1.6,.5)}this.dust(e.x,e.z,14,1.3),this.light(e.x,1.4,e.z,16,.5)}fizz(e,t,n){for(let r=0;r<3;r++)this.glow.add(e,t,n,K(-1.6,1.6),K(.8,3.4),K(-1.2,1.8),Math.random()<.5?q.hot:q.fire,1,K(.15,.4),K(.06,.12),.02,2,9);Math.random()<.5&&this.mist.add(e,t+.1,n,K(-.2,.2),K(.6,1.3),K(-.2,.3),q.smoke,.3,K(.6,1.1),.12,.6,1,-.3)}blast(e){let t=e.z+.5;if(e.ram)this.dust(e.x,t,46,2.6,.8),this.shake=.8,this.planks(e,t);else{this.glow.add(e.x,1.7,t,0,0,0,q.hot,1,.16,5,9),this.light(e.x,2.2,t+1.5,130,.7,`#ffb060`),this.shake=1;for(let n=0;n<70;n++){let n=K(-1.5,1.5),r=K(2,11),i=K(.2,1);this.glow.add(e.x+K(-1,1),K(.4,2.6),t,Math.sin(n)*r,K(1,7)*i,Math.cos(n)*r*.8,Math.random()<.35?q.fire:q.red,.8,K(.3,.8),K(.7,1.5),.15,2.6,-1)}for(let n=0;n<60;n++){let n=K(-1.6,1.6),r=K(1,8),i=Math.random();this.mist.add(e.x+K(-1.3,1.3),K(.3,2.8),t,Math.sin(n)*r,K(.6,3.8),Math.cos(n)*r*.7,new B(.1+i*.16,.09+i*.14,.085+i*.12),.62,K(1.1,2.8),K(.6,1.1),K(1.8,3.4),2.4,-.7)}for(let n=0;n<80;n++){let n=K(-1.5,1.5),r=K(1.5,13),i=Math.random();this.mist.add(e.x+K(-1.2,1.2),K(.4,2.6),t+K(0,.8),Math.sin(n)*r,K(.5,7),Math.cos(n)*r*.85,new B(1.35-i*.55,.36-i*.26,.035),.9,K(.28,.75),K(.7,1.2),K(1.4,2.6),3.2,-1.2)}this.sparks(e.x,1.6,t,0,90,1.9),this.planks(e,t),this.scorch(e,t)}}planks(e,t){let n=this.plank||=new P({color:`#4a3424`,roughness:.9});for(let r=0;r<34;r++){let r=new z(this.box||=new et(1,1,1),n),i=K(.35,1.7),a=K(-1.25,1.25),o=K(3,11),s=new C(Math.sin(a)*o,K(2.5,8.5),Math.cos(a)*o),c=new C(K(-9,9),K(-9,9),K(-9,9));r.scale.set(K(.1,.34),.07,i),r.position.set(e.x+K(-1.5,1.5),K(.4,2.8),t),r.rotation.set(K(0,6),K(0,6),0),r.castShadow=!0;let l=0,u=!1;this.put(r,14,(e,t)=>{let n=Math.min(.05,t-l);l=t,u?e>.85&&(r.position.y-=n*.1):(s.y-=17*n,r.position.addScaledVector(s,n),r.rotation.x+=c.x*n,r.rotation.y+=c.y*n,Math.random()<.25&&t<1&&this.glow.add(r.position.x,r.position.y,r.position.z,0,.4,0,q.fire,.7,.3,.22,.05),r.position.y<.06&&(r.position.y=.06,Math.abs(s.y)<3?(u=!0,r.rotation.x=K(-.08,.08),r.rotation.z=K(-.08,.08),this.dust(r.position.x,r.position.z,2,.8)):(s.y*=-.32,s.x*=.5,s.z*=.5,c.multiplyScalar(.5))))})}}scorch(e,t){let n=new rt({map:this.ink,color:`#0c0a09`,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),r=new z(lg,n);r.position.set(e.x,.02,t+1.2),r.scale.set(3.4,1,2.6),this.put(r,60,()=>{},()=>ig(n))}clear(){this.wait=[];for(let e of this.live)e.o.removeFromParent(),e.end?.();this.live=[];for(let e of this.stuck)e.removeFromParent();this.stuck=[],this.glow.n=this.mist.n=0}crack(e){for(let t=0;t<2;t++)this.mist.add(e.x+K(-.35,.35),.1,e.z+K(-.35,.35),K(-.6,.6),K(1.5,4),K(-.6,.6),Math.random()<.5?q.earth:q.dust,.8,K(.3,.6),.14,K(.4,.8),2,9);this.glow.add(e.x,.15,e.z,0,K(.5,1.5),0,q.fire,.5,.25,.5,.1),this.shake=Math.max(this.shake,.06)}update(e){for(let t of this.stuck)(t.userData.t+=e)>9&&(t.position.y-=e*.3);for(;this.stuck[0]?.userData.t>11;)this.stuck.shift().removeFromParent();if(this.wait?.length){let t=this.wait.filter(t=>(t.t-=e)<=0);this.wait=this.wait.filter(e=>e.t>0);for(let e of t)e.fn()}this.glow.update(e),this.mist.update(e),this.shake*=Math.exp(-7*e);for(let t of this.lights)if(t.intensity>0){let n=t.userData;n.t+=e,t.intensity=n.power*Math.max(0,1-n.t/n.life)}this.live=this.live.filter(t=>{t.t+=e;let n=Math.min(1,t.t/t.life);return t.fn?.(n,t.t),t.t<t.life&&!t.stop||(t.o.removeFromParent(),t.end?.(),!1)})}},fg=.2,pg={swish:[[.5002,.099],[.6894,.075],[.8545,.101],[1.046,.089],[1.2246,.115],[1.4297,.117]],whoosh:[[1.6362,.082],[1.8078,.076],[1.9734,.068],[2.1315,.064]],blade:[[2.2851,.412],[2.7868,.385],[3.262,.442],[3.7944,.461]],cut:[[4.3452,.337],[4.772,.35],[5.212,.179]],body:[[5.4807,.198],[5.7691,.185],[6.0437,.237],[6.3708,.267]],thud:[[6.7283,.44],[7.2584,.429],[7.7778,.255],[8.1233,.446]],clash:[[8.6591,.868],[9.6172,.469],[10.1765,.243],[10.5096,.313],[10.9125,.752]],armour:[[11.7549,.119],[11.9634,.256],[12.3089,.281],[12.6797,.233]],board:[[13.0025,.19],[13.2824,.232],[13.6042,.108],[13.8023,.188]],crack:[[14.0799,.369],[14.5388,.422]],planks:[[15.0507,.489],[15.6298,.365],[16.085,.573]],fall:[[16.7483,.28],[17.1185,.293],[17.5012,.361]],step:[[17.9524,.179],[18.2215,.201],[18.5126,.205],[18.808,.24],[19.1379,.21],[19.4383,.154]],gun:[[19.6818,.324],[20.096,.208],[20.3942,.223]],cannon:[[20.7071,.743],[21.5404,.697]],gong:[[22.3275,1.179]],bell:[[23.5963,.8]],coins:[[24.4863,.551],[25.1274,.264]],cloth:[[25.4816,.161],[25.7326,.4]],lid:[[26.2226,.298]]},mg=146.83,hg=[0,3,5,7,10,12,15,17,19],gg={hit:.035,kill:.05,swing:.04,eswing:.06,shot:.04,block:.05,spawn:1,crack:.05,burst:.06,tossed:.05,hoof:.07},_g={none:{n:[900,500,.09,.12]},ji:{n:[2600,1300,.07,.48]},chal:{n:[1500,800,.06,.07],arm:.085,rate:1.05},swae:{n:[6200,4800,.12,.09],ring:[4100,5300,6700],v:.03},du:{n:[520,260,.1,.2],arm:.11,rate:.72},duseok:{n:[3600,2200,.08,.085],ring:[2350,3150,3900],v:.038,arm:.14,rate:1.3}},vg=class{constructor(e=``){this.base=e,this.ear={x:0,z:0},this.seen={},this.was={},this.heat=0}start(e=new AudioContext){if(this.x)return;this.x=e;let t=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r};this.out=e.createGain(),this.out.gain.value=this.volume??.8;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=10,n.ratio.value=5,n.attack.value=.003,n.release.value=.16,this.out.connect(n).connect(e.destination),this.fx=t(1,this.out),this.tune=t(.64,this.out),this.air=t(1,this.out),this.to=this.fx;let r=(this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate)).getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;let i=e.createBuffer(2,e.sampleRate*1.1,e.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e),n=0;for(let e=0;e<t.length;e++){let r=e/t.length;n+=(Math.random()*2-1-n)*(.55-.45*r),t[e]=n*(1-r)**3.2*(e<400?e/400:1)}}let a=e.createConvolver();a.buffer=i,this.room=t(1,a),a.connect(t(.55,this.out)),this.beat=0,this.next=e.currentTime+.3,this.strings(),this.base!==null&&(this.ready=fetch(`${this.base}sound/bank.mp3`).then(e=>e.arrayBuffer()).then(t=>e.decodeAudioData(t)).then(e=>{let t=e.getChannelData(0),n=0;for(;n<t.length&&Math.abs(t[n])<.3;)n++;this.shift=n<t.length?n/e.sampleRate-fg:0,Math.abs(this.shift)>.15&&(this.shift=0),this.bank=e}).catch(()=>{}))}loud(e){this.volume=e,this.out&&(this.out.gain.value=e)}hush(e){this.x&&(e?this.x.suspend():this.x.resume())}from(e,t){let n=this.x,r=e-this.ear.x,i=t-this.ear.z,a=Math.hypot(r,i);if(!(a>1.6))return this.fx;let o=Math.round(r)+`,`+Math.round(i),s=this.spots?.get(o);if(s&&n.currentTime-s.t<3)return s.t=n.currentTime,s.g;let c=n.createGain(),l=n.createStereoPanner(),u=n.createBiquadFilter(),d=n.createGain();if(c.gain.value=1/(1+(a/9)**1.7),l.pan.value=Math.max(-.75,Math.min(.75,r/13)),u.type=`lowpass`,u.frequency.value=Math.max(1400,16e3/(1+(a/11)**2)),d.gain.value=Math.min(.5,.1+a*.022),c.connect(u).connect(l).connect(this.fx),l.connect(d).connect(this.room),this.spots||=new Map,this.spots.set(o,{g:c,t:n.currentTime}),this.spots.size>24){let[e,t]=this.spots.entries().next().value;this.spots.delete(e),setTimeout(()=>t.g.disconnect(),3e3)}return c}n(e,t,n,r,i=`bandpass`,a=1,o=0,s=this.to){let c=this.x;if(!c)return;let l=c.currentTime+o,u=c.createBufferSource(),d=c.createBiquadFilter(),f=c.createGain();u.buffer=this.noise,d.type=i,d.Q.value=a,d.frequency.setValueAtTime(e,l),d.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+n),f.gain.setValueAtTime(r,l),f.gain.exponentialRampToValueAtTime(.001,l+n),u.connect(d).connect(f).connect(s),u.start(l,Math.random()),u.stop(l+n)}t(e,t,n,r,i=`sine`,a=0,o=this.to){let s=this.x;if(!s)return;let c=s.currentTime+a,l=s.createOscillator(),u=s.createGain();l.type=i,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(t,c+n),u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(r,c+.006),u.gain.exponentialRampToValueAtTime(.001,c+n),l.connect(u).connect(o),l.start(c),l.stop(c+n+.02)}s(e,t,{rate:n=1,at:r=0,low:i=0,to:a=this.to}={}){let o=this.x,s=pg[e];if(!this.bank||!s)return;let c=Math.floor(Math.random()*s.length);s.length>1&&c===this.was[e]&&(c=(c+1)%s.length),this.was[e]=c;let[l,u]=s[c],d=o.createBufferSource(),f=o.createGain(),p=o.currentTime+r;d.buffer=this.bank,d.playbackRate.value=n*(.94+Math.random()*.12),f.gain.value=t;let m=d;if(i){let e=o.createBiquadFilter();e.type=`lowpass`,e.frequency.value=i,m=d.connect(e)}m.connect(f).connect(a),d.start(p,l+this.shift,u+.02)}duck(e=.35,t=.5){let n=this.tune.gain,r=this.x.currentTime;n.cancelScheduledValues(r),n.setTargetAtTime(.64*e,r,.02),n.setTargetAtTime(.64,r+t,.5)}step(e){this.x&&(this.to=this.fx,this.s(`step`,e?.2:.13,{rate:.92,low:5200}),this.coat(e?1:.55,.03))}coat(e=1,t=0){let n=_g[this.worn]||_g.none,r=.9+Math.random()*.2,i=this.fx;this.n(n.n[0]*r,n.n[1]*r,n.n[2]*(.7+e*.3),n.n[3]*e,`bandpass`,1.1,t,i),n.arm&&this.s(`armour`,n.arm*e,{rate:n.rate,at:t,to:i});for(let[a,o]of(n.ring||[]).entries())Math.random()<.5+e*.2&&this.t(o*r,o*r*.98,.07+a*.02,n.v*e,`sine`,t+a*.011+Math.random()*.012,i)}dress(e,t=1){this.worn=e,this.quick=t}play(e){if(!this.x)return;let t=this.x.currentTime,n=gg[e.type];if(n&&t-(this.seen[e.type]??-9)<n)return;this.seen[e.type]=t;let r=.92+Math.random()*.16,i=Number.isFinite(e.x)?e:e.e&&Number.isFinite(e.e.x)?e.e:null;switch(this.to=i?this.from(i.x,i.z):this.fx,e.type){case`swing`:if(e.atk.clip===`kick`){this.s(`whoosh`,.34,{rate:1.1});break}this.s(e.atk.heavy?`whoosh`:`swish`,e.atk.heavy?.62:.42,{rate:(e.atk.heavy?.82:1)*(1+((this.quick||1)-1)*1.8),at:.04}),e.atk.heavy&&this.coat(1.2,.1),e.atk.heavy&&this.s(`blade`,.16,{rate:.9,at:.02});break;case`eswing`:this.s(`swish`,e.e?.d.boss?.44:.22,{rate:e.e?.d.boss?.72:.86});break;case`hit`:if(e.prop){this.s(`board`,.5,{rate:.8}),this.t(120*r,50,.16,.5);break}this.s(`body`,e.heavy?.62:.42,{rate:e.heavy?.82:1}),this.s(`cut`,e.arrow?.2:.34,{rate:e.heavy?.85:1}),([`sam`,`captain`,`shield`].includes(e.e?.kind)||e.e?.d?.boss)&&this.s(`armour`,.2,{rate:1.1}),this.t((e.heavy?120:165)*r,46,e.heavy?.26:.13,e.heavy?.85:.5);break;case`block`:this.s(`board`,.5,{rate:1.1}),this.s(`armour`,.3);break;case`kill`:this.s(`fall`,.34,{at:.28,rate:.8}),this.s(`thud`,.24,{at:.42,rate:.8,low:1400});break;case`draw`:this.n(300,900,.5,.05,`bandpass`,6),this.s(`cloth`,.1,{rate:.7});break;case`full`:this.t(1250,1300,.18,.07,`triangle`);break;case`loose`:this.t(e.full?210:300,90,.2,.34,`triangle`),this.s(`swish`,e.full?.42:.28,{rate:1.35});break;case`roll`:this.s(`cloth`,.34,{rate:.8}),this.s(`fall`,.2,{at:.16}),this.coat(2,.05),this.coat(1.8,.24);break;case`aim`:this.t(620,880,.8,.08,`square`);break;case`warn`:e.e.d.boss&&this.t(180,320,.4,.17,`sawtooth`);break;case`shot`:this.s(`gun`,1.3,{rate:.95}),this.t(120,38,.3,.9),this.duck(.7,.15);break;case`ouch`:this.to=this.fx,this.s(`body`,1,{rate:.72}),this.t(210,70,.22,.75,`triangle`),this.coat(3);break;case`call`:this.t(mg,mg*1.5,.5,.2,`sawtooth`),this.t(mg*1.5,mg*2,.7,.15,`sawtooth`,.25),this.s(`gong`,.3);break;case`volley`:for(let e=0;e<4;e++)this.s(`swish`,.3,{rate:1.3,at:e*.035});this.n(260,60,.3,.3,`lowpass`,1,.2);break;case`crack`:this.s(`thud`,.32,{rate:.9,low:1500});break;case`slam`:this.s(`thud`,.8,{rate:.7}),this.t(105,32,.5,.85),this.n(400,60,.5,.35,`lowpass`);break;case`aswing`:this.s(`swish`,.2,{rate:.95});break;case`wave`:e.boss&&(this.s(`gong`,.75,{rate:.8}),this.duck(.3,2)),[0,.28,.56,.7].forEach((e,t)=>this.drum(t===3?.75:.5,e));break;case`win`:this.duck(.2,3),this.s(`gong`,.5),[0,5,7,12,17].forEach((e,t)=>this.pluck(e+12,.5,.1+t*.17));break;case`lose`:this.duck(.1,4),[12,10,7,3,0].forEach((e,t)=>this.pluck(e,.5,t*.34));break;case`guard`:this.s(`cloth`,.25,{rate:1.3}),this.s(`blade`,.14,{rate:1.1});break;case`ready`:this.t(520,980,.28,.13,`sawtooth`),this.t(980,430,.5,.11,`sawtooth`,.26);break;case`charge`:for(let e=0;e<12;e++)this.t(120,55,.09,.42,`sine`,e*.085),this.s(`thud`,.18,{at:e*.085,rate:1.3,low:900});break;case`hoof`:this.s(`thud`,.13,{rate:1.35,low:1100});break;case`thrown`:this.s(`thud`,.7,{rate:.7}),this.t(110,40,.4,.8),this.t(900,380,.6,.15,`sawtooth`,.1);break;case`mount`:this.t(1400,2100,.25,.12,`triangle`),this.t(1400,2100,.25,.12,`triangle`,.3);break;case`joined`:[0,5,12].forEach((e,t)=>this.pluck(e+12,.4,t*.1));break;case`parry`:this.s(`clash`,.85,{rate:1.05}),this.s(`clash`,.4,{rate:1.5}),this.t(140,60,.2,.5),this.duck(.55,.25);break;case`brink`:this.t(900,220,.5,.15,`sine`),this.s(`whoosh`,.5,{rate:.6});break;case`leap`:this.s(`whoosh`,.4,{rate:1.15});break;case`crash`:this.s(`thud`,.55),this.s(`fall`,.3);break;case`lit`:this.n(5200,7e3,.5,.16,`bandpass`,3);break;case`gale`:this.s(`whoosh`,e.full?.85:.5,{rate:.7}),this.s(`blade`,.22,{rate:.8}),this.n(2600,300,.5,e.full?.4:.2,`bandpass`,.8,.08),e.full&&this.t(130,60,.3,.5);break;case`mend`:this.t(mg*4,mg*6,.35,.06,`sine`),this.t(mg*5,mg*7.5,.4,.04,`sine`,.08);break;case`salvo`:this.t(520,760,1.2,.035,`square`),this.n(3e3,5200,1.1,.05,`highpass`);break;case`volleyed`:for(let e=0;e<5;e++)this.s(`gun`,.42,{at:e*.034});this.t(110,36,.4,.7),this.duck(.4,.5);break;case`razed`:this.s(`crack`,.7),this.s(`planks`,.5,{at:.12});break;case`taskdone`:[0,5,7,12].forEach((e,t)=>this.pluck(e+12,.42,t*.11)),this.s(`gong`,.3);break;case`loot`:if(e.item.r>1)for(let[t,n]of[12,17,24,29].slice(0,e.item.r+1).entries())this.t(mg*2**(n/12)*2,mg*2**(n/12)*2,.7,.07,`triangle`,t*.09);else this.s(`cloth`,.2);break;case`got`:this.s(e.item?.r>1?`coins`:`cloth`,.34,{rate:1.1});break;case`chest`:this.s(`lid`,.5),this.s(`coins`,.4,{at:.3});break;case`rest`:this.n(900,2600,.8,.16,`bandpass`,.8);for(let[e,t]of[0,7,12].entries())this.pluck(t+12,.34,.1+e*.16);break;case`clear`:this.pluck(12,.35),this.pluck(19,.35,.14);break;case`risen`:this.t(110,220,.9,.4,`sawtooth`),this.s(`gong`,.5),this.drum(1.2,0);break;case`travel`:this.s(`whoosh`,.4,{rate:.5}),this.pluck(12,.3,.2),this.pluck(17,.3,.34);break;case`light`:this.n(4200,6500,.7,.07,`highpass`);break;case`tossed`:this.s(`whoosh`,.26,{rate:.8});break;case`burst`:this.s(`cannon`,.95,{rate:1.35}),this.n(3e3,900,1.4,.1,`bandpass`,.7,.2);break;case`broken`:this.s(`crack`,.75,{rate:1.1});break;case`drop`:this.s(`thud`,.3,{rate:1.1});break;case`ambush`:this.s(`gong`,.4,{rate:1.3}),this.drum(1,0),this.drum(1,.16);break;case`cry`:this.t(233,311,.5,.1,`sawtooth`);break;case`order`:this.t(311,466,.7,.15,`sawtooth`),this.t(155,233,.7,.11,`sawtooth`),this.drum(1,.05);break;case`lost`:this.t(330,147,.8,.12,`sawtooth`);break;case`rage`:this.t(90,45,1.2,.7,`sawtooth`),this.s(`gong`,.7,{rate:.65}),this.drum(1.2,.1),this.drum(1.2,.4),this.duck(.3,1.2);break;case`engine`:if(e.kind===`bell`)this.s(`gong`,1.5),this.t(98,96,3.6,.5),this.t(196,194,2.4,.22),this.duck(.35,1.6);else{this.s(`cannon`,.7);for(let e=0;e<9;e++)this.s(`whoosh`,.6,{rate:1.3,at:e*.05})}break;case`boom`:if(e.water){for(let e=0;e<5;e++)this.s(`whoosh`,1.1,{rate:.45+e*.08,at:e*.07});this.s(`planks`,.8),this.t(80,30,.9,.6);break}this.s(`cannon`,1.4),this.t(95,28,.8,.9),this.duck(.3,.8);break;case`alarm`:for(let e=0;e<5;e++)this.s(`bell`,.3,{at:e*.14});break;case`more`:case`help`:this.t(147,220,.7,.16,`sawtooth`),this.drum(.9,.1),this.drum(.9,.4);break;case`taken`:[7,12,19].forEach((e,t)=>this.pluck(e+5,.42,t*.1)),this.drum(.8,0);break;case`fuse`:this.n(5200,7e3,e.t,.16,`bandpass`,3);break;case`gate`:e.ram||this.s(`cannon`,2.2,{rate:.7}),this.s(`planks`,.8,{at:.1}),this.s(`crack`,.9),this.t(80,24,1.3,1),this.duck(.15,1.6);break;case`next`:[0,5,10].forEach((e,t)=>this.pluck(e+12,.4,t*.13));break;case`empty`:this.t(300,260,.08,.09,`square`);break;case`stop`:this.drum(.6,0)}}drum(e=.6,t=0,n=this.to||this.fx){e*=.42,this.t(105,46,.42,e,`sine`,t,n),this.n(700,120,.1,e*.35,`lowpass`,1,t,n)}strings(){let e=this.x,t=e.sampleRate;this.note={};for(let n of[-12,-5,...hg,22,24,29]){let r=Math.round(t/(mg*2**(n/12))),i=Math.floor(t*1.7),a=e.createBuffer(1,i,t),o=a.getChannelData(0),s=new Float32Array(r),c=0;for(let e=0;e<r;e++)c+=(Math.random()*2-1-c)*.55,s[e]=c;let l=0;for(let e=0,t=0;e<i;e++){let n=s[t];s[t]=(n+s[(t+1)%r])*.5*.9965,t=(t+1)%r,l+=(n-l)*.7,o[e]=l*Math.min(1,(i-e)/4e3)}let u=0;for(let e of o)u=Math.max(u,Math.abs(e));for(let e=0;e<i;e++)o[e]*=.7/u;this.note[n]=a}}pluck(e,t=.4,n=0,r=0,i=this.tune){let a=this.x;if(!a)return;let o=hg[0];for(let t in this.note)Math.abs(t-e)<Math.abs(o-e)&&(o=+t);let s=a.createBufferSource(),c=a.createGain(),l=a.currentTime+n;s.buffer=this.note[o];let u=2**((e-o)/12);if(s.playbackRate.setValueAtTime(u,l),r)for(let e=1;e<9;e++)s.playbackRate.linearRampToValueAtTime(u*(1+(e%2?.018:-.006)*r),l+.22+e*.075);c.gain.value=t,s.connect(c).connect(i),c.connect(this.room),s.start(l)}music(e){let t=this.x;if(t)for(t.currentTime-this.next>1&&(this.next=t.currentTime+.05),this.heat+=(e-this.heat)*.02,this.drone(e);this.next<t.currentTime+.18;){let n=Math.max(0,this.next-t.currentTime),r=this.beat%12,i=Math.floor(this.beat/12);this.beat++;let a=this.tune;if(e>0){let t=e>.5;[0,3,4,6,9,10].includes(r)&&this.drum(r===0?.55:r===6?.42:.28,n,a),(t?[1,2,5,7,8,11]:[2,5,8,11]).includes(r)&&this.n(2600,1500,.035,t?.1:.055,`bandpass`,2.5,n,a),r===0&&i%(t?2:4)==0&&this.s(`gong`,t?.16:.09,{rate:1.12,at:n,to:a}),i%4>+!t&&[0,3,6,8,9].includes(r)&&Math.random()<(t?.75:.5)&&(this.i=Math.max(0,Math.min(6,(this.i??3)+[-2,-1,1,1,2][Math.random()*5|0])),this.pluck(hg[this.i]-(t?12:0),t?.3:.2,n,+(r===9))),this.next+=t?.15:.185}else{if(r===0&&i%2==0&&this.drum(.2,n,a),i%3!=2&&[0,2,3,6,8,9].includes(r)&&Math.random()<(r?.42:.9)){let e=[-3,-1,-1,1,1,2][Math.random()*6|0];this.i=Math.max(0,Math.min(8,(this.i??4)+e)),r===9&&(this.i=Math.random()<.6?0:3),this.pluck(hg[this.i],.24+Math.random()*.08,n,+(r===0||r===6||r===9))}this.next+=.235}}}drone(e){let t=this.x;if(!this.bow){let e=t.createBiquadFilter();e.type=`lowpass`,e.frequency.value=260,e.Q.value=.8;let n=this.bow=t.createGain();n.gain.value=0,e.connect(n).connect(this.tune);for(let[n,r]of[[mg/2,-5],[mg/2,6],[mg*.75,3]]){let i=t.createOscillator();i.type=`sawtooth`,i.frequency.value=n,i.detune.value=r,i.connect(e),i.start()}}let n=e>.5?.15:e>0?.06:0;n!==this.bowed&&(this.bowed=n,this.bow.gain.setTargetAtTime(n,t.currentTime,n?1.2:2.2))}land(e,{hour:t=12,cold:n=0,fire:r=99,water:i=99}={}){let a=this.x;if(!a)return;let o=this.air,s=(e,t,n)=>{let r=a.createBufferSource(),i=a.createBiquadFilter(),s=a.createGain();return r.buffer=this.noise,r.loop=!0,i.type=e,i.frequency.value=t,i.Q.value=n,s.gain.value=0,r.connect(i).connect(s).connect(o),r.start(),{b:i,g:s}};this.wind||=s(`bandpass`,380,.5),this.brook||=s(`bandpass`,1500,.45),this.age=(this.age||0)+e;let c=this.age,l=a.currentTime,u=.5+.3*Math.sin(c*.31)+.2*Math.sin(c*.83+1);if(this.wind.g.gain.setTargetAtTime((.028+.04*u)*(1+n*.8),l,.4),this.wind.b.frequency.setTargetAtTime(300+260*u,l,.5),this.brook.g.gain.setTargetAtTime(.1*Math.max(0,1-i/11)**1.6,l,.3),r<9&&Math.random()<e*11&&this.n(1800+Math.random()*3400,700,.012+Math.random()*.03,(.1+Math.random()*.16)*(1-r/9),`bandpass`,1.4,0,o),!((this.wait=(this.wait??2)-e)>0||n>.6)){if(t<5||t>20){this.wait=.7+Math.random()*1.6;let e=3900+Math.random()*500;for(let t=0;t<4;t++)this.t(e,e*.99,.045,.012,`sine`,t*.062,o)}else if(t<11||t>16){this.wait=2.5+Math.random()*6;let e=2300+Math.random()*1500;for(let t=0,n=2+Math.random()*3|0;t<n;t++)this.t(e*(1+Math.random()*.3),e*(.8+Math.random()*.5),.07+Math.random()*.06,.016,`sine`,t*.12,o)}else this.wait=3}}},yg=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),bg=e=>document.querySelector(e),xg={Space:`구르기`,F:`쳐내기`,Q:`화살비`,1:`동지`,I:`짐`,Tab:`지도`,"오른쪽 버튼":`힘껏`,"왼쪽 버튼":`베기`,"왼쪽 클릭":`베기`,Shift:`베기`},Sg=e=>e.replace(/<kbd>([^<]+)<\/kbd>/g,(e,t)=>`<kbd>${xg[t]||t}</kbd>`),Cg=class{constructor(e,t,n){this.w=e,this.tap=t,this.on=!1,this.x=this.y=0,this.cut=this.pull=!1;let r=this.o=document.createElement(`div`);r.id=`touch`,r.hidden=!0,r.innerHTML=`<div id="lead"><i></i></div><div id="tops"><button data-a="map">지도</button><button data-a="bag">짐</button><button data-a="pause">멈춤</button></div>
      <div id="blows"><button data-b="cut" class="big">베기</button><button data-b="pull">힘껏</button><button data-b="roll">구르기</button><button data-b="guard">쳐내기</button><button data-b="call" class="small">화살비</button><button data-b="skill" class="small" hidden>동지</button></div>`,bg(`#hud`).append(r),this.stick=r.querySelector(`#lead`),this.knob=this.stick.firstChild;let i=this.b=Object.fromEntries([...r.querySelectorAll(`[data-b]`)].map(e=>[e.dataset.b,e]));for(let[n,r]of Object.entries(i)){r.addEventListener(`pointerdown`,e=>{e.preventDefault(),r.setPointerCapture?.(e.pointerId),r.classList.add(`down`),n===`cut`?this.cut=this.fresh=!0:n===`pull`?(this.pull=!0,t.trick=!0):t[n]=!0});for(let t of[`pointerup`,`pointercancel`])r.addEventListener(t,()=>{r.classList.remove(`down`),n===`cut`&&(this.cut=!1,e.reset()),n===`pull`&&(this.pull=!1)})}for(let e of r.querySelectorAll(`[data-a]`))e.addEventListener(`click`,()=>n[e.dataset.a]());let a=bg(`#c`),o=e=>{let t=e.clientX-this.px,n=e.clientY-this.py,r=Math.hypot(t,n),i=Math.min(1,r/52);this.x=r>9?t/r*i:0,this.y=r>9?n/r*i:0,this.knob.style.transform=`translate(${this.x*52}px,${this.y*52}px)`},s=e=>{e.pointerId===this.id&&(this.id=null,this.x=this.y=0,this.stick.classList.remove(`on`))};a.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&!this.on||!this.on||this.id!=null||e.clientX>innerWidth*.55||(this.id=e.pointerId,this.px=e.clientX,this.py=e.clientY,this.stick.style.left=`${e.clientX}px`,this.stick.style.top=`${e.clientY}px`,this.stick.classList.add(`on`),o(e))}),addEventListener(`pointermove`,e=>{e.pointerId===this.id&&o(e)}),addEventListener(`pointerup`,s),addEventListener(`pointercancel`,s)}use(){this.on||(this.on=!0,this.o.hidden=!1,document.body.classList.add(`touch`))}rest(){this.cut=this.pull=this.fresh=!1,this.x=this.y=0,this.id=null,this.stick.classList.remove(`on`)}mark(e,t){let n=e.p,r=Math.hypot(this.x,this.y)>.2?Math.atan2(this.x,this.y):n.dir,i=null,a=1e9;for(let o of e.alive()){if(o.perch&&!this.pull)continue;let e=yg(o,n);if(e>t)continue;let s=e+Math.abs(Math.atan2(Math.sin(Math.atan2(o.x-n.x,o.z-n.z)-r),Math.cos(Math.atan2(o.x-n.x,o.z-n.z)-r)))*1.3+ +!!o.d.prop+(o.state===`watch`?2:0);s<a&&(a=s,i=o)}return i}input(e,t,n){let r=e.p,i={...n},a=Math.hypot(this.x,this.y)>.2,o=this.w;this.foe=this.mark(e,this.pull?13:e.P.shoots||7.5),i.aim=this.foe?Math.atan2(this.foe.x-r.x,this.foe.z-r.z):a?Math.atan2(this.x,this.y):r.dir,a&&(i.mx=this.x,i.mz=this.y),this.pull?(i.bow=!0,o.reset(),e.P.bow.gale&&r.state!==`draw`||(i.mx=i.mz=0)):this.cut?a||!this.foe?(o.reset(),e.P.shoots&&this.foe&&yg(this.foe,r)>3&&r.arrows>0&&!a?i.bow=!(r.state===`draw`&&r.pull>=e.P.quick):(!a||!this.foe||yg(this.foe,r)<3.2||this.fresh)&&(i.slash=!0,this.foe&&yg(this.foe,r)<3.2&&(i.mx=i.mz=0))):(o.foe!==this.foe&&!(o.foe&&e.alive().includes(o.foe))&&(o.reset(),o.foe=this.foe,o.once=!0),o.held=!0,Object.assign(i,o.update(e,this.foe,t))):o.held&&o.reset(),this.fresh=!1;let s=this.tap;for(let e of[`roll`,`call`,`skill`,`guard`,`trick`])i[e]=s[e],s[e]=!1;i.roll&&a?i.aim=Math.atan2(this.x,this.y):i.roll&&(i.mx=Math.sin(r.dir),i.mz=Math.cos(r.dir)),this.b.call.classList.toggle(`full`,r.spirit>=e.P.spirit.max);let c=e.allies.find(e=>e.d.skill);return this.b.skill.hidden=!c,c&&this.b.skill.classList.toggle(`full`,c.cool<=0),i}},wg={easy:{name:`쉬움`,note:`적이 약하고 덜 덤빕니다`,foe:.8,hurt:.6,attackers:2},normal:{name:`보통`,note:`쳐내기와 구르기를 섞어 싸웁니다`,foe:1,hurt:1,attackers:3},hard:{name:`어려움`,note:`적이 단단하고 넷까지 함께 덤빕니다`,foe:1.2,hurt:1.35,attackers:4}},Tg={auto:{name:`자동`,ratio:2,shadow:4096},high:{name:`최고`,ratio:2,shadow:4096},low:{name:`낮음`,ratio:.75,shadow:1024}},Eg=`last-stand-options`,e_={level:`normal`,quality:`auto`,volume:8,calm:!1,taught:[]},t_=class{constructor(e=globalThis.localStorage){this.store=e,Object.assign(this,e_,{taught:[]});let t;try{t=JSON.parse(e?.getItem(Eg)||`{}`)}catch{t={}}t&&typeof t==`object`&&(Object.hasOwn(wg,t.level)&&(this.level=t.level),Object.hasOwn(Tg,t.quality)&&(this.quality=t.quality),Number.isFinite(t.volume)&&(this.volume=Math.max(0,Math.min(10,t.volume))),this.calm=t.calm===!0,Array.isArray(t.taught)&&(this.taught=t.taught.filter(e=>typeof e==`string`)))}set(e,t){this[e]=t;try{this.store?.setItem(Eg,JSON.stringify(Object.fromEntries(Object.keys(e_).map(e=>[e,this[e]]))))}catch{}}learned(e){this.taught.includes(e)||this.set(`taught`,[...this.taught,e])}mods(e){let t=wg[this.level];return{...e,foe:e.foe*t.foe,hurt:t.hurt*(e.take??1),attackers:t.attackers}}},n_=[{id:`move`,text:`<kbd>왼쪽 클릭</kbd> 으로 땅을 눌러 움직이세요`,touch:`화면 왼쪽에 손가락을 대고 끌어 움직이세요`,need:3,count:(e,t,n)=>n.walked},{id:`slash`,text:`<kbd>Shift</kbd> 를 누른 채 <kbd>왼쪽 버튼</kbd> 을 누르고 있으면 제자리에서 이어 벱니다`,touch:`<kbd>베기</kbd> 를 누르고 있으면 이어 벱니다`,need:1,count:e=>+(e.type===`swing`&&e.n===2)},{id:`bow`,text:e=>e.P.words.lesson,touch:e=>`<kbd>힘껏</kbd> 을 누르고 있다가 반짝이면 놓으세요. ${e.P.bow.gale?`칼바람이`:`꿰뚫는 화살이`} 나갑니다`,need:1,count:e=>(e.type===`loose`||e.type===`gale`)&&e.full?1:0},{id:`roll`,text:`<kbd>Space</kbd> 로 구르세요. 구르는 동안은 맞지 않습니다`,need:1,count:e=>+(e.type===`roll`)}],r_=[{id:`hunt`,on:(e,t)=>e.type===`wave`&&e.n===1,text:`적을 누르면 다가가 벱니다. 누르고 있으면 계속 이어서 벱니다`,touch:`<kbd>베기</kbd> 를 누르고 있으면 가까운 적에게 다가가 이어서 칩니다`},{id:`rest`,on:e=>e.type===`rest`,text:`모닥불에 불을 붙였습니다. 쓰러지면 여기서 다시 일어납니다`},{id:`travel`,on:(e,t)=>e.type===`rest`&&t.rests.filter(e=>e.lit).length>1,text:`<kbd>Tab</kbd> 지도에서 불 피운 곳을 누르면 바로 갈 수 있습니다`},{id:`bag`,on:e=>e.type===`got`,text:`<kbd>I</kbd> 를 누르면 짐이 열립니다. 더 좋은 것은 ▲ 로 보입니다`},{id:`chest`,on:(e,t)=>!!t.chests?.some(e=>!e.open&&Math.hypot(e.x-t.p.x,e.z-t.p.z)<9),text:`상자에 다가가면 열립니다. 체력과 화살, 기세가 찹니다`},{id:`tab`,on:(e,t)=>!!t.land&&t.time>14,text:`<kbd>Tab</kbd> 을 누르면 지도가 커집니다`},{id:`aim`,on:e=>e.type===`aim`,text:`붉은 선은 조총이 겨누는 곳입니다. 가늘어지면 <kbd>Space</kbd>`},{id:`guard`,on:(e,t)=>e.type===`warn`&&!e.e.d.boss&&Math.hypot(e.e.x-t.p.x,e.e.z-t.p.z)<3.5,text:`적이 붉게 빛나며 내리치는 순간 <kbd>F</kbd> 로 쳐내고 바로 베세요`},{id:`shield`,on:(e,t)=>t.enemies.some(e=>e.board>0&&e.state!==`watch`&&e.state!==`dead`&&Math.hypot(e.x-t.p.x,e.z-t.p.z)<4),text:`방패는 한 번 벤 뒤 <kbd>오른쪽 버튼</kbd> 발차기로 부수거나, 옆과 뒤로 돌아가 베세요`},{id:`pot`,on:e=>e.type===`tossed`,text:`붉은 원에 화약 항아리가 떨어집니다. 불이 꺼질 때까지 들어가지 마세요`},{id:`captain`,on:e=>e.type===`cry`,text:`깃발 대장이 돌격을 명하면 적이 거세집니다. 먼저 쓰러뜨리면 모두 흔들립니다`},{id:`trick`,on:(e,t)=>e.type===`wave`&&e.n===2,text:e=>`한 번 벤 뒤 <kbd>오른쪽 버튼</kbd> 은 발차기, 두 번 벤 뒤에는 ${e.P.words.two}`},{id:`keg`,on:(e,t)=>t.wave>=0&&t.kegs.some(e=>Math.hypot(e.x-t.p.x,e.z-t.p.z)<3),text:`붉은 화약통은 쏘거나 차면 터집니다`},{id:`call`,on:(e,t)=>t.p.spirit>=100,text:`기세가 찼습니다. <kbd>Q</kbd> 로 화살비를 부르세요`},{id:`open`,on:e=>e.type===`warn`&&e.e.d.boss,text:`붉은 바닥에서 벗어나세요. 적장이 멈칫할 때 베면 더 아픕니다`},{id:`skill`,on:(e,t)=>t.allies.some(e=>e.d.skill&&e.cool<=0)&&t.alive().length>2,text:`<kbd>1</kbd> 을 누르면 동지가 둘레의 적을 날립니다`}],i_=(e,t,n)=>n&&e.touch?typeof e.touch==`function`?e.touch(t):e.touch:typeof e.text==`function`?e.text(t):e.text,a_=class{constructor(e){this.o=e}begin(e,t){this.steps=t?n_.filter(e=>!this.o.taught.includes(e.id)):[],this.k=0,this.got=0,this.hold=this.steps.length>0,this.show=null,this.left=0,this.wait=0,this.at={x:e.p.x,z:e.p.z}}skip(e){this.hold&&(n_.forEach(e=>this.o.learned(e.id)),this.end(e))}end(e){this.hold=!1,this.show=null,e.pause=1}update(e,t,n){if(this.hold){e.pause=1;let r=e.p,i={walked:Math.hypot(r.x-this.at.x,r.z-this.at.z)};if(this.at={x:r.x,z:r.z},r.arrows=Math.max(r.arrows,1),this.wait>0){if((this.wait-=n)>0)return;if(this.k++,this.got=0,this.k>=this.steps.length)return this.end(e)}let a=this.steps[this.k];for(let n of a.id===`move`?[{}]:t)this.got+=a.count(n,e,i);this.show={text:i_(a,e,this.touch),n:`${this.k+1} / ${this.steps.length}`,done:this.got>=a.need,skip:!0},this.got>=a.need&&(this.o.learned(a.id),this.wait=.7)}else if(this.left>0)(this.left-=n)<=0&&(this.show=null);else if(!e.over){for(let n of r_)if(!this.o.taught.includes(n.id)&&(t.some(t=>n.on(t,e))||n.on({},e))){this.o.learned(n.id),this.show={text:i_(n,e,this.touch)},this.left=5;return}}}},o_=1/30,s_=[`여름`,`가을`,`겨울`,`봄`],c_=(e,t,n)=>[e,t,n],l_=[{ground:c_(.5,.62,.26),leaf:[c_(.9,1.05,.55),.1],bloom:[c_(.9,1.05,.55),.1],bush:[c_(.9,1.05,.55),.1],grass:[c_(.95,1.1,.5),.25],rice:[c_(.75,1.25,.4),.5,1],bare:0,snow:0,air:`#cfe0ea`},{ground:c_(.66,.55,.27),leaf:[c_(3.4,1.35,.3),.92],bloom:[c_(3.3,2,.35),.9],bush:[c_(2.6,.95,.35),.75],grass:[c_(1.9,1.35,.55),.85],rice:[c_(2.7,1.9,.55),.95,1.15],bare:.22,snow:0,air:`#e6d8c0`},{ground:c_(.6,.55,.42),leaf:[c_(1.5,1.1,.7),.9],bloom:[c_(1.5,1.1,.7),.9],bush:[c_(1.3,1,.7),.85],grass:[c_(1.7,1.45,.95),.9],rice:[c_(1.7,1.4,.8),.9,.28],bare:.94,snow:1,air:`#dfe7f0`},{ground:c_(.56,.66,.3),leaf:[c_(1.35,1.75,.55),.6],bloom:[c_(4.1,2.75,3.1),.95],bush:[c_(1.4,1.7,.55),.55],grass:[c_(1.1,1.4,.5),.5],rice:[c_(.95,1.5,.5),.6,.5],bare:.12,snow:0,air:`#dbe4ea`}],u_=[[0,`#9db8ff`,1.75,`#8ea4d8`,`#544e5a`,1.95,`#0b0f1c`,[7,18,-3],52],[4.2,`#9db8ff`,1.3,`#8197cc`,`#4c4650`,1.5,`#10162a`,[9,15,-1],50],[5.4,`#ffc0a0`,1,`#9aa8d2`,`#5a4c4c`,1.35,`#5d5f7c`,[13,9,2],36],[7,`#ffe0b4`,2.8,`#bcd0ec`,`#7a6850`,1.55,`#a5afbb`,[12,12,5],14],[10,`#fff1d6`,3.3,`#c9dcf0`,`#7d705a`,1.7,`#a9b7c2`,[7,17,6],10],[14,`#fff3dc`,3.3,`#c9dcf0`,`#7d705a`,1.7,`#a9b7c2`,[-4,18,7],10],[17,`#ffe2b8`,2.8,`#a9bde0`,`#6a5338`,1.35,`#7d8597`,[-10,13,5],24],[18.8,`#ffb87c`,2.4,`#a4a9d6`,`#6e5444`,1.6,`#4c4254`,[-14,8,3],36],[20.2,`#a9b4f0`,1.3,`#8c9ad0`,`#524a58`,1.8,`#171b2e`,[-6,13,-2],48],[22,`#9db8ff`,1.75,`#8ea4d8`,`#544e5a`,1.95,`#0b0f1c`,[4,18,-3],52],[24,`#9db8ff`,1.75,`#8ea4d8`,`#544e5a`,1.95,`#0b0f1c`,[7,18,-3],52]].map(e=>e.map(e=>typeof e==`string`?new B(e):e)),d_=(e,t,n)=>e+(t-e)*n,f_=e=>e*e*(3-2*e);function p_(e){let t=(e-17+1e-6)/48,n=Math.floor(t),r=t-n;return{now:(n%4+4)%4,next:((n+1)%4+4)%4,k:f_(Math.max(0,(r-.67)/.33))}}var m_=e=>(e%24+24)%24;function h_(e){let t=p_(e),n=m_(e);return`${s_[t.k>.5?t.next:t.now]} · ${n<4.5?`깊은 밤`:n<6.5?`새벽`:n<11?`아침`:n<16.5?`낮`:n<19.5?`해 질 녘`:`밤`}`}var g_=e=>Math.floor((e-7)/24+1)*24+7,__={leaf:{value:new cn},bloom:{value:new cn},bush:{value:new cn},grass:{value:new cn},rice:{value:new cn},tall:{value:1},stone:{value:new cn(1.02,1.04,1.08,.62)},none:{value:new cn(0,0,0,0)}},v_={value:0},y_={value:0},b_={value:new C(.5,.62,.26)},x_=e=>4*e*(1-e),S_=class{constructor(e,t,n){this.scene=e,this.sun=t,this.sky=n,this.fire=26,this.bare=-1,this.want=0,this.snap=!0,this.crowns=[],this.t=0;let r=new Float32Array(1560),i=new Float32Array(520);for(let e=0;e<520;e++)r[e*3]=Math.random(),r[e*3+1]=Math.random(),r[e*3+2]=Math.random(),i[e]=Math.random();let a=new _n;a.setAttribute(`position`,new vt(r,3)),a.setAttribute(`s`,new vt(i,1));let o=this.u={t:{value:0},at:{value:new C},col:{value:new B},kind:{value:0},H:{value:800},lit:{value:1}};this.air=new c(a,new Sn({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`attribute float s; uniform float t, kind, H; uniform vec3 at; varying float vS, vA; void main(){ vec3 v = kind > 2.5 ? vec3(.0) : vec3(.35, kind > 1.5 ? -1.5 : -.85, .25); vec3 q = position*vec3(40., 13., 34.) + v*t*(.7 + s*.7) + vec3(sin(t*(.6 + s) + s*40.), kind > 2.5 ? sin(t*.7 + s*50.)*.5 : 0., cos(t*(.5 + s) + s*70.))*(kind > 1.5 && kind < 2.5 ? .35 : .9); vec3 b = vec3(40., 13., 34.); q = mod(q - at + b*.5, b) - b*.5 + at; q.y = kind > 2.5 ? .4 + mod(q.y, 1.6) : mod(q.y, 13.); vS = s; vA = smoothstep(20., 13., length(q.xz - at.xz)); vec4 m = viewMatrix*vec4(q, 1.); gl_Position = projectionMatrix*m; gl_PointSize = H*(kind > 2.5 ? .16 : kind > 1.5 ? .075 : .13)*(.6 + s*.8)/-m.z; }`,fragmentShader:`uniform float t, kind, lit; uniform vec3 col; varying float vS, vA; void main(){ vec2 p = gl_PointCoord*2. - 1.; float a; vec3 c = col; if (kind > 2.5) { float d = length(p); a = (exp(-d*d*9.) + exp(-d*d*60.)*2.)*smoothstep(-.2, .9, sin(t*(1.2 + vS) + vS*60.)); c *= 2.; } else if (kind > 1.5) a = smoothstep(1., .35, length(p))*.85; else { float r = t*(1. + vS*2.) + vS*20.; p = mat2(cos(r), -sin(r), sin(r), cos(r))*p; p.y /= .35 + .5*abs(sin(r*.7)); a = smoothstep(1., .8, length(p*vec2(1., 1.6))); c *= .75 + vS*.5; } if (a*vA < .02) discard; gl_FragColor = vec4(c*(kind > 2.5 ? 1. : lit), a*vA); }`})),this.air.frustumCulled=!1,this.air.renderOrder=4,e.add(this.air),this.max=520}crown(e){this.crowns.push({g:e,n:e.index.count}),this.bare=-1}set(e,t,n,r){let i=p_(e),a=l_[i.now],o=l_[i.next],s=i.k,c=m_(e),l=1;for(;u_[l][0]<c;)l++;let u=u_[l-1],d=u_[l],f=(c-u[0])/(d[0]-u[0]),p=this.sun,m=y_.value=d_(a.snow,o.snow,s);p.color.lerpColors(u[1],d[1],f),p.intensity=d_(u[2],d[2],f)*(1-m*.16),this.sky.color.lerpColors(u[3],d[3],f),this.sky.groundColor.lerpColors(u[4],d[4],f),this.sky.intensity=d_(u[5],d[5],f),p.userData.from=u[7].map((e,t)=>d_(e,d[7][t],f)),this.fire=d_(u[8],d[8],f),this.scene.environmentIntensity=this.sky.intensity*.3*(.35+.65*Math.min(1,p.intensity/2.8)),this.sky.intensity*=.8;let h=this.scene.fog.color.lerpColors(u[6],d[6],f),g=Math.min(1,Math.max(0,(p.intensity-1.6)/1.2));v_.value+=(this.want-v_.value)*(this.snap?1:Math.min(1,n*.8)),this.snap=!1;let _=v_.value,v=_*(.35+.65*g);this.g||=[`#d9a078`,`#8b8d92`,`#5a4a3e`,`#4a443e`].map(e=>new B(e)),this.day=g,p.intensity*=(1+.14*v)*(1-.34*y_.value*g)*(1+.35*_*x_(g)),this.sky.intensity*=(1-.16*y_.value*g)*(1+.22*_*x_(g)),p.color.lerp(this.g[0],.34*v),this.sky.intensity*=1-.3*v,this.sky.color.lerp(this.g[1],.6*v),this.sky.groundColor.lerp(this.g[2],.6*v),this.fire=Math.max(this.fire,d_(this.fire,32,_));let y=Math.min(1,Math.max(0,(p.intensity-1.6)/1.2));this.c||=new B,h.lerp(this.c.set(a.air).lerp(new B(o.air),s),.3*y*(1-_)),h.lerp(this.g[3],.88*v),this.scene.background.copy(h),b_.value.set(...a.ground.map((e,t)=>d_(e,o.ground[t],s)));for(let e of[`leaf`,`bloom`,`bush`,`grass`,`rice`])__[e].value.set(...a[e][0].map((t,n)=>d_(t,o[e][0][n],s)),d_(a[e][1],o[e][1],s));if(_>0&&m<.5){b_.value.lerp(this.ash||=new C(.36,.32,.23),.62*_);for(let e of[`leaf`,`bloom`,`bush`,`grass`,`rice`]){let t=__[e].value;t.set(d_(t.x,.92,.72*_),d_(t.y,.78,.72*_),d_(t.z,.5,.72*_),Math.max(t.w,.72*_))}}__.tall.value=d_(a.rice[2],o.rice[2],s);let b=Math.round(Math.max(d_(a.bare,o.bare,s),.34*_)*25)/25;if(b!==this.bare){this.bare=b;for(let e of this.crowns)e.g.setDrawRange(0,Math.round(e.n/6*(1-b))*6)}let x=s>.5?i.next:i.now,S=Math.abs(s-.5)*2,w=c<4.5||c>20,T=this.u;this.t+=n,T.t.value=this.t,T.at.value.set(t.x,6,t.z),T.H.value=r,T.lit.value=w?.55:1;let[E,D,O]=_>.3&&x!==2?[2,`#8a837b`,170]:x===0?[3,`#c8ff70`,w?70:0]:x===1?[1,`#d9772a`,70]:x===2?[2,`#f4f8ff`,520]:[1,`#ffc9d6`,120];T.kind.value=E,T.col.value.set(D),this.air.geometry.setDrawRange(0,Math.round(O*S)),this.air.visible=O>0&&S>.02}},C_={value:0},w_={value:Array.from({length:10},()=>new C)},T_=e=>`{ vec3 wo = instanceMatrix[3].xyz; float hh = ${e}, sink = 0.; vec2 push = vec2(0.); for (int i = 0; i < 10; i++) { vec2 dv = wo.xz - uFeet[i].xy; float dl = length(dv), k = (1. - smoothstep(.12, uFeet[i].z, dl))*step(.01, uFeet[i].z)*hh; push += dv/max(dl, .05)*k*.42; sink = max(sink, k); } mat3 iM = mat3(instanceMatrix); transformed += transpose(iM)*vec3(push.x, 0., push.y)/dot(iM[1], iM[1]); transformed.y *= 1. - .45*sink; }`,E_=18,e1=new Set([`tuft`,`rice`,`fern`,`grave`,`bridge`,`reed`]),t1={oak:[`oak`,`oak2`],pine2:[`pine2`,`pine2b`],bush:[`bush`,`bush2`,`fern`],rock1:[`rock1`,`rock1b`,`rock1c`],rock2:[`rock2`,`rock2b`,`rock2c`]},n1={oak:`leaf`,oak2:`bloom`,bush:`bush`,bush2:`bush`,fern:`grass`,tuft:`grass`,rice:`rice`,reed:`grass`},r1={pine1:[3.04,4.21,2.46],pine2:[3.04,4.21,2.46],pine2b:[2.9,3.92,2.61],"pine1-wood":[1.6,1.5,1.42],"pine2-wood":[1.45,1.42,1.38],"pine2b-wood":[1.55,1.46,1.38],oak:[2.9,3.19,2.32],oak2:[2.61,2.9,2.32],tuft:[3.2,3.6,2.4],rice:[3,3.8,2.2],rock1:[2.6,2.75,3],rock2b:[2.6,2.75,3],rock2c:[2.6,2.75,3],rock1c:[2.3,2.4,2.6],rock1b:[1.25,1.4,1.6],rock2:[1.2,1.5,2]},i1;function a1(e,t,n,r){return i1||=Promise.all([`pine`,`leaf`,`rock`].map(n=>wf(e,`${t}models/nature-${n}.glb`))).then(e=>{let t={};for(let i of e)for(let e of[...i.scene.children])e.updateMatrixWorld(!0),t[e.name]=[],e.traverse(i=>{if(!i.isMesh)return;let a=i.geometry.clone().applyMatrix4(i.matrixWorld);a.rotateY(Math.PI),t[e.name].push({g:a,mat:c1(i.material.clone(),e.name,i.material.name,n)}),i.material.name.startsWith(`card_oak`)&&r.crown(a)});return t.rice=[{g:o1(),mat:c1(new P({side:2}),`rice`,`rice`,n)}],t.rice[0].mat.color.setRGB(.12,.2,.04),t.reed=[{g:s1(),mat:c1(new P({side:2}),`reed`,`reed`,n)}],t.reed[0].mat.color.setRGB(.23,.27,.09),t}).catch(e=>{throw i1=null,e})}function o1(){let e=[],t=[],n=[];for(let r=0;r<24;r++){let i=r*2.4,a=Math.sqrt((r+.5)/24),o=.74-.26*a+.08*Math.sin(r*5),s=.05+.36*a,c=Math.cos(i),l=Math.sin(i),u=.022,d=e.length/3;for(let[n,r]of[[0,1],[.55,.85],[1,0]]){let i=c*(.07*a+s*n*n),d=l*(.07*a+s*n*n),f=o*(n-.16*a*n*n);for(let n of r?[-1,1]:[0])e.push(i-l*u*r*n,f,d+c*u*r*n),t.push(c*.35,.9,l*.35)}n.push(d,d+1,d+2,d+2,d+1,d+3,d+2,d+3,d+4)}let r=new _n;return r.setAttribute(`position`,new w(e,3)),r.setAttribute(`normal`,new w(t,3)),r.setIndex(n),r}function s1(){let e=[],t=[],n=[];for(let r=0;r<13;r++){let i=r*2.4,a=Math.sqrt(r/13),o=Math.cos(i),s=Math.sin(i),c=1.25-.45*a+.12*Math.sin(r*3),l=.22*a,u=.1+.22*a,d=.02,f=e.length/3;for(let[n,r]of[[0,1],[.6,.8],[1,0]]){let i=o*(l+u*n*n),a=s*(l+u*n*n);for(let l of r?[-1,1]:[0])e.push(i-s*d*r*l,c*n,a+o*d*r*l),t.push(o*.3,.9,s*.3)}n.push(f,f+1,f+2,f+2,f+1,f+3,f+2,f+3,f+4)}let r=new _n;return r.setAttribute(`position`,new w(e,3)),r.setAttribute(`normal`,new w(t,3)),r.setIndex(n),r}function c1(e,t,n,r){let i=n.startsWith(`card_`),a=!i&&/^(pine|oak)/.test(t),o=i||!a&&t in n1,s=a?__.none:t.startsWith(`rock`)?__.stone:__[n1[t]]||__.none;e.metalness=0,e.roughness=.92,e.transparent=!1,e.depthWrite=!0,e.alphaTest=i?.45:0,e.vertexColors=i,e.alphaToCoverage=i,e.side=o?2:0;for(let t of[e.map,e.normalMap])t&&(t.anisotropy=4);e.color.setRGB(...r1[t+(a?`-wood`:``)]||(a?[1.9,1.8,1.7]:[1.6,1.6,1.6]));let c=[`tuft`,`rice`,`reed`,`fern`].includes(t);return t.startsWith(`rock`)&&(e.userData.moss=.9),e.onBeforeCompile=e=>{e.uniforms.uTint=s,c&&(e.uniforms.uFeet=w_),i&&(e.uniforms.uWind=C_,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ vec3 wr = instanceMatrix[3].xyz; float wa = uWind*1.1 + wr.x*.35 + wr.z*.2, wh = smoothstep(.5, 6., position.y); transformed.xz += vec2(.10, .05)*(sin(wa) + .5*sin(wa*2.3 + 1.))*wh + vec2(.022, .026)*sin(uWind*3.7 + position.x*4.1 + position.z*3.3 + wr.x); }`),e.fragmentShader=e.fragmentShader.replace(`#include <alphatest_fragment>`,`{ vec2 tz = vMapUv*vec2(textureSize(map, 0)), dx = dFdx(tz), dy = dFdy(tz); diffuseColor.a = min(1., diffuseColor.a*(1. + max(0., .5*log2(max(dot(dx, dx), dot(dy, dy))))*.35)); vec3 fN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); diffuseColor.a *= smoothstep(.18, .48, abs(dot(fN, normalize(vViewPosition)))); }
#include <alphatest_fragment>`)),e.uniforms.uTall=t===`rice`?__.tall:{value:1},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTall;`+(c?` uniform vec3 uFeet[10];`:``)).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.y *= uTall;`+(c?T_(`smoothstep(0., .5, position.y)`):``)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uTint;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(.3, .6, .1))*uTint.rgb, uTint.a);`),o&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,V.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`)))},e.customProgramCacheKey=()=>`nature`+o+i+c,r(e,!0)}function l1(e,t,n){let r=new nn,i=new Cn,a=new C(0,1,0),o=new C,s=new C,c=new Map;e.forEach((e,n)=>{let r=t1[e.k],i=r?r[Math.abs(Math.floor(e.x*7.3+e.z*3.1+n))%r.length]:e.k;if(!t[i])return;let a=`${i}|${Math.floor(e.x/E_)}|${Math.floor(e.z/E_)}`;c.has(a)||c.set(a,[]),c.get(a).push(e)});for(let[e,l]of c){let c=e.split(`|`)[0];for(let{g:e,mat:u}of t[c]){let t=new b(e,u,l.length);l.forEach((e,n)=>{let c=e.s??1;t.setMatrixAt(n,r.compose(o.set(e.x,e.y||0,e.z),i.setFromAxisAngle(a,e.a||0),s.set(c,c,c)))}),t.castShadow=!e1.has(c),t.receiveShadow=!0,t.computeBoundingSphere(),n.add(t)}}}var u1;async function d1(e,t,n){return u1||=wf(e,`${t}models/props.glb`).then(e=>{e.scene.updateMatrixWorld(!0);let t={};for(let r of[...e.scene.children]){let e=[];r.traverse(t=>{if(t.isMesh){let r=t.geometry.clone().applyMatrix4(t.matrixWorld);r.rotateY(Math.PI),e.push({g:r,mat:n(t.material.name)})}}),t[r.name]=e}return t.ours=t.banner.map(({g:e,mat:t})=>({g:e,mat:t===n(`banner`)?n(`ours`):t})),t}).catch(e=>{throw u1=null,e})}function f1(e,t,n,r){let i=new M,a={};l1(e.show,t,i);let o=p1(e,i,r),s=g1(e.burn.filter(e=>e.hot));i.add(s.o);let c=(e,n,r,o,s=0,c=0)=>{let l=new M;for(let{g:n,mat:r}of t[e]){let e=new z(n,r);e.castShadow=e.receiveShadow=!0,l.add(e)}return l.position.set(n,s,r),l.rotation.y=c,i.add(l),o&&(a[o]=l),l};for(let t of e.packs)(t.must||t.captive)&&c(t.beacon?`beacon`:t.captive?`cage`:`pile`,t.x,t.z,`pile`+t.n);for(let[t,n]of(e.castles||[]).entries())e.put.filter(e=>e.k===`gateflag`&&Math.abs(e.x-n.x)<9&&Math.abs(e.z-n.z)<9).forEach((e,n)=>{c(`banner`,e.x,e.z,`foe${t}_${n}`),c(`ours`,e.x,e.z,`our${t}_${n}`)});for(let t of e.chests)c(`chest`,t.x,t.z),c(`lid`,t.x,t.z-.34,`lid`+t.n,.56);e.wall!==void 0&&c(`front`,0,e.wall);let l=e.gates||[{x:0,z:e.wall}];l.forEach((e,t)=>{let n=t===l.length-1,r=n?``:t;c(`doorL`,e.x,e.z,`doorL`+r),c(`doorR`,e.x,e.z,`doorR`+r),n&&c(`keg`,e.x,e.z+1.8,`keg`)});let u=iu(e),[d,f]=e.size,p=(()=>{let e=.9,t=Math.ceil((d*2+56)/e),n=Math.ceil((f*2+56)/e),r=-d-28,i=-f-28,a=new Float32Array((t+1)*(n+1)),o=new Map,s=[],c=[],l=[],p=u.map(e=>[e.line[0],e.line.at(-1)].filter(e=>Math.abs(e[0])<d+2&&Math.abs(e[1])<f+2));for(let o=0;o<=n;o++)for(let n=0;n<=t;n++){let s=r+n*e,c=i+o*e,l=-9;u.forEach((e,t)=>{let n=e.half+.35-vl(s,c,e.line);if(n>-1.2)for(let r of p[t]){let t=Math.hypot(r[0]-s,r[1]-c)/9;t<1&&(n-=(1-t)*e.half*1.15)}l=Math.max(l,n)}),a[o*(t+1)+n]=l}let m=(n,l)=>{let u=l*(t+1)+n;return o.has(u)||(o.set(u,s.length/3),s.push(r+n*e,0,i+l*e),c.push(a[u])),o.get(u)};for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n;if(Math.max(a[r],a[r+1],a[r+t+1],a[r+t+2])<=0)continue;let i=m(n,e),o=m(n+1,e),s=m(n,e+1),c=m(n+1,e+1);l.push(i,s,o,o,s,c)}let h=new _n;return h.setAttribute(`position`,new w(s,3)),h.setAttribute(`ed`,new w(c,1)),h.setIndex(l),h.computeVertexNormals(),h})(),m={uT:{value:0},uN:{value:n},uSnow:y_,uGm:v_},h=new P({color:`#46676b`,roughness:.085,transparent:!0,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});h.defines={USE_UV:``},h.onBeforeCompile=e=>{Object.assign(e.uniforms,m),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float ed; varying float vE; varying vec3 vR;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vE = ed; vR = (modelMatrix*vec4(position, 1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vE; varying vec3 vR; uniform float uGm, uT, uSnow; uniform sampler2D uN; vec3 rip; float dp;`).replace(`#include <map_fragment>`,`
    vec2 wu = vR.xz*.42; rip = texture2D(uN, wu*.55 + vec2(-uT*.05, .01*uT)).xyz + texture2D(uN, wu*1.5 + vec2(-uT*.10, -.02*uT)).xyz - 1.; float ed = vE + rip.x*.10;
    dp = smoothstep(.05, 1.9, ed); vec3 v = normalize(cameraPosition - vR); float fr = pow(1. - max(0., v.y), 2.2);
    vec3 deep = mix(vec3(.060, .078, .050), vec3(.008, .046, .056), dp); vec3 sky = mix(vec3(.30, .40, .48), vec3(.55, .62, .66), smoothstep(-.2, .5, rip.x + rip.y));
    float glint = smoothstep(.50, .78, rip.x*.9 + rip.y*.7); float cl = smoothstep(.40, .62, texture2D(uN, vR.xz*.012 + rip.xy*.02 + uT*.002).x*.6 + texture2D(uN, vR.xz*.031 - uT*.003 + rip.xy*.03).y*.4); diffuseColor.rgb = mix(deep, sky, .06 + fr*.46 + glint*.26 + cl*.20); diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(.33))*vec3(.80, .80, .76), uGm*.42); diffuseColor.rgb += vec3(1., .93, .78)*pow(max(0., rip.x*.62 + rip.y*.62), 7.)*.7*(1. - uGm*.45);
    float foam = smoothstep(.30, .06, abs(ed - .16 - rip.y*.14))*smoothstep(-.05, .25, rip.x); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.66, .70, .66), foam*.42);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.66, .76, .84) + rip.x*.12, uSnow*.8*smoothstep(1.4, .3, ed + rip.y*.3)); diffuseColor.a = mix(.35, .96, smoothstep(.0, .9, ed))*smoothstep(-.02, .12, ed);`).replace(`#include <normal_fragment_maps>`,`normal = normalize(normal + vec3(rip.xy*.72, 0.));`)};{let e=new z(p,h);e.position.y=-.16,e.receiveShadow=!0,e.renderOrder=1,i.add(e)}let g=new Set;return{o:i,parts:a,info:{solids:e.solids,fires:e.fires.map(t=>{let n=e.rests.findIndex(e=>e.x===t.x&&e.z===t.z);return n<0?t:{...t,rest:n}})},reset(){g.clear();for(let e in a)e.startsWith(`lid`)&&(a[e].rotation.x=0)},open(e){g.add(a[`lid`+e])},update(e){m.uT.value+=e,o.value=s.t.value=m.uT.value;for(let t of g)t.rotation.x+=(-1.9-t.rotation.x)*Math.min(1,e*6)}}}function p1(e,t,n){let[r,i]=e.size,a=[],o=[],s=[],c={value:0};for(let e=0;e<13;e++){let t=e*2.4+1,n=Math.sqrt((e+.5)/13),r=Math.cos(t),i=Math.sin(t),c=.34-.12*n+.07*Math.sin(e*7),l=.3*n,u=.05+.1*n,d=.021,f=a.length/3;for(let[e,t]of[[0,1],[.6,.75],[1,0]]){let n=r*(l+u*e*e),s=i*(l+u*e*e);for(let l of t?[-1,1]:[0])a.push(n-i*d*t*l,c*e,s+r*d*t*l),o.push(r*.25,.95,i*.25)}s.push(f,f+1,f+2,f+2,f+1,f+3,f+2,f+3,f+4)}let l=new _n;l.setAttribute(`position`,new w(a,3)),l.setAttribute(`normal`,new w(o,3)),l.setIndex(s);let u=new P({roughness:1,side:2});u.onBeforeCompile=e=>{e.uniforms.uT=c,e.uniforms.uGr=b_,e.uniforms.uFeet=w_,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT; varying float vH; uniform vec3 uFeet[10];`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vH = position.y*3.; vec3 wo = instanceMatrix[3].xyz; float gu = sin(uT*1.3 + wo.x*.35 + wo.z*.22)*.5 + sin(uT*2.9 + wo.x*1.3 - wo.z*.9)*.28; transformed.xz += vec2(.10, .05)*gu*vH*vH;`+T_(`min(1., vH)`)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uGr; varying float vH;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= uGr*mix(.17, .60, clamp(vH, 0., 1.));`).replace(`#include <normal_fragment_begin>`,V.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`))},u.customProgramCacheKey=()=>`meadow`,n(u,!0);let d=new Map,f=new Map,p=(e,t)=>e*4096+t,m=(e,t,n)=>{for(let r=Math.floor(e-n);r<=e+n;r++)for(let i=Math.floor(t-n);i<=t+n;i++)Math.hypot(r+.5-e,i+.5-t)<n+.3&&f.set(p(r,i),1)};for(let t of e.solids)t.r>.5&&!(e.height(t.x,t.z)>.4)&&m(t.x,t.z,t.r);for(let[t,n,r]of e.clear)m(t,n,r*.55);for(let t of e.burn)m(t.x,t.z,t.r*.95);let h=5,g=()=>(h=h*16807%0x7fffffff)/0x7fffffff,_=iu(e),v=new nn,y=new Cn,x=new C(0,1,0),S=new C,T=new C,E=new B,D=Math.round(r*i*4*(e.thick||3));for(let t=0;t<D;t++){let t=(g()*2-1)*(r+8),n=(g()*2-1)*(i+8),a=ru(t*.13,n*.13)*.6+ru(t*.45+3,n*.45)*.4;if(g()>(e.thick?(a-.47)*4.5:.25+a*1.15)||f.has(p(Math.floor(t),Math.floor(n))))continue;let o=9;for(let r of e.roads)o=Math.min(o,vl(t,n,r));if(o<1.35+g()*1.1||_.some(e=>vl(t,n,e.line)<e.half+.5)||e.paddies.some(e=>Math.abs(t-e[0])<e[2]+1&&Math.abs(n-e[1])<e[3]+1&&au(t,n,e)<.15)||e.castles?.some(e=>Math.hypot((t-e.x)/(e.w/2),(n-e.z+e.d/2)/(e.d/2))<1.08))continue;let s=Math.floor(t/16)+`,`+Math.floor(n/16);d.has(s)||d.set(s,[]);let c=ru(t*.06+20,n*.06),l=.85+g()*.5;d.get(s).push([t,e.height(t,n)-.03,n,g()*6,.7+a*.8+g()*.25,E.setRGB((.78+c*.42)*l,(1+c*.06)*l,(.62+c*.1)*l).clone()])}for(let e of d.values()){let n=new b(l,u,e.length);e.forEach(([e,t,r,i,a,o],s)=>{n.setMatrixAt(s,v.compose(S.set(e,t,r),y.setFromAxisAngle(x,i),T.set(a,a*(.8+s%5*.1),a))),n.setColorAt(s,o)}),n.receiveShadow=!0,n.computeBoundingSphere(),t.add(n)}return c}function m1(e){let t=new En(240,240,176,176).rotateX(-Math.PI/2),n=t.attributes.position;for(let t=0;t<n.count;t++)n.setY(t,e.height(n.getX(t),n.getZ(t)));return t.computeVertexNormals(),t}function h1(e){let t=(e.size[0]+12)*2,n=(e.size[1]+12)*2,r=e=>{let r=document.createElement(`canvas`);r.width=t*e,r.height=n*e;let i=r.getContext(`2d`);return i.fillStyle=`#000`,i.fillRect(0,0,r.width,r.height),{c:r,g:i,lay(a,o,s){let c=document.createElement(`canvas`);c.width=r.width,c.height=r.height;let l=c.getContext(`2d`);l.scale(e,e),l.translate(t/2,n/2),l.lineCap=l.lineJoin=`round`,s(l),i.globalCompositeOperation=o,i.filter=a?`blur(${a}px)`:`none`,i.drawImage(c,0,0),i.filter=`none`},done(){i.globalCompositeOperation=`source-over`,i.strokeStyle=`#000`,i.lineWidth=6,i.strokeRect(0,0,r.width,r.height);let e=new rn(r);return e.flipY=!1,e.generateMipmaps=!1,e.minFilter=re,e}}},i=(e,t,n,r)=>{e.beginPath(),e.arc(t,n,r,0,7),e.fill()},a=(e,t,n,r)=>{e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.lineWidth=n,e.strokeStyle=r,e.stroke()},o=r(4);o.lay(4,`lighter`,t=>{for(let n of e.roads)a(t,n,3.6,`#f00`);t.fillStyle=`#f00`;for(let[n,r,a]of e.clear)i(t,n,r,a)}),o.lay(4,`lighter`,t=>{for(let n of iu(e))a(t,n.line,n.half*2+2.3,`#00f`)}),o.lay(1,`lighter`,t=>{t.fillStyle=`#0f0`;for(let n of e.paddies){let[e,r,i,a]=n;for(let o=-a-1;o<a+1;o+=.25){let a=null;for(let s=-i-1;s<=i+1.01;s+=.25){let c=s<=i+1&&au(e+s,r+o,n)<0;c&&a===null&&(a=s),!c&&a!==null&&(t.fillRect(e+a,r+o,s-a,.3),a=null)}}}});let s=r(3),c=(e,t)=>{let n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`),i=r.createRadialGradient(32,32,0,32,32,32);return i.addColorStop(0,`rgba(${e},${t})`),i.addColorStop(.55,`rgba(${e},${t})`),i.addColorStop(1,`rgba(${e},0)`),r.fillStyle=i,r.fillRect(0,0,64,64),n},l=c(`255,0,0`,.42),u=c(`0,255,0`,.55);s.lay(0,`lighter`,t=>{t.globalCompositeOperation=`lighter`;let n=(e,n,r,i)=>t.drawImage(e,n-i,r-i,i*2,i*2);for(let t of e.show)/^(pine|oak)/.test(t.k)?(n(l,t.x,t.z,3.4*t.s),n(u,t.x,t.z,1)):/^(rock|bush|stump)/.test(t.k)&&n(u,t.x,t.z,(t.k===`rock2`?2.6:1.1)*t.s)}),s.lay(1.5,`lighter`,t=>{t.fillStyle=`rgb(0,150,0)`;for(let n of e.solids)n.tall&&n.r>.6&&!(e.height(n.x,n.z)>.3)&&i(t,n.x,n.z,n.r+.55);for(let n of e.rests)i(t,n.x,n.z,2)}),s.lay(3,`lighter`,t=>{t.fillStyle=`#00f`;for(let n of e.burn)i(t,n.x,n.z,n.r),i(t,n.x+n.r*.8,n.z+n.r*.5,n.r*.45),i(t,n.x-n.r*.7,n.z+n.r*.7,n.r*.35);for(let n of e.put)/^(rampartB|gatehouseB|turretB)$/.test(n.k)&&i(t,n.x,n.z,2.4)});let d=r(8);return d.lay(1.2,`lighter`,t=>{for(let n of e.roads){let e=[];for(let t=1;t<n.length;t++){let[r,i]=n[t-1],[a,o]=n[t],s=Math.hypot(a-r,o-i),c=Math.max(1,Math.ceil(s/.5));for(let t=0;t<c;t++)e.push([r+(a-r)*t/c,i+(o-i)*t/c])}if(e.length<8)continue;let r=e.map((t,n)=>{let r=0,i=0,a=0;for(let t=-5;t<=5;t++){let o=e[n+t];o&&(r+=o[0],i+=o[1],a++)}return[r/a,i/a]});for(let e of[-.62,.62,.95]){let n=!1;t.lineWidth=e>.9?.1:.19;for(let i=1;i<r.length-1;i++){let a=r[i+1][0]-r[i-1][0],o=r[i+1][1]-r[i-1][1],s=Math.hypot(a,o)||1,c=e+Math.sin(i*.21+e*3)*.1,l=r[i][0]-o/s*c,u=r[i][1]+a/s*c,d=ru(l*.21+9,u*.21)*(e>.9?.7:1.25);n&&(t.strokeStyle=`rgba(255,0,0,${Math.min(1,Math.max(0,d-.18))})`,t.lineTo(l,u),t.stroke()),t.beginPath(),t.moveTo(l,u),n=!0}}}}),{t:o.done(),shade:s.done(),ruts:d.done(),ground:m1(e),box:[-t/2,-n/2,1/t,1/n]}}function g1(e,t=34){let n=[],r=[],i={value:0},a=new _n;e.forEach((e,i)=>{for(let a=0;a<t;a++)n.push(e.x+e.r*.2,e.y??1.2,e.z-.3),r.push((a+i*.37%1)/t,(a*.618+i*.31)%1,e.r/5)}),a.setAttribute(`position`,new w(n,3)),a.setAttribute(`q`,new w(r,3));let o=document.createElement(`canvas`);o.width=o.height=64;{let e=o.getContext(`2d`);for(let t=0;t<26;t++){let n=t*2.4,r=Math.sqrt(t/26)*17,i=32+Math.cos(n)*r,a=32+Math.sin(n)*r,o=e.createRadialGradient(i,a,0,i,a,14);o.addColorStop(0,`#ffffff2e`),o.addColorStop(1,`#fff0`),e.fillStyle=o,e.fillRect(0,0,64,64)}}let s=new Sn({transparent:!0,depthWrite:!1,uniforms:{t:i,map:{value:new rn(o)},uGm:v_},vertexShader:`attribute vec3 q; uniform float H, t, uGm; varying float vA, vU; varying vec2 vR; void main(){ float u = fract(q.x + t*.055), s = q.y*6.283; vU = u; vec3 p = position + vec3(cos(s)*(.5 + u*1.6) + u*u*7., u*15., sin(s)*(.5 + u*1.4) - u*2.5)*vec3(1., .6 + q.z*.5, 1.); vec4 m = viewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*m; float size = (1.5 + u*5.4)*q.z; gl_PointSize = min(420., size*projectionMatrix[1][1]*(H*.5)/-m.z); vA = uGm*smoothstep(0., .10, u)*pow(1. - u, 1.1)*1.0*smoothstep(4.5, 11., -m.z); float r = s + t*(.12 + q.y*.1); vR = vec2(cos(r), sin(r)); }`,fragmentShader:`uniform sampler2D map; varying float vA, vU; varying vec2 vR; void main(){ vec2 p = gl_PointCoord - .5; p = mat2(vR.x, -vR.y, vR.y, vR.x)*p + .5; float a = texture2D(map, p).a*vA; if (a < .004) discard; gl_FragColor = vec4(mix(vec3(.030, .027, .025), vec3(.210, .195, .182), smoothstep(0., .7, vU)), a);
#include <colorspace_fragment>
}`});s.uniforms.H={value:900};let l=new c(a,s);return l.frustumCulled=!1,l.renderOrder=7,l.onBeforeRender=e=>{s.uniforms.H.value=e.domElement.height},l.visible=e.length>0,{o:l,t:i}}var _1=null,v1=(e,t,n)=>_1||=wf(e,`${t}models/litter.glb`).then(e=>{e.scene.updateMatrixWorld(!0);let t={};for(let r of[...e.scene.children]){let e=[];r.traverse(t=>{if(t.isMesh){let r=t.geometry.clone().applyMatrix4(t.matrixWorld);r.rotateY(Math.PI),e.push({g:r,mat:n(t.material.name)})}}),t[r.name]=e}return t}).catch(e=>{throw _1=null,e}),y1=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,b1=(e,t)=>{let n=0;for(let t of Object.values(e))n+=t;let r=t*n;for(let[t,n]of Object.entries(e))if((r-=n)<=0)return t},x1={arrows:6,arrow1:7,spear:5,flag:3,rag:3,shield:4,hat:3,planks:3,stones:4,wheel:1.5,shards:2},S1={bales:4,bale:4,basket:3,bucket:3,logs:4,straw:5,tools:2.5,stones:1.5,shards:1.5},C1={tuft:7,bush2:1.6,fern:2.2},w1=(e,t,n,r,i)=>e.push({k:t,x:n,z:r,a:i()*6.28,s:.85+i()*.35});function T1(e,t){let n=y1([...e].reduce((e,t)=>e*31+t.charCodeAt(0)&0xffffff,7)+1),r=[],i=[],[a,o,s]=[16.2,-10.6,11.2],c=(e,n,r)=>!t.some(t=>Math.hypot(t.x-e,t.z-n)<t.r+r),l=(e,t,n,r)=>e.every(e=>Math.hypot(e.x-t,e.z-n)>r);for(let e=0;e<1500&&r.length<60;e++){let e=(n()*2-1)*a,i=o+n()*(s-o),u=Math.min(a-Math.abs(e),i-o,s-i),d=t.some(t=>t.tall&&Math.hypot(t.x-e,t.z-i)<t.r+1.3);n()>(u<2.4?.8:d?.7:.12)||Math.abs(e)<1.9||!c(e,i,.45)||!l(r,e,i,1.15)||w1(r,b1((u<2.2||d)&&n()<.55?S1:x1,n()),e,i,n)}for(let e=0;e<700&&i.length<54;e++){let e=(n()*2-1)*a,r=o+n()*(s-o);Math.min(a-Math.abs(e),r-o,s-r)>1.5&&!t.some(t=>t.tall&&Math.hypot(t.x-e,t.z-r)<t.r+.7)||!c(e,r,.15)||Math.abs(e)<2.2||(w1(i,b1(C1,n()),e,r,n),i.at(-1).s*=.75)}return{litter:r,plants:i}}function E1(e){let t=y1(4242),n=[],r=(t,n)=>!(e.height?.(t,n)>.25),i=(t,i,a)=>!e.solids.some(e=>Math.abs(e.x-t)<6&&Math.hypot(e.x-t,e.z-i)<e.r+a)&&!e.paddies.some(([e,n,r,a])=>Math.abs(t-e)<r+1.4&&Math.abs(i-n)<a+1.4)&&!(e.waters||[{line:e.water,half:2}]).some(e=>(e.line||e).some(n=>Math.hypot(n[0]-t,n[1]-i)<(e.half||2)+1.6))&&r(t,i)&&n.every(e=>Math.abs(e.x-t)>1||Math.abs(e.z-i)>1),a=(e,r,a,o,s)=>{for(let c=0,l=0;c<r*7&&l<r;c++){let r=t()*6.28,c=a+t()*(o-a),u=e.x+Math.sin(r)*c,d=e.z+Math.cos(r)*c;i(u,d,.4)&&(w1(n,b1(s,t()),u,d,t),l++)}};for(let t of e.packs)a(t,6,1.5,t.r+1.5,x1),a(t,5,2,t.r+2,S1);for(let t of e.burn)a(t,4,t.r*.7,t.r+2.2,{planks:5,shards:3,rag:2,stones:3,bucket:1,wheel:1});for(let[t,n]of e.rests.entries())a(n,t?5:13,2.2,t?4.5:11,S1);for(let r of e.roads)for(let e=1;e<r.length;e++){let[a,o]=r[e-1],[s,c]=r[e];if(t()<.16){let e=t(),r=(t()<.5?-1:1)*(1.5+t()*1.2),l=Math.hypot(s-a,c-o)||1,u=a+(s-a)*e-(c-o)/l*r,d=o+(c-o)*e+(s-a)/l*r;i(u,d,.4)&&w1(n,b1({arrow1:4,stones:5,spear:2,wheel:1,straw:3,shards:1,hat:1},t()),u,d,t)}}return n}var e0=`modulepreload`,t0=function(e,t){return new URL(e,t).href},n0={},r0={},i0=function(e){return e.pathname.endsWith(`.css`)},a0=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},o0=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=t0(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i0(i);return a0(n0,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?r0[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:e0,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete r0[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(r0[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},s0=(e,t,n=1,r=0,i=1,a=.3,o=0)=>(e.onBeforeCompile=s=>{s.uniforms.tri={value:e.userData.map},s.uniforms.triN={value:e.userData.bump},s.vertexShader=s.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 _tone; varying vec2 vTu; varying vec4 vTn; varying float vHy;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTu = uv*${t.toFixed(3)}; vTn = _tone;
#ifdef USE_INSTANCING
vHy = (modelMatrix*instanceMatrix*vec4(position, 1.)).y; vTn.x = fract(vTn.x + instanceMatrix[3].x*.37);
#else
vHy = (modelMatrix*vec4(position, 1.)).y;
#endif`),s.fragmentShader=s.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vTu; varying vec4 vTn; varying float vHy; uniform sampler2D tri, triN; vec3 nTx; float gBurn;`).replace(`#include <map_fragment>`,`vec3 tc = texture2D(tri, vTu).rgb; nTx = texture2D(triN, vTu).rgb; float lm = dot(tc, vec3(.3, .6, .1))*${r?n.toFixed(2):`1.`}; ${r?`diffuseColor.rgb *= mix(1., min(2.4, lm), ${r.toFixed(2)});`:`diffuseColor.rgb *= tc*${n.toFixed(2)};`}
    ${o?`{ vec3 wood = tc*${(n*.16).toFixed(2)}; float w = smoothstep(${(1-o).toFixed(2)}, ${(1.35-o).toFixed(2)}, texture2D(tri, vTu*.37 + .3).r*${n.toFixed(2)}*.55 + vTn.x*.35 + (1. - smoothstep(.2, 1.6, vHy))*.25); diffuseColor.rgb = mix(diffuseColor.rgb, wood, w*.8); }`:``}
    diffuseColor.rgb *= 1. + (vTn.x - .5)*${(a*2).toFixed(2)}; diffuseColor.rgb *= mix(vec3(1.), vec3(1.05, 1., .92), (fract(vTn.x*7.3) - .5)*${(a*2).toFixed(2)}); diffuseColor.rgb *= mix(.60, 1., smoothstep(0., .9, vHy)); diffuseColor.rgb *= 1. - .46*smoothstep(.12, 1., vTn.y);
    gBurn = smoothstep(.12, .78, vTn.z*1.05 + (lm - .9)*-.12 + (texture2D(tri, vTu*.21).g - .12)*1.1*vTn.z); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.034, .030, .027)*(.45 + lm*.8), gBurn*.90);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor*(.45 + nTx.z*.75) + gBurn*.2, .12, 1.);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{ vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition), n0 = normal, q1p = cross(q1, n0), q0p = cross(n0, q0); vec2 s0 = dFdx(vTu), s1 = dFdy(vTu); vec3 tT = q1p*s0.x + q0p*s1.x, tB = q1p*s0.y + q0p*s1.y; float dt = max(dot(tT, tT), dot(tB, tB)); if (dt > 0.) { dt = inversesqrt(dt); normal = normalize(n0 + (tT*(nTx.x - .5) + tB*(nTx.y - .5))*dt*${(2*i).toFixed(2)}); } }`)},e.customProgramCacheKey=()=>`skin`+[t,n,r,i,a,o],e),c0={stone:[`granite`,.42,3.4,`#8b8d8f`,.62,1.2,.26],rock:[`granite`,.6,3.3,`#858078`,.75,1.5,.4],rooftile:[`weather`,.55,4.2,`#565c61`,.72,.9,.55],dkwood:[`timber`,.8,1.05,`#c0b4a4`,0,1.1,.3],timber:[`timber`,.8,1.9,`#d6cdbd`,0,1.3,.35],wood:[`timber`,.8,1.8,`#d0b492`,0,1.1,.3],rafter:[`timber`,.8,1.25,`#c49a80`,0,1,.3],char:[`timber`,1,10.3,`#3b332c`,.85,1.8,.4],danred:[`timber`,.8,10.3,`#7f3022`,.5,1,.16,.22],dangreen:[`timber`,.8,10.3,`#3c6b58`,.5,1,.16,.22],danblue:[`timber`,.8,10.3,`#30507a`,.5,1,.16,.18],ochre:[`timber`,.8,10.3,`#b58a3c`,.5,1,.16,.18],lime:[`limewash`,.45,3.7,`#c2baa8`,.85,1.1,.08],paper:[`limewash`,.9,3.7,`#d3c8ac`,.4,.4,.1],clay:[`limewash`,.55,3.7,`#8a725a`,.9,1.6,.12],soot:[`weather`,.6,4.2,`#4a433c`,.8,1.3,.3],thatch:[`thatch`,.55,2.6,`#d2bb90`,0,1.3,.12],straw:[`thatch`,.8,3.2,`#d8c092`,0,1,.35],iron:[`weather`,1.2,4.2,`#46484d`,.7,.7,.2],rope:[`timber`,1,10.3,`#97815a`,.5,1,.2],cloth:[`limewash`,.5,3.7,`#cbbd9c`,.45,.5,.06],banner:[0,0,0,`#2a4a7c`],ours:[0,0,0,`#2a4a7c`],hole:[0,0,0,`#0c0b0c`],needle:[0,0,0,`#4c6a35`],needled:[0,0,0,`#27391f`],leaf:[0,0,0,`#5c6f38`],leafd:[0,0,0,`#2c3d1c`],grass:[0,0,0,`#7d8a45`]},l0={value:new C(0,-99,0)},u0=(e,t=!1)=>{let n=e.userData.moss||0,r=e.onBeforeCompile,i=e.customProgramCacheKey();return e.onBeforeCompile=(i,a)=>{r.call(e,i,a),i.uniforms.uEye=l0,i.uniforms.uSnow=y_,i.uniforms.uGm=v_,i.vertexShader=i.vertexShader.replace(`void main() {`,`varying vec3 vSee, vTop;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_INSTANCING
vSee = (modelMatrix * instanceMatrix * vec4(position, 1.)).xyz; vTop = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
#else
vSee = (modelMatrix * vec4(position, 1.)).xyz; vTop = normalize(mat3(modelMatrix) * normal);
#endif`),i.fragmentShader=i.fragmentShader.replace(`void main() {`,`varying vec3 vSee, vTop; uniform vec3 uEye; uniform float uSnow, uGm; float sH(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5); } float sN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(sH(i), sH(i + vec2(1, 0)), f.x), mix(sH(i + vec2(0, 1)), sH(i + vec2(1, 1)), f.x), f.y); }
void main() {
vec3 eA = uEye - cameraPosition, eB = vSee - cameraPosition; float eL = length(eA), eT = dot(eB, eA)/eL, eR = length(eB - eA*(eT/eL)); if (vSee.y > .5 && eT < eL - .7 && eR < ${t?`3.5`:`2.6`}) { float eK = mix(.22, 1., smoothstep(${t?`2.4, 3.5`:`1.7, 2.6`}, eR)); vec2 eP = mod(floor(gl_FragCoord.xy), 4.); float eD = mod(eP.x*5. + eP.y*7. + eP.x*eP.y*3., 16.)/16.; if (eD >= eK) discard; }
`).replace(`#include <color_fragment>`,`#include <color_fragment>
if (uGm > 0.) { float so = sN(vSee.xz*.42 + vSee.y*vec2(.5, .3))*.62 + sN(vSee.xz*1.7 + vSee.y*vec2(.25, -.4))*.38; diffuseColor.rgb *= mix(1., ${t?`.78`:`.42`}, smoothstep(.38, .74, so)*uGm); }
${n?`{ float mo = sN(vSee.xz*.9 + vSee.y*.7)*.55 + sN(vSee.xz*3.7 - vSee.y)*.3 + sN(vSee.xz*13. + vSee.y*5.)*.15, up = smoothstep(.15, .85, vTop.y)*.75 + smoothstep(.9, .0, vSee.y)*.45; float mk = smoothstep(.66, .90, mo*.95 + up*.32)*${n.toFixed(2)}; diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.050, .068, .022), vec3(.13, .15, .050), sN(vSee.xz*9. + vSee.y*7.))*mix(1., .62, uGm), mk*.82); }`:``}
if (uSnow > 0.) { float sk = (sN(vSee.xz*1.6)*.6 + sN(vSee.xz*5.1)*.4 - .5)*.7; float fl = 1. - smoothstep(.12, .45, vSee.y); sk -= fl*(.10 + .55*smoothstep(.42, .68, sN(vSee.xz*.55 + 4.)*.7 + sN(vSee.xz*2.3)*.3)); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.47, .52, .60), vec3(.31, .355, .42), fl)*(.86 + .28*sN(vSee.xz*3.7)), smoothstep(${t?`.45, .95`:`.40, .72`}, vTop.y + sk)*smoothstep(0., 1., uSnow*1.5 - .25 + sk)*${t?`.82`:`.95`}); }`)},e.customProgramCacheKey=()=>`sieve`+t+n+i,e};function d0(e,t,n){let r=n.gates||[],i=r.findIndex(e=>e.x===t.gate.x);if(i>=0){e.keg.position.set(t.gate.x,0,t.gate.z+1.8);for(let t of[`doorL`,`doorR`]){let n=r.map((n,i)=>e[t+(i===r.length-1?``:i)]);n.forEach((e,t)=>{e.visible=t>=i}),e[t]=n[i]}for(let t in e){let n=/^(foe|our)(\d)_/.exec(t);n&&(e[t].visible=n[1]===`our`==+n[2]<i)}}if(t.packs)for(let r of n.packs)e[`pile`+r.n]&&(e[`pile`+r.n].visible=t.packs.includes(r.n))}function f0(){let t=new Uint8Array(1048576),n=Array.from({length:4096},(e,t)=>{let n=Math.sin(t*127.1+(t/64|0)*311.7)*43758.5453;return n-Math.floor(n)}),r=e=>e*e*(3-2*e);for(let e=0;e<512;e++)for(let i=0;i<512;i++){let a=i/512*64,o=e/512*64,s=a|0,c=o|0,l=r(a-s),u=r(o-c),d=(e,t)=>n[(c+t)%64*64+(s+e)%64],f=(e*512+i)*4;t[f]=t[f+1]=t[f+2]=255*((d(0,0)*(1-l)+d(1,0)*l)*(1-u)+(d(0,1)*(1-l)+d(1,1)*l)*u),t[f+3]=255}let i=new l(t,512,512);return i.wrapS=i.wrapT=St,i.magFilter=re,i.minFilter=e,i.generateMipmaps=!0,i.needsUpdate=!0,i}async function p0(e,t,n,r=!0){let i=new gt,a=async(e,t,r)=>{let a=await i.loadAsync(`${n}tex/${e}.jpg`);return a.wrapS=a.wrapT=St,a.repeat.set(t,t),a.anisotropy=8,r&&(a.colorSpace=Tn),a},[o,s,c]=await Promise.all([a(`park_dirt`,16,!0),a(`park_dirt_n`,16),a(`withered_grass`,16,!0)]),l={uAsh:{value:await a(`ash`,16,!0)},uTm:{value:0},uSky:{value:new B},gmap:{value:c},uC:{value:new cn},uG:{value:0},uL:{value:0},uM:{value:null},uB:{value:new cn},uSnow:y_,uW:{value:0},uGr:b_,uS:{value:null},uEye:l0,uRt:{value:null},uLf:__.leaf,uNz:{value:f0()}};e.background=new B(`#1b2233`),e.fog=new nr(`#1b2233`,26,52);let u=new z(new En(80,80).rotateX(-Math.PI/2),new P({map:o,normalMap:s,roughness:.95,color:`#ffffff`}));{let e=u.material;e.onBeforeCompile=e=>{Object.assign(e.uniforms,l),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; uniform sampler2D gmap, uAsh; uniform vec4 uC; uniform float uG, uL, uSnow, uW, uTm; uniform vec3 uSky; uniform vec3 uGr; uniform sampler2D uM, uS; uniform vec4 uB; uniform vec3 uEye; float gW = 0., gP = 0., uK = 0., uLt = .04; uniform sampler2D uNz; float ns(vec2 p){ return texture2D(uNz, p*.015625).r; }
// small things lying on the ground: a stone or a leaf in some of the squares of a grid. x, y: which way its side faces; z: how far onto it; w: its own number
uniform sampler2D uRt; uniform vec4 uLf; vec2 gB = vec2(0.); float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); }
vec4 stone(vec2 p, float n, float far){ p *= n; vec2 c = floor(p); vec4 o = vec4(0.); for (int i = 0; i < 4; i++) { vec2 g = c + vec2(i & 1, i >> 1)*sign(fract(p) - .5); float r = h1(g + 3.1), s = h1(g + 7.7); if (r > far) continue; vec2 d = p - g - .5 - (vec2(h1(g), h1(g + 1.7)) - .5)*.7; float a = s*6.28; d = mat2(cos(a), -sin(a), sin(a), cos(a))*d; d.y *= 1.25 + s*.6; float R = .10 + .26*s*s, l = length(d) + (h1(floor(d*9.) + g) - .5)*.02, k = 1. - smoothstep(R*.82, R, l); if (k > o.z) o = vec4(transpose(mat2(cos(a), -sin(a), sin(a), cos(a)))*(d/R)*smoothstep(.2, 1., l/R), k, h1(g + 5.3)); } return o; }
vec4 leaf(vec2 p, float n, float far){ p *= n; vec2 c = floor(p), g = c; float r = h1(g + 13.1); if (r > far) return vec4(0.); vec2 d = p - g - .5 - (vec2(h1(g + 2.), h1(g + 4.7)) - .5)*.5; float a = h1(g + 9.)*6.28; d = mat2(cos(a), -sin(a), sin(a), cos(a))*d; float w = .20*(1. - pow(min(1., abs(d.x)/.40), 1.6)), k = (1. - smoothstep(w - .03, w + .01, abs(d.y)))*step(abs(d.x), .40); return vec4(0., abs(d.y) < .022 ? 1. : 0., k, h1(g + 6.1)); }`).replace(`#include <map_fragment>`,`#include <map_fragment>
float q = ns(vW.xz*.22)*.6 + ns(vW.xz*.7)*.3 + ns(vW.xz*2.3)*.1; diffuseColor.rgb = pow(diffuseColor.rgb, vec3(.86)) * mix(vec3(.80, .78, .74), vec3(1.32, 1.26, 1.16), q); if (uG > 0.) { float e = (ns(vW.xz*.9)*.6 + ns(vW.xz*2.7)*.4 - .5)*2.2, bare = min(abs(vW.x - sin(vW.z*.16)*3.) - 1.7, min(distance(vW.xz, uC.xy) - 4., distance(vW.xz, uC.zw) - 4.)); bare = min(bare, max(-vW.z - 1000., vW.z + 17.)); float k = smoothstep(-.5, .8, bare + e); vec3 g = texture2D(gmap, vMapUv*1.3).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, g*uGr*mix(.65, 1.3, q), k*uG); } if (uL > 0.) {
  // hills between the eye and the hero are cut through
  { vec3 eA = uEye - cameraPosition, eB = vW - cameraPosition; float eL = length(eA), eT = dot(eB, eA)/eL, eR = length(eB - eA*(eT/eL)); if (vW.y > .45 && eT < eL - .7 && eR < 2.8) { vec2 eP = mod(floor(gl_FragCoord.xy), 4.); if (mod(eP.x*5. + eP.y*7. + eP.x*eP.y*3., 16.)/16. >= mix(.2, 1., smoothstep(1.8, 2.8, eR))) discard; } }
  vec2 mu = (vW.xz - uB.xy)*uB.zw; vec3 mk = texture2D(uM, mu).rgb, sh = texture2D(uS, mu).rgb; float e = ns(vW.xz*.9)*.6 + ns(vW.xz*2.7)*.4 - .5, fine = ns(vW.xz*6.)*.6 + ns(vW.xz*13.)*.4;
  float k = smoothstep(.40, .64, 1. - mk.r + e*.62), bk = smoothstep(.30, .80, mk.b + e*.4), pd = smoothstep(.38, .55, mk.g); vec3 up = inverseTransformDirection(normalize(vNormal), viewMatrix); float steep = smoothstep(.76, .50, abs(up.y) + e*.16);
  vec3 dirt = diffuseColor.rgb*vec3(.60, .63, .66), gt = texture2D(gmap, vMapUv*1.3).rgb; float lm = dot(gt, vec3(.3, .6, .1)); float big = ns(vW.xz*.045 + 4.), mid = ns(vW.xz*.17);
  vec3 grass = mix(gt, vec3(lm)*1.35, .82)*uGr*mix(vec3(.78, .90, .70), vec3(1.12, .96, .66), smoothstep(.3, .75, big))*mix(.55, 1.12, mid*.6 + q*.4);
  vec3 path = dirt*mix(.80, 1.10, smoothstep(.55, .95, mk.r + e*.25))*mix(.88, 1.08, fine); vec3 c = mix(path, grass, k);
  { float pu = ns(vW.xz*.27 + 21.)*.7 + ns(vW.xz*1.1 + 3.)*.3 + e*.10; float rim_ = smoothstep(.655, .72, pu)*(1. - k)*(1. - steep); gP = (1. - smoothstep(.04, .25, sh.g))*smoothstep(.705, .735, pu)*(1. - k)*(1. - steep)*(1. - smoothstep(.05, .2, vW.y))*(1. - uSnow); c *= 1. - rim_*.45; { float cl = smoothstep(.35, .70, ns(vW.xz*.55 + vec2(uTm*.02, 0.) + (ns(vW.xz*3.1 + uTm*.35) - .5)*.5)*.65 + ns(vW.xz*1.9 + uTm*.05)*.35); c = mix(c, mix(dirt*.42, uSky, .10 + cl*.40), gP*.92); } }
  { vec2 px = uB.zw*.11; float r0 = texture2D(uRt, mu).r, rx = texture2D(uRt, mu + vec2(px.x, 0.)).r, rz = texture2D(uRt, mu + vec2(0., px.y)).r, on = (1. - k)*(1. - gP); gB += vec2(rx - r0, rz - r0)*1.5*on; c *= 1. - r0*.46*on; float wet = smoothstep(.50, .75, r0 + (ns(vW.xz*.6 + 2.) - .5)*1.1)*on*(1. - uSnow); c = mix(c, mix(dirt*.40, uSky, .22), wet*.8); gP = max(gP, wet*.85); }
  uK = k; uLt = min(.9, sh.r*1.5 + .05);
  float bare = smoothstep(.62, .80, ns(vW.xz*.33 + 11.) + e*.3)*k*.55; c = mix(c, dirt*.86, bare);
  vec3 litter = mix(vec3(.105, .078, .042), vec3(.070, .082, .034), smoothstep(.35, .7, mid + e*.5))*mix(.65, 1.45, fine); c = mix(c, litter, min(.86, sh.r*1.05)*smoothstep(-.35, .3, e + sh.r*.5));
  float slope = smoothstep(.96, .80, abs(up.y)); c = mix(c, litter*1.25, slope*.55*(1. - sh.r)); vec3 rt = texture2D(map, vec2(vW.x + vW.z*.6, vW.y*1.5)*.23).rgb; vec3 rock = mix(vec3(dot(rt, vec3(.33))), rt, .35)*vec3(1.0, .98, .92)*mix(.45, 1.15, ns(vec2(vW.x + vW.z, vW.y*3.)*1.1)); rock = mix(rock, grass*.75, smoothstep(.45, .7, ns(vW.xz*.8 + 3.))*.7); c = mix(c, rock, steep*.85);
  c = mix(c, mix(vec3(.13, .105, .072), vec3(.24, .21, .16), smoothstep(.45, .8, fine))*mix(.75, 1.1, q), bk);
  float dyke = smoothstep(.10, .34, mk.g)*(1. - pd); c = mix(c, grass*.80, dyke*.8); vec3 pool = mix(vec3(.050, .055, .030), vec3(.085, .105, .080), smoothstep(.35, .8, ns(vW.xz*.5 + 7.))); c = mix(c, pool, pd); gW = max(pd, gP);
  { float b = smoothstep(.18, .62, sh.b + e*.42*step(.02, sh.b)); vec3 ash = texture2D(uAsh, vW.xz*.31).rgb*vec3(.62, .66, .70); c = mix(c, ash*mix(.55, 1.15, fine), b*.92*(1. - pd)); }
  c *= 1. - sh.g*.52; diffuseColor.rgb = c;
  if (uSnow > 0.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.37, .42, .49)*(.78 + q*.36)*(1. - sh.g*.3), smoothstep(.0, .5, uSnow*1.1 - .78 + e*.95 + k*.62)*(1. - bk*.4)*(1. - steep*.7)); } else if (uSnow > 0.) { float sd = ns(vW.xz*.35)*.55 + ns(vW.xz*1.9)*.45; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.37, .42, .49)*(.78 + q*.36), smoothstep(.30, .62, uSnow*.62 + sd*.45 - .22)); } if (uW > 0. && uL < .5) { float a = ns(vW.xz*.21 + 9.)*.62 + ns(vW.xz*.8 + 2.)*.38, f2 = ns(vW.xz*6.)*.6 + ns(vW.xz*13.)*.4, big = ns(vW.xz*.09 + 3.); vec3 c = diffuseColor.rgb*mix(1., mix(.42, .74, big), uW); c *= mix(vec3(1.), vec3(.95, .97, 1.02), uW); vec3 ash = texture2D(uAsh, vW.xz*.31).rgb*vec3(.62, .66, .70); c = mix(c, ash*mix(.55, 1.15, f2), smoothstep(.44, .86, a + (f2 - .5)*.30)*.88*uW); { float e = (ns(vW.xz*.9)*.6 + ns(vW.xz*2.7)*.4 - .5), pu = ns(vW.xz*.27 + 21.)*.7 + ns(vW.xz*1.1 + 3.)*.3 + e*.10; gP = smoothstep(.735, .765, pu)*(1. - uSnow)*smoothstep(.3, .9, uW); c *= 1. - smoothstep(.68, .755, pu)*.4*uW; float cl = smoothstep(.35, .70, ns(vW.xz*.55 + vec2(uTm*.02, 0.) + (ns(vW.xz*3.1 + uTm*.35) - .5)*.5)*.65 + ns(vW.xz*1.9 + uTm*.05)*.35); c = mix(c, mix(diffuseColor.rgb*.25, uSky, .10 + cl*.40), gP*.92); gW = gP; } diffuseColor.rgb = c; }
  { vec2 P = vW.xz; float near = 1. - smoothstep(24., 40., distance(vW, cameraPosition)); if (near > 0.) {
    float open = uL > .5 ? (1. - uK)*(1. - gW) : (1. - gW)*.8, clump = smoothstep(.35, .75, ns(P*.37 + 5.)); vec4 a = stone(P, 2.6, (.05 + .16*clump)*open), b = stone(P + 7.3, 6.5, (.10 + .34*clump)*open), l = leaf(P + 3.7, 5.5, uLt*(.35 + clump)); vec3 gray = mix(vec3(.120, .115, .108), vec3(.225, .212, .190), a.w), tan_ = mix(vec3(.105, .094, .080), vec3(.195, .178, .150), b.w); float sn = 1. - uSnow*.85;
    b.z *= sn*near; a.z *= sn*near; l.z *= sn*near; diffuseColor.rgb = mix(diffuseColor.rgb, tan_*mix(.8, 1.2, ns(P*21.)), b.z*.9); diffuseColor.rgb = mix(diffuseColor.rgb, gray*mix(.75, 1.2, ns(P*17.)), a.z*.95); gB += b.xy*b.z*.9*(1. - a.z) + a.xy*a.z*1.2;
    vec3 lc = mix(vec3(.12, .085, .045), dot(vec3(.13, .15, .07), vec3(.33))*uLf.rgb*1.15, uLf.w*.8)*mix(.55, 1.5, l.w); diffuseColor.rgb = mix(diffuseColor.rgb, lc*(1. - l.y*.3), l.z*.85); } }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .10, gW);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
if (gW > 0.) normal = normalize(mix(normal, normalize(vNormal), gW));
normal = normalize(normal + mat3(viewMatrix)*vec3(gB.x, 0., gB.y));`)}}let d=u.geometry;u.receiveShadow=!0,e.add(u);let f=new E(`#ffe2b8`,2.6);f.castShadow=!0,f.shadow.mapSize.set(2048,2048),Object.assign(f.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:2,far:45}),f.shadow.bias=-5e-4,f.shadow.intensity=.8,f.shadow.normalBias=.03,e.add(f,f.target);let p=new h(`#a9bde0`,`#6a5338`,1.25);e.add(p);let[m,g]=U.yard.size,_=new b(new xn(.09,.12,2.1,7),new P({color:`#5a3d28`,roughness:.9}),400),v=new nn,y=0,x=(e,t)=>{v.makeRotationY(y),v.setPosition(e,.95+y*7%5*.04,t),_.setMatrixAt(y++,v)};for(let e=-m-.3;e<=m+.3;e+=.34)x(e,-g-.4),Math.abs(e)>99&&x(e,g+.4);for(let e=-g;e<=g;e+=.34)x(-m-.4,e),x(m+.4,e);_.count=y,_.castShadow=_.receiveShadow=!0;let S=e=>{l.uG.value=+!!e,e&&l.uC.value.set(e[0].x,e[0].z,e[1].x,e[1].z)},C=e=>{l.uL.value=+!!e;let t=e?3:1;u.geometry=e?e.ground:d;{let t=e?19:15;Object.assign(f.shadow.camera,{left:-t,right:t,top:t,bottom:-t}),f.shadow.camera.updateProjectionMatrix()}o.repeat.set(16*t,16*t),s.repeat.set(16*t,16*t),e&&(l.uM.value=e.t,l.uS.value=e.shade,l.uRt.value=e.ruts,l.uB.value.set(...e.box))};if(!r)return{sun:f,sky:p,field:S,wide:C,ripple:s,wreck:e=>l.uW.value=e,tick:(e,t)=>{l.uTm.value=e,l.uSky.value.copy(t).lerp(new B().setScalar(t.r*.3+t.g*.6+t.b*.1),.65)},update(){}};e.add(_);let w=[[-1,-1],[1,-1]].map(([t,n])=>{let r=new ce(`#ff9040`,30,13,1.7);return r.position.set(t*(m-1),2,n*(g-1)),e.add(r),r}),T=0;return{sun:f,sky:p,update(e){T+=e,w.forEach((e,t)=>e.intensity=30+Math.sin(T*11+t*2)*4+Math.sin(T*23+t)*3)}}}var m0=e=>document.querySelector(e),h0=new C,g0=class{constructor(){this.nums=[],this.begin(su.maxArrows)}begin(e){m0(`#arrows`).replaceChildren(...Array.from({length:e},()=>document.createElement(`i`))),this.pips=[...m0(`#arrows`).children],this.old={}}set(e,t,n){this.old[e]!==t&&(this.old[e]=t,n(t))}say(e,t=``){let n=m0(`#msg`);if(n.textContent=e,t){let e=document.createElement(`small`);e.textContent=t,n.append(e)}n.style.opacity=1,clearTimeout(this.tm),this.tm=setTimeout(()=>n.style.opacity=0,2300)}place(e){let t=m0(`#place`);t.textContent=e,t.style.opacity=1,clearTimeout(this.pm),this.pm=setTimeout(()=>t.style.opacity=0,2600)}sky(e){this.set(`sky`,e,()=>m0(`#sky`).textContent=e)}lesson(e){let t=e?e.text+(e.n||``)+!!e.done:``;this.set(`ls`,t,()=>{let t=m0(`#lesson`);t.hidden=!e,e&&(t.classList.toggle(`done`,!!e.done),t.innerHTML=`${e.n?`<b>${e.n}</b>`:``}<span>${e.text}</span>${e.skip?`<small>안내 건너뛰기 <kbd>Enter</kbd></small>`:``}`)})}hurt(e){let t=m0(`#flash`);t.style.transition=`none`,t.style.opacity=e?.25:.75,requestAnimationFrame(()=>{t.style.transition=`opacity .45s`,t.style.opacity=0})}number(e,t){let n=document.createElement(`div`);n.className=`num`+(e.heavy?` h`:``)+(e.crit?` crit`:``)+(e.me?` me`:``),n.textContent=e.dmg,m0(`#hud`).append(n),this.nums.push({d:n,x:e.x,y:2.1+(e.y||0),z:e.z,t:0,j:Math.random()*40-20}),this.cam=t,this.nums.length>40&&this.nums.shift().d.remove()}word(e,t,n){let r=document.createElement(`div`);r.className=`num word`,r.textContent=e,m0(`#hud`).append(r),this.nums.push({d:r,x:t.x,y:2.7,z:t.z,t:0,j:0}),this.cam=n}update(e,t){this.set(`cb`,e.p.chain,e=>{let t=m0(`#combo`);t.classList.toggle(`on`,e>2),e>2&&(t.firstChild.textContent=e,t.classList.remove(`pop`),t.offsetWidth,t.classList.add(`pop`),t.dataset.k=e>=40?3:e>=20?2:1)});let n=e.p;this.set(`hp`,n.hp,t=>{let n=`scaleX(${t/e.maxHp})`;m0(`.hp i`).style.transform=n,m0(`.hp b`).style.transform=n}),this.set(`sp`,Math.round(n.spirit),e=>{m0(`.sp i`).style.transform=`scaleX(${e/100})`,m0(`.sp`).classList.toggle(`full`,e>=100),m0(`#callkey`).classList.toggle(`on`,e>=100)}),this.set(`ar`,n.arrows,e=>this.pips.forEach((t,n)=>t.classList.toggle(`x`,n>=e)));let r=e.allies.find(e=>e.d.skill);this.set(`al`,r?Math.ceil(r.cool):-1,e=>{m0(`#skillkey`).hidden=e<0,r&&(m0(`#skillkey span`).textContent=`${r.d.name} ${r.d.skill.say||`내려치기`}${e>0?` ${e}초`:``}`),m0(`#skillkey`).style.opacity=e>0?.5:1});let i=e.alive().filter(e=>!e.d.prop).length+e.queue.length,a=e.task,o=e.camps?.filter(e=>e.must),s=o?.filter(e=>e.taken).length,c=e.stage.mission===`rescue`,l={camps:c?`${e.stage.line||`붙잡힌 의병을 풀어 주세요`} · ${s} / ${o?.length}`:`적 진지에서 화약통을 빼앗으세요 · ${s} / ${o?.length}`,plant:c?`의병과 함께 성문을 미세요`:`성문 앞에 화약을 놓으세요`,fuse:`성문에서 물러서세요`,enter:`부서진 성문으로 들어가세요`};this.set(`wv`,e.goal?e.goal+s:a?a.kind+a.left:e.wave+`/`+i,()=>m0(`#wave`).textContent=e.goal?l[e.goal]:a?`${a.line} · ${a.left} 남음`:e.wave>=0&&!e.over?`공세 ${e.wave+1} / ${e.stage.waves.length} · 남은 적 ${i}`:``);let u=e.enemies.filter(e=>e.d.boss&&e.state!==`dead`);for(let[e,t]of[...m0(`#boss`).children].entries()){let n=u[e];this.set(`bs`+e,n?n.id*1e5+n.hp:-1,e=>{if(t.hidden=e<0,m0(`#boss`).hidden=!u.length,!n)return;t.querySelector(`span`).textContent=n.d.name;let r=`scaleX(${Math.max(0,n.hp/n.maxHp)})`;t.querySelector(`i`).style.transform=r,t.querySelector(`b`).style.transform=r})}this.nums=this.nums.filter(e=>(e.t+=t,e.t>.8?(e.d.remove(),!1):(h0.set(e.x,e.y+e.t*1.1,e.z).project(this.cam),e.d.style.transform=`translate(${(h0.x*.5+.5)*innerWidth+e.j}px,${(-h0.y*.5+.5)*innerHeight}px) translate(-50%,-50%) scale(${1+Math.max(0,.15-e.t)*5})`,e.d.style.opacity=Math.min(1,(.8-e.t)*3),!0)))}},_0={iron:new P({color:`#4a4c50`,roughness:.5,metalness:.7}),wood:new P({color:`#4a3422`,roughness:.85}),gold:new P({color:`#c8953a`,roughness:.35,metalness:.8}),stone:new P({color:`#6c675e`,roughness:.95}),tarp:new P({color:`#7d6a4a`,roughness:.95,side:2})},v0=null;function y0(e){let t=(t,n,r=0,i=0,a=0)=>{let o=new z(t,n);return o.position.set(r,i,a),o.castShadow=o.receiveShadow=!0,e.add(o),o};t(new xn(.055,.085,4.6,10),_0.wood,0,2.3),t(new _t(.12,12,8),_0.gold,0,4.66);let n=t(new xn(.035,.035,1.5,8),_0.wood,.62,4.35);n.rotation.z=Math.PI/2;for(let e=0;e<4;e++)t(new xn(.05,.06,1.3,7),_0.wood,Math.sin(e*1.571)*.42,.5,Math.cos(e*1.571)*.42).rotation.set(-Math.cos(e*1.571)*.7,0,Math.sin(e*1.571)*.7);for(let e=0;e<7;e++)t(new ee(.16+e%3*.05),_0.stone,Math.sin(e*.9)*.38,.09,Math.cos(e*.9)*.38).rotation.set(e,e*2,0);let r={t:{value:0},hit:{value:0}},i=new P({color:`#ffffff`,roughness:.9,side:2});return i.onBeforeCompile=e=>{e.uniforms.uT=r.t,e.uniforms.uHitB=r.hit,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT; varying vec2 vB;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vB = uv; float hang = 1. - uv.y; transformed.z += (sin(uT*2.6 + uv.y*5. + uv.x*2.)*.16 + sin(uT*4.3 + uv.x*6.)*.05)*hang; transformed.x += sin(uT*1.7 + uv.y*3.)*.05*hang;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vB; uniform float uHitB;`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec2 q = (vB - vec2(.5, .62))*vec2(1.25, 2.9); float disc = 1. - smoothstep(.40, .43, length(q)); float edge = step(vB.y, .05) + step(.95, vB.y); diffuseColor.rgb = mix(vec3(.42, .035, .025), vec3(.75, .70, .60), disc); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .34, .10), min(1., edge)); diffuseColor.rgb += uHitB*.5;`)},t(new En(1.25,2.9,10,16),i,.68,2.86),r}function b0(e){let t=new M;t.rotation.x=-.3,e.add(t);let n=(e,n,r,i,a)=>{let o=Math.hypot(r-e,i-n),s=new z(new xn(a*.85,a,o,9),_0.wood);return s.position.set((e+r)/2,(n+i)/2,0),s.rotation.z=-Math.atan2(r-e,i-n),s.castShadow=s.receiveShadow=!0,t.add(s),s};for(let e of[-1,1]){n(e*.62,0,e*.5,5.1,.085);let r=new z(new D(.2,.04,6,12,3.4),_0.iron);r.position.set(e*.5,5.1,-.18),r.rotation.y=Math.PI/2,t.add(r)}for(let e=0;e<10;e++)n(-.66,.42+e*.48,.66,.42+e*.48+(e%3-1)*.03,.045);for(let t=0;t<3;t++){let n=new z(new et(1.5,.16,.5),_0.wood);n.position.set(0,.08+t*.02,.1+t*.34),n.rotation.y=t*.2-.2,n.castShadow=n.receiveShadow=!0,e.add(n)}return null}function x0(e,t){v0||=new af(t);for(let[t,n,r,i]of[[-.42,0,-.3,0],[.42,0,-.28,0],[0,0,.42,0],[-.1,.76,-.02,0],[.75,.32,.35,1.4]]){let a=v0.make();a.position.set(t,n,r),a.rotation.z=i,a.rotation.y=t*5,e.add(a)}for(let[t,n,r]of[[-.95,.3,.5],[.15,-.95,.56]]){let i=new z(new et(r,r*.8,r),_0.wood);i.position.set(t,r*.4,n),i.rotation.y=t,i.castShadow=i.receiveShadow=!0,e.add(i)}let n=new z(new Te(.75,.5,7,1,!0),_0.tarp);return n.position.y=1.62,n.castShadow=!0,e.add(n),null}function S0(e){let t=(t,n,r,i,a,o=0)=>{let s=new z(t,n);return s.position.set(r,i,a),s.rotation.z=o,s.castShadow=s.receiveShadow=!0,e.add(s),s};for(let e=0;e<9;e++)t(new xn(.07,.09,1.7+e%3*.18,7),_0.wood,-1.3+e*.325,.8,.16*Math.sin(e*2.1),Math.sin(e*5)*.08);for(let e=0;e<4;e++){let n=t(new xn(.09,.1,2.9,8),_0.wood,0,.28+e*.36,e%2?.22:-.12);n.rotation.z=Math.PI/2+Math.sin(e*3)*.04}for(let e=0;e<9;e++){let n=t(new xt(.24,.42,4,10),_0.tarp,-1.05+e%5*.52+(e>4?.26:0),.22+(e>4?.4:0),.52);n.rotation.set(Math.PI/2,0,Math.PI/2+Math.sin(e*7)*.2),n.scale.set(1,1,.8)}let n={t:{value:0},hit:{value:0}},r=new z(new lt(1.7,30).rotateX(-Math.PI/2),new P({color:`#33525c`,roughness:.08,metalness:.25,transparent:!0,opacity:.82}));return r.scale.z=.62,r.position.set(0,.1,-1),r.receiveShadow=!0,e.add(r),n}var C0={bronze:new P({color:`#6f6a4c`,roughness:.42,metalness:.75}),red:new P({color:`#7a2a1c`,roughness:.75}),green:new P({color:`#33604e`,roughness:.8}),tile:new P({color:`#3a3f44`,roughness:.85}),pale:new P({color:`#b79a68`,roughness:.8})},w0=(e,t,n)=>(new gt().load(`./tex/timber.jpg`,r=>{r.wrapS=r.wrapT=St,r.repeat.set(t,n),r.colorSpace=Tn,e.map=r,e.bumpMap=r,e.bumpScale=1.2,e.color.multiplyScalar(2.1),e.needsUpdate=!0}),e),T0=null,E0=()=>T0||={post:u0(w0(C0.red.clone(),1,2)),wood:u0(w0(_0.wood.clone(),1,1)),green:u0(C0.green.clone()),tile:u0(Object.assign(C0.tile.clone(),{side:2})),bronze:(()=>{let e=C0.bronze.clone();return e.side=2,e.customProgramCacheKey=()=>`patina`,e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP; float pH(vec3 p){ return fract(sin(dot(p, vec3(41.3, 289.1, 113.7)))*43758.5); } float pN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(mix(pH(i), pH(i + vec3(1, 0, 0)), f.x), mix(pH(i + vec3(0, 1, 0)), pH(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(pH(i + vec3(0, 0, 1)), pH(i + vec3(1, 0, 1)), f.x), mix(pH(i + vec3(0, 1, 1)), pH(i + 1.), f.x), f.y), f.z); } float pat;`).replace(`#include <color_fragment>`,`#include <color_fragment>
pat = smoothstep(.46, .72, pN(vP*vec3(7., 2.6, 7.))*.62 + pN(vP*vec3(26., 9., 26.))*.38); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.10, .20, .155), pat*.8);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .9, pat);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor *= 1. - pat*.75;`)},u0(e)})()};function ev(e,t,n,r,i=.26){let a=[],o=[],s=(e,t,s,c)=>{let l=a.length/3;for(let o=0;o<=28;o++){let l=Math.min(1,Math.ceil(o/2)/14),u=e+(t-e)*l,d=o%2?.028:0;for(let e=0;e<=88;e++){let t=e/88*2-1,o=t*u,f=Math.abs((o/.155%1+1.5)%1-.5)*2,p=Math.max(0,1-f*f*2.6)**.5*.052,m=r*(1-l)**1.45+i*Math.abs(t)**3*l*l+p+d-.014,h=s*l;a.push(...c===0?[o,m,h]:c===1?[-o,m,-h]:c===2?[h+n*1,m,-o]:[-h-n,m,o])}}for(let e=0;e<28;e++)for(let t=0;t<88;t++){let n=l+e*89+t;o.push(n,n+88+1,n+1,n+1,n+88+1,n+88+2)}};s(n,e,t,0),s(n,e,t,1),s(.001,t,e-n,2),s(.001,t,e-n,3);let c=new _n;return c.setAttribute(`position`,new w(a,3)),c.setIndex(o),c.computeVertexNormals(),c}var tv=class{constructor(e,t){let n=this.o=new M,r=(e,t,r=0,i=0,a=0,o=n)=>{let s=new z(e,t);return s.position.set(r,i,a),s.castShadow=s.receiveShadow=!0,o.add(s),s},i=(e,t,n,r=12)=>new xn(e,t,n,r),a=(e,t,n)=>new et(e,t,n);if(this.e=t,this.kick=0,t.kind===`hwacha`){let e=E0();for(let t of[-1,1]){let o=new M;o.position.set(t*.78,.52,.1),o.rotation.y=Math.PI/2,n.add(o),r(new D(.47,.055,8,26),e.wood,0,0,0,o),r(i(.1,.1,.2,10),_0.iron,0,0,0,o).rotation.x=Math.PI/2;for(let t=0;t<6;t++){let n=r(a(.055,.92,.05),e.wood,0,0,0,o);n.rotation.z=t*Math.PI/6}}r(i(.05,.05,1.5),e.wood,0,.52,.1).rotation.z=Math.PI/2;for(let t of[-1,1]){let n=r(a(.09,.1,2.7),e.wood,t*.42,.58,.75);n.rotation.x=.16}r(a(1.1,.08,1),e.wood,0,.68,.1);let t=this.head=new M;t.position.set(0,.82,.05),t.rotation.x=.42,n.add(t),r(a(1.24,.8,.74),e.wood,0,.34,0,t);for(let e of[-.6,.6])r(a(.07,.84,.78),_0.iron,e,.34,0,t);for(let n=1;n<6;n++)r(a(1.16,.022,.05),e.wood,0,.06+n*.115-.057,-.385,t);for(let n=1;n<10;n++)r(a(.018,.72,.05),e.wood,-.52+n*.1155-.058,.34,-.385,t);for(let e of[-.04,.73])r(a(1.32,.06,.8),_0.iron,0,e,0,t);let o=this.arrows=new b(i(.02,.02,.5,6).rotateX(Math.PI/2),C0.pale,60),s=new b(new Te(.034,.11,6).rotateX(-Math.PI/2),_0.iron,60),c=new nn;for(let e=0;e<60;e++){let t=-.52+e%10*.1155,n=.06+(e/10|0)*.115;o.setMatrixAt(e,c.makeTranslation(t,n,-.42)),s.setMatrixAt(e,c.makeTranslation(t,n,-.7))}t.add(o,s),this.tips=s}else{let e=E0(),t=(e,t,r,i=n)=>{let a=new b(e,t,r.length),o=new Se;r.forEach(([e,t,n,r=0,i=0,s=0],c)=>{o.position.set(e,t,n),o.rotation.set(r,i,s),o.updateMatrix(),a.setMatrixAt(c,o.matrix)}),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a)};for(let t of[-1.15,1.15])for(let n of[-.85,.85])r(i(.115,.14,3.2,16),e.post,t,1.78,n),r(i(.21,.27,.22,14),_0.stone,t,.11,n),r(a(.34,.1,.34),e.green,t,3.3,n);for(let t of[-.85,.85])r(a(2.75,.2,.15),e.green,0,3.14,t),r(a(3,.13,.18),e.post,0,3.42,t);for(let t of[-1.15,1.15])r(a(.15,.2,2.1),e.green,t,3.14,0),r(a(.18,.13,2.4),e.post,t,3.42,0);r(a(.24,.28,2),e.wood,0,3.16,0);let o=[];for(let e=0;e<15;e++)for(let t of[-1,1])o.push([-1.75+e*.25,3.47,t*1.13,t*.2,0,0]);t(a(.075,.085,.95),e.post,o),t(a(.08,.09,.03),e.green,o.map(([e,t,n,r])=>[e,t-.095,n+Math.sign(n)*.47,r]));let s=[];for(let e=0;e<11;e++)for(let t of[-1,1])s.push([t*1.45,3.47,-1.25+e*.25,0,0,-t*.2]);t(a(.95,.085,.075),e.post,s),r(ev(2.12,1.8,.62,1),e.tile,0,3.5,0),r(new xt(.085,1.3,4,10),e.tile,0,4.6,0).rotation.z=Math.PI/2,r(a(1.42,.13,.13),e.tile,0,4.51,0);for(let t of[-1,1]){let n=r(new Te(.13,.34,8),e.tile,t*.74,4.7,0);n.rotation.z=t*.35}for(let[t,n]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let i=[];for(let e=0;e<=8;e++){let r=e/8;i.push(new C(t*(.62+1.5*r),3.56+(1-r)**1.45+.26*r*r,n*1.8*r))}r(new k(new F(i),14,.065,8),e.tile)}let c=this.head=new M;c.position.set(0,3,0),n.add(c);let l=[[0,0],[.3,-.02],[.46,-.14],[.52,-.4],[.56,-.9],[.62,-1.35],[.72,-1.66],[.7,-1.74],[.62,-1.72],[.55,-1.4]].map(([e,t])=>new g(e,t));r(new ge(l,48),e.bronze,0,0,0,c);for(let[t,n]of[[-.2,.49],[-.24,.5],[-.62,.545],[-1.24,.608],[-1.3,.618],[-1.58,.69]]){let i=r(new D(n,.017,6,48),e.bronze,0,t,0,c);i.rotation.x=Math.PI/2}r(new D(.13,.042,8,18),e.bronze,0,.08,0,c);let u=[],d=[];for(let e=0;e<4;e++){for(let t=0;t<9;t++){let n=e*1.571+.785+(t%3-1)*.24,r=-.32-(t/3|0)*.115,i=.505-(r+.32)*.1;u.push([Math.sin(n)*i,r,Math.cos(n)*i])}let t=e*1.571;d.push([Math.sin(t)*.585,-1,Math.cos(t)*.585,0,t,0])}t(new _t(.034,8,6),e.bronze,u,c);{let n=new _t(.13,16,8);n.scale(1,1,.28),t(n,e.bronze,d,c)}let f=[];for(let e=0;e<40;e++){let t=e*Math.PI/20;f.push([Math.sin(t)*.652,-1.44,Math.cos(t)*.652,-.28,t,0])}t(a(.045,.2,.02),e.bronze,f,c);let p=this.log=new M;p.position.set(1.5,3.1,0),n.add(p);for(let e of[-.52,.72])r(i(.128,.128,.07,14),_0.iron,e,-1.35,0,p).rotation.z=Math.PI/2;r(i(.12,.12,1.3,14),e.wood,.1,-1.35,0,p).rotation.z=Math.PI/2;for(let e of[-.35,.55])r(i(.018,.018,1.35,6),C0.pale,e,-.68,0,p)}n.position.set(t.x,0,t.z),e.add(n)}fire(){this.kick=1}sync(e){this.kick=Math.max(0,this.kick-e*(this.log?.32:2.2));let t=this.kick,n=performance.now()*.001;if(this.log)this.head.rotation.z=Math.sin(n*5.2)*.13*t,this.log.rotation.z=this.e.t>0?.34*Math.min(1,this.e.t/1.6):-.05*t;else{this.head.position.z=.05+t*t*.28;let e=this.e.left>0&&this.e.rest<1;this.arrows.visible=this.tips.visible=e}}drop(){this.o.removeFromParent()}},nv=class{constructor(e,t){this.o=new M,this.f={flash:0,o:this.o},this.kind=t.kind,this.u=t.kind===`banner`?y0(this.o):t.kind===`climb`?b0(this.o):t.kind===`dam`?S0(this.o):x0(this.o,e),this.o.position.set(t.x,0,t.z),this.o.rotation.y=t.kind===`banner`?-.25:t.kind===`climb`?Math.abs(t.x)>10?-Math.sign(t.x)*Math.PI/2:0:t.x,this.y=this.o.rotation.y,e.add(this.o),this.shake=0}jolt(e,t){this.shake=Math.min(1,this.shake+t),this.dir=e}sync(e,t){this.f.flash=Math.max(0,this.f.flash-t*6),this.shake=Math.max(0,this.shake-t*4),this.u&&(this.u.t.value+=t,this.u.hit.value=this.f.flash);let n=this.dir||0,r=Math.sin(performance.now()*.06)*this.shake*.05;if(e.state===`dead`){if(this.kind===`store`||this.kind===`dam`)this.o.visible=e.t<e.d.blast.fuse,r=Math.sin(e.t*70)*.03;else{let t=Math.min(1,e.t/.75);r=t*t*1.5,this.o.position.y=-Math.max(0,e.t-2.6)*.4}}this.o.rotation.set(0,0,0),this.o.quaternion.setFromAxisAngle(new C(Math.cos(n),0,-Math.sin(n)),r).multiply(new Cn().setFromAxisAngle(new C(0,1,0),this.y))}drop(){this.o.removeFromParent()}},rv=e=>document.querySelector(e),iv=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r},av=class{constructor(e,t,n){this.st=n;{let e=rv(`#man`),t=null;e.onpointerdown=r=>{t=r.clientX,e.setPointerCapture(r.pointerId),n.held=!0},e.onpointermove=e=>{t!==null&&(n.yaw+=(e.clientX-t)*.012,t=e.clientX)},e.onpointerup=e.onpointercancel=()=>{t=null,n.held=!1}}this.c=e,this.done=t,this.on=!1,this.fresh=new Set,rv(`#bagclose`).onclick=()=>this.close(),rv(`#forge`).onclick=()=>{e.forge()&&this.draw()}}open(){this.on||(this.on=!0,this.trying=!1,this.sel=this.best(),rv(`#bag`).hidden=!1,this.draw(),(rv(`#bagbox [aria-pressed=true]`)||rv(`#bagclose`)).focus())}close(){this.on&&(this.on=!1,this.fresh.clear(),rv(`#bag`).hidden=!0,this.done())}best(){let e=this.c.s,t=0,n=-1e9;return e.bag.forEach((r,i)=>{let a=this.fits(r)?cd(r)-cd(e.worn[r.slot]):-1e6;a>n&&(n=a,t=i)}),t}fits(e){return e.slot!==`weapon`||e.hero===this.c.s.hero}tell(e,t){let n=iv(`div`,`thing`);n.style.setProperty(`--r`,Su[e.r].color),t?n.append(this.pic(e)):n.append(this.pic(e,`big`)),n.append(iv(`b`,``,id(e)),iv(`small`,``,`${Cu[e.slot]} · 가치 ${cd(e)}${t?` · 입고 있음`:``}`));for(let t of ad(e))n.append(iv(`span`,``,t));return e.r===3&&n.append(iv(`em`,``,rd(e).says)),!t&&rd(e).way&&n.append(iv(`em`,``,rd(e).way)),!t&&rd(e).about&&n.append(iv(`q`,``,rd(e).about)),n}pic(e,t=``){let n=this.st.icon(e);return n.className=`pic `+t,n.setAttribute(`aria-hidden`,`true`),n}show(e){rv(`#mirror small`).textContent=this.trying?`입어 본 모습 · 끌어서 돌려 보기`:`지금 모습 · 끌어서 돌려 보기`;let t=this.c.s,n=t.bag[this.sel];this.st.dress(t.hero||`sword`,this.trying&&n&&this.fits(n)?{...t.worn,[n.slot]:n}:t.worn),this.st.turn(e,rv(`#man`))}draw(){let e=this.c.s;this.sel=Math.min(this.sel,e.bag.length-1),rv(`#worn`).replaceChildren(...Object.entries(Cu).map(([t,n])=>{let r=e.worn[t];if(r)return this.tell(r,!0);let i=iv(`div`,`thing none`);return i.append(iv(`small`,``,n),iv(`span`,``,`비어 있음`)),i})),rv(`#bagbox`).replaceChildren(...Array.from({length:24},(t,n)=>{let r=e.bag[n],i=iv(`button`);if(!r)return i.disabled=!0,i.setAttribute(`aria-label`,`빈칸`),i;i.style.setProperty(`--r`,Su[r.r].color),i.append(this.pic(r));let a=cd(r)-cd(e.worn[r.slot]);return i.setAttribute(`aria-label`,`${id(r)}, ${ad(r).join(`, `)}`),i.setAttribute(`aria-pressed`,n===this.sel),this.fits(r)?a>0&&i.append(iv(`i`,``,`▲`)):i.classList.add(`no`),this.fresh.has(r)&&i.classList.add(`new`),i.onclick=()=>{this.sel=n,this.trying=!0,this.draw(),rv(`#bagbox`).children[n].focus()},i.ondblclick=()=>this.put(n),i}));let t=e.bag[this.sel],n=rv(`#detail`);if(!t)n.replaceChildren(iv(`p`,``,e.bag.length?``:`짐이 비어 있습니다. 적과 상자가 물건을 남깁니다`));else{let r=ld(e.worn),i=ld({...e.worn,[t.slot]:t}),a=iv(`ul`);for(let[e,t,n,o,s]of[[`공격`,r.power*100,i.power*100,`%`,1],[`체력`,r.hp,i.hp,``,1],[`받는 피해`,r.take*100,i.take*100,`%`,-1],[`급소 확률`,r.crit*100,i.crit*100,`%`,1],[`빠르기`,r.speed*100,i.speed*100,`%`,1],[`쓰러뜨리면 체력`,r.leech,i.leech,``,1],[`기세`,r.spirit*100,i.spirit*100,`%`,1],[`화살비`,r.call*100,i.call*100,`%`,1]]){let r=Math.round(n-t);r&&a.append(iv(`li`,r*s>0?`up`:`down`,`${e} ${r>0?`+`:``}${r}${o}`))}let o=iv(`button`,`main`,this.fits(t)?`입기`:`이 주인공은 못 씁니다`),s=iv(`button`,`side`,`녹이기 · 쇠 ${Su[t.r].iron}`);o.disabled=!this.fits(t),o.onclick=()=>this.put(this.sel),s.onclick=()=>{this.c.melt(this.sel),this.draw(),(n.querySelector(`.side`)||rv(`#bagclose`)).focus()},n.replaceChildren(this.tell(t),iv(`small`,``,e.worn[t.slot]?`지금 입은 것과 바꾸면`:`입으면`),a.children.length?a:iv(`p`,``,`달라지는 것이 없습니다`),o,s)}rv(`#bagcount`).textContent=`짐 ${e.bag.length} / 24`,rv(`#iron`).textContent=`쇠 ${e.iron} / 30`,rv(`#forge`).disabled=e.iron<30}put(e){this.c.wear(e)&&(this.trying=!1,this.draw(),(rv(`#bagbox`).children[Math.max(0,this.sel)]||rv(`#bagclose`)).focus())}note(e,t){this.fresh.add(e);let n=iv(`div`,``,t===`iron`?`짐이 가득 차 녹였다: ${id(e)}`:id(e));for(n.style.color=Su[e.r].color,t===`better`&&n.append(iv(`small`,``,` 더 좋습니다 · I`)),rv(`#feed`).append(n);rv(`#feed`).children.length>4;)rv(`#feed`).firstChild.remove();setTimeout(()=>n.classList.add(`off`),3600),setTimeout(()=>n.remove(),4200)}},ov=(e,t,n)=>new C(e,t,n),sv=(e,t)=>(e.normalize(),t.addScaledVector(e,-t.dot(e)).normalize(),new nn().makeBasis(t,new C().crossVectors(e,t),e)),cv=(e,t)=>sv(ov(...e),ov(...t)),lv={s:sv(ov(-.235,-.9,.03),ov(.8,0,-.6)).invert(),b:sv(ov(.02,1,0),ov(.72,0,-.7)).invert()},uv={s:sv(ov(.66,.75,.12),ov(-.75,.66,.25)),b:sv(ov(.45,.89,.1),ov(.35,-.1,.95))},dv=class{constructor(e,t){this.r=e,this.home=t,this.got=new Map,this.s=new s,this.cam=new bn(-1,1,1,-1,.1,20),this.eye=new tr(24,1,.1,20),this.yaw=.35,this.t=0;let n=new E(`#ffe6c4`,3.4),r=new E(`#8fb4ff`,2.6),i=new E(`#ffb074`,.9);n.position.set(-3,4,5),r.position.set(4,3,-4),i.position.set(3,-1,3),this.s.add(n,r,i,new h(`#b9c6e0`,`#4a3c30`,1.5)),this.floor=new z(new lt(.62,48).rotateX(-Math.PI/2),new Sn({transparent:!0,depthWrite:!1,uniforms:{c:{value:new B}},vertexShader:`varying vec2 u; void main(){ u = uv*2. - 1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform vec3 c; void main(){ float r = length(u); gl_FragColor = vec4(c, .5*pow(max(0., 1. - r), 1.4) + .35*smoothstep(.90, .94, r)*(1. - smoothstep(.95, .985, r))); }`})),this.floor.visible=!1,this.s.add(this.floor)}shoot(e,t,n){let r=this.r,i=r.domElement,a=r.getPixelRatio(),o=Math.min(t.width,i.width),s=Math.min(t.height,i.height),c={v:r.getViewport(new cn),s:r.getScissor(new cn),t:r.getScissorTest(),sh:r.shadowMap.enabled,col:r.getClearColor(new B),a:r.getClearAlpha()};this.s.environment=this.home.environment,this.s.environmentIntensity=this.home.environmentIntensity??1,r.setRenderTarget(null),r.setViewport(0,0,o/a,s/a),r.setScissor(0,0,o/a,s/a),r.setScissorTest(!0),r.setClearColor(n,1),r.clear(),r.render(this.s,e),t.getContext(`2d`).drawImage(i,0,i.height-s,o,s,0,0,t.width,t.height),r.setViewport(c.v),r.setScissor(c.s),r.setScissorTest(c.t),r.setClearColor(c.col,c.a)}icon(e,t=144){let n=[e.slot,e.slot===`weapon`?e.hero:``,e.r===3?`x`:e.b,e.r].join(),r=this.got.get(n);if(!r){r=document.createElement(`canvas`),r.width=r.height=t*2;let{names:i,look:a}=dd(e),o=om(i,a),s=i[0][1]===`_`?i[0][0]:``,c=new M;c.add(o),lv[s]?(o.applyMatrix4(lv[s]),c.applyMatrix4(uv[s])):c.rotation.set(e.slot===`hat`?.3:.08,e.slot===`charm`?0:-.45,0),this.s.add(c),this.floor.visible=!1;let l=this.man?.o;l&&(l.visible=!1),c.updateMatrixWorld(!0);let u=new fn().setFromObject(c,!0),d=u.getCenter(new C),f=u.getSize(new C),p=Math.max(f.x,f.y)*.5*1.1;Object.assign(this.cam,{left:-p,right:p,top:p,bottom:-p}),this.cam.position.set(d.x,d.y,d.z+5),this.cam.lookAt(d),this.cam.updateProjectionMatrix(),this.shoot(this.cam,r,new B(`#17130f`).lerp(new B(Su[e.r].color),[.02,.035,.045,.05][e.r])),c.removeFromParent(),o.traverse(e=>e.material?.dispose()),l&&(l.visible=!0),this.got.set(n,r)}let i=document.createElement(`canvas`);i.width=i.height=t;{let e=i.getContext(`2d`);e.imageSmoothingQuality=`high`,e.drawImage(r,0,0,t,t)}return i}dress(e,t){let n=JSON.stringify([e,t&&Object.values(t).map(e=>e&&[e.slot,e.b,e.r])]);if(n===this.key)return;this.key=n,this.man?.drop();let r=this.man=new ch(`hero`,1,null,tm(e,fd(t)));r.play(e===`bow`?`idle`:`ready`,{fade:0}),r.bones.wr.scale.setScalar(Ep[e]),this.s.add(r.o);let i=Math.max(0,...Object.values(t||{}).map(e=>e?.r||0));this.floor.material.uniforms.c.value.set(Su[i].color).multiplyScalar(.55)}turn(e,t){this.man&&(this.t+=e,this.held||(this.yaw+=e*.35),this.man.at(0,0,this.yaw),this.floor.visible=!0,this.eye.aspect=t.width/t.height,this.eye.position.set(0,1.25,5.1),this.eye.lookAt(0,.98,0),this.eye.updateProjectionMatrix(),this.eye.updateMatrixWorld(),eh(this.eye),this.man.update(e),this.man.hang(e),this.shoot(this.eye,t,new B(`#120f0d`)))}},fv=class{constructor(e,t){this.scene=e,this.names=t,this.L=new Map,this.beam=new xn(.03,.075,1,10,1,!0).translate(0,.5,0),this.sack=new _t(.17,10,8).scale(1.15,.72,1).translate(0,.11,0),this.ring=new En(1.5,1.5).rotateX(-Math.PI/2),this.light=Su.map(e=>new Sn({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{c:{value:new B(e.color).multiplyScalar(1.5)},t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform vec3 c; uniform float t; void main(){ float y = clamp(u.y, 0., 1.), a = pow(1. - y, 1.5)*smoothstep(0., .16, y)*(.55 + .12*sin(t*3. + y*9.)); gl_FragColor = vec4(c, a*.42); }`})),this.glow=Su.map(e=>new Sn({transparent:!0,depthWrite:!1,blending:2,uniforms:{c:{value:new B(e.color)}},vertexShader:`varying vec2 u; void main(){ u = uv*2. - 1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform vec3 c; void main(){ float r = length(u); gl_FragColor = vec4(c, .55*pow(max(0., 1. - r), 2.)); }`})),this.cloth=Su.map(e=>new P({color:new B(`#5c4a36`).lerp(new B(e.color),.28),roughness:.85}))}thing(e){let{names:t,look:n}=dd(e),r=t[0][1]===`_`?t[0][0]:`h`,i=om(t,n),a=new M,o=new M;a.add(i),lv[r]?(i.applyMatrix4(lv[r]),a.applyMatrix4(r===`s`?cv([.62,-.6,.3],[.5,.6,.2]):cv([1,.12,.2],[0,1,0]))):r===`c`&&(a.rotation.x=-.5),a.scale.setScalar({s:1.5,b:1.35,a:1,h:1.45,c:2.3}[r]),o.add(a),o.updateMatrixWorld(!0);let s=new fn().setFromObject(o,!0),c=s.getCenter(new C);return a.position.x-=c.x,a.position.z-=c.z,a.position.y-=s.min.y-(r===`s`?-.12:r===`c`?.25:.02),o.userData.mats=[],i.traverse(e=>e.material&&o.userData.mats.push(e.material)),o}make(e){let t=e.item.r,n=new M,r=this.thing(e.item),i=new z(this.beam,this.light[t]),a=new z(this.ring,this.glow[t]);i.scale.set(1+t*.35,[1,1.9,3.2,5][t],1+t*.35),a.position.y=.06,a.scale.setScalar(.8+t*.35),n.add(r,i,a),n.userData.b=i,n.userData.s=r;let o=document.createElement(`div`);return o.className=`loot`,o.style.color=Su[t].color,o.textContent=id(e.item),this.names.box.append(o),this.scene.add(n),{g:n,d:o}}update(e,t,n){let r=[],i=new Set(e?.loot);for(let e of this.light)e.uniforms.t.value+=t;for(let[e,t]of this.L)i.has(e)||(t.g.removeFromParent(),t.d.remove(),t.g.userData.s.userData.mats.forEach(e=>e.dispose()),this.L.delete(e));for(let e of i){let i=this.L.get(e);i||this.L.set(e,i=this.make(e));let a=Math.min(1,e.t/.4);i.g.position.set(e.x,Math.sin(a*Math.PI)*.9,e.z),i.g.userData.b.visible=a>=1,e.item.slot!==`weapon`&&(i.g.userData.s.rotation.y+=t*.7),i.g.rotation.y=e.x*9,this.names.put(i.d,e.x,.62,e.z,n,0,r)}}},pv=e=>document.querySelector(e),mv={sword:-1.35,bow:1.35},hv=5,gv={sword:[[`slash1`,.3],[`slash2`,.3],[`slash3`,.62],[`ready`,.9],[`spin`,.74],[`ready`,1.5],[`parry`,.42],[`rise`,.56],[`ready`,1.8]],bow:[[`draw`,.72],[`hold`,.5],[`release`,.4],[`draw`,.55],[`release`,.4],[`ready`,1.1],[`leap`,.56],[`ready`,.9],[`draw`,.8],[`hold`,.7],[`release`,.5],[`ready`,1.6]]},_v=class{constructor(e,t){this.scene=e,this.sky=t,this.on=!1}open(e,t){this.close(),this.on=!0,this.go=t,this.f={};for(let e in mv){let t=this.f[e]=new ch(`hero`,1,null,tm(e));t.play(`idle`,{fade:0}),t.mix.update(e===`bow`?1.1:.2),t.at(mv[e],hv,e===`sword`?.22:-.22),this.scene.add(t.o)}pv(`#cards`).replaceChildren(...Object.keys(mv).map(e=>{let t=lu[e],n=document.createElement(`button`),r=(e,t)=>{let r=document.createElement(e);return r.textContent=t,n.append(r),r};n.dataset.k=e,r(`small`,t.title),r(`b`,t.name),r(`span`,t.note);let i=r(`i`,``);for(let[e,n]of Object.entries(t.bars)){let t=document.createElement(`em`),r=document.createElement(`u`);t.textContent=e,r.style.setProperty(`--n`,n),r.setAttribute(`aria-label`,`5 가운데 ${n}`),i.append(t,r)}return n.onclick=()=>this.choose(e),n.onfocus=()=>this.choose(e),n})),this.scene.add(this.sky),pv(`#pick`).hidden=!1,pv(`#pickgo`).onclick=()=>this.done(),this.keys=e=>{e.code===`ArrowLeft`&&this.choose(`sword`,!0),e.code===`ArrowRight`&&this.choose(`bow`,!0)},addEventListener(`keydown`,this.keys),this.sel=null,this.choose(e||`sword`,!0)}choose(e,t){if(this.sel!==e){this.sel&&this.f[this.sel].play(`idle`,{fade:.3}),this.sel=e,this.n=-1,this.t=0;for(let t of pv(`#cards`).children)t.setAttribute(`aria-pressed`,t.dataset.k===e);pv(`#pickgo`).textContent=`${lu[e].name}로 시작`}t&&[...pv(`#cards`).children].find(t=>t.dataset.k===e).focus()}done(){let e=this.sel,t=this.go;this.close(),t(e)}close(){if(this.on){this.on=!1,this.sky.removeFromParent(),pv(`#pick`).hidden=!0,removeEventListener(`keydown`,this.keys);for(let e of Object.values(this.f))e.drop()}}update(e,t){let n=Math.min(1,t.aspect/1.5);t.position.set(0,1.9,hv+6.4/n),t.lookAt(0,.42,hv),eh(t),this.sky.position.copy(t.position),this.sky.material.uniforms.t.value+=e;let r=this.f[this.sel],i=gv[this.sel];if((this.t-=e)<=0){this.n=(this.n+1)%i.length;let[e,t]=i[this.n];this.t=t,r.play(e,{fade:e===`ready`?.25:.07,again:!0})}for(let[t,n]of Object.entries(this.f)){let r=t===this.sel,a=mv[t],o=n.o.position.z+((r?5.45:4.75)-n.o.position.z)*Math.min(1,e*6);n.at(a,o,t===`sword`?.22:-.22),r&&i[this.n]?.[0]===`spin`&&(n.o.rotation.y-=Math.PI*2*(1-Math.max(0,this.t/.74-.15)/.85)**1);let s=r&&[`draw`,`hold`,`release`,`leap`].includes(n.name);n.o.position.y=r&&i[this.n]?.[0]===`leap`?Math.sin(Math.min(1,1-this.t/.56)*Math.PI)*.5:0,n.bones.wr.scale.setScalar(s?.001:Ep[t]),n.update(e),n.hang(e)}}},vv=new C,yv=(e,t,n)=>{let r=e.charCodeAt(e.length-1)-44032;return e+(r>=0&&r<11172&&r%28?t:n)},bv=(e,t)=>e.state!==`dead`&&(e===t||(e.d.boss||e.d.order||e.d.prop)&&e.state!==`watch`),xv=e=>e.d.prop?{banner:4.9,climb:5.2}[e.kind]||2.35:(e.d.boss?2.1*(e.d.scale||1)+.18:e.d.order?2.42:2.3)+(e.mounted?.95:0)+(e.perch||0),Sv=class{constructor(){this.L=new Map,this.msg=document.querySelector(`#msg`),this.box=document.createElement(`div`),this.box.id=`names`,document.querySelector(`#hud`).append(this.box)}tag(e,t,n){let r=this.L.get(e);if(r)return r;if(r=document.createElement(`div`),r.className=n,t.title){let e=document.createElement(`small`);e.textContent=t.title,r.append(e)}return r.append(t.name),this.box.append(r),this.L.set(e,r),r}put(e,t,n,r,i,a=0,o=null){vv.set(t,n,r).project(i);let s=vv.z<1&&Math.abs(vv.x)<1.1&&Math.abs(vv.y)<1.1;if(e.style.visibility=s?`visible`:`hidden`,!s)return;let c=(vv.x*.5+.5)*innerWidth,l=Math.max(a,(-vv.y*.5+.5)*innerHeight);if(o){for(let e=0;e<8;e++){let e=o.find(e=>Math.abs(e.X-c)<74&&Math.abs(e.Y-l)<15);if(!e)break;l=e.Y-16}if(o.push({X:c,Y:l}),c<390&&l>innerHeight-150){e.style.visibility=`hidden`;return}}e.style.transform=`translate(${c.toFixed(1)}px,${l.toFixed(1)}px) translate(-50%,-100%)`}speech(e,t){let n=this.bubble||=(()=>{let e=document.createElement(`div`);return e.className=`say`,this.box.append(e),e})();n.hidden=!e,e&&(n.textContent!==e.text&&(n.textContent=e.text),this.put(n,e.p.x,2.15,e.p.z,t))}update(e,t,n){let r=new Set,i=+this.msg.style.opacity?212:150,a=0;n.updateMatrixWorld();for(let o of e.enemies)bv(o,t)&&(r.add(o),this.put(this.tag(o,o.d,o.d.boss?`lord`:o.d.order||o.d.prop?`cap`:`foe`),o.x,xv(o),o.z,n,o.d.boss?i+40*a++:0));for(let t of e.allies)r.add(t),this.put(this.tag(t,t.d,`friend`),t.x,2.15,t.z,n);for(let[e,t]of this.L)r.has(e)||(t.remove(),this.L.delete(e))}},Cv=[[`jeolla`],[`chungcheong`],[`gyeongsang-west`],[`gyeonggi`,`gangwon`,`hwanghae`,`pyeongan`,`hamgyeong`],[`gyeongsang-east`]],wv={sword:{name:`환도`,max:5,text:e=>`베기 피해 +${e*12}%`},bow:{name:`활`,max:5,text:e=>`활 피해 +${e*14}%, 화살 +${e*2}`},call:{name:`호령`,max:5,text:e=>`호령 피해 +${e*20}%, 기세 +${e*8}%`},body:{name:`체력`,max:5,text:e=>`체력 +${e*15}`}},Tv=(e,t)=>e===`sword`||e===`bow`?{...wv[e],name:t[+(e===`bow`)],text:e===`bow`&&t[1]!==`활`?e=>`${t[1]} 피해 +${e*14}%`:wv[e].text}:wv[e],Ev={jeolla:`군량: 체력 +20, 성마다 의병 하나가 함께 싸웁니다`,chungcheong:`승병: 어느 성에서든 승병이 함께 싸웁니다`,"gyeongsang-west":`당파와 편곤: 동지들의 피해 +50%`,gyeonggi:`화차: 화살비를 부르면 화차가 함께 쏘아 거의 두 배로 쏟아집니다`,gangwon:`산포수`,hwanghae:`화살비 호령`,pyeongan:`대형 화포`,hamgyeong:`기마대`,"gyeongsang-east":`비격진천뢰`},ey=.33,ty=`last-stand-save`,ny=1,ry=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{},iy=e=>Array.isArray(e)&&e.every(e=>Number.isInteger(e)&&e>=0),ay=e=>e&&typeof e==`object`&&[`taken`,`open`,`lit`,`trail`].every(t=>iy(e[t]))&&[`rest`,`friends`,`kills`,`time`,`spirit`,`hp`].every(t=>Number.isFinite(e[t])&&e[t]>=0),oy=class{constructor(e,t=globalThis.localStorage){this.map=e,this.store=t,this.by=Object.fromEntries(e.castles.map(e=>[e.id,e])),this.reset(),this.load()}region(e){return e.region_id||e.region}castles(e){return this.map.castles.filter(t=>this.region(t)===e)}reset(){this.s={v:ny,freed:[],points:0,skills:{sword:0,bow:0,call:0,body:0},best:{},raid:null,found:[],clock:17,hero:null,bag:[],worn:{},iron:0,way:{},past:{}}}play(e){return!this.s.hero&&(this.s.hero=e,this.save(),!0)}isFree(e){return this.s.freed.includes(e)}regionFree(e){return this.castles(e).every(e=>this.isFree(e.id))}tier(e){return Cv.findIndex(t=>t.includes(e))}isOpen(e){if(this.isFree(e))return!0;let t=this.by[e],n=this.region(t),r=this.tier(n);return Cv.slice(0,r).flat().every(e=>this.regionFree(e))?e===this.map.castles[0].id||this.castles(n).findIndex(t=>t.id===e)===0||t.links.some(e=>this.isFree(e)&&this.region(this.by[e])===n):!1}strike(e){let t=this.s.freed.length;if(t<2||t%2||t>=this.map.castles.length)return null;let n=this.s.freed.filter(t=>t!==e);return n[(t/2-1)%n.length]}defend(){return this.s.raid?(this.s.raid=null,this.s.points++,this.save(),1):0}strength(e){return 1+this.s.freed.filter(t=>t!==e).length*ey}win(e,t={}){let n=!this.isFree(e),r=this.region(this.by[e]),i=this.regionFree(r);this.s.clock=g_(this.s.clock);let a=this.s.way[e];a&&(a.land&&(this.s.past[a.land]=[...new Set([...this.s.past[a.land]||[],...a.taken])]),delete this.s.way[e]),n&&(this.s.freed.push(e),this.s.points+=2,this.s.raid=this.strike(e)),t.time&&(!this.s.best[e]||t.time<this.s.best[e])&&(this.s.best[e]=Math.round(t.time));let o=!i&&this.regionFree(r)?r:null;return o&&(this.s.points+=1),this.save(),{first:n,region:o,reward:o?Ev[o]:null,points:n?2+ +!!o:0,done:this.s.freed.length===this.map.castles.length}}mark(e,t){this.by[e]&&(this.s.way[e]=t,this.save())}forget(e){this.s.way[e]&&(delete this.s.way[e],this.save())}road(e,t){return{...this.s.way[e]||{},past:this.isFree(e)?[]:this.s.past[t]||[]}}find(e,t){return!t||this.s.found.includes(e)?0:(this.s.found.push(e),this.s.points+=t,this.save(),t)}learn(e){let t=this.s;return!wv[e]||t.points<1||t.skills[e]>=wv[e].max?!1:(t.points--,t.skills[e]++,this.save(),!0)}take(e){let t=this.s;return t.bag.length>=24?(t.iron+=Su[e.r].iron,this.save(),`iron`):(t.bag.push(e),this.save(),cd(e)>cd(t.worn[e.slot])?`better`:`kept`)}wear(e){let t=this.s,n=t.bag[e];if(!n||n.slot===`weapon`&&n.hero!==t.hero)return!1;let r=t.worn[n.slot];return t.worn[n.slot]=n,r?t.bag[e]=r:t.bag.splice(e,1),this.save(),!0}melt(e){let t=this.s,n=t.bag[e];return n?(t.bag.splice(e,1),t.iron+=Su[n.r].iron,this.save(),Su[n.r].iron):0}forge(){let e=this.s;return e.iron<30?!1:(e.iron-=30,e.points++,this.save(),!0)}cut(e){return!!this.s.raid&&this.s.raid!==e}boon(){let e=e=>this.regionFree(e);return{hp:e(`jeolla`)?20:0,host:[...e(`chungcheong`)?[`monk`]:[],...e(`jeolla`)?[`militia`]:[]],ally:e(`gyeongsang-west`)?1.5:1,carts:e(`gyeonggi`)}}mods(e){let t=this.boon(),n=this.s.skills,r=ld(this.s.worn);return{lv:this.s.freed.length+1,crit:r.crit,speed:r.speed,swift:r.swift,reach:r.reach,draw:r.draw,leech:r.leech,fx:r.fx,take:r.take,melee:(1+n.sword*.12)*r.power,bow:(1+n.bow*.14)*r.power,arrows:n.bow*2-(e&&this.cut(e)?6:0),call:(1+n.call*.2)*r.call,spirit:(1+n.call*.08)*r.spirit,hp:n.body*15+r.hp+t.hp,host:t.host,ally:t.ally,carts:t.carts,foe:e?this.strength(e):1}}save(){try{let e=JSON.stringify(this.s);return this.store.setItem(ty,e),this.saved=this.store.getItem(ty)===e}catch{return this.saved=!1}}load(){try{let e=JSON.parse(this.store?.getItem(ty)||`null`);if(!e||e.v!==ny||!Array.isArray(e.freed))return;this.s={...this.s,hero:[`sword`,`bow`].includes(e.hero)?e.hero:null,bag:Array.isArray(e.bag)?e.bag.filter(pd).slice(0,24):[],worn:Object.fromEntries(Object.entries(e.worn&&typeof e.worn==`object`?e.worn:{}).filter(([e,t])=>pd(t)&&t.slot===e)),iron:Math.max(0,e.iron|0),way:Object.fromEntries(Object.entries(ry(e.way)).filter(([e,t])=>this.by[e]&&ay(t))),past:Object.fromEntries(Object.entries(ry(e.past)).filter(([,e])=>iy(e))),points:Math.max(0,e.points|0),best:e.best||{},clock:Number.isFinite(e.clock)?Math.max(17,e.clock):17,found:Array.isArray(e.found)?[...new Set(e.found.filter(e=>typeof e==`string`))]:[],raid:e.freed.includes(e.raid)&&this.by[e.raid]?e.raid:null,freed:[...new Set(e.freed.filter(e=>this.by[e]))],skills:Object.fromEntries(Object.keys(wv).map(t=>[t,Math.min(wv[t].max,Math.max(0,e.skills?.[t]|0))]))}}catch{}}},sy={jeolla:`#c98a4b`,chungcheong:`#d2a94a`,"gyeongsang-west":`#8f9f52`,gyeonggi:`#a983a8`,gangwon:`#5f9a94`,hwanghae:`#c46f5c`,pyeongan:`#6f9163`,hamgyeong:`#6c84b4`,"gyeongsang-east":`#c4705f`},cy=`http://www.w3.org/2000/svg`,ly=(e,t={},n)=>{let r=document.createElementNS(cy,e);for(let e in t)r.setAttribute(e,t[e]);return n?.append(r),r},uy=e=>document.querySelector(e),dy=class{constructor(e,t){this.c=e,this.go=t;let n=e.map,r=e=>`${(e[0]??e.x)*100},${-(e[1]??e.y)*100}`,i=e=>`M`+e.map(r).join(`L`)+`Z`,a=n.regions.flatMap(e=>e.polygons).flatMap(e=>Array.isArray(e[0][0])?e[0]:e),o=a.map(e=>e[0]*100),s=a.map(e=>-e[1]*100),c=Math.min(...o)-40,l=Math.min(...s)-25,u=this.svg=ly(`svg`,{viewBox:`${c} ${l} ${Math.max(...o)-c+40} ${Math.max(...s)-l+45}`,role:`group`,"aria-label":`팔도 지도`}),d=ly(`g`,{class:`land`},u);this.reg={};for(let e of n.outline){let t=e.points||e.polygon||e.coordinates||e;ly(`path`,{d:(Array.isArray(t[0]?.[0])?t:[t]).map(i).join(``),class:`isle`},d)}for(let e of n.regions){let t=ly(`g`,{class:`region`},d);t.style.setProperty(`--c`,sy[e.id]);for(let n of e.polygons)ly(`path`,{d:(Array.isArray(n[0][0])?n:[n]).map(i).join(``)},t);this.reg[e.id]=t}for(let e of n.rivers||[]){let t=e.points||e.line||e.lines||e.coordinates||e.polylines;if(t)for(let e of Array.isArray(t[0][0])?t:[t])ly(`path`,{d:`M`+e.map(r).join(`L`),class:`river`},u)}let f=new Set;for(let t of n.castles)for(let n of t.links){let r=[t.id,n].sort().join();if(f.has(r))continue;f.add(r);let i=e.by[n];ly(`line`,{x1:t.x*100,y1:-t.y*100,x2:i.x*100,y2:-i.y*100,class:`road`},u)}for(let e of n.regions){let t=e.label,n=ly(`text`,{x:(t.x??t[0])*100,y:-(t.y??t[1])*100,class:`rname`},u);n.textContent=e.name}this.mark={};let p=new Set([`doksan`,`haengju`,`yeonan`,`last-fortress`,`geumsan`,`cheongju`,`pyeongyang`]);for(let e of n.castles){let t=ly(`g`,{class:`castle`,transform:`translate(${e.x*100} ${-e.y*100}) scale(1.75)`,tabindex:0,role:`button`},u);ly(`circle`,{r:11,class:`halo`},t),ly(`path`,{d:`M-6 5V-1H-4V-4H-1.5V-1H1.5V-4H4V-1H6V5Z`,class:`fort`},t);let n=ly(`g`,{class:`flag`},t);ly(`path`,{d:`M0 -4V-15`,class:`pole`},n),ly(`path`,{d:`M0 -15L9 -12L0 -9Z`},n);let r=p.has(e.id),i=ly(`text`,{x:r?-10:10,y:e.id===`hanseong`?-4:4,"text-anchor":r?`end`:`start`},t);i.textContent=e.name,t.onclick=()=>this.pick(e.id),t.onkeydown=t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),this.pick(e.id))},this.mark[e.id]=t}uy(`#mapbox`).append(u)}home(e){if(uy(`#base`).hidden=!e,e){let e=this.c.regionFree(`jeolla`);uy(`#base`).style.backgroundImage=`linear-gradient(#0d0b0a55, #0d0b0a22 40%, #0d0b0add), url(./tex/base-${e?`free`:`ruin`}.jpg)`,uy(`#bnote`).textContent=e?`전라도를 되찾았다. 마을에 사람들이 돌아온다`:`불탄 마을. 전라도를 되찾으면 사람들이 돌아온다`,this.base(),uy(`#tomap`).focus()}}show(e){uy(`#map`).hidden=!1,this.home(!1),this.draw(e);let t=this.c.by[this.c.s.raid]||this.c.map.castles.find(e=>this.c.isOpen(e.id)&&!this.c.isFree(e.id)&&U[e.id])||this.c.by[this.c.s.freed.at(-1)];this.pick(t?.id||this.c.map.castles[0].id)}draw(e){for(let e of this.c.map.regions){let t=this.c.castles(e.id),n=t.filter(e=>this.c.isFree(e.id)).length;this.reg[e.id].style.setProperty(`--k`,n/t.length)}for(let t of this.c.map.castles){let n=this.mark[t.id],r=this.c.isFree(t.id),i=this.c.isOpen(t.id);n.setAttribute(`class`,`castle ${r?`free`:i?`open`:`shut`}${e===t.id?` fresh`:``}${this.c.s.raid===t.id?` raid`:``}`),n.setAttribute(`aria-label`,`${t.name}, ${this.c.s.raid===t.id?`반격을 받는 중`:r?`되찾음`:i?`갈 수 있음`:`아직 갈 수 없음`}`)}uy(`#count`).textContent=`되찾은 성 ${this.c.s.freed.length} / ${this.c.map.castles.length}`;let t=this.c.by[this.c.s.raid];uy(`#alert`).textContent=t?`${t.name}에 적이 반격해 왔습니다. 두고 다른 성을 치면 화살이 6발 줄어듭니다`:``,this.base()}pick(e){this.sel=e;let t=this.c.by[e],n=this.c.isFree(e),r=this.c.isOpen(e),i=this.c.s.raid===e,a=U[i?e+`-raid`:e],o=this.c.map.regions.find(e=>e.id===this.c.region(t));for(let t in this.mark)this.mark[t].classList.toggle(`sel`,t===e);uy(`#cname`).textContent=t.name,uy(`#cregion`).textContent=`${o.name} · ${i?`반격을 받는 중`:n?`되찾은 성`:r?`적이 차지한 성`:`길이 막혀 있음`}`,uy(`.boss`).hidden=i,uy(`#cboss`).textContent=t.boss_name||t.boss,uy(`#cnote`).textContent=a?.note||``;let s=this.c.s.best[e],c=i?null:this.c.s.way[e],l=c&&!c.in&&U[U[e].before];uy(`#cbest`).textContent=c?c.in?`성문을 열었습니다. ${t.name} 안에서 이어집니다`:`${l&&eu(l.land).rests[c.rest]?.name||``}까지 왔습니다. 그곳에서 이어집니다`:s?`가장 빠른 기록 ${Math.floor(s/60)}분 ${s%60}초`:``,uy(`#creward`).textContent=i?`막아 내면 거점 점수 +1`:`지역 해방 보상: ${Ev[o.id]}`;let u=uy(`#go`);u.disabled=!r||!a,u.textContent=r?a?i?`막으러 가기`:this.c.s.way[e]?`이어서 가기`:n?`다시 싸우기`:`출진`:`아직 만드는 중입니다`:`앞의 성을 먼저 되찾으세요`,u.onclick=()=>{uy(`#map`).hidden=!0,this.go(e,i)}}base(){let e=this.c.s,t=lu[e.hero]||lu.sword;uy(`#who`).textContent=`주인공: ${t.name}`,uy(`#tobag`).textContent=`짐 ${e.bag.length}`,uy(`#pts`).textContent=`남은 점수 ${e.points}`,uy(`#tobase`).textContent=e.points?`거점으로 · 쓸 점수 ${e.points}`:`거점으로`,uy(`#skills`).replaceChildren(...Object.keys(wv).map(n=>{let r=Tv(n,t.words.skill),i=e.skills[n],a=document.createElement(`button`),o=document.createElement(`span`),s=document.createElement(`small`);return o.textContent=`${r.name} ${i} / ${r.max}`,s.textContent=i?r.text(i):`다음: ${r.text(1)}`,a.append(o,s),a.disabled=!e.points||i>=r.max,a.onclick=()=>{this.c.learn(n)&&this.base()},a}))}},fy=`varying vec2 vUv; void main(){ vUv = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;Sn.prototype.onBeforeCompile=function(e){if(this.userData.raw||e.fragmentShader.includes(`colorspace_fragment`))return;let t=e.fragmentShader.lastIndexOf(`}`);e.fragmentShader=e.fragmentShader.slice(0,t)+`
gl_FragColor.rgb = pow(max(gl_FragColor.rgb, 0.), vec3(2.2));
}`};var py=(e,t)=>{let n=new Sn({uniforms:e,vertexShader:fy,fragmentShader:t,depthTest:!1,depthWrite:!1,toneMapped:!1});return n.userData.raw=!0,n},my=(e=me)=>new ve(4,4,{type:e,depthBuffer:!1,generateMipmaps:!1}),hy=5,gy=class{constructor(e,t){this.r=e,this.scene=t,this.low=!1,this.w=0,this.t=0,this.on={ao:!0,bloom:!0},this.lamps=null,this.haze=.0011,this.quad=new z(new _n().setAttribute(`position`,new w([-1,-1,0,3,-1,0,-1,3,0],3))),this.quad.frustumCulled=!1,this.stage=new s().add(this.quad),this.eye=new ct,this.shade=my(T),this.soft=my(T),this.glow=Array.from({length:hy},()=>my()),this.near=new nn,this.world=new nn;let n=()=>({value:new g});this.mShade=py({d:{value:null},inv:{value:this.near},px:n(),R:{value:.75},S:{value:1}},`varying vec2 vUv; uniform sampler2D d; uniform mat4 inv; uniform vec2 px; uniform float R, S;
      vec3 at(vec2 u){ vec4 p = inv*vec4(u*2. - 1., texture2D(d, u).r*2. - 1., 1.); return p.xyz/p.w; }
      void main(){ float z = texture2D(d, vUv).r; if (z >= .99999) { gl_FragColor = vec4(1.); return; } vec3 p = at(vUv), a = at(vUv + vec2(px.x*1.5, 0.)) - p, b = p - at(vUv - vec2(px.x*1.5, 0.)), c = at(vUv + vec2(0., px.y*1.5)) - p, e = p - at(vUv - vec2(0., px.y*1.5)); vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(e.z) ? c : e));
      float r = min(S*R/-p.z, .12), sum = 0., t0 = 6.283*fract(52.9829189*fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); vec2 asp = vec2(px.x/px.y, 1.);
      for (int i = 0; i < 12; i++) { float k = (float(i) + .5)/12., t = t0 + float(i)*2.39996; vec3 v = at(vUv + vec2(cos(t), sin(t))*asp*r*sqrt(k)*k) - p; float l = dot(v, v); sum += max(0., dot(v, n) - .045 + p.z*.0008)/(l + .02)*max(0., 1. - l/(R*R))*sqrt(l + .02); }
      float ao = clamp(1. - sum/12.*2.6, 0., 1.); gl_FragColor = vec4(ao, fract(-p.z*.0078125*255.), floor(-p.z*.0078125*255.)/255., 1.); }`),this.mSoft=py({m:{value:this.shade.texture},px:n()},`varying vec2 vUv; uniform sampler2D m; uniform vec2 px; float dz(vec4 c){ return (c.b*255. + c.g)*.5; } void main(){ vec4 c = texture2D(m, vUv); float z = dz(c), s = 0., w = 0.; for (int i = -2; i < 3; i++) for (int j = -2; j < 3; j++) { vec4 q = texture2D(m, vUv + vec2(i, j)*px); float k = exp(-abs(dz(q) - z)*3.)*(1. - .12*length(vec2(i, j))); s += q.r*k; w += k; } gl_FragColor = vec4(s/w, c.g, c.b, 1.); }`),this.mBright=py({m:{value:null},px:n()},`varying vec2 vUv; uniform sampler2D m; uniform vec2 px; vec3 q(vec2 o){ vec3 c = min(texture2D(m, vUv + o*px).rgb, vec3(24.)); float l = max(c.r, max(c.g, c.b)); return c*max(0., l - 1.05)/max(l, .001)/(1. + l*.12); } void main(){ gl_FragColor = vec4((q(vec2(-1, -1)) + q(vec2(1, -1)) + q(vec2(-1, 1)) + q(vec2(1, 1)))*.25, 1.); }`),this.mDown=py({m:{value:null},px:n()},`varying vec2 vUv; uniform sampler2D m; uniform vec2 px; void main(){ vec3 c = texture2D(m, vUv).rgb*4.; c += texture2D(m, vUv - px).rgb + texture2D(m, vUv + px).rgb + texture2D(m, vUv + vec2(px.x, -px.y)).rgb + texture2D(m, vUv + vec2(-px.x, px.y)).rgb; gl_FragColor = vec4(c/8., 1.); }`),this.mUp=py({m:{value:null},px:n(),k:{value:1}},`varying vec2 vUv; uniform sampler2D m; uniform vec2 px; uniform float k; void main(){ vec3 c = vec3(0.); c += texture2D(m, vUv + vec2(-2., 0.)*px).rgb + texture2D(m, vUv + vec2(2., 0.)*px).rgb + texture2D(m, vUv + vec2(0., 2.)*px).rgb + texture2D(m, vUv + vec2(0., -2.)*px).rgb; c += 2.*(texture2D(m, vUv + px).rgb + texture2D(m, vUv - px).rgb + texture2D(m, vUv + vec2(px.x, -px.y)).rgb + texture2D(m, vUv + vec2(-px.x, px.y)).rgb); gl_FragColor = vec4(c/12.*k, 1.); }`),this.mUp.blending=5,this.mUp.blendSrc=this.mUp.blendDst=201,this.mOut=py({m:{value:null},d:{value:null},a:{value:this.soft.texture},g:{value:this.glow[0].texture},px:n(),inv:{value:this.near},wld:{value:this.world},uF:{value:Array.from({length:4},()=>new cn)},uFc:{value:new B(`#ff9a50`)},eye:{value:new C},t:{value:0},uA:{value:1},uB:{value:1},uM:{value:0},uCl:{value:0},fogC:{value:new B}},`float h2(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5); } float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
varying vec2 vUv; uniform sampler2D m, d, a, g; uniform vec2 px; uniform mat4 inv, wld; uniform float t, uA, uB, uM, uCl; uniform vec3 fogC, uFc, eye; uniform vec4 uF[4];
      void main(){ vec3 c = texture2D(m, vUv).rgb; vec3 s = texture2D(m, vUv + vec2(px.x, 0.)).rgb + texture2D(m, vUv - vec2(px.x, 0.)).rgb + texture2D(m, vUv + vec2(0., px.y)).rgb + texture2D(m, vUv - vec2(0., px.y)).rgb; c = max(c + clamp((c - s*.25)*.45, -.12*c - .01, .20*c + .01), 0.);
      float l = max(c.r, max(c.g, c.b)), ao = mix(1., texture2D(a, vUv).r, uA*(1. - smoothstep(1.2, 3., l))); c *= mix(vec3(ao), vec3(1.), (1. - ao)*vec3(.10, .07, .05));
      // clouds go over: broad soft shade on the ground, and warm open patches between
      if (uCl > 0.) { float z = texture2D(d, vUv).r; vec4 q = inv*vec4(vUv*2. - 1., z*2. - 1., 1.); vec3 w = (wld*vec4(q.xyz/q.w, 1.)).xyz; vec2 h = (w.xz + w.y*.6)*.052 + vec2(t*.055, t*.020); float k = n2(h)*.62 + n2(h*2.3 + 5.)*.27 + n2(h*5.1 + 9.)*.11, s_ = smoothstep(.40, .66, k); c *= mix(vec3(1.), mix(vec3(1.16, 1.11, 1.01), vec3(.60, .66, .76), s_), uCl*(1. - smoothstep(1.4, 3., l))); }
      if (uM > 0.) { float z = texture2D(d, vUv).r; vec4 q = inv*vec4(vUv*2. - 1., z*2. - 1., 1.); vec3 w = (wld*vec4(q.xyz/q.w, 1.)).xyz; float k = n2(w.xz*.11 + vec2(t*.05, t*.02))*.6 + n2(w.xz*.31 + vec2(-t*.07, t*.05))*.4; c = mix(c, fogC*1.25, z < .99999 ? smoothstep(.42, .88, k)*exp(-max(0., w.y)*1.1)*.17*uM : 0.); }
      if (uF[0].w + uF[1].w + uF[2].w + uF[3].w > 0.) { float z = texture2D(d, vUv).r; vec4 q = inv*vec4(vUv*2. - 1., z*2. - 1., 1.); vec3 w = (wld*vec4(q.xyz/q.w, 1.)).xyz, v = w - eye; float D = length(v), s_ = 0.; v /= D;
        for (int i = 0; i < 4; i++) if (uF[i].w > 0.) { vec3 o = uF[i].xyz - eye; float b = dot(o, v), h = sqrt(max(dot(o, o) - b*b, .16)); if (h < 7.) s_ += uF[i].w*(atan((D - b)/h) + atan(b/h))/h*pow(1. - h/7., 2.); }
        float hz = .65 + .7*n2(vec2(w.x + w.z*.4, w.y*1.4 + w.z*.5)*.55 + vec2(t*.10, -t*.22)); c += uFc*s_*hz; }
      c += texture2D(g, vUv).rgb*.55*uB; gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb += (h2(gl_FragCoord.xy + fract(t)*61.) - .5)*.016; }`),this.mOut.toneMapped=!0}size(){let e=this.r.getDrawingBufferSize(new g),t=this.low?0:this.r.getPixelRatio()>1.6?2:4;if(e.x===this.w&&e.y===this.h&&t===this.k)return;this.w=e.x,this.h=e.y,this.k=t,this.main?.depthTexture.dispose(),this.main?.dispose(),this.main=new ve(e.x,e.y,{type:me,samples:t,depthTexture:new I(e.x,e.y)});let n=Math.ceil(e.x/2),r=Math.ceil(e.y/2);this.shade.setSize(n,r),this.soft.setSize(n,r),this.glow.forEach((e,t)=>e.setSize(Math.max(2,n>>t),Math.max(2,r>>t))),this.mShade.uniforms.px.value.set(1/n,1/r),this.mSoft.uniforms.px.value.set(1/n,1/r),this.mBright.uniforms.px.value.set(1/e.x,1/e.y),this.mOut.uniforms.px.value.set(1/e.x,1/e.y)}run(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.stage,this.eye)}async warm(e){this.size(),this.r.setRenderTarget(this.main);let t=this.r.compileAsync(this.scene,e);this.r.setRenderTarget(null),await t}draw(e,t=0,n=0){let r=this.r,i=this.mOut.uniforms;this.size(),this.t+=t;let a=r.autoClear,o=r.shadowMap.autoUpdate;r.shadowMap.needsUpdate,r.setRenderTarget(this.main),r.render(this.scene,e),r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!1,this.near.copy(e.projectionMatrixInverse),this.world.copy(e.matrixWorld);let s=this.on.ao&&!this.low;if(s&&(this.mShade.uniforms.d.value=this.main.depthTexture,this.mShade.uniforms.S.value=e.projectionMatrix.elements[5]*.5,this.run(this.mShade,this.shade),this.run(this.mSoft,this.soft)),this.on.bloom){let e=this.glow;this.mBright.uniforms.m.value=this.main.texture,this.run(this.mBright,e[0]);for(let t=1;t<hy;t++)this.mDown.uniforms.m.value=e[t-1].texture,this.mDown.uniforms.px.value.set(1/e[t-1].width,1/e[t-1].height),this.run(this.mDown,e[t]);r.autoClear=!1;for(let t=4;t>0;t--)this.mUp.uniforms.m.value=e[t].texture,this.mUp.uniforms.px.value.set(.5/e[t].width,.5/e[t].height),this.mUp.uniforms.k.value=.72,this.run(this.mUp,e[t-1]);r.autoClear=a}i.m.value=this.main.texture,i.d.value=this.main.depthTexture,i.t.value=this.t,i.uA.value=+!!s,i.uB.value=+!!this.on.bloom,i.uM.value=this.low?0:n,i.uCl.value=this.low?0:this.clouds||0,i.eye.value.setFromMatrixPosition(e.matrixWorld),i.uF.value.forEach((e,t)=>{let n=this.lamps?.[t];n&&n.intensity&&!this.low?e.set(n.position.x,n.position.y,n.position.z,n.intensity*this.haze):e.set(0,0,0,0)}),this.scene.fog&&i.fogC.value.copy(this.scene.fog.color),this.run(this.mOut,null),r.shadowMap.autoUpdate=o}},_y=[`1592년 봄, 왜군이 부산 앞바다를 덮었다`,`스무 날 만에 한성이 무너지고, 임금은 북으로 떠났다`,`성이 하나씩 꺼지고, 봉화도 끊겼다`,`조선에 단 한 고을만 남았다`],vy=`varying vec3 vD; uniform float t, snow; float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
float fbm(vec2 p){ float a = 0., k = .5; for (int i = 0; i < 5; i++) { a += n(p)*k; p = p*2.03 + 7.1; k *= .5; } return a; }
void main(){ vec3 d = normalize(vD); float e = max(d.y, 0.), a = atan(d.x, -d.z); vec3 c = mix(vec3(.105, .098, .118), vec3(.034, .042, .064), smoothstep(.05, .7, e));
  float away = exp(-pow((a - .22)*1.25, 2.)), g = exp(-e*4.2)*(.30 + .95*away)*(.93 + .07*sin(t*1.7)*sin(t*.9 + 1.)); vec3 fire = mix(vec3(.55, .215, .120), vec3(1.25, .62, .235), exp(-e*7.)*away); c += fire*g;
  // smoke rolling over from where the fires are, lit from below
  vec2 q = vec2(a*3.4 - t*.006, e*7.5); float b = fbm(q + vec2(fbm(q*1.3 + t*.010), fbm(q*1.1 + 9.))*1.5), k = smoothstep(.40, .78, b), lit = smoothstep(.30, .62, fbm(q*1.9 + 4.) + .12); c = mix(c, vec3(.030, .027, .034) + fire*g*.62*lit, k*.90);
  c += vec3(.35, .40, .5)*step(.9978, h(floor(vec2(a*260., e*260.))))*(1. - k)*smoothstep(.34, .7, e);
  // hills, one behind the other, the far one dim in the glow
  float h1 = .070 + .055*n(vec2(a*3.1, 2.)) + .018*n(vec2(a*13., 5.)), h2 = .026 + .040*n(vec2(a*4.7 + 3., 8.)) + .010*n(vec2(a*31., 1.)); c = mix(c, vec3(.075, .046, .042) + fire*.16*away, smoothstep(.004, -.004, d.y - h1)); c = mix(c, vec3(.024, .020, .024), smoothstep(.003, -.003, d.y - h2));
  float p = step(.80, h(vec2(floor(a*95.), 3.)))*smoothstep(.0035, .0, length(vec2(fract(a*95.) - .5, (d.y - h2*.55 - .012*h(vec2(floor(a*95.), 8.)))*95.))/95. - .0002); c += vec3(1.5, .55, .14)*p*(.75 + .25*sin(t*7. + a*300.)); gl_FragColor = vec4(c, 1.); }`,yy=class{constructor(e){this.scene=e,this.on=!1,this.t=0,this.men=[],this.sky=new z(new _t(60,32,24),new Sn({side:1,depthWrite:!1,fog:!1,uniforms:{t:{value:0}},vertexShader:`varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:vy.replace(`uniform float t, snow;`,`uniform float t;`)})),this.sky.renderOrder=-9,this.sky.frustumCulled=!1}open(e,t={}){this.close(),this.on=!0,this.scene.add(this.sky);let n=e?[[e,1.35,4.1,Math.PI-.3]]:[[`sword`,.75,4.4,Math.PI-.16],[`bow`,2.15,4,Math.PI+.3]];this.men=n.map(([n,r,i,a],o)=>{let s=new ch(`hero`,1,null,tm(n,e?t:{}));return s.play(n===`sword`?`ready`:`idle`,{fade:0}),s.mix.update(.4+o*1.1),s.at(r,i,a),s.bones.wr.scale.setScalar(Ep[n]),this.scene.add(s.o),s})}close(){if(this.on){this.on=!1,this.sky.removeFromParent();for(let e of this.men)e.drop();this.men=[]}}update(e,t){this.t+=e;let n=t.aspect,r=n<1,i=Math.sin(this.t*.11),a=r?Math.min(1.9,1/n):Math.max(1,1.55/n)**.5;t.fov!==40&&(t.fov=40,t.updateProjectionMatrix()),r?(t.position.set(1.2+i*.35,1.5,4+5.4*a),t.lookAt(1.35+i*.1,1.9,-2)):(t.position.set(-2.5+i*.45,1.05+Math.sin(this.t*.07)*.12,4.2+6.2*a),t.lookAt(-1+i*.12,2.95,-6)),this.sky.position.copy(t.position),this.sky.material.uniforms.t.value=this.t,eh(t);for(let t of this.men)t.update(e),t.hang(e)}},J=e=>document.querySelector(e),by=new URLSearchParams(location.search),xy=J(`#c`),Sy=new fl({canvas:xy,antialias:!1,powerPreference:`high-performance`});Sy.shadowMap.enabled=!0,Sy.shadowMap.type=1,V.tonemapping_pars_fragment=V.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 CustomToneMapping( vec3 color ) { vec3 c = ACESFilmicToneMapping(color); float l = dot(c, vec3(.299, .587, .114)); c = mix(vec3(l), c, 1.02); c += mix(vec3(-.010, .002, .020), vec3(.022, .009, -.020), smoothstep(.05, .75, l)); c = clamp(c, 0., 1.); return mix(c, c*c*(3. - 2.*c), .36); }`),Sy.toneMapping=5,Sy.toneMappingExposure=1.42;var Cy=new s,wy=new gy(Sy,Cy),Ty=new tr(35,1,.5,90),Ey=new vg(`./`),Y=new g0,e2=new t_,t2=new a_(e2),n2=e2.calm,r2=1,i2=!1;Ey.loud(e2.volume/10);function a2(){if(Sy.setPixelRatio(r2),Sy.setSize(innerWidth,innerHeight,!1),Ty.aspect=innerWidth/innerHeight,Ty.updateProjectionMatrix(),X)for(let e of[X.glow,X.mist])e.m.uniforms.H.value=innerHeight*r2}var X,Z,o2,s2=new Map,c2=new Map,l2=new Map,u2=!1,d2=1,f2=new C(0,.6,3),p2=new C,m2=new it,h2=new Ee(new C(0,1,0),-.9),g2=new Ee(new C(0,1,0),0),_2={x:0,z:0,body:p2},v2=new C,y2=new lf,b2=new ff(e=>s3(e),e=>Z.bar(e)),x2=new g(0,-.2),S2=new Set,C2={r:!1},w2={roll:!1,call:!1,skill:!1,guard:!1,trick:!1};addEventListener(`keydown`,e=>{if(b4?.on)(e.code===`Escape`||e.code===`KeyI`)&&(e.preventDefault(),b4.close());else{if(e.code===`KeyI`&&!e.repeat&&!f3?.on)return x4();if(e.code===`Escape`&&!e.repeat&&(i2||u2))return e.preventDefault(),w4(!i2);!i2&&u2&&(e.code===`Enter`&&Z&&!e.repeat&&t2.skip(Z),(e.code===`Tab`||e.code===`Space`)&&e.preventDefault(),e.repeat||(S2.add(e.code),e.code===`Tab`&&b2.toggle(),e.code===`Space`&&(w2.roll=!0),e.code===`KeyF`&&(w2.guard=!0),e.code===`KeyQ`&&(w2.call=!0),(e.code===`Digit1`||e.code===`KeyE`)&&(w2.skill=!0)))}}),addEventListener(`keyup`,e=>S2.delete(e.code)),addEventListener(`blur`,()=>{S2.clear(),y2.reset(),T2.rest(),C2.r=!1,u2&&!v3&&!Z.over&&!b4?.on&&w4(!0)}),xy.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`?T2.on||E2():T2.on||(x2.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),e.button===0&&u2&&!i2&&!v3&&(e4(),y2.press(Z,_2),y2.to&&m4.click(y2.to)),e.button===2&&(C2.r=!0,w2.trick=!0,y2.held||y2.stop()),e.button===1&&(e.preventDefault(),w2.guard=!0))}),addEventListener(`pointerup`,e=>{e.button===0&&y2.release(),e.button===2&&(C2.r=!1)}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`pointermove`,e=>T2.on||x2.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2));var T2=new Cg(y2,w2,{map:()=>b2.toggle(),bag:()=>x4(),pause:()=>w4(!0)});function E2(){T2.use(),t2.touch=!0,J(`#lesson`).onclick=()=>Z&&t2.skip(Z),$&&e2.quality===`auto`&&E4(!0),b2.size(!1)}function e4(){m2.setFromCamera(x2,Ty),m2.ray.intersectPlane(h2,p2),m2.ray.intersectPlane(g2,v2)&&(_2.x=v2.x,_2.z=v2.z)}function t4(e){if(T2.on){let t=T2.input(Z,e,Ed());return p2.set(Z.p.x,0,Z.p.z),t}e4();let t=y2.update(Z,_2,e,S2.has(`ShiftLeft`)||S2.has(`ShiftRight`)),n={...Ed(),...t},r=Math.atan2(p2.x-Z.p.x,p2.z-Z.p.z);t.slash||(n.aim=r),n.bow=C2.r||!!t.bow,n.roll=w2.roll,n.call=w2.call,n.skill=w2.skill,n.guard=w2.guard,n.trick=w2.trick,C2.r&&!y2.held&&(n.mx=n.mz=0),n.roll&&(n.mx=Math.sin(r),n.mz=Math.cos(r),y2.held||y2.stop());for(let e in w2)w2[e]=!1;return n}var n4=[],r4=[],i4=[];function a4(e){if(!i4.length)return;let t=Z.p;i4.sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z));for(let t of i4.splice(0,e))Z.enemies.includes(t)&&s2.set(t.id,t.d.prop?new nv(Cy,t):new dh(Cy,t))}function o4(e){if(e.type===`swing`&&!e.now){r4.push({t:Math.max(0,e.atk.hit-.075),go:()=>{let t=Z.p;t.state===`slash`&&t.atk===e.atk&&o4({...e,x:t.x,z:t.z,dir:t.dir,now:!0})}});return}Ey.play(e);let t=n2?.25:1;switch(e.type){case`spawn`:i4.push(e.e);break;case`swing`:if(e.atk.clip===`kick`){X.kick(e);break}if(e.atk.through){X.streak(e,e.atk.step+1.6);break}e.atk.clip===`slash3`&&X.cleave(e),e.atk.slam||X.swing({...e,k:1.02*(1+Z.mods.reach/3)}),e.atk.spin&&X.dust(e.x,e.z,14,1.4),e.atk.heavy&&X.dust(e.x,e.z,5,.9);break;case`eswing`:if(e.atk.clip===`thrust`&&!e.atk.spin){X.jab({...e,y:e.e.d.boss?1.08:.9},e.atk.range);break}X.swing({...e,foe:!0,n:e.atk.clip===`slash2`?1:e.atk.clip===`slash3`?2:0,y:e.e.d.boss?1.25:1,atk:e.atk.clip===`thrust`?{range:e.atk.range,arc:.16}:e.atk}),(e.atk.wave||e.atk.spin)&&(X.shake=.35*t,X.dust(e.x,e.z,16,1.8));break;case`hit`:X.hit(e);{let t=s2.get(e.e.id);t&&(t.f.flash=e.heavy?1:.75,t.jolt(e.dir,e.heavy?1:.55))}X.shake=Math.max(X.shake,(e.heavy?.17:.05)*t),Y.number(e,Ty);break;case`kill`:X.kill(e),e.last&&!Z.land&&(d2=.28);break;case`drop`:setTimeout(()=>X.dust(e.x,e.z,8,1.1),540);break;case`block`:X.block(e);break;case`gale`:X.gale(e),X.shake=Math.max(X.shake,(e.full?.16:.06)*t);break;case`blow`:X.blow(e);break;case`mend`:Y.word(`체력 +${e.n}`,e,Ty);for(let t=0;t<14;t++)X.glow.add(e.x+Math.random()-.5,Math.random()*1.2,e.z+Math.random()-.5,0,1.8,0,new B(.5,2.2,.8),.8,.7,.16,.03);break;case`tossed`:X.pot(e);break;case`burst`:X.burst(e),n2&&(X.shake=.08);break;case`broken`:X.splinter(e),Y.word(`방패가 부서졌다`,e,Ty);break;case`order`:X.order(e),Y.word(`돌격 명령`,e,Ty);break;case`lost`:Y.word(`적의 기세가 꺾였다`,e,Ty),X.dust(e.x,e.z,14,1.6);break;case`rage`:X.rage(e),n2&&(X.shake=.1),Y.say(`${e.e.d.name}의 기세가 바뀌었다`,e.text);break;case`word`:Y.word(e.text,e,Ty);break;case`parry`:X.parry(e),n2&&(X.shake=.05);break;case`brink`:X.brink(e),J(`#slowveil`).style.opacity=n2?.4:1;break;case`leap`:X.dust(e.x,e.z,10,1.2);break;case`crash`:X.crash(e);break;case`scuff`:X.dust(e.x,e.z,1,.7);break;case`boom`:X.boom(e),n2&&(X.shake=.12);break;case`roll`:X.dust(e.x,e.z,9,1);break;case`full`:X.glow.add(e.x+Math.sin(Z.p.dir)*.8,1.45,e.z+Math.cos(Z.p.dir)*.8,0,0,0,new B(2,2.4,3),.7,.18,.25,.8);break;case`aim`:{let t=e.e.d.shoot,n=X.aimLine(e.e.x,e.e.z,e.e.dir,t.range,t.aim,t.fan);c2.set(e.e.id,n);break}case`aswing`:e.atk.clip===`thrust`?X.jab({...e,y:.95},e.atk.range,`#e6f0d0`):X.swing(e);break;case`skill`:X.dust(e.x,e.z,8,1);break;case`slam`:X.slam(e),n2&&(X.shake=.06);break;case`warn`:if(e.e.d.boss){let t=e.atk;if(t.fan)for(let n of t.fan)n&&X.sector(e.e.x,e.e.z,e.e.dir+n,11,.09,t.windup);c2.set(e.e.id,X.sector(e.e.x,e.e.z,e.e.dir,t.wave?11:t.rush?t.lunge+t.range:t.range+t.lunge*.8,t.wave?.09:t.rush?.2:Math.min(t.arc,3.2),t.windup))}else s2.get(e.e.id)&&X.glow.add(e.e.x,1.9,e.e.z,0,.4,0,e.atk.firm?new B(3.4,2.4,.5):new B(3,.9,.3),.9,e.atk.firm?.5:.3,e.atk.firm?.8:.5,.1),e.atk.clip===`sweep`&&c2.set(e.e.id,X.sector(e.e.x,e.e.z,e.e.dir,e.atk.range,e.atk.arc,e.atk.windup));break;case`shot`:X.shot(e),X.shake=Math.max(X.shake,.08*t);break;case`ouch`:if(e.burn){X.flame(e.x,.6,e.z),Y.number({...e,me:!0},Ty);break}X.sparks(e.x,1.2,e.z,e.dir,8),X.shake=.3*t,Y.hurt(n2),Y.number({...e,me:!0},Ty);break;case`call`:J(`#dark`).style.opacity=n2?.2:.5;break;case`muster`:for(let e of n4)e.drop();n4=e.engines.map(e=>new tv(Cy,e));break;case`engine`:n4.find(t=>t.e.x===e.x&&t.e.z===e.z)?.fire(),e.kind===`bell`&&(X.toll(e),Y.word(e.left?`종이 울린다`:`세 번째 종`,e,Ty)),n2&&(X.shake=.06);break;case`rain`:J(`#dark`).style.opacity=0,e.cart?X.hwacha(e):X.signal(Z.p),X.rain(e);break;case`volley`:X.volley(e);break;case`stick`:X.stick(e.x,e.z,.06,e.dir,1);break;case`crack`:X.crack(e);break;case`wave`:Y.say(e.boss?(e=>`${e[0].title} ${e[1]?yv(e[0].name,`과`,`와`)+` `:``}${yv(e.at(-1).name,`이`,`가`)} 나타났다`)(e.lords.map(e=>uu[e])):Z.task?Z.task.say:[`첫 번째`,`두 번째`,`세 번째`,`네 번째`][e.n-1]+` 공세`,e.boss?uu[e.lords[0]].hint||`큰 기술 뒤의 빈틈을 노리세요`:Z.task?.sub||``);break;case`taken`:if(X.taken(e),e.beacon){c4(e),Y.say(`봉화가 올랐다`,e.left?`의병이 달려왔습니다. 봉수대가 ${e.left}곳 더 있습니다`:`모인 의병과 함께 성으로 가세요`);break}$.parts[`pile`+e.n].visible=!1,e.captive?Y.say(`의병이 합류했다`,e.left?`갇힌 의병이 ${e.left}곳 더 있습니다`:`끝까지 함께 싸웁니다`):e.left&&Y.say(`화약통을 빼앗았다`,`진지가 한 곳 더 남았습니다`);break;case`ambush`:Y.say(`매복이다`),X.shake=.12*t;break;case`chest`:{$.kit.open(e.n),X.taken(e);let t=Q.find(`${Z.stage.land}-${e.n}`,e.point);Y.say(t?`숨은 상자를 찾았다`:`상자를 열었다`,t?`거점 점수 +${t}`:`체력과 화살, 기세가 찼습니다`);break}case`rest`:{let t=$.fires.find(t=>t.rest===e.n);t&&(t.off=!1),Y.say(e.name,e.first?`모닥불을 피웠다. 체력과 화살이 찼습니다`:`여기서 다시 시작합니다`);break}case`razed`:X.splinter(e),X.taken(e),X.shake=Math.max(X.shake,.22*t);break;case`unhorsed`:Y.word(`떨어뜨렸다`,e.e,Ty);break;case`taskdone`:Y.say(e.text,`적의 기세가 꺾였습니다`),X.shake=.2*t;break;case`fusing`:X.sector(e.x,e.z,0,e.r,3.2,e.t);break;case`salvo`:X.salvo(e);break;case`volleyed`:X.volleyed(e),X.shake=Math.max(X.shake,.18*t);break;case`loot`:e.item.r>1&&(X.taken(e),X.shake=Math.max(X.shake,.08*t));break;case`got`:b4.note(e.item,Q.take(e.item)),J(`#newbag`).textContent=b4.fresh.size;break;case`risen`:X.slam({x:e.x,z:e.z,r:4}),Y.word(`다시 일어섰다`,e,Ty);break;case`travel`:Y.place(e.name),X.dust(e.x,e.z,10,1.2);break;case`area`:t2.hold||Y.place(e.name);break;case`joined`:h4.push(new uh(Cy,e.a)),e.met&&Y.say(`${yv(e.a.d.full||e.a.d.name,`이`,`가`)} 합류했다`,`여럿이 몰려들면 1 을 눌러 부탁하세요`);break;case`stop`:Y.say(...e.text);break;case`ready`:c2.set(e.e.id,X.lane(e.e.x,e.e.z,e.e.dir,e.len,e.w,e.t));break;case`charge`:X.dust(e.x,e.z,14,1.8);break;case`hoof`:X.hoof(e);break;case`thrown`:X.thrown(e),n2&&(X.shake=.1),e.e.d.boss&&Y.say(`말에서 떨어졌다`,`지금 몰아치세요`);break;case`mount`:Y.say(`말을 불렀다`);break;case`more`:X.dust(e.x,e.z,16,1.6);break;case`goal`:U[i6].mission===`rescue`?Y.say(`성문을 밀어 열어라`,`의병과 함께 빛나는 원 안에 서세요`):Y.say(`성문 앞에 화약을 놓아라`,`빛나는 원 안에 잠시 서 있으면 됩니다`);break;case`help`:Y.say(`적이 몰려온다`,Z.P.words.wall);break;case`fuse`:X.sector(e.x,e.z+.4,0,e.r,3.2,e.t),Y.say(`물러서라`);break;case`gate`:for(let e of[`doorL`,`doorR`,`keg`])$.parts[e].visible=!1;X.blast(e),n2&&(X.shake=.15),e.ram||$.fires.push({x:e.x-1.5,z:e.z-.6,y:.25},{x:e.x+1.4,z:e.z-.9,y:.3}),d2=.4,y4={x:e.x,z:e.z+5,t:2.1},setTimeout(()=>Z.goal===`enter`&&Y.say(`성문이 부서졌다`,`안으로 들어가세요`),1500);break;case`next`:p4(!0),J(`#dark`).style.opacity=1,v4={hp:Z.p.hp,spirit:Z.p.spirit,kills:Z.p.kills,time:Z.time+Z.before,friends:Z.allies.filter(e=>e.kind===`militia`).map(e=>e.kind)},i6=e.to,setTimeout(s4,450);break;case`win`:$.free?.(),r3(),Y.say(g4===`last-fortress`||U[i6].raid?`성을 지켜 냈다`:`성을 되찾았다`,Q.saved?`여기까지 저장했습니다`:`저장하지 못했습니다. 창을 닫으면 진행이 사라집니다`),setTimeout(a3,3e3);break;case`lose`:Y.say(`쓰러졌다`),setTimeout(l3,2200)}}async function s4(){f3?.close(),b3.close();let e=i6;e6(e);try{await f6(),await $.dress?.(e)}catch{return e6(null),t3(`싸움터를 불러오지 못했다`,`연결을 확인하고 다시 눌러 주세요`,``,`다시 불러오기`,s4,!0)}if(e!==i6)return;Sy.compileAsync&&(J(`#dark`).style.opacity=1,f2.set(U[e].startX||0,.6,U[e].start),Ty.position.set(f2.x,14,f2.z+15.5),Ty.lookAt(f2),await wy.warm(Ty),wy.draw(Ty)),U[e].next&&$.load(U[e].next).catch(()=>{}),U[e].before||(v4=null),y2.reset(),r4=[],i4=[];for(let e of n4)e.drop();n4=[],X.clear(),y4=null;for(let e of s2.values())e.drop();s2.clear(),yp(i6);for(let e of l2.values())e.removeFromParent();l2.clear(),c2.clear();let t=U[e].land&&U[g4]?.before===e?Q.road(g4,U[e].land):null;(Z=new tf(i6,+(by.get(`seed`)||Date.now()%1e6),C4(),v4,t)).back&&d4(),(m3||=new Th(Cy)).settle(Z,i6),t2.begin(Z,i6===`last-fortress`&&!Q.isFree(i6)&&!v3),Y.begin(Z.maxArrows),J(`#holdkey`).textContent=Z.P.words.hold,J(`#two`).textContent=`${Z.P.words.two}: ${Z.P.words.twoNote}`,b2.begin(Z,t?.trail),J(`#hud`).classList.toggle(`land`,!!Z.land),J(`#tabkey`).hidden=!Z.land,J(`#keys`).classList.toggle(`few`,Q.s.freed.length>1),J(`#map`).hidden=J(`#result`).hidden=!0,f2.set(Z.p.x,.6,Z.p.z),h4.forEach(e=>e.drop()),h4=Z.allies.map(e=>new uh(Cy,e)),o2&&o2.drop(),S4(),u2=!0,d2=1,J(`#menu`).hidden=!0,J(`#hud`).hidden=!1,J(`#dark`).style.opacity=0,e6(null),Ey.start(),window.GAME.sim=Z,Z.back?Y.say(Z.rest.name,`여기서 이어서 갑니다`):Z.land?Y.say(`${U[U[e].next].name}을 되찾으러 간다`,U[e].tip):U[e].before&&Y.say(`${U[e].name} 안마당`,`남은 적과 적장을 쓰러뜨리세요`)}var c4=e=>$.fires.push({x:e.x,z:e.z+.3,y:3.1}),l4={t:0,hour:12,cold:0,fire:99,water:99};function u4(e){if((l4.t-=e)<=0){l4.t=.25;let e=Z.p,t=u3??Q?.s.clock??17,n=p_(t);l4.hour=m_(t),l4.cold=n.now===2?1-n.k*.6:n.next===2?n.k:0,l4.fire=Math.min(99,...$.fires.filter(e=>!e.off).map(t=>Math.hypot(t.x-e.x,t.z-e.z))),l4.water=Z.land?Math.min(...iu(Z.land).map(t=>vl(e.x,e.z,t.line)-t.half)):99}Ey.land(e,l4)}function d4(){for(let e of Z.camps)e.taken&&!e.away&&$.parts[`pile`+e.n]&&(e.beacon?c4(e):$.parts[`pile`+e.n].visible=!1);for(let e of Z.chests)e.open&&$.kit.open(e.n);for(let e of $.fires)e.rest!==void 0&&Z.rests[e.rest].lit&&(e.off=!1)}var f4=new Set([`rest`,`taken`,`clear`,`chest`,`joined`]);function p4(e){U[g4]?.before===i6&&Z.land&&Q.mark(g4,{...Z.note(),trail:[...b2.trail],...e?{in:!0,hp:Z.p.hp}:{}})}var m4,h4=[],g4=`last-fortress`,Q,_4,v4=null,y4=null,b4=null;function x4(){!b4||b4.on||i2&&u2||!u2&&J(`#map`).hidden||(i2=u2,y2.reset(),S2.clear(),C2.r=!1,b4.open())}function S4(){let e=Q.s.worn||{};o2=new lh(Cy,Z.P.id,fd(e)),Ey.dress(e.armor&&rd(e.armor).m,e.weapon&&rd(e.weapon).feel?.swift)}var C4=()=>({...e2.mods(Q.mods(Q.by[g4]?g4:null)),hero:Q.s.hero||`sword`});function w4(e){if(!(e&&(i2||!u2&&J(`#menu`).hidden))){i2=e,J(`#pause`).hidden=!e,J(`#pt`).textContent=u2?`멈춤`:`설정`,J(`#pgo`).textContent=u2?`계속하기`:`닫기`,J(`#pmore`).hidden=!u2,J(`#pmap`).hidden=!Q?.s.freed.length,Ey.hush(e&&u2),e?(T4(),J(`#pgo`).focus()):u2||J(`#opt`).focus(),S2.clear(),C2.r=!1,y2.reset();for(let e in w2)w2[e]=!1}}function T4(){let e=(e,t,n)=>J(e).replaceChildren(...Object.entries(t).map(([t,r])=>{let i=document.createElement(`button`);return i.textContent=r.name,i.setAttribute(`aria-pressed`,e2[n]===t),i.onclick=()=>{e2.set(n,t),n===`quality`&&E4(),T4(),[...J(e).children].find(e=>e.getAttribute(`aria-pressed`)===`true`).focus()},i}));e(`#level`,wg,`level`),e(`#quality`,Tg,`quality`),J(`#lnote`).textContent=wg[e2.level].note+(u2?`. 다음 싸움부터 바뀝니다`:``),J(`#vol`).value=e2.volume,J(`#calm`).checked=n2}function E4(e=e2.quality===`low`){let t=Tg[e?`low`:`high`];r2=Math.min(devicePixelRatio,T2.on?e?1.15:1.7:t.ratio),X.few=e,wy.low=e,$.lamps&&($.lamps[0].castShadow=!e);let n=$.sun.shadow;n.mapSize.x!==t.shadow&&(n.mapSize.set(t.shadow,t.shadow),n.map?.dispose(),n.map=null),Sy.shadowMap.autoUpdate=!e,a2()}function e3(){u2=!1,J(`#hud`).hidden=!0,J(`#result`).hidden=!0,d2=1}function t3(e,t,n,r,i,a){u2=!1,J(`#hud`).hidden=!0,J(`#rt`).textContent=e,J(`#rs`).textContent=t,J(`#rp`).textContent=n,J(`#rgo`).textContent=r,J(`#rgo`).onclick=i,J(`#rmap`).hidden=!a,J(`#result`).hidden=!1,J(`#rgo`).focus()}var n3=null;function r3(){let e=Q.s.clock;n3=U[i6].raid?{n:Q.defend()}:Q.win(g4,{time:Z.time+Z.before}),U[i6].raid&&!n3.n&&Q.save(),n3.clock=Q.s.clock,Q.s.clock=e}var i3={"last-fortress":[`geumsan`,`산성 밖으로 나가기`],cheongju:[`chungju`,`충주로 걸어가기`],jinju:[`seongju`,`성주로 걸어가기`],doksan:[`haengju`,`한강으로 걸어가기`],haengju:[`hanseong`,`한성으로 걸어가기`]};function a3(){if(Z.over!==`win`||!n3)return;if(Q.s.clock=n3.clock,U[i6].raid){let e=n3.n;return t3(`반격을 막아 냈다`,`쓰러뜨린 적 ${Z.p.kills}명`,e?`거점 점수 +${e}`:``,`지도로`,()=>{e3(),_4.show()})}let e=Q.by[g4],t=n3,n=t.region&&Q.map.regions.find(e=>e.id===t.region);t3(t.done?`조선을 되찾았다`:g4===`last-fortress`?`${e.name}을 지켜 냈다`:`${e.name}을 되찾았다`,`쓰러뜨린 적 ${Z.p.kills}명 · ${Math.floor((Z.time+Z.before)/60)}분 ${Math.floor((Z.time+Z.before)%60)}초`,[t.points?`거점 점수 +${t.points}`:``,n?`${n.name} 해방: ${t.reward}`:``].filter(Boolean).join(` · `),...i3[g4]&&t.first?[i3[g4][1],()=>{g4=i3[g4][0],i6=U[g4].before,v4=null,s4()},!0]:[`지도로`,()=>{e3(),_4.show(t.first?g4:null)}])}var o3=!1;function s3(e){if(o3||!u2||i2)return;let t=Z.bar(e);if(t)return Y.say(`갈 수 없다`,t);o3=!0;let n=Z;b2.size(!1),y2.reset(),J(`#dark`).style.opacity=1,setTimeout(()=>{if(o3=!1,J(`#dark`).style.opacity=0,Z!==n||!u2)return;let t=Z.travel(e);if(t)return Y.say(`갈 수 없다`,t);o2.drop(),S4(),h4.forEach(e=>e.drop()),h4=Z.allies.map(e=>new uh(Cy,e)),f2.set(Z.p.x,.6,Z.p.z)},260)}function c3(){J(`#result`).hidden=!0,J(`#hud`).hidden=!1,y2.reset(),Z.revive(),i4=[];for(let e of s2.values())e.drop();s2.clear();for(let e of Z.enemies)s2.set(e.id,new dh(Cy,e));o2.drop(),S4(),f2.set(Z.p.x,.6,Z.p.z),u2=!0,d2=1}function l3(){if(Z.over===`lose`){if(Z.land)return t3(`쓰러졌다`,`쓰러뜨린 적 ${Z.p.kills}명 · 빼앗은 진지와 연 상자는 그대로입니다`,``,`${Z.rest.name}에서 일어나기`,c3,!0);t3(`쓰러졌다`,`쓰러뜨린 적 ${Z.p.kills}명 · ${Z.goal?`성 밖`:`${Z.wave+1}번째 공세`}`,`구르기 직후 베면 돌진 베기가 나갑니다`,`다시 싸우기`,s4,!0)}}var u3=by.has(`hour`)||by.has(`season`)?(by.get(`season`)||0)*24*2+24+ +(by.get(`hour`)||10):null,d3=0,f3=null;async function p3(e){e3(),J(`#menu`).hidden=J(`#map`).hidden=!0,J(`#dark`).style.opacity=1;try{await $.dress?.(`last-fortress`)}catch{}for(let e of s2.values())e.drop();s2.clear(),i4=[];for(let e of l2.values())e.removeFromParent();l2.clear(),c2.clear(),X.clear(),h4.forEach(e=>e.drop()),h4=[];for(let e of n4)e.drop();n4=[],o2?.drop(),o2=null,m3?.drop(),Z=null,J(`#dark`).style.opacity=0,(f3||=new _v(Cy,b3.sky)).open(Q.s.hero,t=>{Q.play(t),e()})}var m3=null,h3=null,g3=1/120,_3=0,v3=null;function y3(e){let t=e;if(d2+=(1-d2)*Math.min(1,t*1.6),e*=d2<.97?d2:1,b4?.on&&b4.show(t),i2){wy.draw(Ty);return}if(b3.on&&J(`#menu`).hidden&&b3.close(),b3.on){wy.clouds=0,b3.update(t,Ty),f2.set(0,.6,0),l0.value.set(0,1,6);for(let e of $.fires||[])if(!e.off)for(let n=t*60;n>0;n--)Math.random()<n&&X.blaze(e.x,e.y??1.3,e.z);X.update(t);let e=$.sun.userData.from||[-9,17,5];$.sun.position.set(e[0],e[1],2+e[2]),$.sun.target.position.set(0,0,2),$.time?.(u3??x3()),$.update(t,f2,innerHeight*r2);for(let e of $.lamps||[])e.intensity*=.5;wy.draw(Ty,t,.3);return}if(Ty.fov!==35&&(Ty.fov=35,Ty.updateProjectionMatrix()),f3?.on){wy.clouds=0,f3.update(t,Ty),f2.set(0,.6,4),l0.value.set(0,1,6);for(let e of $.fires||[])if(!e.off)for(let n=t*60;n>0;n--)Math.random()<n&&X.blaze(e.x,e.y??1.3,e.z);X.update(t);let e=$.sun.userData.from||[-9,17,5];$.sun.position.set(e[0],e[1],4+e[2]),$.sun.target.position.set(0,0,4),$.update(t,f2,innerHeight*r2);for(let e of $.lamps||[])e.intensity*=.5;wy.draw(Ty,t,.35+.65*v_.value);return}if(u2){let n=v3?{...Ed(),...v3(Z)}:t4(t);for(_3=Math.min(_3+e,.1);_3>=g3;){if(Z.step(g3,n),_3-=g3,n=v3?{...Ed(),...v3(Z)}:{...n,slash:!1,roll:!1,call:!1,skill:!1,guard:!1,trick:!1},!(Z.freeze>0)){for(let e of r4)e.t-=g3;let e=r4.filter(e=>e.t<=0);if(e.length){r4=r4.filter(e=>e.t>0);for(let t of e)t.go()}}let e=Z.events.splice(0);t2.update(Z,e,g3);for(let t of e)o4(t);e.some(e=>f4.has(e.type))&&p4()}Y.lesson(T2.on&&t2.show?{...t2.show,text:Sg(t2.show.text)}:t2.show)}if(u2&&!Z.over&&(Q.s.clock+=t*o_,(d3+=t)>30&&(d3=0,Q.save())),$.time?.(u3??Q?.s.clock??17),Y.sky(h_(u3??Q?.s.clock??17)),Z){a4(2),eh(Ty);let n=Z.freeze>0?e*.06:e;o2.sync(Z.p,n),Z.allies.forEach((e,t)=>h4[t]?.sync(e,n));let r=new Set;for(let e of Z.enemies){r.add(e.id),s2.get(e.id)?.sync(e,Z.slow>0?n*.22:n);let t=c2.get(e.id);if(t){if(e.state===`aim`||e.state===`attack`||e.state===`ready`)t.position.x=e.x,t.position.z=e.z,t.rotation.y=e.dir;else{let n=X.live.find(e=>e.o===t);n&&(n.stop=!0),c2.delete(e.id)}}}for(let[e,t]of s2)r.has(e)||(t.drop(),s2.delete(e));let i=new Set;for(let e of Z.arrows){i.add(e.id);let t=l2.get(e.id);t||(t=new z(X.arrowGeo,X.arrowMat),Cy.add(t),l2.set(e.id,t));let n=1.25+e.rise*Math.min(1,e.gone/e.far);t.position.set(e.x,n,e.z),t.rotation.set(-Math.atan2(e.rise,e.far),e.dir,0,`YXZ`);let r=e.pierce?new B(1.6,2,2.8):new B(.9,.85,.7);for(let t=0;t<(e.pierce?3:1);t++)X.glow.add(e.x-Math.sin(e.dir)*t*.14,n,e.z-Math.cos(e.dir)*t*.14,0,0,0,r,e.pierce?.5:.25,.16,e.pierce?.16:.08,.02)}for(let[e,t]of l2)i.has(e)||(t.removeFromParent(),l2.delete(e));o2.alert=Z.enemies.some(e=>e.state!==`dead`&&e.state!==`watch`&&!e.perch&&Math.hypot(e.x-Z.p.x,e.z-Z.p.z)<9),o2.foot&&Ey.step(Z.p.moving>.6),o2.foot&&X.dust(Z.p.x-Math.sin(Z.p.dir)*.2,Z.p.z-Math.cos(Z.p.dir)*.2,2,.6),s6.update(Z,X,e);for(let t of n4)t.sync(e);for(let t of Z.zones)t.kind===`fire`&&X.burning(t,e);for(let t of Z.enemies)t.fired>0&&t.state!==`dead`&&Math.random()<e*9&&X.glow.add(t.x+Math.random()*.5-.25,.4+Math.random()*1.3,t.z+Math.random()*.5-.25,0,1.4,0,new B(3,1.5,.3),.9,.5,.12,.02);if(Z.slow>0||(J(`#slowveil`).style.opacity=0),Z.p.state===`roll`&&(Z.p.brink===Z.p.rolls||Math.random()<.3)&&X.ghost(Z.p.x,Z.p.z),Y.update(Z,t),Ey.ear.x=Z.p.x,Ey.ear.z=Z.p.z,u2&&u4(t),u2&&Ey.music(Z.enemies.some(e=>e.d.boss&&e.state!==`dead`)?1:Z.enemies.some(e=>e.state!==`dead`&&(!Z.land||e.state!==`watch`))?.4:0),b2.update(Z,t),Z.goal){if($.parts.keg.visible=Z.set_>0&&!Z.gateOpen&&Z.stage.mission!==`rescue`,Z.goal===`plant`&&Z.stage.mission===`rescue`){let e=Math.min(1,Z.set_/gu.set);for(let t of[`doorL`,`doorR`])$.parts[t].position.z=Z.stage.gate.z+(e?Math.sin(performance.now()*.05)*.05*e:0)}Z.goal===`fuse`&&X.fizz(Z.stage.gate.x,1.45,Z.stage.door+.2)}m4.update(Z,t,gu.near,gu.set),m4.lords(Z);{let n=u2&&!v3&&!i2?T2.on?T2.foe:y2.foe||y2.over(Z,_2):null;m4.point(n,t),c6.update(Z,e,n),h3=n,xy.style.cursor=n?`crosshair`:`default`}if(y4&&(y4.t-=t)>0){let e=Math.min(1,t*6);f2.x+=(y4.x-f2.x)*e,f2.z+=(y4.z-f2.z)*e}l0.value.set(Z.p.x,1,Z.p.z);let a=Z.land?Z.stage.size[0]-8:10,o=Z.p,s=u2&&!v3?.16:0;y4?.t>0||(f2.x+=(xd(o.x+(p2.x-o.x)*s,-a,a)-f2.x)*Math.min(1,t*5),f2.z+=(o.z-(Z.goal&&Math.abs(o.x-Z.stage.gate.x)<14&&o.z>Z.stage.door-1?xd((Z.stage.door+14.3-o.z)*.45,0,3):0)+(p2.z-o.z)*s-f2.z)*Math.min(1,t*5))}for(let e of $.fires||[])!e.small&&!e.off&&Math.abs(e.z-f2.z)<24&&Math.abs(e.x-f2.x)<22&&Math.random()<t*26&&X.flame(e.x,e.y??1.3,e.z);X.mark(u2?Z?.p:null,v_.value,t),X.update(Z?.freeze>0?e*.25:e);let n=X.shake,r=performance.now()*.05,i=(Z?.land?1.16:1)*(Ty.aspect<1.3?Math.min(1.5,(1.3/Ty.aspect)**.5):1);Ty.position.set(f2.x+Math.sin(r*1.3)*n,12.2*i+Math.sin(r*1.7)*n,f2.z+13.4*i+Math.sin(r)*n*.5),Ty.lookAt(f2.x+Math.sin(r*1.3)*n*.7,.8,f2.z-1.5),Z&&(l6.update(Z,h3,Ty),l6.speech(u2&&m3?.talk,Ty)),u6.update(u2?Z:null,e,Ty);let a=$.sun.userData.from||[-9,17,5];if($.sun.position.set(f2.x+a[0],a[1],f2.z+a[2]),$.sun.target.position.set(f2.x,0,f2.z),$.update(t,f2,innerHeight*r2),m3&&Z&&m3.update(t,Z),$.tread&&Z){wy.lamps=$.lamps,wy.clouds=$.day?.()??0;let e=[...Z.enemies.filter(e=>e.state!==`dead`),...Z.allies||[]].filter(e=>Math.hypot(e.x-Z.p.x,e.z-Z.p.z)<13).slice(0,9);$.tread([Z.p,...e].map(e=>({x:e.x,z:e.z,r:.75})))}wy.draw(Ty,t,.35+.65*v_.value)}var b3=new yy(Cy),x3=()=>Math.floor((Q?.s.clock??17)/24)*24+19.4,S3=(e,t)=>{J(e).style.transform=`scaleX(${Math.min(1,t).toFixed(3)})`},C3=!1,w3=function(e,t){let n=0,r=0,i=()=>{e.textContent=_y[n],e.classList.remove(`in`),e.offsetWidth,e.classList.add(`in`)},a=()=>{if(t())n=_y.length-1;else if(n<_y.length-2)n++;else{r=setTimeout(a,400);return}i(),n<_y.length-1&&(r=setTimeout(a,3800))};return i(),r=setTimeout(a,3400),()=>{clearTimeout(r),n=_y.length-1,i()}}(J(`#tale`),()=>C3),T3=setInterval(()=>{if(Sf.menu&&!C3)return w3(),clearInterval(T3);let e=bf(gf),t=bf(vf);S3(`#load i`,C3?t:e),J(`#load span`).textContent=C3?t<1?`적과 동지를 불러오는 중 ${Math.floor(t*100)}%`:`싸울 채비를 하는 중`:e<1?`고을을 불러오는 중 ${Math.floor(e*100)}%`:`고을을 세우는 중`},120),E3=0;function e6(e){if(clearInterval(E3),J(`#veil`).classList.toggle(`on`,!!e),!e)return;let t=U[e],n=Q?.by[g4],r=[...vf,...yf(e)];J(`#vname`).textContent=t.name,J(`#vregion`).textContent=n&&(n.region_name||Q.map.regions.find(e=>e.id===Q.region(n))?.name)||``,J(`#vtip`).textContent=t.tip||t6[Math.random()*t6.length|0];let i=()=>{let e=bf(r);S3(`#veil i`,e),J(`#vload`).textContent=e<1?`불러오는 중 ${Math.floor(e*100)}%`:`싸움터를 펼치는 중`};i(),E3=setInterval(i,120)}var t6=[`쳐내기나 아슬아슬한 구르기 바로 뒤에 베면 되받아 베기가 나갑니다`,`노란 빛이 번쩍인 공격은 끊을 수 없습니다. 구르거나 쳐내세요`,`적장은 큰 기술을 쓴 뒤에 빈틈을 보입니다`,`밀어찬 적은 다른 적과 부딪혀 함께 쓰러집니다`,`불을 피운 곳은 지도에서 눌러 바로 갈 수 있습니다`,`성을 되찾으면 바로 저장됩니다`],n6=()=>{try{return!!(e=>e?.hero||e?.freed?.length)(JSON.parse(localStorage.getItem(`last-stand-save`)))}catch{return!1}},$,r6=`./`;window.GAME={ready:!1,frame:y3,begin:s4,go:e=>(i6=e,v4=null,s4()),setBot:e=>v3=e,fps:0,renderer:Sy,scene:Cy,cam:Ty,pic:wy,Figure:ch,EnemyView:dh,loadHorse:ip,lookOf:Tp,stand:yp,sound:Ey,world:()=>$,guide:()=>m4,folk:()=>m3,draw:e=>wy.draw(e,0,.35+.65*v_.value)};var i6=by.get(`stage`)||`last-fortress`;i6!==`yard`&&(g4=i6.replace(/-(out|raid)$/,``));var a6=fetch(`${r6}data/map.json`).then(e=>e.json()),o6=Promise.all([ah([`hero`],r6),async function(e){let t=await Promise.all([`gear`,`kit`].map(t=>wf(new mn().setMeshoptDecoder(Tf),`${e}models/${t}.glb`)));for(let e of t)e.scene.updateMatrixWorld(!0);for(let e of t.flatMap(e=>[...e.scene.children])){let t=[];e.traverse(e=>{if(!e.isMesh)return;let n=e.geometry.clone().applyMatrix4(e.matrixWorld),r=e.material.name.replace(/^g_/,``).replace(/\.\d+$/,``),[i,a,o]=sp[r]||sp.wood,s=cp.indexOf(r),c=n.attributes.position.count,l=new Float32Array(c*3),u=new Float32Array(c*4),d=new B(typeof i==`string`?i:`#ffffff`);for(let e=0;e<c;e++)l.set([d.r,d.g,d.b],e*3),u.set([typeof i==`number`?i:0,a,o,s],e*4);let f=new _n;f.setAttribute(`position`,new vt(Float32Array.from({length:c*3},(e,t)=>n.attributes.position.getComponent(t/3|0,t%3)),3)),f.setAttribute(`normal`,new vt(Float32Array.from({length:c*3},(e,t)=>n.attributes.normal.getComponent(t/3|0,t%3)),3)),f.setAttribute(`color`,new vt(l,3)),f.setAttribute(`kind`,new vt(u,4)),f.setIndex(n.index),t.push(f)}),t.length&&(lp[e.name]=wt(t))}}(r6)]);$=await(i6===`yard`?p0:async function(e,t,n){let r=await p0(e,t,n,!1),{GLTFLoader:i}=await o0(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-JWEO8sRH.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1]),import.meta.url),a=new gt,o=new i().setMeshoptDecoder(Tf),s={},c={};await Promise.all([`granite`,`timber`,`limewash`,`weather`,`thatch`].flatMap(e=>[e,e+`_p`]).map(async e=>{let t=s[e]=await a.loadAsync(`${n}tex/${e}.jpg`);t.wrapS=t.wrapT=St,e.endsWith(`_p`)||(t.colorSpace=Tn),t.anisotropy=8}));{let n=document.createElement(`canvas`);n.width=256,n.height=128;let r=n.getContext(`2d`),i=r.createLinearGradient(0,0,0,128);for(let[e,t]of[[0,`#8d99a8`],[.3,`#a9b0b6`],[.47,`#d8d2c6`],[.52,`#6b6256`],[1,`#2a2520`]])i.addColorStop(e,t);r.fillStyle=i,r.fillRect(0,0,256,128),r.filter=`blur(6px)`;for(let e=0;e<46;e++){let t=e*2.4;r.fillStyle=e%3?`rgba(60,64,72,.30)`:`rgba(255,248,232,.55)`,r.beginPath(),r.ellipse(e*61.8%256,8+e*17.3%48,16+9*Math.sin(t),4+2*Math.cos(t),0,0,7),r.fill()}r.fillStyle=`rgba(255,240,210,1)`,r.beginPath(),r.arc(64,34,7,0,7),r.fill();let a=new rn(n);a.mapping=303,a.colorSpace=Tn;let o=new si(t);e.environment=o.fromEquirectangular(a).texture,o.dispose(),a.dispose()}let l=[],u={},d=e=>{if(u[e])return u[e];let[t,n,r,i,...a]=c0[e]||c0.wood,o=u[e]=new P({color:i,roughness:e===`iron`?.5:.88,metalness:e===`iron`?.6:0,side:[`banner`,`ours`,`cloth`,`needle`,`leaf`,`grass`].includes(e)?2:0});return t&&(o.userData.map=s[t],o.userData.bump=s[t+`_p`],s0(o,n,r,...a)),o.userData.moss={stone:.8,rock:1,rooftile:.7,thatch:.55}[e]||0,[`banner`,`ours`,`hole`].includes(e)||u0(o),e===`banner`&&l.push(o),e===`ours`&&o.color.set(`#2a4a7c`),o},f=new M,p=new P({color:`#d6c6a4`,roughness:.88});p.userData.map=s.timber,p.userData.bump=s.timber_p,s0(p,.8,1.8),e.add(f);let m=[0,1,2,3].map(()=>{let t=new ce(`#ff9d55`,26,11,1.9);return e.add(t),t}),h=new ce(`#dfe4ff`,0,8.5,1.5);e.add(h);{let e=m[0],t=e.shadow;e.castShadow=!0,t.mapSize.set(1024,1024),t.camera.near=1.1,t.autoUpdate=!1,t.camera.far=11,t.bias=-.004,t.normalBias=.04,t.radius=3}let g=new S_(e,r.sun,r.sky),_=0,v=null,y=17,b=()=>a1(o,n,u0,g),x=t=>{let i=U[t].scene||U[t].land;return U[t].land?c[i]||=Promise.all([d1(o,n,d),b(),v1(o,n,d)]).then(([t,n,a])=>{let o=f1(eu(i),{...t,...n},r.ripple,u0);return l1(E1(eu(i)),a,o.o),o.o.visible=!1,o.land=eu(i),o.mask=h1(o.land),e.add(o.o),o}).catch(e=>{throw delete c[i],e}):c[i]||=Promise.all([wf(o,`${n}models/${i}.glb`),fetch(`${n}models/${i}.json`).then(e=>e.json()),b(),v1(o,n,d)]).then(([t,n,r,a])=>{let o=t.scene,s={};o.rotation.y=Math.PI,o.position.z=-12,o.visible=!1,o.traverse(e=>{/^(door|pile|keg)/.test(e.name)&&(s[e.name]||=e),e.isMesh&&(e.material=d(e.material.name),e.castShadow=e.receiveShadow=!0)}),o.visible=!0;let c=new M;c.visible=!1,c.add(o),l1(n.nature||[],r,c);{let e=T1(i,n.solids);l1(e.plants,r,c),l1(e.litter,a,c)}let l=p1({size:[17,12],thick:i===`fortress`?1.6:3.4,roads:i===`in-mountain`?[]:[[[0,-14],[0,14]]],waters:[],paddies:[],clear:[],burn:[],solids:n.solids,height:()=>0},c,u0);e.add(c);for(let e in U)U[e].scene===i&&(U[e].solids=n.solids);return{o:c,info:n,parts:s,update:e=>{l.value+=e}}}).catch(e=>{throw delete c[i],e})},S=(e,t)=>U[e].raid?.45:e===`last-fortress`?.6:e===`haengju-out`?.55+.45*Math.min(1,Math.max(0,(24-t)/30)):e===`hanseong-out`?.6+.4*Math.min(1,Math.max(0,(-30-t)/24)):e===`chungju-out`||e===`seongju-out`?.55+.45*Math.min(1,Math.max(0,(30-t)/30)):e===`jeolla`?.5+.5*Math.min(1,Math.max(0,(56-t)/26)):1,C=null,w={...r,fires:[],lamps:m,load:x,tread(e){w_.value.forEach((t,n)=>e[n]?t.set(e[n].x,e[n].z,e[n].r):t.set(0,0,0))},free:()=>{C=null,g.want=0,l.forEach(e=>e.color.set(`#2a4a7c`))},async dress(e){let t=U[e],n=await x(e);v&&(v.o.visible=!1),v=n,n.o.visible=!0;let i=w.parts={...n.parts};for(let e in i)i[e].visible=e!==`keg`;t.land&&d0(i,t,n.land),l.forEach(n=>n.color.set(e===`last-fortress`||t.raid?`#2a4a7c`:`#6e1c14`)),C=e,g.snap=!0,r.wreck(S(e,0)),r.field(n.info.ground),r.wide(n.mask),n.reset?.(),w.kit=n,w.fires=n.info.fires.map(e=>e.rest===void 0?{...e}:{...e,off:e.rest!==(t.rest||0)}),m.forEach((e,t)=>{let n=[...w.fires].sort((e,t)=>e.z-t.z)[t];e.position.set(n.x,(n.y??1.3)+(n.small?1.5:.6),n.z)}),f.clear();for(let[e,n]of t.cover||[])for(let[t,r,i,a,o]of[[-.36,.34,0,.68,.1],[.36,.34,.06,.68,-.15],[0,1,.02,.64,.3]]){let s=new z(new et(a,a,a),p);s.position.set(e+t,r,n+i),s.rotation.y=o,s.castShadow=s.receiveShadow=!0,f.add(s)}},time(e){y=e},day:()=>g.day||0,update(t,n,i=800){_+=t,C_.value=_,w.kit?.update?.(t),C&&(g.want=S(C,n?.z??60)),g.set(y,n||{x:0,z:0},t,i),h.position.set(l0.value.x+.5,3.4,l0.value.z+1.5),h.intensity=13*Math.min(1,Math.max(0,(2.35-r.sun.intensity)/.9));let a=g.fire,o=n?w.fires.filter(e=>!e.off).sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z)):w.fires;if(o[0]&&n){let e=m.findIndex(e=>e.position.x===o[0].x&&e.position.z===o[0].z);if(e>0){let t=m[0],n=m[e],r=t.position.clone(),i=t.userData.k;t.position.copy(n.position),t.userData.k=n.userData.k,n.position.copy(r),n.userData.k=i}}m[0].shadow.needsUpdate=w.odd=!w.odd,r.tick(_,(w.air||=new B).copy(e.fog.color).lerp(r.sky.color,.35)),m.forEach((e,n)=>{let r=o[n];r?(e.position.x===r.x&&e.position.z===r.z||o.slice(0,4).some(t=>t.x===e.position.x&&t.z===e.position.z)||m.some(e=>e.position.x===r.x&&e.position.z===r.z)||(e.position.set(r.x,(r.y??1.3)+(r.small?1.5:.6),r.z),e.userData.k=0),e.userData.k=Math.min(1,(e.userData.k??1)+t*2),e.intensity=(a+Math.sin(_*11+n*2)*4+Math.sin(_*23+n)*3)*e.userData.k*(o.find(t=>t.x===e.position.x&&t.z===e.position.z)?.small?.42:1)):e.intensity=0})}};return w})(Cy,Sy,r6),await Promise.all([$.dress?.(i6),o6]),X=new dg(Cy),m4=new nf(Cy);var s6=new af(Cy),c6=new sf(Cy),l6=new Sv,u6=new fv(Cy,l6);a2(),addEventListener(`resize`,a2),window.GAME.fx=X,Q=new oy(await a6);var d6=null,f6=()=>d6||=p6().catch(e=>{throw d6=null,e});async function p6(){await Promise.all([ah(_f,r6),ip(r6)]);let e=new Set(Cy.children),t=new dg(Cy),n=[`hero`,`yari`,`sam`,`gun`,`monk`,`militia`,`hunter`,`woman`,`boss`].map((e,t)=>{let n=new ch(e,1,null,Tp(e,t+3));return n.play(n.info.idle?`idle`:`rest`),n.mix.update(.1),n.at(t-2.5,3,0),Cy.add(n.o),n});{t.pot({x0:0,z0:0,x:1,z:1,r:2,fly:1}),t.splinter({x:0,z:0,dir:0}),t.gale({x:0,z:0,dir:0,len:3,s:9,w:1,full:!0}),t.ring(0,.1,0,2,1,`#ffffff`),t.cracks(0,0,0,1,!0),t.cracks(1,0,0,1,!1);for(let e of[`shield`,`bomb`,`captain`]){let t=new ch(e===`captain`?`sam`:`yari`,1,null,Tp(e,7));t.play(`idle`),t.mix.update(.1),t.at(n.length-4,1,0),Cy.add(t.o),n.push(t)}n.push(new op(Cy,1.16));for(let e of[`hwacha`,`bell`])n.push(new tv(Cy,{kind:e,x:5,z:-2,t:0,left:1,rest:0}));for(let e of[...t.lights,t.lamp])e.removeFromParent();let e={x:0,z:0,dir:0,y:1,r:3,n:0,e:{x:0,z:0,d:{},id:0},atk:{range:2,arc:1,clip:`slash1`,step:1}};for(let n of[()=>t.swing(e),()=>t.jab(e,3),()=>t.streak(e,3),()=>t.sector(0,0,0,3,1,1),()=>t.lane(0,0,0,5,1,1),()=>t.aimLine(0,0,0,9,1),()=>t.kill(e),()=>t.parry(e),()=>t.stick(0,0,.1,0,1),()=>t.cleave(e),()=>t.slam(e)])n();for(let e of t.wait.splice(0))e.fn();for(let e of[u6.glow[0],u6.light[0],u6.cloth[0]])Cy.add(new z(u6.ring,e))}let r=new dm(Cy),i=new tr(35,Ty.aspect,.5,90),a=Cy.children.filter(t=>!e.has(t));i.position.set(0,12,16),i.lookAt(0,.8,3),i.updateMatrixWorld();let o=wy.warm(i);for(let e of a)e.removeFromParent();await o;for(let e of a)Cy.add(e);wy.draw(i);for(let e of a)e.removeFromParent();window.GAME.kept=[n,r,t]}(by.has(`touch`)||matchMedia(`(pointer: coarse)`).matches&&!matchMedia(`(any-pointer: fine)`).matches)&&E2(),E4(T2.on&&e2.quality===`auto`?!0:void 0),J(`#calm`).onchange=e=>{n2=e.target.checked,e2.set(`calm`,n2)},J(`#vol`).oninput=e=>{e2.set(`volume`,+e.target.value),Ey.loud(e2.volume/10)},J(`#pgo`).onclick=()=>w4(!1),J(`#opt`).onclick=()=>w4(!0),J(`#pagain`).onclick=()=>{w4(!1),U[i6].land&&Q.forget(g4),s4()},J(`#pmap`).onclick=()=>{w4(!1),e3(),_4.show()},J(`#tobase`).onclick=()=>_4.home(!0),J(`#tomap`).onclick=()=>{_4.home(!1),_4.draw()},_4=new dy(Q,(e,t)=>{g4=e;let n=!t&&Q.s.way[e];i6=t?e+`-raid`:n?.in?e:U[e].before||e,v4=n?.in?{hp:n.hp,spirit:n.spirit,kills:n.kills,time:n.time,friends:Array(Math.min(3,n.friends)).fill(`militia`)}:null,s4()}),J(`#rmap`).onclick=()=>{e3(),_4.show()},J(`#wipe`).onclick=()=>{confirm(`저장된 진행을 모두 지우고 인물부터 새로 고를까요?`)&&(Q.reset(),Q.save(),m6())},J(`#start`).onclick=()=>{Ey.start(),T2.on&&document.documentElement.requestFullscreen?.().catch(()=>{}),J(`#menu`).hidden=!0;let e=()=>Q.s.freed.length?_4.show():s4();Q.s.hero?e():p3(e)};var m6=()=>p3(()=>{g4=i6=`last-fortress`,v4=null,s4()});b4=new av(Q,function(){if(i2=!1,J(`#newbag`).textContent=``,_4.base(),!u2)return J(`#tobag`).focus();let{hero:e,foe:t,attackers:n,...r}=C4();Z.fit(r),Y.begin(Z.maxArrows),o2.drop(),S4()},new dv(Sy,Cy)),J(`#tobag`).onclick=x4,Object.assign(window.GAME,{touch:T2,bag:b4,openBag:x4,choose:p3,picking:()=>f3,camp:Q,mapv:_4,opts:e2,teach:t2,pause:w4}),J(`#anew`).onclick=J(`#wipe`).onclick,function(){let e=Q.s,t=J(`#start`);C3=Sf.menu=!0,w3(),b3.open(e.hero,fd(e.worn)),t.disabled=!1,t.textContent=n6()?`이어서 하기`:`싸우러 가기`,J(`#anew`).hidden=!n6(),J(`#saved`).textContent=n6()?[lu[e.hero]?.name,e.freed.length?`되찾은 성 ${e.freed.length}곳`:`아직 되찾은 성이 없다`,h_(e.clock)].filter(Boolean).join(` · `):``,J(`#menu`).classList.add(`open`),J(`#menu`).hidden||t.focus({preventScroll:!0}),f6().then(()=>{clearInterval(T3),J(`#load`).classList.add(`done`),window.GAME.ready=!0},()=>{clearInterval(T3),J(`#load`).classList.add(`bad`),J(`#load span`).textContent=`연결이 끊겼습니다. 시작하면 다시 불러옵니다`})}();var h6=performance.now(),g6=16,_6=0,v6=!1;by.has(`manual`)||Sy.setAnimationLoop(e=>{let t=Math.min(.05,(e-h6)/1e3);g6+=(e-h6-g6)*.04,h6=e,window.GAME.fps=1e3/g6,(_6+=t)>2&&(_6=0,e2.quality===`auto`&&g6>21&&!i2&&(r2>1?(r2=Math.max(1,r2*.85),a2()):X.few||E4(!0))),Sy.shadowMap.autoUpdate||(Sy.shadowMap.needsUpdate=v6=!v6),y3(t)});