const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./GLTFLoader-17vQL2bM.js","./GLTFLoader-97oUsTry.js"])))=>i.map(i=>d[i]);
import{$ as e,$t as t,A as n,An as r,B as i,Bn as a,C as o,D as s,Dn as c,E as l,En as u,F as d,Fn as f,G as p,Gn as m,H as h,Hn as g,I as _,In as v,J as y,K as b,Kn as x,L as S,Ln as C,M as w,Mn as T,N as E,Nn as D,O as ee,On as te,Pn as ne,Q as O,Qt as re,R as k,Rn as ie,S as ae,Sn as oe,T as A,U as j,Un as se,Vn as ce,W as M,Wn as N,X as le,Y as P,Z as F,Zt as ue,_ as de,_n as fe,a as pe,an as me,at as he,b as ge,bn as _e,bt as et,c as tt,ct as nt,d as rt,dn as it,dt as at,en as ot,et as st,f as ct,fn as lt,ft as ut,g as dt,gn as ft,gt as pt,h as mt,hn as ht,i as gt,in as _t,it as en,j as tn,jn as I,k as nn,kn as rn,lt as an,m as on,mt as L,n as sn,nn as cn,nt as ln,o as un,ot as R,p as z,pn as B,pt as V,q as H,qn as dn,rn as fn,rt as pn,s as mn,st as hn,t as gn,tt as _n,u as er,un as tr,ut as nr,v as rr,vn as ir,w as ar,wn as or,x as sr,xn as cr,xt as lr,y as ur,yn as dr,z as fr,zn as pr}from"./GLTFLoader-97oUsTry.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function mr(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hr(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},gr=class extends ne{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new de(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new un(5,5,5),a=new B({name:`CubemapFromEquirect`,uniforms:v(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=n;let o=new e(i,a),s=n.minFilter;return n.minFilter===1008&&(n.minFilter=M),new mt(1,10,this).update(t,o),n.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_r=class{constructor(t,n){this._renderer=t,this._name=n,this._cubeCamera=new mt(1,10,null),this._boxMesh=new e(new un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ri(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ni(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ri(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ni(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ei(e,t,n){return new gr(e,{minFilter:p,generateMipmaps:t,type:_,colorSpace:H,depthBuffer:n})}function ti(e,t,n){return new B({name:e,uniforms:t,vertexShader:U.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ni(e){return ti(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ri(e){return ti(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ii=256,ai=256,oi=512,si=class{constructor(e){this._cubeMapGenerator=new _r(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,o=Math.min(Math.max(a(6/i),16),ii),s=Math.min(2*o,ai),c=2/s,l=2/o,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ei(o,!1,!1),n.texture.minFilter=M);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ci());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(a(n),ai),oi);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ei(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ci(){return ti(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var W={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new F}},envmap:{envMap:{value:null},envMapRotation:{value:new F},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new F}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new F}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new F},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new F},normalScale:{value:new r(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new F},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new F}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new F}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new F}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0},uvTransform:{value:new F}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new r(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}}},li={basic:{uniforms:N([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:N([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:N([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:N([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:N([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new z(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:N([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:N([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:N([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:N([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:N([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:N([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new F},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new F}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distance:{uniforms:N([W.common,W.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distance_vert,fragmentShader:U.distance_frag},shadow:{uniforms:N([W.lights,W.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};li.physical={uniforms:N([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new F},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new F},clearcoatNormalScale:{value:new r(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new F},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new F},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new F},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new F},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new F},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new F},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new F},transmissionSamplerSize:{value:new r},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new F},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new F},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new F},anisotropyVector:{value:new r},anisotropyMap:{value:null},anisotropyMapTransform:{value:new F}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var ui={r:0,b:0,g:0},di=new O,fi=new F;fi.set(-1,0,0,0,1,0,0,0,1);function pi(t,n,r,i,a,o){let s=new z(0),c=a===!0?0:1,l,u,d=null,f=0,p=null,m=new WeakMap,h=null;function _(e){let t=e.isScene===!0?e.background:null;if(t&&t.isTexture){let r=t.mapping;t=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&t.isPMREMTexture===!1?y(e):n.get(t)}return t}function y(e){let n=e.background,r=m.get(e);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},m.set(e,r));let i=e.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let e=n.image;if(!(e&&(n.isCubeTexture===!0?e.length===6&&e.includes(void 0)===!1:e.height>0)))return null;h===null&&(h=new si(t)),r.renderTarget=h.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function b(e,n){e.getRGB(ui,g(t)),r.buffers.color.setClear(ui.r,ui.g,ui.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,b(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,b(s,c)},render:function(e){let n=!1,i=_(e);i===null?b(s,c):i&&i.isColor&&(b(i,1),n=!0);let a=t.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(t.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))},addToRenderList:function(n,r){let a=_(r);a&&a.isCubeTexture?(u===void 0&&(u=new e(new un(1,1,1),new B({name:`BackgroundCubeMaterial`,uniforms:v(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=a,u.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(di.makeRotationFromEuler(r.backgroundRotation)).transpose(),a.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(fi),u.material.toneMapped=on.getTransfer(a.colorSpace)!==it,(d!==a||f!==a.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,d=a,f=a.version,p=t.toneMapping),u.layers.enableAll(),n.unshift(u,u.geometry,u.material,0,0,null)):a&&a.isTexture&&(l===void 0&&(l=new e(new at(2,2),new B({name:`BackgroundMaterial`,uniforms:v(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=a,l.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,l.material.toneMapped=on.getTransfer(a.colorSpace)!==it,a.matrixAutoUpdate===!0&&a.updateMatrix(),l.material.uniforms.uvTransform.value.copy(a.matrix),(d!==a||f!==a.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,d=a,f=a.version,p=t.toneMapping),l.layers.enableAll(),n.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,h!==null&&(h.dispose(),h=null)}}}function mi(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function hi(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function gi(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(x(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&x(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&x(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function _i(e){let t=this,n=null,r=0,i=!1,a=!1,o=new nr,s=new F,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ea=256,ta=3,na=20,ra=256,ia=16,aa=3,oa=new I,sa=new z,ca=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _r(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=oa}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sa));let h=new mt(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ea,a(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ea:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ei(e,!1,!1),n=Math.log2(e)-ta;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ei(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=la(),this._integrationMaterial=ua());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ia);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-aa)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ra*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=da());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function la(){return ti(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ra}u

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
	`)}function ua(){return ti(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ia}},`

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
	`)}function da(){return ti(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${na}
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
	`)}function fa(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new gr(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ca(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ca(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function pa(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ma(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?_e:dr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ha(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ga(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:pr(`WebGLInfo: Unknown draw mode:`,r)}}}}function _a(e,t,i){let a=new WeakMap,o=new T;return{update:function(s,c,l){let u=s.morphTargetInfluences,d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=d===void 0?0:d.length,p=a.get(c);if(p===void 0||p.count!==f){p!==void 0&&p.texture.dispose();let e=c.morphAttributes.position!==void 0,i=c.morphAttributes.normal!==void 0,s=c.morphAttributes.color!==void 0,l=c.morphAttributes.position||[],u=c.morphAttributes.normal||[],d=c.morphAttributes.color||[],m=0;e===!0&&(m=1),i===!0&&(m=2),s===!0&&(m=3);let h=c.attributes.position.count*m,g=1;h>t.maxTextureSize&&(g=Math.ceil(h/t.maxTextureSize),h=t.maxTextureSize);let _=new Float32Array(h*g*4*f),v=new ge(_,h,g,f);v.type=n,v.needsUpdate=!0;let y=m*4;for(let t=0;t<f;t++){let n=l[t],r=u[t],a=d[t],c=h*g*4*t;for(let t=0;t<n.count;t++){let l=t*y;e===!0&&(o.fromBufferAttribute(n,t),_[c+l+0]=o.x,_[c+l+1]=o.y,_[c+l+2]=o.z,_[c+l+3]=0),i===!0&&(o.fromBufferAttribute(r,t),_[c+l+4]=o.x,_[c+l+5]=o.y,_[c+l+6]=o.z,_[c+l+7]=0),s===!0&&(o.fromBufferAttribute(a,t),_[c+l+8]=o.x,_[c+l+9]=o.y,_[c+l+10]=o.z,_[c+l+11]=a.itemSize===4?o.w:1)}}p={count:f,texture:v,size:new r(h,g)},a.set(c,p);function b(){v.dispose(),a.delete(c),c.removeEventListener(`dispose`,b)}c.addEventListener(`dispose`,b)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,`morphTexture`,s.morphTexture,i);else{let t=0;for(let e=0;e<u.length;e++)t+=u[e];let n=c.morphTargetsRelative?1:1-t;l.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),l.getUniforms().setValue(e,`morphTargetInfluences`,u)}l.getUniforms().setValue(e,`morphTargetsTexture`,p.texture,i),l.getUniforms().setValue(e,`morphTargetsTextureSize`,p.size)}}}function eo(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var to={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function no(n,r,i,a,s,c){let l=new ne(r,i,{type:n,depthBuffer:s,stencilBuffer:c,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),u=null,d=null,f=null,p=new tt;p.setAttribute(`position`,new nn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute(`uv`,new nn([0,2,0,0,2,0],2));let m=new t({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new e(p,m),g=new nt(-1,1,1,-1,0,1),v=null,y=null,b=!1,x,S=null,C=[],w=!1,T=performance.now();this.setSize=function(e,t){l.setSize(e,t),u!==null&&u.setSize(e,t),d!==null&&d.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=l.width,n=l.height;C.length>0&&u===null&&(u=new ne(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),d=new ne(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=s===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(l.depthTexture!==null)&&(r===!0&&f===null&&(f=new ar(t,n),c===!0&&(f.format=o,f.type=or)),l.dispose(),l.depthTexture=r?f:null,l.resolveDepthBuffer=r,l.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(f)}},this.begin=function(e,t){if(b||e.toneMapping===0&&C.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(l.width!==e||l.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(l),x=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e){e.toneMapping=x,b=!0;let t=performance.now(),n=(t-T)/1e3;T=t;let r=l,i=u;for(let t=0;t<C.length;t++){let a=C[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===u?d:u))}if(v!==e.outputColorSpace||y!==e.toneMapping){v=e.outputColorSpace,y=e.toneMapping,m.defines={},on.getTransfer(v)===`srgb`&&(m.defines.SRGB_TRANSFER=``);let t=to[y];t&&(m.defines[t]=``),m.needsUpdate=!0}m.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(S),e.render(h,g),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){l.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f!==null&&f.dispose(),p.dispose(),m.dispose()}}var ro=new ft,io=new ar(1,1),ao=new dt(1),oo=new ge,so=new ur,co=new de,lo=[],uo=[],fo=new Float32Array(16),po=new Float32Array(9),mo=new Float32Array(4);function ho(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=lo[i];if(a===void 0&&(a=new Float32Array(i),lo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function go(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _o(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function es(e,t){let n=uo[t];n===void 0&&(n=new Int32Array(t),uo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ts(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ns(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(go(n,t))return;e.uniform2fv(this.addr,t),_o(n,t)}}function rs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(go(n,t))return;e.uniform3fv(this.addr,t),_o(n,t)}}function is(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(go(n,t))return;e.uniform4fv(this.addr,t),_o(n,t)}}function as(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(go(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_o(n,t)}else{if(go(n,r))return;mo.set(r),e.uniformMatrix2fv(this.addr,!1,mo),_o(n,r)}}function os(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(go(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_o(n,t)}else{if(go(n,r))return;po.set(r),e.uniformMatrix3fv(this.addr,!1,po),_o(n,r)}}function ss(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(go(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_o(n,t)}else{if(go(n,r))return;fo.set(r),e.uniformMatrix4fv(this.addr,!1,fo),_o(n,r)}}function cs(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(go(n,t))return;e.uniform2iv(this.addr,t),_o(n,t)}}function us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(go(n,t))return;e.uniform3iv(this.addr,t),_o(n,t)}}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(go(n,t))return;e.uniform4iv(this.addr,t),_o(n,t)}}function fs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(go(n,t))return;e.uniform2uiv(this.addr,t),_o(n,t)}}function ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(go(n,t))return;e.uniform3uiv(this.addr,t),_o(n,t)}}function hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(go(n,t))return;e.uniform4uiv(this.addr,t),_o(n,t)}}function gs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _s(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?gs(io):ro,n.setTexture2D(t||a,i)}function ec(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||so,i)}function tc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?gs(ao):co,n.setTextureCube(t||a,i)}function nc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||oo,i)}function rc(e){switch(e){case 5126:return ts;case 35664:return ns;case 35665:return rs;case 35666:return is;case 35674:return as;case 35675:return os;case 35676:return ss;case 5124:case 35670:return cs;case 35667:case 35671:return ls;case 35668:case 35672:return us;case 35669:case 35673:return ds;case 5125:return fs;case 36294:return ps;case 36295:return ms;case 36296:return hs;case 35678:case 36198:case 36298:case 36306:case 35682:return _s;case 35679:case 36299:case 36307:return ec;case 35680:case 36300:case 36308:case 36293:return tc;case 36289:case 36303:case 36311:case 36292:return nc}}function ic(e,t){e.uniform1fv(this.addr,t)}function ac(e,t){let n=ho(t,this.size,2);e.uniform2fv(this.addr,n)}function oc(e,t){let n=ho(t,this.size,3);e.uniform3fv(this.addr,n)}function sc(e,t){let n=ho(t,this.size,4);e.uniform4fv(this.addr,n)}function cc(e,t){let n=ho(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function lc(e,t){let n=ho(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function uc(e,t){let n=ho(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function dc(e,t){e.uniform1iv(this.addr,t)}function fc(e,t){e.uniform2iv(this.addr,t)}function pc(e,t){e.uniform3iv(this.addr,t)}function mc(e,t){e.uniform4iv(this.addr,t)}function hc(e,t){e.uniform1uiv(this.addr,t)}function gc(e,t){e.uniform2uiv(this.addr,t)}function _c(e,t){e.uniform3uiv(this.addr,t)}function el(e,t){e.uniform4uiv(this.addr,t)}function tl(e,t,n){let r=this.cache,i=t.length,a=es(n,i),o;go(r,a)||(e.uniform1iv(this.addr,a),_o(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?gs(io):ro;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function nl(e,t,n){let r=this.cache,i=t.length,a=es(n,i);go(r,a)||(e.uniform1iv(this.addr,a),_o(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||so,a[e])}function rl(e,t,n){let r=this.cache,i=t.length,a=es(n,i),o;go(r,a)||(e.uniform1iv(this.addr,a),_o(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?gs(ao):co;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function il(e,t,n){let r=this.cache,i=t.length,a=es(n,i);go(r,a)||(e.uniform1iv(this.addr,a),_o(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||oo,a[e])}function al(e){switch(e){case 5126:return ic;case 35664:return ac;case 35665:return oc;case 35666:return sc;case 35674:return cc;case 35675:return lc;case 35676:return uc;case 5124:case 35670:return dc;case 35667:case 35671:return fc;case 35668:case 35672:return pc;case 35669:case 35673:return mc;case 5125:return hc;case 36294:return gc;case 36295:return _c;case 36296:return el;case 35678:case 36198:case 36298:case 36306:case 35682:return tl;case 35679:case 36299:case 36307:return nl;case 35680:case 36300:case 36308:case 36293:return rl;case 36289:case 36303:case 36311:case 36292:return il}}var ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rc(t.type)}},sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=al(t.type)}},cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ll=/(\w+)(\])?(\[|\.)?/g;function ul(e,t){e.seq.push(t),e.map[t.id]=t}function dl(e,t,n){let r=e.name,i=r.length;for(ll.lastIndex=0;;){let a=ll.exec(r),o=ll.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ul(n,l===void 0?new ol(s,e,t):new sl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new cl(s),ul(n,e)),n=e}}}var fl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);dl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function pl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ml=37297,hl=0;function gl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var _l=new F;function eu(e){on._getMatrix(_l,on.workingColorSpace,e);let t=`mat3( ${_l.elements.map(e=>e.toFixed(4))} )`;switch(on.getTransfer(e)){case y:return[t,`LinearTransferOETF`];case it:return[t,`sRGBTransferOETF`];default:return x(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function tu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+gl(e.getShaderSource(t),r)}return i}var nu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ru=new I;function iu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function au(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ou(e){return e!==``}function su(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lu=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(e){return e.replace(lu,du)}function du(e,t){let n=U[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return uu(n)}var fu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(e){return e.replace(fu,mu)}function mu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var gu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_u={302:`ENVMAP_MODE_REFRACTION`},ed={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function td(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return gu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:_u[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ed[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ou).join(`
`),p=iu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ou).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ou).join(`
`)).length>0&&(g+=`
`)):(h=[hu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ou).join(`
`),g=[hu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=nu[t];return n===void 0?(x(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,function(e,t){let n=eu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(on.getLuminanceCoefficients(ru),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ru.x.toFixed(4)}, ${ru.y.toFixed(4)}, ${ru.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ou).join(`
`)),o=uu(o),o=su(o,n),o=cu(o,n),s=uu(s),s=su(s,n),s=cu(s,n),o=pu(o),s=pu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=pl(i,i.VERTEX_SHADER,v),S=pl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,S);else{let e=tu(i,b,`vertex`),n=tu(i,S,`fragment`);pr(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):x(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(S),w=new fl(i,m),T=au(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,ml)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var nd=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new id(e),t.set(e,n)),n}},id=class{constructor(e){this.id=nd++,this.code=e,this.usedTimes=0}};function ad(e,t,n,r,i,a){let o=new j,s=new rd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||y,b),C=f[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&x(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,E=T===void 0?0:T.length,D=0,ee,te,ne,O;if(v.morphAttributes.position!==void 0&&(D=1),v.morphAttributes.normal!==void 0&&(D=2),v.morphAttributes.color!==void 0&&(D=3),C){let e=li[C];ee=e.vertexShader,te=e.fragmentShader}else{ee=i.vertexShader,te=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ne=e.id,O=t.id}let re=e.getRenderTarget(),k=e.state.buffers.depth.getReversed(),ie=m.isInstancedMesh===!0,ae=m.isBatchedMesh===!0,oe=!!i.map,A=!!i.matcap,j=!!S,se=j&&S.isPMREMTexture===!0,ce=!!i.aoMap,M=!!i.lightMap,N=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,P=!!i.displacementMap,F=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,et=i.sheen>0,tt=i.transmission>0,nt=fe&&!!i.anisotropyMap,rt=pe&&!!i.clearcoatMap,it=pe&&!!i.clearcoatNormalMap,at=pe&&!!i.clearcoatRoughnessMap,ot=me&&!!i.diffuseRoughnessMap,st=_e&&!!i.iridescenceMap,ct=_e&&!!i.iridescenceThicknessMap,lt=et&&!!i.sheenColorMap,ut=et&&!!i.sheenRoughnessMap,dt=!!i.specularMap,ft=!!i.specularColorMap,pt=!!i.specularIntensityMap,mt=tt&&!!i.transmissionMap,ht=tt&&!!i.thicknessMap,gt=!!i.gradientMap,_t=!!i.alphaMap,en=i.alphaTest>0,tn=!!i.alphaHash,I=!!i.extensions,nn=0;i.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(nn=e.toneMapping);let rn=se?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,an={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:te,defines:i.defines,customVertexShaderID:ne,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:ae,batchingColor:ae&&m._colorsTexture!==null,instancing:ie,instancingColor:ie&&m.instanceColor!==null,instancingMorph:ie&&m.morphTexture!==null,outputColorSpace:re===null?e.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:on.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:oe,matcap:A,envMap:j,envMapMode:j&&S.mapping,envMapPMREM:se,envMapMaxLod:se?rn.length-1:null,envMapSize:se?rn[0].width:null,aoMap:ce,lightMap:M,bumpMap:N,normalMap:le,displacementMap:P,emissiveMap:F,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:nt,clearcoat:pe,clearcoatMap:rt,clearcoatNormalMap:it,clearcoatRoughnessMap:at,diffuseRoughness:me,diffuseRoughnessMap:ot,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:st,iridescenceThicknessMap:ct,sheen:et,sheenColorMap:lt,sheenRoughnessMap:ut,specularMap:dt,specularColorMap:ft,specularIntensityMap:pt,transmission:tt,transmissionMap:mt,thicknessMap:ht,gradientMap:gt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:_t,alphaTest:en,alphaHash:tn,combine:i.combine,mapUv:oe&&p(i.map.channel),aoMapUv:ce&&p(i.aoMap.channel),lightMapUv:M&&p(i.lightMap.channel),bumpMapUv:N&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:P&&p(i.displacementMap.channel),emissiveMapUv:F&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:nt&&p(i.anisotropyMap.channel),clearcoatMapUv:rt&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:it&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ut&&p(i.sheenRoughnessMap.channel),specularMapUv:dt&&p(i.specularMap.channel),specularColorMapUv:ft&&p(i.specularColorMap.channel),specularIntensityMapUv:pt&&p(i.specularIntensityMap.channel),transmissionMapUv:mt&&p(i.transmissionMap.channel),thicknessMapUv:ht&&p(i.thicknessMap.channel),alphaMapUv:_t&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(oe||_t),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nn,decodeVideoTexture:oe&&i.map.isVideoTexture===!0&&on.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:F&&i.emissiveMap.isVideoTexture===!0&&on.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:I&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(I&&i.extensions.multiDraw===!0||ae)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return an.vertexUv1s=c.has(1),an.vertexUv2s=c.has(2),an.vertexUv3s=c.has(3),c.clear(),an},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=li[t];n=cr.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new td(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function od(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function sd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ld(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||sd),r.length>1&&r.sort(t||cd),i.length>1&&i.sort(t||cd)}}}function ud(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ld,e.set(t,[i])):n>=r.length?(i=new ld,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function dd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new z};break;case`SpotLight`:n={position:new I,direction:new I,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function fd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new r,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var pd=0;function md(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function hd(e){let t=new dd,n=fd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,a=new O,o=new O;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(md);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=pd++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function gd(e){let t=new hd(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function _d(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new gd(e),t.set(n,[a])):r>=i.length?(a=new gd(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ef=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tf=`uniform sampler2D shadow_pass;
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
}`,nf=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],rf=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],af=new O,of=new I,sf=new I;function cf(t,i,a){let o=new w,s=new r,c=new r,l=new T,d=new _n,f=new ln,p={},m=a.maxTextureSize,h={0:1,1:0,2:2},g=new B({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new r},radius:{value:4}},vertexShader:ef,fragmentShader:tf}),v=g.clone();v.defines.HORIZONTAL_PASS=1;let y=new tt;y.setAttribute(`position`,new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new e(y,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let C=this.type;this.render=function(e,r,i){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||e.length===0)return;this.type===2&&(x(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let a=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=C!==this.type;h&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let a=0,d=e.length;a<d;a++){let d=e[a],f=d.shadow;if(f===void 0){x(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;s.copy(f.mapSize);let g=f.getFrameExtents();s.multiply(g),c.copy(f.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(c.x=Math.floor(m/g.x),s.x=c.x*g.x,f.mapSize.x=c.x),s.y>m&&(c.y=Math.floor(m/g.y),s.y=c.y*g.y,f.mapSize.y=c.y));let v=t.state.buffers.depth.getReversed();if(f.camera._reversedDepth=v,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(d.isPointLight){x(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new ne(s.x,s.y,{format:ue,type:_,minFilter:M,magFilter:M,generateMipmaps:!1}),f.map.texture.name=d.name+`.shadowMap`,f.map.depthTexture=new ar(s.x,s.y,n),f.map.depthTexture.name=d.name+`.shadowMapDepth`,f.map.depthTexture.format=ae,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=he,f.map.depthTexture.magFilter=he}else d.isPointLight?(f.map=new gr(s.x),f.map.depthTexture=new dt(s.x,u)):(f.map=new ne(s.x,s.y),f.map.depthTexture=new ar(s.x,s.y,u)),f.map.depthTexture.name=d.name+`.shadowMap`,f.map.depthTexture.format=ae,this.type===1?(f.map.depthTexture.compareFunction=v?518:515,f.map.depthTexture.minFilter=M,f.map.depthTexture.magFilter=M):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=he,f.map.depthTexture.magFilter=he);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==s.x||f.map.height!==s.y)&&f.map.setSize(s.x,s.y);let y=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();d.isPointLight!==!0&&f.updateMatrices(d,i);let b=f.camera.layers.mask&0xfffffffe?f.camera.layers:i.layers;for(let e=0;e<y;e++){let n=f.getCamera(e);if(d.isPointLight){let t=f.camera,n=f.matrix,r=d.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),of.setFromMatrixPosition(d.matrixWorld),t.position.copy(of),sf.copy(t.position),sf.add(nf[e]),t.up.copy(rf[e]),t.lookAt(sf),t.updateMatrixWorld(),n.makeTranslation(-of.x,-of.y,-of.z),af.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),f._frustum.setFromProjectionMatrix(af,t.coordinateSystem,t.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)t.setRenderTarget(f.map,e),t.clear();else{e===0&&(t.setRenderTarget(f.map),t.clear());let n=f.getViewport(e);l.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),p.viewport(l)}o=f.getFrustum(e),ee(r,i,n,d,b,this.type)}f.isPointLightShadow!==!0&&this.type===3&&E(f,i),f.needsUpdate=!1}C=this.type,S.needsUpdate=!1,t.setRenderTarget(a,d,f)};function E(e,n){let r=i.update(b);g.defines.VSM_SAMPLES!==e.blurSamples&&(g.defines.VSM_SAMPLES=e.blurSamples,v.defines.VSM_SAMPLES=e.blurSamples,g.needsUpdate=!0,v.needsUpdate=!0),e.mapPass===null?e.mapPass=new ne(s.x,s.y,{format:ue,type:_}):(e.mapPass.width!==e.map.width||e.mapPass.height!==e.map.height)&&e.mapPass.setSize(e.map.width,e.map.height),g.uniforms.shadow_pass.value=e.map.depthTexture,g.uniforms.resolution.value.set(e.map.width,e.map.height),g.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(n,null,r,g,b,null),v.uniforms.shadow_pass.value=e.mapPass.texture,v.uniforms.resolution.value.set(e.map.width,e.map.height),v.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(n,null,r,v,b,null)}function D(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?f:d,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,te)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function ee(e,n,r,a,s,c){if(e.visible===!1)return;if(e.layers.test(s)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&c===3)&&(!e.frustumCulled||e.intersectsFrustum(o))){e.modelViewMatrix.multiplyMatrices(r.matrixWorldInverse,e.matrixWorld);let o=i.update(e),s=e.material;if(Array.isArray(s)){let i=o.groups;for(let l=0,u=i.length;l<u;l++){let u=i[l],d=s[u.materialIndex];if(d&&d.visible){let i=D(e,d,a,c);e.onBeforeShadow(t,e,n,r,o,i,u),t.renderBufferDirect(r,null,o,i,e,u),e.onAfterShadow(t,e,n,r,o,i,u)}}}else if(s.visible){let i=D(e,s,a,c);e.onBeforeShadow(t,e,n,r,o,i,null),t.renderBufferDirect(r,null,o,i,e,null),e.onAfterShadow(t,e,n,r,o,i,null)}}let l=e.children;for(let e=0,t=l.length;e<t;e++)ee(l[e],n,r,a,s,c)}function te(e){e.target.removeEventListener(`dispose`,te);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function lf(e,t){let n=new function(){let t=!1,n=new T,r=null,i=new T(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_t[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new z(0,0,0),S=0,C=!1,w=null,E=null,D=null,ee=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,re=0,k=e.getParameter(e.VERSION);k.indexOf(`WebGL`)===-1?k.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=re>=1);let ie=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),A=e.getParameter(e.VIEWPORT),j=new T().fromArray(oe),se=new T().fromArray(A);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let M={};M[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),M[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),M[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),M[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),N(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),N(e.CULL_FACE),ue(0);function N(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};P[103]=e.MIN,P[104]=e.MAX;let F={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(N(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:pr(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:pr(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:pr(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:pr(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(P[n],P[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(F[r],F[i],F[o],F[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?le(e.CULL_FACE):(N(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function pe(t,n,i){t?(N(e.POLYGON_OFFSET_FILL),(ee!==n||te!==i)&&(ee=n,te=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:N,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):N(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==D&&(O&&e.lineWidth(t),D=t)},setPolygonOffset:pe,setScissorTest:function(t){t?N(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ne-1),ie!==t&&(e.activeTexture(t),ie=t)},bindTexture:function(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+ne-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||M[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){pr(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){pr(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){pr(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){pr(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){pr(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){pr(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){pr(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){pr(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){pr(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){pr(`WebGLState:`,e)}},scissor:function(t){j.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),j.copy(t))},viewport:function(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ie=null,ae={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new z(0,0,0),S=0,C=!1,w=null,E=null,D=null,ee=null,te=null,j.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function uf(e,t,n,i,a,s,c){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new r,f=new WeakMap,m=new Set,h,g=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):ie(`canvas`)}function w(e,t,n){let r=1,i=ft(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=C(n,a));let o=t?C(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),x(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&x(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];x(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||x(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?y:on.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,x(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ne(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);i.get(e).__ref=t,_.add(t),v.register(e,t,t)}function re(e){let t=i.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function k(e){oe(e.target)}function ae(e){A(e.target)}function oe(e){e.removeEventListener(`dispose`,k),re(e),j(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&m.delete(e)}function A(e){e.removeEventListener(`dispose`,ae),re(e),N(e)}function j(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=g.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&g.delete(n)}i.remove(e)}function se(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=g.get(r);delete a[n.__cacheKey],c.memory.textures--}function N(t){let n=i.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&oe(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=i.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),i.remove(a[t])}i.remove(t)}let le=0;function P(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,r){let a=i.get(t);if(t.isVideoTexture&&function(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)x(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)x(`WebGLRenderer: Texture marked for update but image is incomplete`);else{tt(a,t,r);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+r)}function ue(t,r){let a=i.get(t);t.version>0&&a.__version!==t.version?nt(a,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+r)}let de={[fn]:e.REPEAT,[ct]:e.CLAMP_TO_EDGE,[en]:e.MIRRORED_REPEAT},fe={[he]:e.NEAREST,[hn]:e.NEAREST_MIPMAP_NEAREST,[R]:e.NEAREST_MIPMAP_LINEAR,[M]:e.LINEAR,[b]:e.LINEAR_MIPMAP_NEAREST,[p]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,r){let o=r.magFilter,s=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&dn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=he,s=s!==1003&&s!==1006&&r.mipmaps.length>0?hn:he),e.texParameteri(n,e.TEXTURE_WRAP_S,de[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[s]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),O(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=P(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function et(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function tt(t,r,c){let l=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(l=e.TEXTURE_3D);let u=ge(t,r),d=r.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=i.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=on.getPrimaries(on.workingColorSpace),i=r.colorSpace===``?null:on.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let i=w(r.image,!1,a.maxTextureSize);i=dt(r,i);let p=s.convert(r.format,r.colorSpace),h=s.convert(r.type),g=ee(r.internalFormat,p,h,r.normalized,r.colorSpace,r.isVideoTexture);me(l,r);let _,v=r.mipmaps,y=r.isVideoTexture!==!0,b=f.__version===void 0||u===!0,S=d.dataReady,C=ne(r,i);if(r.isDepthTexture)g=te(r.format===o,r.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,i.width,i.height):n.texImage2D(e.TEXTURE_2D,0,g,i.width,i.height,0,p,h,null));else if(r.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,C,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,p,h,_.data);r.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,C,g,i.width,i.height),S&&et(r,i,p,h)):n.texImage2D(e.TEXTURE_2D,0,g,i.width,i.height,0,p,h,i.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,g,v[0].width,v[0].height,i.depth);for(let t=0,a=v.length;t<a;t++)if(_=v[t],r.format!==1023){if(p!==null){if(y){if(S){if(r.layerUpdates.size>0){let i=ce(_.width,_.height,r.format,r.type);for(let a of r.layerUpdates){let r=_.data.subarray(a*i/_.data.BYTES_PER_ELEMENT,(a+1)*i/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,_.width,_.height,1,p,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,i.depth,p,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,i.depth,0,_.data,0,0)}else x(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,i.depth,p,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,i.depth,0,p,h,_.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,C,g,v[0].width,v[0].height);for(let t=0,i=v.length;t<i;t++)_=v[t],r.format===1023?y?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,p,h,_.data):p===null?x(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(r.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,g,i.width,i.height,i.depth),S){if(r.layerUpdates.size>0){let t=ce(i.width,i.height,r.format,r.type);for(let a of r.layerUpdates){let r=i.data.subarray(a*t/i.data.BYTES_PER_ELEMENT,(a+1)*t/i.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,i.width,i.height,1,p,h,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,i.width,i.height,i.depth,p,h,i.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,i.width,i.height,i.depth,0,p,h,i.data)}else if(r.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,C,g,i.width,i.height,i.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,i.width,i.height,i.depth,p,h,i.data)):n.texImage3D(e.TEXTURE_3D,0,g,i.width,i.height,i.depth,0,p,h,i.data);else if(r.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,C,g,i.width,i.height);else{let t=i.width,r=i.height;for(let i=0;i<C;i++)n.texImage2D(e.TEXTURE_2D,i,g,t,r,0,p,h,null),t>>=1,r>>=1}}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),i.hasAttribute(`drawable`)||i.setAttribute(`drawable`,``),i.parentNode!==a){a.appendChild(i),m.add(r),a.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(i)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,i,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=ft(v[0]);n.texStorage2D(e.TEXTURE_2D,C,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,h,_):n.texImage2D(e.TEXTURE_2D,t,g,p,h,_);r.generateMipmaps=!1}else if(y){if(b){let t=ft(i);n.texStorage2D(e.TEXTURE_2D,C,g,t.width,t.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,h,i)}else n.texImage2D(e.TEXTURE_2D,0,g,p,h,i);T(r)&&r.mipmapsAutoUpdate===!0&&E(l),f.__version=d.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function nt(t,r,c){if(r.image.length!==6)return;let l=ge(t,r),u=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=i.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=on.getPrimaries(on.workingColorSpace),i=r.colorSpace===``?null:on.getPrimaries(r.colorSpace),f=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=r.isCompressedTexture||r.image[0].isCompressedTexture,m=r.image[0]&&r.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=w(r.image[e],!0,a.maxCubemapSize):h[e]=m?r.image[e].image:r.image[e],h[e]=dt(r,h[e]);let g=h[0],_=s.convert(r.format,r.colorSpace),v=s.convert(r.type),y=ee(r.internalFormat,_,v,r.normalized,r.colorSpace),b=r.isVideoTexture!==!0,S=d.__version===void 0||l===!0,C=u.dataReady,D=ne(r,g),O;if(me(e.TEXTURE_CUBE_MAP,r),r.isDepthTexture){if(y=te(r.format===o,r.type),S){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&S&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,y,g.width,g.height);for(let t=0;t<6;t++){O=h[t].mipmaps;for(let i=0;i<O.length;i++){let a=O[i];r.format===1023?b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,_,v,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,y,a.width,a.height,0,_,v,a.data):_===null?x(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?C&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,_,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,y,a.width,a.height,0,a.data)}}}else{if(O=r.mipmaps,b&&S){O.length>0&&D++;let t=ft(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<O.length;r++){let i=O[r];b?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}T(r)&&r.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),d.__version=u.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function rt(t,r,a,o,c,u){let d=s.convert(a.format,a.colorSpace),f=s.convert(a.type),p=ee(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(r),h=i.get(a);if(h.__renderTarget=r,!m.__hasExternalTextures){let t=Math.max(1,r.width>>u),i=Math.max(1,r.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,i,r.depth,0,d,f,null):n.texImage2D(c,u,p,t,i,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ut(r)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,c,h.__webglTexture,0,lt(r)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function it(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ut(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,lt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,lt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),u=ee(a.internalFormat,o,c,a.normalized,a.colorSpace);ut(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,lt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,lt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function at(t,r,a){let o=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=i.get(r.depthTexture);s.__renderTarget=r;let c=o?r.depthTexture.image[0]:r.depthTexture.image;s.__webglTexture&&c.width===r.width&&c.height===r.height||(c.width=r.width,c.height=r.height,r.depthTexture.needsUpdate=!0),o?ue(r.depthTexture,0):F(r.depthTexture,0);let u=s.__webglTexture,d=lt(r),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)ut(r)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(r.depthTexture.format===1027)ut(r)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ot(t){let r=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)at(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?at(r.__webglFramebuffer[0],t,0):at(r.__webglFramebuffer,t,0)}else if(a){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),it(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),it(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let st=[];function lt(e){return Math.min(a.maxSamples,e.samples)}function ut(e){let n=i.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function dt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(on.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&x(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):pr(`WebGLTextures: Unsupported texture color space:`,n)),t}function ft(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=le;return e>=a.maxTextures&&x(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=F,this.setTexture2DArray=function(t,r){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?tt(a,t,r):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?tt(a,t,r):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=ue,this.rebindTextures=function(t,n,r){let a=i.get(t);n!==void 0&&rt(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&ot(t)},this.setupRenderTarget=function(t){let r=t.texture,a=i.get(t),o=i.get(r);t.addEventListener(`dispose`,ae),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=r.version,c.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=i.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&ut(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=s.convert(r.format,r.colorSpace),o=s.convert(r.type),c=ee(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=lt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),it(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),me(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let i=0;i<r.mipmaps.length;i++)rt(a.__webglFramebuffer[n][i],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,i);else rt(a.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(r)?E(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(d){for(let r=0,o=l.length;r<o;r++){let o=l[r],s=i.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),me(c,o),rt(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+r,c,0),T(o)&&E(c)}n.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(i,o.__webglTexture),me(i,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)rt(a.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,i,n);else rt(a.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,i,0);T(r)?E(i):r.mipmaps.length>0&&e.texParameteri(i,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ot(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,a=t.length;r<a;r++){let a=t[r];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),r=i.get(a).__webglTexture;n.bindTexture(t,r),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ut(t)===!1){let r=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=i.get(t),d=r.length>1;if(d)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=i.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(st.length=0,st.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&st.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,st))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=i.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=ut,this.dispose=function(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):oe(t))}_.clear(),m.clear()}}function df(e,t){return{convert:function(n,r=``){let i,a=on.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ff=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pf=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ee(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,r=new B({vertexShader:ff,fragmentShader:pf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new e(new at(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hf=class extends s{constructor(e,t){super();let n=this,i=null,a=1,s=null,c=`local-floor`,l=1,d=null,p=null,m=null,h=null,g=null,_=null,v=typeof XRWebGLBinding<`u`,y=new mf,b={},S=t.getContextAttributes(),C=null,w=null,E=[],D=[],te=new r,O=null,re=null,k=new an;k.viewport=new T;let ie=new an;ie.viewport=new T;let A=[k,ie],j=new pe,se=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new f,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new f,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new f,E[e]=t),t.getHandSpace()};function M(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){i.removeEventListener(`select`,M),i.removeEventListener(`selectstart`,M),i.removeEventListener(`selectend`,M),i.removeEventListener(`squeeze`,M),i.removeEventListener(`squeezestart`,M),i.removeEventListener(`squeezeend`,M),i.removeEventListener(`end`,N),i.removeEventListener(`inputsourceschange`,le);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}se=null,ce=null,y.reset();for(let e in b)delete b[e];if(e.setRenderTarget(C),g=null,h=null,m=null,i=null,w=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(te.width,te.height,!1),re!==null){let e=re.camera;e.fov=re.fov,e.zoom=re.zoom,e.updateProjectionMatrix(),re=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&x(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,n.isPresenting===!0&&x(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||s},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return h===null?g:h},this.getBinding=function(){return m===null&&v&&(m=new XRWebGLBinding(i,t)),m},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(r){if((i=r)!==null){if(C=e.getRenderTarget(),i.addEventListener(`select`,M),i.addEventListener(`selectstart`,M),i.addEventListener(`selectend`,M),i.addEventListener(`squeeze`,M),i.addEventListener(`squeezestart`,M),i.addEventListener(`squeezeend`,M),i.addEventListener(`end`,N),i.addEventListener(`inputsourceschange`,le),S.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(te),v&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,r=null,s=null;S.depth&&(s=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=S.stencil?o:ae,r=S.stencil?or:u);let c={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:a};m=this.getBinding(),h=m.createProjectionLayer(c),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new ne(h.textureWidth,h.textureHeight,{format:et,type:oe,depthTexture:new ar(h.textureWidth,h.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let n={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new ne(g.framebufferWidth,g.framebufferHeight,{format:et,type:oe,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),d=null,s=await i.requestReferenceSpace(c),de.setContext(i),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function le(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),j.near=ie.near=k.near=t,j.far=ie.far=k.far=n,(se!==j.near||ce!==j.far)&&(i.updateRenderState({depthNear:j.near,depthFar:j.far}),se=j.near,ce=j.far),j.layers.mask=e.layers.mask|6,k.layers.mask=j.layers.mask&-5,ie.layers.mask=j.layers.mask&-3;let r=e.parent,a=j.cameras;P(j,r);for(let e=0;e<a.length;e++)P(a[e],r);j.projectionMatrix.copy(k.projectionMatrix),j.projectionMatrixInverse.copy(k.projectionMatrixInverse),re===null&&e.isPerspectiveCamera&&(re={camera:e,fov:e.fov,zoom:e.zoom}),F(e,j,r)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(h!==null||g!==null)return l},this.setFoveation=function(e){l=e,h!==null&&(h.fixedFoveation=e),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(j)},this.getCameraTexture=function(e){return b[e]};let ue=null,de=new mr;de.setAnimationLoop(function(t,r){if(p=r.getViewerPose(d||s),_=r,p!==null){let t=p.views;g!==null&&(e.setRenderTargetFramebuffer(w,g.framebuffer),e.setRenderTarget(w));let r=!1;t.length!==j.cameras.length&&(j.cameras.length=0,r=!0);for(let n=0;n<t.length;n++){let i=t[n],a=null;if(g!==null)a=g.getViewport(i);else{let t=m.getViewSubImage(h,i);a=t.viewport,n===0&&(e.setRenderTargetTextures(w,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(w))}let o=A[n];o===void 0&&(o=new an,o.layers.enable(n),o.viewport=new T,A[n]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),r===!0&&j.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&v){m=n.getBinding();let e=m.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&y.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&v){e.state.unbindTexture(),m=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=b[n];e||(e=new ee,b[n]=e);let t=m.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,r,d||s)}ue&&ue(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),_=null}),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},gf=new O,_f=new F;_f.set(-1,0,0,0,1,0,0,0,1);function ep(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(gf.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_f),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,g(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function tp(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?x(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):x(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var np=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rp=null;function ip(){return rp===null&&(rp=new sr(np,16,16,ue,_),rp.name=`DFG_LUT`,rp.minFilter=M,rp.magFilter=M,rp.wrapS=ct,rp.wrapT=ct,rp.generateMipmaps=!1,rp.needsUpdate=!0),rp}var ap=class{constructor(e={}){let{canvas:t=C(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:g=oe}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=a;let y=g,b=new Set([lr,re,cn]),S=new Set([oe,u,rn,or,c,te]),ee=new Uint32Array(4),k=new Int32Array(4),ie={textures:[],min:[],max:[],resolution:[],intensity:[]},ae=null,A=null,j=[],ce=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,le=!1,P=null,F=null,ue=null,de=null;this._outputColorSpace=tr;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new T,et=new T,tt=null,nt=new z(0),rt=0,it=t.width,at=t.height,ot=1,st=null,ct=null,lt=new T(0,0,it,at),ut=new T(0,0,it,at),dt=!1,ft=new w,pt=new E,mt=!1,ht=!1,gt=new O,_t=new I,en=new T,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nn=!1;function an(){return me===null?ot:1}let L=n;function sn(e,n){return t.getContext(e,n)}let ln,un,R,B,V,H,dn,fn,pn,mn,hn,gn,_n,er,nr,rr,ir,ar,sr,cr,ur,dr,fr;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,_r,!1),t.addEventListener(`webglcontextrestored`,ei,!1),t.addEventListener(`webglcontextcreationerror`,ti,!1),L===null){let t=`webgl2`;if((L=sn(t,e))===null)throw sn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}U()}catch(e){throw t.removeEventListener(`webglcontextlost`,_r,!1),t.removeEventListener(`webglcontextrestored`,ei,!1),t.removeEventListener(`webglcontextcreationerror`,ti,!1),pr(`WebGLRenderer: `+e.message),e}function U(){ln=new pa(L),ln.init(),ur=new df(L,ln),un=new gi(L,ln,e,ur),R=new lf(L,ln),un.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),F=L.createFramebuffer(),ue=L.createFramebuffer(),de=L.createFramebuffer(),B=new ga(L),V=new od,H=new uf(L,ln,R,V,un,ur,B),dn=new fa(N),fn=new hr(L),dr=new mi(L,fn),pn=new ma(L,fn,B,dr),mn=new eo(L,pn,fn,dr,B),ar=new _a(L,un,H),nr=new _i(V),hn=new ad(N,dn,ln,un,dr,nr),gn=new ep(N,V),_n=new ud,er=new _d(ln),ir=new pi(N,dn,R,mn,v,s),rr=new cf(N,mn,un),fr=new tp(L,B,un,R),sr=new hi(L,ln,B),cr=new ha(L,ln,B),B.programs=hn.programs,N.capabilities=un,N.extensions=ln,N.properties=V,N.renderLists=_n,N.shadowMap=rr,N.state=R,N.info=B}y!==1009&&(M=new no(y,t.width,t.height,o,r,i));let gr=new hf(N,L);this.xr=gr,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ln.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ln.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(e){e!==void 0&&e!==ot&&(ot=e,this.setSize(it,at,!1))},this.getSize=function(e){return e.set(it,at)},this.setSize=function(e,n,r=!0){gr.isPresenting?x(`WebGLRenderer: Can't change size while VR device is presenting.`):(it=e,at=n,t.width=Math.floor(e*ot),t.height=Math.floor(n*ot),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(it*ot,at*ot).floor()},this.setDrawingBufferSize=function(e,n,r){it=e,at=n,ot=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)pr(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){x(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(lt)},this.setViewport=function(e,t,n,r){e.isVector4?lt.set(e.x,e.y,e.z,e.w):lt.set(e,t,n,r),R.viewport(_e.copy(lt).multiplyScalar(an()).round())},this.getScissor=function(e){return e.copy(ut)},this.setScissor=function(e,t,n,r){e.isVector4?ut.set(e.x,e.y,e.z,e.w):ut.set(e,t,n,r),R.scissor(et.copy(ut).multiplyScalar(an()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(e){R.setScissorTest(dt=e)},this.setOpaqueSort=function(e){st=e},this.setTransparentSort=function(e){ct=e},this.getClearColor=function(e){return e.copy(ir.getClearColor())},this.setClearColor=function(){ir.setClearColor(...arguments)},this.getClearAlpha=function(){return ir.getClearAlpha()},this.setClearAlpha=function(){ir.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=b.has(t)}if(e){let e=me.texture.type,t=S.has(e),n=ir.getClearColor(),r=ir.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,L.clearBufferuiv(L.COLOR,0,ee)):(k[0]=i,k[1]=a,k[2]=o,k[3]=r,L.clearBufferiv(L.COLOR,0,k))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,_r,!1),t.removeEventListener(`webglcontextrestored`,ei,!1),t.removeEventListener(`webglcontextcreationerror`,ti,!1),M!==null&&M.dispose(),ir.dispose(),_n.dispose(),er.dispose(),H.dispose(),V.dispose(),dn.dispose(),mn.dispose(),pn.dispose(),dr.dispose(),fr.dispose(),hn.dispose(),gr.dispose(),gr.removeEventListener(`sessionstart`,ai),gr.removeEventListener(`sessionend`,oi),si.stop()};function _r(e){e.preventDefault(),se(`WebGLRenderer: Context Lost.`),le=!0}function ei(){se(`WebGLRenderer: Context Restored.`),le=!1;let e=B.autoReset,t=rr.enabled,n=rr.autoUpdate,r=rr.needsUpdate,i=rr.type;U(),B.autoReset=e,rr.enabled=t,rr.autoUpdate=n,rr.needsUpdate=r,rr.type=i}function ti(e){pr(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ni(e){let t=e.target;t.removeEventListener(`dispose`,ni),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){hn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&hn.releaseShaderCache(e)})(e),V.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=tn);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ia(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dr.setup(i,r,s,n,c);let h,g=sr;if(c!==null&&(h=fn.get(c),(g=cr).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*an()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*an()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(ln.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?fn.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ri(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),mt===!0&&nr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ea(e,t,r),e.side=0,e.needsUpdate=!0,ea(e,t,r),e.side=2):ea(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),A=er.get(n),A.init(t),ce.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),ht=this.localClippingEnabled,(mt=nr.init(this.clippingPlanes,ht))===!0&&nr.setGlobalState(this.clippingPlanes,t),P!==null&&rr.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ri(o,n,t,e),r.add(o)}else ri(i,n,t,e),r.add(i)}}),A=ce.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ln.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ii=null;function ai(){si.stop()}function oi(){si.start()}let si=new mr;si.setAnimationLoop(function(e){ii&&ii(e)}),typeof self<`u`&&si.setContext(self),this.setAnimationLoop=function(e){ii=e,gr.setAnimationLoop(e),e===null?si.stop():si.start()},gr.addEventListener(`sessionstart`,ai),gr.addEventListener(`sessionend`,oi),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){pr(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(le===!0)return;P!==null&&P.renderStart(e,t);let n=gr.enabled===!0&&gr.isPresenting===!0,r=M!==null&&(me===null||n)&&M.begin(N,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gr.enabled===!0&&gr.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(gr.cameraAutoUpdate===!0&&gr.updateCamera(t),t=gr.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,me),A=er.get(e,ce.length),A.init(t),A.state.textureUnits=H.getTextureUnits(),ce.push(A),gt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pt.setFromArrayCamera(t):ft.setFromProjectionMatrix(gt,D,t.reversedDepth),ht=this.localClippingEnabled,mt=nr.init(this.clippingPlanes,ht),ae=_n.get(e,j.length),ae.init(),j.push(ae),this.info.render.frame++,gr.enabled===!0&&gr.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&ci(e,t,-1/0,N.sortObjects)}ci(e,t,0,N.sortObjects),ae.finish(),P!==null&&P.updateLights(A.state.lightsArray),N.sortObjects===!0&&ae.sort(st,ct),(nn=gr.enabled===!1||gr.isPresenting===!1||gr.hasDepthSensing()===!1)&&ir.addToRenderList(ae,e),this.info.autoReset===!0&&this.info.reset(),mt===!0&&nr.beginShadows();let i=A.state.shadowsArray;if(rr.render(i,e,t),mt===!0&&nr.endShadows(),(r&&M.hasRenderPass())===!1){let n=ae.opaque,r=ae.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)li(n,r,e,i[t]);nn&&ir.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];W(ae,e,n,n.viewport)}}else r.length>0&&li(n,r,e,t),nn&&ir.render(e),W(ae,e,t)}me!==null&&pe===0&&(H.updateMultisampleRenderTarget(me),H.updateRenderTargetMipmap(me)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),dr.resetDefaultState(),he=-1,ge=null,ce.pop(),ce.length>0?(A=ce[ce.length-1],H.setTextureUnits(A.state.textureUnits),mt===!0&&nr.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,j.pop(),ae=j.length>0?j[j.length-1]:null,P!==null&&P.renderEnd()};function ci(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pt:ft;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&en.setFromMatrixPosition(e.matrixWorld).applyMatrix4(gt);let i=mn.update(e),a=e.material;a.visible&&ae.push(e,i,a,n,en.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pt:ft;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=mn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),en.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),en.copy(e.boundingSphere.center)),en.applyMatrix4(e.matrixWorld).applyMatrix4(gt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&ae.push(e,i,c,n,en.z,s,t)}}else a.visible&&ae.push(e,i,a,n,en.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ci(i[e],t,n,r)}function W(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),mt===!0&&nr.setGlobalState(N.clippingPlanes,n),r&&R.viewport(_e.copy(r)),i.length>0&&ui(i,t,n),a.length>0&&ui(a,t,n),o.length>0&&ui(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function li(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=ln.has(`EXT_color_buffer_half_float`)||ln.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new ne(1,1,{generateMipmaps:!0,type:e?_:oe,minFilter:p,samples:Math.max(4,un.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:on.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(nt),(rt=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),nn&&ir.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),mt===!0&&nr.setGlobalState(N.clippingPlanes,r),ui(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),ln.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,di(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(nt,rt),d!==void 0&&(r.viewport=d),N.toneMapping=u}function ui(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&di(o,t,n,s,l,c)}}function di(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function fi(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ea(e,t,n){t.isScene!==!0&&(t=tn);let r=V.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=hn.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=hn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ni),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ra(e,s),d}else s.uniforms=hn.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=hn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nr.uniform),ra(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=fi(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ta(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ea(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function na(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=fl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ra(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ia(e,t,n,r,i){t.isScene!==!0&&(t=tn),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=me===null?N.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:on.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=A.state.lights;if(mt===!0&&(ht===!0||e!==ge)){let t=e===ge&&r.id===he;nr.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==nr.numPlanes||v.numIntersection!==nr.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===fi(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?ta(r,t,i,s,h):ea(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(R.useProgram(S.program)&&(T=w=C=!0),r.id!==he&&(he=r.id,w=!0),C||ge!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,_t.setFromMatrixPosition(e.matrixWorld)),un.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,H),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,H),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,H),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,H)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,H),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,H),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,H));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ar.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=ip()),w){if(E.setValue(L,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&aa(D,T),a&&r.fog===!0&&gn.refreshFogUniforms(D,a),gn.refreshMaterialUniforms(D,r,ot,at,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ie,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}fl.upload(L,na(v),D,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(fl.upload(L,na(v),D,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];fr.update(n,S),fr.bind(n,S)}}return S}function aa(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),et.copy(e.scissor),tt=e.scissorTest,R.viewport(_e),R.scissor(et),R.setScissorTest(tt),he=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),et.copy(e.scissor),tt=e.scissorTest}else _e.copy(lt).multiplyScalar(ot).round(),et.copy(ut).multiplyScalar(ot).round(),tt=dt;if(n!==0&&(r=F),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(_e),R.scissor(et),R.setScissorTest(tt),i){let r=V.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}he=-1};function oa(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=un.textureFormatReadable(e.format),t.__typeReadable=un.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){pr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=oa(o);if(u.__formatReadable===!1){pr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){pr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,ur.convert(c),ur.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=oa(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,ur.convert(u),ur.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let h=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await m(L,h,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(h),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ur.convert(t.format),_=ur.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ue),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,R.reset(),dr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return D}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=on._getDrawingBufferColorSpace(e),t.unpackColorSpace=on._getUnpackColorSpace()}},op={x0:-84,z0:-116,nx:169,nz:233,hill:"11138AILIC>:862.+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((()+/26:?FJJHC>6/*()*+*)((((((())**)(((((((((((((((((((((((((((((((((((*/475/+))(((((((((((((((((6679=CIJF@;86530,)(((((((((((((((((((((((((((((((((((((((((((((((((((((((()-16:@FMQROIB91+)*+*)(((((((()+,,*)((((((((((((((((((((((((((((((((((+05862.,,*)(((((((((((((((;<=?BGIHB<754320,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((*/5;AHPV[]XRH=3,**+*)((((((((*,..,)(((((((((((((((((((((((((((((((((),16996320.+)((((((((((((((=>@CGJJF?952110.+)((((((((((((((((((((((((((((((((((((((((((((((((((((((()+18@GOV]acaZNA5-+++)(((((((((),./,)(((((((((((((((((((((((((((((((((),158998752-*((((((((((((((9:=BHKJD=7421/-+*((((((((((((((((((((((((((((((((((((((((((((((((((((((((),2:BIPU[aff_RC7/,++)((((((((()+--+)(((((((((((((((((((((((((((((((((),/368:;;950*((((((((((((((248>EJIC=97530-*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((),18?EJNT[bd_SE:1-,*)((((((((()*,,+)((((((((((((((((((((((((((((((((()*-0369<<:71+((((((((((((((,-18@EFD@=;962.*)((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,049<@DJRY]ZRH>60-+)((((((((((*+,+*)((((((((((((((((((((((((((((((((()+-048::950+(((((((((((((()*,28?CDCB?=950,)(((((((((((((((((((((((((((((((((((((((((((((((((((((()**+-/136:@GNRROKC:3.,*(((((((((()+,,+*)(((((((((((((((((((((((((((((((((),/366641-*(((((((((((((((()-28?DFFDA>94.*((((((((((((((((((((((((((((((((((((((((((((((((((()))++***++,.27<BFIKKG?60-*)((((((((((*+,-,*)(((((((((((((((((((((((((((((((()*.1210.-*)(((((((((((((((()+/4;BHIIGD?80+((((((((((((((((((((((((((((((((((((((((((((((((()*+*+,,*)))))*,/48=BHLJC:3/+)(((((((((()*,--,*((((((((((((((((((((((((((((((((()+,-,+*))(((((((((((((((((*,04:BIMNMJD<2+)((((((((((((((((((((((((((((((((((((((((((((((((*,-,,--,*(((()*+.27>FKLG?60,*((((((((((()+,-,*)((((((((((((((((((((((((((((((((()))))(((((((((((((((((((),048=CJPSRNF=2+)(((((((((((((((((((((((((((((((((((((((((((((((),/0.-.0/,*)(()*+,/4;CILJC:2-*)(((((((((()*+,+*)))((((((((((((((()(((((((((((((((((((((((((((((((((((((()*.49>BFLQSQME;1+((((((((((((((((((((((((((((((((((((((((((((((((*.22/.0342/+)))+,-/39?EIID<3.+)((((((((((()*+*))))((((((((((((()*++*)(((((((((((((((((((((((((((((((((((,-17>CFILNNLHA8/*(((((((((((((((((((((((((((((((((((((((((((((((),143//279850-**+,.048<@CC@92.+*)(((((((((()***)))((((((((((((()+.0/.+)((((((((((((((((((((((((((((((((((/15<BFHIJIGD@;5-)((((((((((((((((((((((((((((((((((((((((((((((()-3530048;<:73/,+,.148;==<94/,,+)((((((((((()**))((((((((((((((*-3663/+))))((((((((((((((((((((((((((((((14:AEGGFED@<950+)(((((((((((((((((((((((((((((((((((((((((((((()+/4630159<?@>;61-+-048;;:63/,+++*)(((((((((()**))((((((()))((()+18<<82-++,,*))(())))(((((((((((((((((((((48?FHGDBA?<730,)(((((((((((((((((((((((((((((((((((((((((((((()+.37731259=ADEC>71,,/49;;840,*)*+*)((((((((((())))((())****)(()+/6=A@;5/-/11/,*))*+++*))((((((((((((((((((9=DIIFA>==:61-*)((((((((((((((((((((((((((((((((((((((((((((()+-28<941259>CFGGD>6/-05:<<:50+)()**)(((((((((((())((()+---,+)))+/5<BEC=72147840-,,--..-,**))(((((((((((((((@DIKJE@<;;:72.*((((((((((((((((((((((((((((((((((((((((((((((*,17?A<6247;@DFGGFB<4016:<=<82-)(()))(((((((((((((((()*-//.,*)),05;@DEB=967;>>940//01221/-,+*(((((((((((((((JLNNKE?9778740,)(((((((((((((((((((((((((((((((((((((((((((((*.4=DE?857;?BDDDEGFA93258:<=:5/*((()))((((((((((((((()+-..,*)),06;?BBA?<::=BED>85444566530.,*)((((((((((((((STTRLD=7434431,)(((((((((((((((((((((((((((((((((((((((((((()+07AHHA;9;>ABBBBEHIE=522369;:5/+)((())((((((((((((((((*++*)))+/49=??=;:::<AFJHC?<;:99;;961-+*)((((((((((((((XZYUME=720/00/+)((((((((((((((((((((((((((((((((((((((((((((),2:DJHA<;>@ABA@AEJLH?50./14763.*)(())*)(((((((((((((((())(()+-159;;975457:?EIIHECA><<==<71,*)(((((((((((((((Z]]YPG?940-,,+*(((((((((((((((((((((((((((((((((((((((((((((),3<FJHB==>@AA?>@EJMH?5.++-022/,)((()*+*)(((((((((((((((((()*-/1466530//0148>CGIIIFB>===;70+)((((((((((((((((Y]_]TJB<61-+*)((((((((((((((((((((((((((((((((((((((((((((((),3=FJGC@???@@=;=BHJG=3,))*-..,*(((()*++)(((((((((((((((((()+-/01210.,+,,-/37<AFIJHD@=<<961,*(((((((((((((()*Y]a_XOF@:50-+)(((((((((((((((((((((((((((((((((((((((((((((()+3=EHGDB@>>>=:89=CFD<3,)()*++)((((((*+*)(((((((((((((((((()*+,-...,+*))*+-037;AFIJHDA?<9751-*(((((((((((()*,W]bb]SJD>951.+)((((((((((((((((((((((((((((((((((((((((((((((+2<BEDCB?=<;:6459?CA;3-)(()))((((((()))(((((((((((((((((((())**+++*))(()+-0246;AFJJIGD@<;;94.*((((((((((((*+V[bd_WOID?:62-*((((((((((((((((((((((((((((((((((((((((((((((+2:?@@@?>;:963138=@>93.+)(((((((((((((((((((((((((((((((((((((()))))((()+-01236;AFIKKHC?>@@<4-)((((((((((())TZbfc^WQKE?:5/*(((((((((((((((((((((((((((((((((((((((((((((),29=>==<;98740027;=;730-+*)((((((((((((((((((((((((((((((((((((((((((((()+-/0026:?CGIHDA@BDA90+)(())****))((TZciie_YQIB<6/*(((((((((((((((((((((((((((((((((((((((((((((*.4:===;:87651./269974210.,*)(((((((((((((((((((((((((((((((((((((((((((())+,--.048<@CDB@@BCB<5.+**+-./.-,*)(TZckmje]TKC<5.*(((((((((((((((((((((((((((((((((((((((((((()+18<>?>;86542/-.0354201222/,)(((((((((((((((((((((((((((((((((((((((((((((()**++-048=@@?>>@A@>93/..024431.+)(RXbilje^ULD=6.*(((((((((((((((((((((((((((((((((((((((((((()-4:>??>:6321/-,-/11/..03442.*(((((())((((((((((((((((((((((((((((((((((((((()))*+.49>AA><<=>>>=:754456652.+)(OT]eigb]VOIB90*((((((((((((((((((((((((((((((((((((((((((((*/6;=>><841//-,,,-.-,+,03664/+)((()***)((((((((((((((((((((((((((((((((((((((((()*-4<CGGC>;;;<=??=;976542/,**+IOW_cb]YVSOH=2+((((((((((((((((((((((((((((((((((((((((((()+16:;;;951/-,,+,,,+*)*-147750,)(()*,-+)((((((((((((((((((((((((((((((((((((((((((),2;DLNKE?;99;=?@?>:741/,*+.1DJRZ^]XUUVTMA4+(((((((((((((((((((((((((((((((((((((((((((*-36788862/-,**+,,+*))*-147862-)((*-/.+)(((((((((((((((((((((((((((((((((((((((((((*.6@JQRME>9679<>@A@<61,**-4:AGOWZWRPRVWQD6,)((((((((((((((((((((((((((((((((((((((((()+056556630.-+))*++*)((*,025651,)(),/0-*(((((((((((((((((((((((((((((((((((((((((((()+08BKQQKC<6457:>CEC<3,)*09@@FNTUQLKNTWRE7-)((((((((((((((((((((((((((((((((((((((((()-26532332/-,*)()**)((()+.0243/+))*.10,)((((((((((((((((((((((((((((((((((((((((((((()+07@IMLG?83126;BHH@6-)+1:A@FMQPKFFKRVQF8.)(((((((((((((((((((((((((((((((((((((((((*.3530/0210-+)((())((()*+-011/,)(*-12/+)(((((((((((((((((((())*****))((((((((((((((((()+/5=DFD?82//16>DF@5-*,2:?BHOQMGBCHOSQG:/*(((((((((((((((((((((((((((((((((((((((()+/330-,.121/,)(((((()*+-.022/,*(),153.*(((((((((((((((((()*+,-./00/-,*))((((((((((((((()*-39<<950-,-16<>:2+*.4:>EKQRME@@ELQPH;0*((((((((((((((((((((((((((((((((((((((((),/1/,*+.1331-)(((()*,/2346750+)(*0783-)(((((((((((((((()*,.0124699742/-+)((((((((((((((((*,03320-+**,/342.**.5;?GMRSNE>=AHOPJ=1*((((((((((((((((((((((((((((((((((((((((),..,*)*.2442-*(()+-059;<<=<81+(),4;:3,)((((((((((((((()*-03578:=@A?<962/,*)((((((((((((((()+---+*))))+,--*))-29=FKQRMD=:=ENRL@3+((((((((((((((((((((((((((((((((((((((((*,-,*))*.2441,)(*,04:@EGFEEA:1+().7=:2+)(((((((((((((((*,058:<>@ACDCA?<952.+)((((((((((((((()**))((((()))))((*.38BGMOJB;8;DMRNB5,((((((((((((((((((((((((((((((((((((((()*,-+)()*-133/+))+/5;BIMONMJD:0*(*/7<70*((((((((((((((()+/49<>@ABCDEDDCA>;73/+)((((((((((((((((((((((((((((((((*-1=BHJG@96:BKQNB5,)(((((((((((((((((((((((((((((((((((((()*,,*)()*-021.*(),17>FLOPPPLD8.)(*/683-)(((((((((((((((),06;>??@@ABCCCCCA?<83/,*((((((((((((((((((((((((((((((((*,8<BED?968?GMKA4,)(((((((((((((((((((((((((((((((((((((()*++*)()*,.0/,)(),17=CFHJLMI@4+)(*/440+)(((((((((((((((),059::::;<=>>?@@A@?<840,)(((((((((((((((((((((((((((((((()47<AB?:66;BGF>3+((((((((((((((((((((((((((((((((((((((()**))(()*,..-*)()+/38;=>@CEB:0*((*.11-*(((((((((((((((()+.134444456789:;<=>=;74/+)((((((((((((((((((((((((((((((((/38<?>:657<A@91*(((((((((((((((((((((((((((((((((((((()**)(((()*,-,+)(((),.13446:<:3,)()*-/.+)(((((((((((((((()*,-......./01234689;:962-*)(((((((((((((((((((((((((((((((,/37;<:6347::5.*((((((((((((((((((((((((((((((((((((()***)((()**+,+)((((()*,../0342.*(()*,-,*(((((((((((((((((()**********++,-/024678630,*((((((((((((((((((((((((())))))*+.16996212551,)((((((((((((((((((((((((((((((((((((()**)(((()**+,+)((((()*+,,,-//-+)()*+++*)((((((((((((((((((((((((((((()))**,-/135542/+)(((((((((((((((((((((((()*,--,()*-16862/011/+)(((((((((((((((((((((((((((((((((((()***)(((())+,,,*)((()+,,,,---,*)))++++*)(((((((((((((((((((((((((((((((((())*+-/12321.*(((((((((((((((((((((((()+.133(((*.3762//00-*((((((((((((((((((((((((((((((((((((()****)(((()+-..,+*))*./.--./-+)(),..-+*)((((((((((((((((((((((((((((((((((((()*+-/111/,)((((((((((((((((((((((()+0589((()+04520/1/,)(((((((((((((((((((((((((((((((((((((()***)(((()+-/00/-*)+/20..//-*()+/21.+*)((((((((((((((((((((((((((((((((((((((()+,.000-*((((((((((((((((((((((((*07:;((((),021//10,)(((((((((((((((((((((((((((((((((((((()*++*)((()+-/132/+)+/1/-,-,+)()-353/+)((((((((((((((((((((((((((((((((((((((((()*,.//-*)(((((((((((((((((((((((*/599(((((*,..-.0/+)(((((((((((((((((((((((((((((((((((((()*,+*)((()*+-/11.*)*,-,****)((*/474/+)(((((((((((((((((((((((((((((((((((((((((()*,-.-+)((((((((((((((((((((((()-244)(((((*+++-/.+)(((((((((((((((((((((((((((((((((())(()+-,*)(((())*,..,)(()*))((((((*.452.*)(((((())((((((((((((((((((((((((((((((((((()*,--,*((((((((((((((((((((((((*./.*))((())))+,,*(((((((((((((((((((((((((((((((((()*))(*,-,*)((((((()++)(((((()))((((*.230,*(((((())((((((((((((((((((((((((((((((((((((()+,,,*)((((((((((((((((((((((()+++,+*)(((((()*))((((((((((((((((((((((((((((((((()*+*)(*+,+)((((((((())((((())*+*)(()+.00-*)(((((())((((((((((((((((((((((((((((((((((((()*+,,+)(((((((((((((((((((((((()))/.+)(((((((((((((((((((((((((((((((((((((((((()*,,+)()++*)(((((((((((((())*,./-*))+-01.+)((((((((((((((((((((((((((((((((((((((((((((((()*+,+)(((((((((((((((((((((((((((20-)((((((((((((((((((((((((((((((((((((((((()*-0/,)()**)(((((((((((())*+-/1330-+,.243/+)((((((((((((((((((((((((((((((((((((((((((((((()*+,+*(((((((((((((((((((((((((((41-)(((((((((((((((((((((((((((((((((((((((((*-130,)(())(((((((((((()+,.03677740/036850+)((((((((((((((((((((((((((((((((((((((((((((((((*+,+*)((((((((((((((((((((((((((30,*))(((((((((((((((((((((((((((((((((((((()+/330,)((((((((((((((()+/257:<;:7522357861,)(((((((((((((((((((((((((((((((((((((((((((((((()+,,+)((((((((((((((((((((((((((0.,+++*)()))((((((((((((((((((((((((((((((((*-020-*((((((((((((((()*.37;>AA=85222346640,*(((((((((((((((((((((((((((((((((((((((((((((((()+--,*((((((((((((((((((((((((((...00/-+*+++)(((((((((((((((((((((((((((((()+.//-+)(((((((((((((()*,05:>BDC<40//011121/,*((((((((((((((((((((((((((((((((((((((((((((((((),./-+)(((((((((((((((((((((((((01467530000.+)(((((((((((((((((((((((((((()*-..,*)((((((((((((((()+/37;?CD@8/++,------,+)((((((((((((((((((((((((((((((((((((((((((((((((),/0/,)(((((((((((((((((((((((((79;<<;977763-*((((((((((((((((((((((((((((*,..,*)((((((((((((((((*-16:=?A@:2+))***)))))))((((((((((((((((((((((((((((((((((((((((((((((((*-010-*(((((((((((((((((((((((((?ABB@><<<=:5/*))((((((((((((((((((((((((()*--,*)(((((((((((((((()*.38<==<93-)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+.232/+)((((((((((((((((((((((((GHHEB>=>??<6/+**)(((((((((((((((((((((((()*,+*)((((((((((((((((()+.49<<:72.*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),04652-)((((((((((((((((((((((((KLLID?=>?@=71-++*)))(((((((((((((((((((((()*)(((((((((((((((((()*,059:951-*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*-27:95/*((((((((((((((((((((((((JLMKGA=<>?>:40.-,++*)((((((((((((((((((((((((((((((((((((((((()*,0489840-*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+/4:>>92,)((((((((((((((((((((()*DFIJGB<:<?@>:6320/-,+)((((((((((((((((((((((((((((((((((((((()+-05:<:50,*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*.27=BB<4.*((((((((((((((((((()*-0;=@CC?979>BC@<9862/.,*)((((((((((((((((((((((((((((()))((((()+.25:==81,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*,05;AFE?7/*((((((((((((())**+,.17<668::8424;ADC@?>;50-+)((((((((((((((((((((((((((((()*+*)(((()-28<?>;5.*((((((((((((((((((((((((((()(((((((((((((((((((((((((((((((((()+/38>DHFA81+)((((((((((((),/136;AIO543210.-06<@@@AB?70+))((((((((((((((((((((((((((((()+,+)((((*.5=BB>70+)((((((((((((((((((((((((((())(((((((((((((((((((((((((((((((()+.26;AGHFA91+)((((((((((()+06=CJPW_f641.,+**,069:<@C@8/*)((((((((((((((((((((((((((((()+--,)(((().6?EC<3-)(((((((((((((((((((((((((((()))(((((((((((((((((((((((((((((()+.159>DGGD?81+)((((((((((().6BMXaglsy530-*)((),/136<@>70+)(((((((((((((((((((((((((((()*-00-*(((()-5?DB:1+)(((((((((((((((((((((((((((()))))(((((((((((((((((((((((((()*+.148<@DFDA<6/*((((((((((((+3@P`mty}431.+)((()*,-18<<61-+)(()))((((((((((((((((((((((),0440+)((((+2;A?8/*(((((((((((((((((((((((((((((()**))(((((((((((((((((((((((()*,.148;>ACCA=93-)((((((((((()-8I[lw|~542/,)((((()*.5::741/,***+*)(((())(((((((((((((()+/4773-)((((*/7<;6.*(((((((((((((((((((((((((((((()*+*))((((((((((((((((((((()*+,/147:>AAA@=950+)(((((((((((*0=O`muvwz763/,))((((()-3:<:8640.-..,*(()***)(((((((((((((*.37873.*((((),1672,)((((((((((((((((((((((((((((((()**))(((((((((((((((((((()*+-/1468<@BA?<951,)((((((((((((+3@P_hlmnt~851.+++*)(((),3:==<;963221.+))*++*)((((((((((((),279863.*(((((*-11.*(((((((((((((((((((((((((((((((())*))(((((((((((((((((((()+,.13579<@A>;841-*(((((((((((((,4BP[behls}630-,...+)(((+18<<=>=;8763/,*+,,+*)(((((((((((()-49:841-*)(((()*,-+)((((((((((((((((((())))(((((((((()))(((((((((((((((((((()*,.02468;=>=:730-*)(((((((((((()-6COY_diow42/./131.+)((*.489:=?><;850-,--,*)((((((((((((()-48851.,*(((((()**)(((((((((((((((((((*,..,*(((((((((((((((((((((((((((((((()*,.0257:<=<962.,*)((((((((((((().7CNW_gou{421125641-*(()+03459=?><9510010-*((((((((((((()*.3640-+))(((((((((((((((((((((((((((()-2783-)((((((((((((((((((((((((((((((()*,.0369;<;951-+)(((((((((()***)+09DNWaluz~443469:840,)(()+-.049<=;9744553.*(((((((((((((*-132/,*)((((((((((((()((((((((((((((((*/8AC;2+)((((((((((((((((((((((((((((((()+-0479:9741-*)((((((((()*-/0.,-2:DMWbnvz{|}4336:=><83.+)(()*+,048999889:95/*((((((((((((),143/+)(((((((((((((()*))((((((((((((((*/:FIA5-)((((((((((((((((((((((((((((((()*-0467752/,*)((((((((()+/4652/04<DLUakqsrrs0026<ACA<72-)(((()*,03678:<>><60+)(((((((((((*.352,)(((((((((((((()*++*)((((((((((((().8DHA6-)((((((((((((((((((((((((((((((()*,/2442/-+)(((((((((((+07<=94238?FLS[bfggfg,-/5=DGE@:4.*)(((((*-0368:=@@<5/+)(((((((((((*/440+((((((((((((((((*+,+*(((((((((((((),4>B=4,)(((((((((((((((((((((((((((((((()*,.//,+))(((((((((((*/7@B?:658=DJMPSWZ]][[)*-4<CGFB<60,*))((()+/3568;?>:3.+*)((((((((((*.22-)(((((((((((((((()+-,+)(((((((((((()+18;81+(((((((((((((((((((((((((((((((((()*++*)(((((((((((((),4>DD?978<BINOMLMPRRRQ(),29@DDA=940-,+)(()+/24569<;71-+*)(((())(((()-0/+)(((((((((((((((()*,,+)(((((((((((()+0684/*(((((((((((((((((((((((((((((((((((())(((((((((((((((*09BEA<88:>ELQQMIGHJJIH()+06;?AA@=8410.+)()+.133589851.+*)((()))(((()+--*(((((((((((((((((()**)((((((((((((()+1673.*((((((((((((((((((((((((((((((((((((((((((((((((((((),3<AA=9779>EMQROICAAA@?((*-16:=ABA<742/,)((*-/01367641.+)(((()*)(((((*++)((((((((((((((((((())((((((((((((((),3884.*((((((((((((((((((((((((((((((((((((((((((((((((((((*.4;>=:7557<DKPRPIB<:988(()+-04:@DC=742/,)(()+-.0245430-+)(((()))((((()**)(((((((((((((((((((((((((((((((((((*.4995/*(((((((((((((((((((((((((((((((((((((((((((((((((((*-15898631039@GKMLG?84321((()*,07>CB<62/-*)(()*+,.13431.+)((((())((((((())((((((((((((((((((((((((((((((((((()*.37850+)((((((((((((((((((((((((((((((((((((((((((((((((()-1454321.,,/5<ADED@:3/--,(((()*/5=A@:4/,*)(((()*+.1442/,*(((((((((((((((((((((((((((((((((((((((((((((((((((((*,03542-*(((((((((((((((((((((((((((((((((((((((((((((((((*.231/.-,*))+17<=<:73.+**)(((((*/6=?>82.+)(((((()+.3552/,)(((((((((((()))))(((((((((((((((((((((((((((((((((((()*,.1341-*)(((((((((((((((((((((((((((((((((((((((((((((((*,..,+**)((()-26642/-*)((((((()+18=>;72.,*)((((()*.3652.+)((((((((((()+,,+))((((((((((((((((((((((((((((((((((((()+.3673.+)(((((((((((((((((((((((((((((((((((((((((((((()***))(((((((*.00-,*)(((((((((),29==9520.+)((((((*.2430-*)(((((((((()+-/.+)((((((((((((((((((((((((((((((((((((((()-3:=<70*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,+*)(((((((((((),27;:7421/-*((((((*-010-*)(((((((((((),./.+)((((((((((((((((((((((((((((((((((((((()-4=DE?5,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))(((((((((((((),058852100.+)(((((),..,*)(((((((((((()+-.,*(((((((((((((((((((((((((((((((((((((((()-5?HJD7-)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())(((()+.25530/00.,)((((()+,+)((((((((((((((()++*)(((((((((((((((((((((((((((((((((((((((()-5@IKD7,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*++,,(((((),0221/.///,*((((()*+*)(((())))(((((((()))(((((((((((((((((((((((((((((((((((((((((*.6AJKC6,((((((((((((((()))(((((((((((((((((((((())(((((((((((((((((())*))*,.1357((((()+.00/.-.//-+)(((()++*))))*+,+*)((((((((((((((((((((((((((((((((((((((((((((((((((),19DLLC6,)((((((((((((()***)(((((((((((((((((((()**)((((((((((((((()*+-.-,,/37<@C((((()*-./.---./.,*(((()+,,,,+,-./-+)((((((((((((((((((((((((((((((((((((((((((((((((((*.4>IQOE7-)((((((((((((()*++)((()))))((((((((((()+,,)((((((((((()***+.26630025:@FJ((((((*+---,,,-./.+)((()+.0000000/-+)((((((((((((((((((((((((((((((((((((((((((((((((((*/8DPXUI;0*((((((((((((()*++)(()+--,+))(((((((()+./-*((((((((()*,...17>A?:6557:?DH(((((()*+,,,++,-..-+)(()+.2444421/,*(((((((((((((((((((((((((((((((((((((((((((((((((((*1;IV][OA4-)((((((((((((()))((),0331.+*))(((()),/22.*(((((((()+.25548@HLHA<:::;>AC((((((())*+++*+,-.-,*(((*.1445431/,)(((((((((((((((((((((((((((((((((((((((((((((((((((+2>LX__UH;1,)(((((((((((((((()+06:;72.,+**)))*,0474.*(((((((),06<?>;=DLPMGA>=>@BBB((((((((()*****+,--,*(((),.012221/,)((((((((((((((((((((((((((((((((((((((((((((((((((),4@MV]^YOC91,*)((((((((((((()*-3:@@<620/.,+++-05:<70*((((((),19AIMJD?BHMOLGBACGJJH******)((())))*++++*)((((*+,-//0/-+)(((((((((((((((((((((((((((((((((((((((((((((((((()-5AMTX[ZUMC:4/,*)))(((((((()*-17>CD@;7531/.--/39@B<3,)((()*-2;EOX]WMC?AGNQNIEGNTTR,,,-.-,*((())))***))(((((()*+--,+*)((((((((((((((((((((((((((((((((((((((((((((((((((()-7CLQTUWWSLE>72.,+*)(((((()+.38>CEEB?<97541/-/4<CFA7.)(()+.3<GS_hkdWJA>BLTVQLLRX[Z--./00.+)((((()**))((((((((*+,+*)((((((((((((((((((((((((((((((((((((((((((((((((((((().8DLOOPRTTRMG@93/-+)((((()*.4;AEGGECA><::961./3:AEC:0*(),05<GTbowxqcUH@@IU]ZSPQVYZ--../0.+)((((()**))((((((((*++)(((((((((((((((((((((((((((((((((((((((((((((((((((((((*/9DLNLLMOPQOLF@83/,*(((((),18@GJJGCA@?>?@?:3/.16<BB;1+)*/6=EP_n{{oaRE@FS^a]TPPRT.-,,,-,+)(((()*+++*)((((((()*))(((((((((((((((((((((((((((((((((((((((((((((((((((()))+0:ELMKIIJKLLKHC<50,*((((()-3:AGJIEA??@BDFD>50/04:@A;1+),3=FNYgvzlZI?CP^fcZQLJK0.,+****)(((()+---,+*((((((()((((((((((((((((((((((((((((((((((((((((((((((((((((()*+,.2;ELNKGEEFFGGFB;4/+)(((((*-39>CFEB>=>BFKLH@72014:?@:1*).8EQZbmzt`K>?K]gh`ULHF31.+)))))((((*,.//.-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-/25<DKMJFCBAABBA?:3.*)(((((*-269<?@?<;=CJPPI@720039?@;1+*0>O]gnu~xcL=;FWdgcZQKH530-*)(((((()+.111/-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,/36;BHJIEB?=;;;;;83-*((((((*-13468:;:9<DMROF=50-.29?A<3++2BUgsz~ycL<7?MZab]WRO530-+)((((((),02320-+)((((((((((((((((((((((((((((((((((((((((((((((()))))((((((((()+-038=CGHFB>:7555762-*((((((*-011125788;CKNJ@81-*+08@C?6-+2BWkyt_J:47BNX^_]ZY20.,*)((((((),/3430.+)((((((((((((((((((((((((((((((((((((((((((((()*++,,+*)(((((((()*+.28>DIIFA;51/0231-*((((((*-/0.-.0368:?EGB:3.*)*0:CFB8/+1@Tgv|mYF9129DQZ`cde.-+*)((((((()+.1220.+)((((((((((((((((((((((((((((((((((((((((((()*+-/1220-*)((((((((()*-29AJOMG>6/,,-/.,*((((((*-00.,,-04789<=940,)(*1=GJD9/+/:J[ju|}{z{zseUF:2/4>KV`glo+*)((((((((()*-/010/-*((((((((((((((((((((((((((((((((((((((((()*,.148:;:71-*(((((((((((*-3=IRSMC80,*+++*)((((()+.121/--/24333320.+)(+3?JKC7-*,3>KXckljjlnkbVJ>4/1:FR]gnq))(((((((((()*,./010.+)((((((((((((((((((((((((((((((((((((((()+.248=ADDB=6/+)(((((((((((*.7DPUOE:3.+*)))(((((()+/467520/00.-,,,,+*((+2?HH>2,*+.3;FPWXWW]`b`ZQE8008CNYbhj(((((((((((()*,-./00/+)((((((((((((((((((((((((((((((((((((((),169;?DIKLIC91+)((((((((((()+2>JQND;51.+)((((((((),17<=;852/,*))))))(((*/9A@7/,-../28?EGGINTY]]WJ<1/5@JRY]](((((((((((()*,-....-*)((((((((((((((((((((((((((((((((((((((+07;<=?DIMOMF;2+)(((((((((((().8DLKD=840+)((((((((*-3:??=:73.*)(((((((((),2771-/34200148;>AFLSZ^ZN?3.2:BHLMM(((((((((((()+-.-,++*)((((((((((((((((((((((((((((((((((((((),389889<BGKJC:1+(((((((((((((),3>HJF@;60,)((((((((*.4;>=:752.*((((((((((()+./--39:8532137=CHNU]`]QA4--28<?@@((((((((((((),..-*)))((((((((((((((((((((((((((((((((((((((()+/2100136:?@<60*((((((((((((((*0;FLIC=70+)((((((((*/5;<:75430,)((((((((((()***.6=?=;:7449BIPW^dgaTC5.,/2579:((((((((()))*-..,)((((((((((((((((((((((((((((((((((((((((((()*++*+++-/2330-*((((((((((((((*0:FNLF?6/+)((((((()+06;<:768861,*(((((((((((((+1:ACBA@=87<EOW`ioofVE810355579((((((()****+-.-+)(((((((((((((((((((((((((((((((((((((((((((((((((())*++,,+)((((((((((((()+0:GPPI?6/*(((((((()+17<=<:<?A>81,)((((((((((((+3>EGGGFC=9=FP[fryvjYH:45:<;::;((((((()+,,,,,,+)((((((((((((((((((((((((((((((((((((((((((((((((((((((())))((((((((((((((),2;GPQJ?6.*(((((((()+17<?@@CHKG?6/+)(((((((((((,4?GKLLLHA<=EO]iw~zl[J=7:@DC@>=((((((()+-.-,+*)((((((((((((((((((((((((((((((((((((())(((((((((((((((((((((((((((((((((((*.4=HOOI?5.*(((((((((+06;?CGMRSNE:1,)(((((((((((+3>GMPQQMGA@FP]lz{m]L@:=DJKHCA((((((()+-.-+))(((((((((((((((((((((((((((((((((((())))(((((((((((((((((((((((((((((((((()+/6?HLLF<4.*(((((((((*/5:?ENVZYQF;2,)(((((((((()+1:EMRTUSNHGKS`o||n^OD>@GORPKH(((((()*,..-*)((((((((((((((((((((((((((((((((((((()**)((((((((((((((((((((((((((((((((()*,07@FIGA92-*(((((((((*/49>GR]`[PD:2.+)(((((()*+,-17@IOSUVTQOQXcp||o`SICDJRWWTP((((()*,-..,)((((((((((((((((((((((((((((((((((((())))((((((((((((((((((((((((((((((()))*+-07?DEB=50,*(((((((((+/48>HU_aZNC;740,*)((()+-01247=DJNQTWXXZ^fq{{pcWNIHLSY[[Y(((()+.///-*)((((((((((((((((((((((((((((((((((((()))((((((((((((((((((((((((((((((()*+++,-/4;@@>82-+)(((((((()+047>IV__XMD@>=83.+*)(),/36789;?DFJOU[^`djry|xod[TOLMRX]``((((*.121.,)((((((((((((((((((((((((((((())((((((()(((((((((((((((((((((((((((((((()*+----,.17;<:4/+*(((((((((),037>JU[YSKEDED@:51-*()*-158999;>?BGOW^bgkpttqkd^YUPORX^ce((()+/330-*)((((((((((((((((((((((((((((()((((((((((((((((((((((((((((((((((((((((((*,.0/.--.37972-*)(((((((((),/26>IQTQKFDEGFC>;72,)()*-15776789;?FOX_dhjjifb_^]YTQQV]cg(()*,022/+)((((((((((((((((((((((((((((())(((((((((((((((((((((((((((((((((((((((((()+/110.,-04751,*)((((((((()+-/4=FKKHC@@CEC@=;83,))*,.035533468;@HQX]`_^]ZXY[]YTPORX_d()*+.010-*((((((((((((((((((((((((((((()))(((((((((((((((((((((((((((((((((((((((((()+.1210.-.2540,)((((((((((()+.3:@CB?<;=@@=9653/+)+/35789853479;?FNTWWURPNMPTUTOJHJPX])*,-/00/,)((((((((((((((((((((((((((((()*)(((((((((((((((((((((((((((((((((((((((((((*-02320..143/+)((((((((((((*,17;<;977:=<72/.-*)*/7>ABCB?;78<>?BHOTURMHEBBDHJHEA?AGNS,-..///.+)(((((((((((((((((((((((((((()**)((((((((((((((((((((((((((((((((((((((((((()+.134310132.+)(((((((((((()+/47875348;93.+*)((+2=GLOPOJD>>BEFGKQUTOGA<878:<;9767=CH//.....-*((((((((((((((((((((((((((((()*+)((((((((((((((((((((((((((((((((((((((((((()*-147741231-*)(((((()))(())*.26642015861,)((((+3>IPVYZUMFEHKLKMQUSMD<61//0000/./38<10.-,--+)(((((((((((((((((((((((((((()*++)((((((((((((((((((((((((((((((((((((((((((((*-169:73110-*)(((((()***++++-1552/-/2430,)((((+1;EMU]`^VNKLONLLOSRKA93.+*++,,+++-021/-++,+*)(((((((((((((((((((((((((((()+,,)((((((((((((((((((((((((((((((((((((((((((((*-27;=9410.,*(((((((*+,.021.-/120-+-/0/-+)(((),2:AHPZab]TNMNLIHKONH>61.,,,-...-,++,.,*)**))(((((((((((((((((((((((((((((),.,*(((((((((((((((((((((((((((((((((((((((((((()-27=?<50.-+*(((((()*,/48:71,,--,*)*+,++*)((().5=BGMU]a^WPKHEBBEIIC:411111356641/-+**)(()(((((((((((((((((((((((((((((((*-/-*(((((((((((((((((((((((((((((((((((((((((((()-28>A>70-,+*)((((()+/4<AA<3,)**))()))))))(((*/8@EGJPV[[VOHB=:;=@@<6226899;>@?=9620))))(((((((((((((((((((((((((((((((()+.0-*(((((((((((((((((((((((((((((((((((((((((((()-29?B?92.,+*)(((((),1:DJH?4,)((((((((((((((()-5=BDFINSURLE=6345774104;?ABDGIIFB>;9()**)(((((((((((((((((((((((((((((((),01.*((((((((((((((((((((((((((((((((((((((((((((*.3:@CA;4/,+*)(((((),4?LQMB6-)((((((((((((((()+05:<>AFJMMIC:2...//.-/5<CGIKOQQNJHFD()**)((((((((((((((((((((((((((((((()-12/*((((((((((((((((((((((((((((((((((((((((((((*/5<ACA<60-+*)((((()-5BOUOD7.)((((((((((((((((),/259<ADGGF@80+******-2:AGKPUXXVSRRR()))(((((((((((((((((((((((((((((((()-240+((((((((((((((((((((((((((((((((((((((((((()+07>BC@;60-+*)((((()-5ANSOD9/*((((((((()**)(()*,/258=@BBBA=6.*((((()+.5<CJQX]^]]]^`((((((((((((((((((((((((((((((((((((*.351+)(((((((((((((((((((((((((((((((((((((((((()-3:@BA=94/,+*)(((((),3>HMJB90*(((((((()+-.,)(),047:>BDC?=:72,)((((((),17>GPW^bddgjm((((((((((((((((((((((((((((((((((((*.573-)((((((((((((((((((((((((((((((((((((((((((*/6=AA>:51-*))((((((),29@CB>6/*((((((((),01.*))-16;?DGHD>841-*((((((()+/5;CLT]djmqvy((((((((((((((((((((((((((((((((((((*.6:6.*(((((((((((((((((((((((((((((((((((((((((),19?A?;62.+))((((((()+058::83-)((((((((),131,))+/4:@EIID;3.+*)((((((()+.38?GP[fov{((((((((((((((((((((((((((((((((((((*/7<91+(((((((((((((((((((((((((((((((((((((((((*.5=AA=73/,*)(((((((()*-01232/,)(((((((()+1651,))+/5:?CD?7/+))(((((((()*,05;CMZgr{(((((((((((((((((((((((((((((((((((().8?=4,)(((()))(((((((((((((((((((((((((((((((()-2:@B@:40-+)(((((((((()+,,-./-+)(((((((((+29<82,**+.158961,))**)((((((()*-18@KWepx(((((((((((((((((((((((((((((((((((().8AA9/*(((())))(((((((((((((((((((((((((((((()+07>BB=61.+*)(((((((())))))*+,-,*(((((((((+3=CA:3/,**+-./.,+++,,*)((((((()*.4<FR]gov~(((((((((((((((((((((((((((((((((((().9DG?3,)(((()**)(((((((((((((((((((((((((((()+.4;AC?93.+*)((((((()***)(((()*,+)(((())(((+3?HIB;61.+***++,./00.+)(((((((()+/6?HRZbktz(((((((((((((((((((((((((((((((((((().9FLE9/*(((()***))((((((((((((((((((((((((()*.38>A@;5/,*)((((((()+-.-+)(((()**)((()**)((+4BLOJC>940.---.157741-*)(((((((()+07?GPXbls(((((((((((((((((((((((((((((((((((()-9GOK?3,)(((()*+**))(((((((((((((((((((((()+.27<?@<60,*)((((((((*-121.+)(((())(((()++*)),5CMQNJGB=854456:>@?:4/-,+)(((()))+.29AJT_jq(((((((((((((((((((((((((((((((((((()-8GQPE9/*((((()*++**))(((((((((((((((((()*,/27;>?=82-*)(((((((()+.3552.+)((((((((()+,+)*-6AJOPONLHC>=>>@DHIF?72110,)(()+-..037>HS`lt(((((((((((((((((((((((((((((((((((()-8GSUL?4-)((((()*+++*))((((((((((((((())+.148<>><82-*)((((((((((*-15640,)((((((((()*,,,,/6?EJMPRSQLGFFGHLPPKB835871+))+035667:?GS`mu(((((((((((((((((((((((((((((((((((()-7FSYRF;2,)((((()**++**)(((((((((((())+-158:=??<82-*)((((((((((()*.232/+)((((((((((*-02237>DHKOSVWTOMMNPSUSKA858>>8/**-4:>??>?BHQ]iq(((((((((((((((((((((((((((((((((((()-7ES[XNC80+)((((())****)((((((((())*+-/38<>>>><72-*)((((((((((((()+-/.,*)))((((((((+06:99<BHLNQTXZYUSTUVXWQH>76<CE>4,*.6=BDDDDFIOYbh(((((((((((((((((((((((((((((((((((()-6DR[[TK@7/+)(((((()))))((((((())*,.036:>@@?=;71-*)((((((((((((((()*++*)))))((((((),4;??>BJRVVWY[^][Z[]][VND;79@GJC8-*-4;?ABCDEHMT[`(((((((((((((((((((((((((((((((((((()-5AOY[YRI?5.*)((((((((((((((((()+-047:=@AA?<961-*(((((((((((((((((()))((())(((((((*.6=??@GQZ^^^_abcbbcdc^UKA:8:AIKE:/*+0578:<>ADIPVZ(((((((((((((((((((((((((((((((((((()-3>KUZZWQG=4.*)((((((((((((((((),/39>ACB@>:841-*)(((((((((((((((((((((((((((((((((+06:;;?FPY^__adfghikliaUJB<:;AHID9/*)+./0148<AGNTX((((((((((((((((((((((((((((((((((((),2<HRWYXUOE<4.+)((((((((((((((()+.4:ADC@<8530-*)((((((((((((((((((((((((((((((((((*.2446;BJPTVY]adgiloplcWME@==@DE@6.)()***,05<CJQW[(((((((((())))((((((((((((((((((((((),1:FOUXXVSMD<5/,*)((((((((((((((),17>A@;730.,*)((((((((((((((((((((((((((((((((((()+--.05:?CFIMSX]`dgklibYQKFB???>92,)((())+/7@JSZ`c((((((((()*,-+)(((((((((((((((((((((),1:EOUWWVTQKD<50-+))(((((((((((((*.39<;62.-+*)((((((((((((((((((((((((((((((((((((()))*+.1358<AGKOSW]_aa]YUQLF@=:73.*(((()*,19DP[chk(((((((((*-00-)((((((((((((((((((((()+1:DNUXXVTROJD=62.,*))((((((((((()+05862.,*))((((((((((((((((((((((((((((((((((((((((())*++-/38<?ADHMQSUVVVSNHA<730-+)((()*-19ER]ekm(((((((()+/21-)((((((((((((((((((((((*/7AKSXZXUSPMIC=730.,+)(((((((((((*.353.+*)(((((((())((((((()((((((((((((((((((((((()***))))+.24568<@DGJNRTSNHB=7420.+)(((*,08CNX`fi((((((((*,01/+)((((((((((((((((((((((),3;DNV[[XTPMKGB=9520-+)((((((((((*-12/,*)((((((()**)(((()***)((((((((((((((((((((()+.00-*)(),-../259<?CIOSROJE@;8763.*((()*.5>GPW^b((((((((*,..,*((((((((((((((((((((((()*.5=FPX]ZVPMJHFC?;840-*((((((((((*-//,*)((((((()*++*)(()+-.-*)((((((((((((((((((((*.4895/*))***+.1468;@HOUVSOJE@===92+)(((),18@GOX^(((((((()+++*)(((((((((((((((((((((((()+/5=HRYZVPLIIHGEB?:4/+)(((((((((*-.,*)((((((()*,,+)(()+.00.+)((((((((((((((((((()+1:AC>6.*)))),15778;AJT[][WRLFDDB=5-)(()*,/4;BKU]((((((((())))(((((((((((((((((((((((((()+.5>ISWVPJHHJJIFC>70+)(((((((((*++*)(((((((()*++*)((),/10-*(((((((((((((((((((()-5@JMI@5.+*)+/6:978<EP]ehfa[SMKJG@7.)()+./15;CMX`(((((((((((((((((((((((((((((((((((((((()*.5?IQRNHFHKKIEA<60+)((((((((()*))((((((((()***)(((*,./.+)((((((((((((((((((((*0:GRXUK@72/--28:968?IVcnrqle]VSPKC90*)+0577:AKWag((((((((((((((((((((((((((((((((((((((((()*/6>FJHECFIIE@;61-*)(((((((((((((((((((((())))(((()+,,+*((((((((((((((((((((),3?MZbaXMC>941378658@LZgrwxtnf`]XRI>3,*-5=@@BJWcmq(((((((((((((((((((((((((((((((((((((((((()+.4:>@?>@CB>940-+)(((((((((((((((((((((((((((((((())))(((((((((((((((((((((*/7DSbkldYQKF>7456559ALXenuxyvpkfaZQE8.+/9CIJLTbox{((((((((((((((((((((((((((((((((((((((((((()*-047879:950-+))((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+2=JYhrsmd]YSH=545679?HR]emty{yuqkdZM>1,/:HQUX_kw((((((((((((((((((((((((((((((((((((((((((((()+-/11110-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((().8ER`ltvrlgd]PA623578;BJSZblu{}{wrlcTC5-/:IX`ejs}((((((((((((((((((((((((((((((((((((((((((((((()+,,,+*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((+3@N[fmrrqpni`QA5//1347<CIPXbmtxxwuqiZI9//8I[iqv|(((((((((((((((((((((((((((((((((((((((((((((((()))))((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((().9HVagjjjmooi]M>2,*+-.15;AGOYbjnoopoj_N>2/7G[ly((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))(()+3@O[acb``ekleXH:0*)))*+/49>FOX^acdfhg_QA505CViy(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))**))((((((((()))(())*+,,*)().7ERY[YWUW]df`SD7.*(((()+-16=FMRUWX[_`[PB603>Nas(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()***)))))))()))***++,---,*)(((((()*+++***+-/0/,)(*/9ENSROLLNU]_ZM?4-)((((()*,/6=CHKLNQUXUMB7118EWj{((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,..--,,+***+,-.././0122/+)((((()+-.//.--.1452-)(*09AHJIFEEHNUVQE90+)((((((()+/5;?ACEHNRQKB9204?Nas}~((((((((((((((((((((((()))(((((((((((((((((((((((((((((((((((((((),/232110.,,-/245532235651,)(((()+.133210025883-))+18>CDCA?@CHLLF<2,)((((((((()+/379;>BIOPLE<513;HYhqspn(((((((((((((((((((((()*+*)((((((((((((((((((((((((((((((((((((((),1576431/./38<==;84335772,)((()*.2665322247:94-)*.4;@CCB?=<>BDC=5-*((((((((((()+.1469>FNRPIA8217BO[aa]Z(((((((((((((((((((((()+,+)((((((((((((((((((((((((((((((((((((((),1687420/05<CHHEA;6224761+)(((*-15764234457994-+-3;BEFFD@;9:=@?:3-)((()))******+.0358=ENTTNE;302:DLONJG(((((((((((((((((((((()*+*)(((((((((((((((((((((((((((((((((((((()+.3541/./4<FNRPKE=610353.*((()+.35531135655652.-08AHJIGE@:67;?A>70,**++,-....../1468:=DLSTOF;2-.3:?A?<9((((((((((((((((((((((())))(((((((((((((((((((((((((((((((((((((((),/10-,-19DNVWTME<4/.01/,)((((*-010..04664210.--2;DIJHEB=746;AED>7200122456655678:<>>@CINOJB8/**.389742((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+,,+,.4>JTXWRJA91-+,-,)((((()*+++,.25641.,++*-2:AFGEA<84249@FHE?;::;;;<=>>>?@@ABCDDDEHJID<4,))+/46520(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())*+-07BMUVRLD<4.*))*)((()))(())*,03441.+))))+07=BCA;620015;BHIGEFGGEEEGGGGHJKKJKLKJIIHE?81+)(),1331/(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+-19BLQPKC<60+)(((((()*,+)(()+.1220.+)(())*-39>?;50--./16=DILORUTRPPQQPQSUVUTTTTSPMJE?92,)()*-0/-,(((((((((((((((((((((((((((((((((((((((((((((((()((((((((((((((((((((((),07?GJHC<60,)(((((()*-.,)()*-/11/.+)(()**)+05985/,*+-/038?FMT]ab`^]][Z[^aa`^^^^]XSMGA;5/*(()+-,*))((((((((((((((((((((((((((((((((((((((((((((())**))((((((((((((((((((((),29@CB=72-*(((((((),00,)()+.//..-+)))+,,**-121.+))+.2456;BJT`jnmkjigefjmnljijie^VME?;61+)(),-,*())((((((((((((((((((((((((((((((((((((((((((()*+,,+*)((((((((((((((((((((*.4:==:50,)(((((()+.0.+)()+,,,-.-+)*,./.+*+,,+*)(),16::9:>FQ_ltwwvtrpquy{ywvuslbVKA;63/+)(*-/.*(*)(((((((((((()))(((((((((((((((((((((((((((()*,...,*)((((((((((((((((((()+/6:;840,*(((((()+..+)((()**+-.-,+-0331-*))))(()+/4;@A?=>DM[ju}~|yy{|rdUG=51.,)((*-0.*()(((((((((((()**))((((((((((((((((((((((((((()*,.//-+)(((((((((((((((((((()-39:83/-*)((((()+,+)(((((()+---,-16984.*((((((*-28?EHGDCEKWes}|{|~wgUF;3.+)(((),-,)(((((((((((((()*+*)(((((((((((((())))(((((((((()*-..-*)(((((((((((((((((((()+17962/-+*))()))**))(((((()*++++/5;?=6/*)((())+05;BINNLIHLUbox{yvvx{~|lYJ>61-*)((()**)((((((((((((((*+,+)((((((((()))***++*)(((((((((()+,,+)((((((((((((((((((((((*/4641/.,+*)***)****)(((((()))*,07?B?80+)))**+-17=ELQRPLKNVakqqnkknrvzr`PE=73/,)((((()*(((((((((((()*--+)((((((()**+,-.///-+)((((((((())**)(((((((((((((((((((((((),022100/-,+,,,,,./.,*)((())**+-28?B?70,++,-/..05<CJOPNKJNW`hjfa^^bgkpzxiZNF@<71,)((((*-((((((((((((*,//,)((((())*,-/0234430-*((((((((((()((((((((((((((((((((((((((),./13430.-./0124541.+)))*,-./149=>;50...02430/17>DIJHEEKT]ca]VRSV[`htrdYQJE?81+)((),1((((((((((()+/21.*((()**+,.024566652.*)(((((((((((((((((((((((((((((((((((((()+-158630/02479::962.,*+.13567789962001237973/.17=BCA=>DNW[XRMJIKPWamyznd]UNG?6/+)()-3(((((((((()+.2540+((),//../145543320-*)(((((((((((((((((((((((((((((((((((((()*,16:8410259;<<;:8520./26:<=:75320/02346:><71--28<=;78>GOSPJECBCIQ[fqyvng_VNF>6/*))-3((((((((()*-26971+))+15630013320/..-+)(((((((((((((((((((((()*))((((((((((((((),069730137:<;:::9753247<?A?:4/-,,-03579>BA:2-,0589633:CKMHB?==>DMV^fox|uph`XPH@7.*),1(((((((((),06:;71,))-5;<831111.,++**)((((((((((((((((((((((*+--,++++)((((((((()+/4640/0379:8779974358;>@@<6/+)))+/258<BGE<3,+.2552/18AHHB<988;AJPV]fs|xtoibZSJ?4,)+.((((((())+/49<;71+)*/6=?;6210/,*)))(((((((((((((((((((((()*,/3443221,)(((((((()+.01/--03666534664235:=><950+)(((*-147>FLI?4-+-/10.-08AFC<75458?FKOVbr~wsrpnibYPE8-)*-(()****+,/38<=:50+)*/6<><731/-+)(((((((((((((((((()))((()*,05;?@@?=80*(((((((()*,--++,/2443100232126:=;62.+)((((),/27?IOLA6.++-.-,-19@C?842237>CFJSaszpjijkibYOE8.)*-)*+-.../159<=;73.*(*.5;=<840.,*)((((((((((((((((()**)(()*-15;CKOONH>2+((((((((()***))*-0220.,,-//0269:60,*)((((()+.28AKOMD91,+,.../3:?@;532126;?BHSdvwi_]_cb]RH>4,)*-,-0244458<?@=951,)(*.4:==950-,*)))((((((((((((((()**)((*-159?JT[]XN@3+((((((((((((((()*-01/,*)*,-/14650+)((((()*,-05<ELOLD;2-,-02236;>=84320148;?HVhytcVQSWWRH>6.*)*-0258:;;;>BDC>:50,)(*.4:==:50-,+++*)((((((((((((((())(()+/48<BMX_`[O@3+(((((((((((((((()*,-,*)()*,.022/,)(((()*,.135:BINNJB:2..14689;=>;6321//148>IYk{p^OHHJKF?6/*)(*-147;=>>>@CFEA=82-)()-49<<950-,-//.,*)((((((((((((((((()-28=@ENX^^WL?4,)((((((((((((((((()**)))))*,-..+)((()*,-0479<@GLONHA92/159<?ABA>9521/../27>JZjyykZLC@?>;60,)()+./158:;;<=ADEB>82,)(*.379:850--0342/,*(((((((((((((((((*/6>BEIQY]ZRH>4,)((((((((((((((((((())***))**+*)((()+.147;>@ACGKNNIB:3149>AEIJG@930//0135:AKWdpvxwqfXLC=9641.,*)),0+-/245668;?@>:5/+))+/3677640..16873/+)((((((((((((((()+1:CHJMSY]XPE;3-)((((((((((((((((()*+,.-+)(()))(((()-26:>ADDBACFKMKE<526<AEINPLD:2..159<>BFKR[bgiif`XOG@:6310.+)+/4))+,-./0258984/+)(),15544530-.28<;71,)((((((((((((((()-4>HMOPSX[XOC92-*(((((((((((((((()+-0220,)((((((((()-28=BFGE@<<@GMNH?636<AFKQSOF:1--29@DHJKKLOSVY[ZXURMHA<9641,*,28((())*++-/231.+)(()-3542232/--29>>93-)(((((((((((((((*.6AKQRQQTXVNB70,)((((((((((((((()*-15773.*))))))*)()*.4;AFFB<76:CLOJA8349>CIORNE90,.4<CHMOMIEDEHLOONOPPNJEA<82,*-4;(((((())*,./.,+*)))-1320121.,-3:?@;3-)((((((((((((((),19CMSTQNNPPJ@5.+)((((((((((((((()+.38;:60-,--,,--+)()+/6<@@<7216@JOLC:435:?EKMJA70.06<CHMOLE>::>DGFEGKNONJF@:2,*-5<(((((())*,..-,,,+))+.//./10-+.4<BB=4-)((((((((((((()*.5<ELRTQKHHGD<3,)((()))(((((((((((*-27;;71/012000/,)((),168851./4>HONG>7336;AGIF=50038=CHLNKB8238?BA??CHKKJGA:2,*.5<(((()*+-/000.--.,)))+,-./0/,+.5?EE>4-)(((((((((((((),18>DJOSQJD@><60+)(()*+*)(((((((((()*.389610355310/+)(((*.121.,+-3=GPQLC;6348>DGC;40159>CHLMI?4./5=A@<:=ADFGE@:3-+/7=((()+.145531.,,-+)()*-/110.+*-5?FF?5-)((((((((((((()-29>BFLRRLC<740,)((()*+*)((((((((((()+/3530047630.,)((((*,..,*)*-3=GPTPIA:535:AEB;40258=BGKKE:0,-4<BA=99<>BED@93.-2:@(((*-27:;951-+**)((),04652.*)+2<CE?6.)((((((((((((()-38<>CJQTPG=5/,*)((((***((((((((((((()+/10./2551-+)(((((),-,*)(),3<GPUTOHA9537<A@:41147;@DGE>4-*,3;BC>967;@EFB;5106?F())*.39==:51,)))(((*/6;<:5/+)*/7?C?8/*((((((((((((()-269;?GOUSLA6.*)(((((***(((((((((((((()+-.,-022.+)(((((()+,,)((),2;FPVXUOG>7347;;732247:>AB?80+*-3;CE@9449AHJF@;76;DL)***,16::73/+)(((((+19@A>70+)),3<A@:1+(((((((((((((*-2568=DMTUNC7.*(()(()*+*)(((((((((((((()++**,//,*((((((()*,+)(()+1:EOWZXRJA:64566544569;=??<5.+-17?EGB934;ENQNID?=AIP+,+**-15640-*((((((+2:BDA:2,))+1:@@:2+)((((((((((()+04679<CKRTNC8/*)((()*--,)(((((((((((((())*))*,-,*((((((((*++)(((+1:EPWZWRKD>:7544579::<>@A@<5/04:?DIHB836@MW[YTOIDEKR..-*)*-131.+)((((((*09BEC<4-)(*/7>>91+((((((((((((*/48:;<>CJPRMC91-*)(()-01.+)(((((((((((((())(()*++*)((((((()**)(((*0;GRXYVQKGD@<8668<@@@@BDED>625<BEHIF>639FT_dd_YPIGKQ01/,))+020,*(((((((*/7@EC=5.*()-49:6/*((((((((((()-28<>@ABFKPQLC:3/,*((+0563/+)(((((((((((((((((()*++*)(((((()*)((((*/;ITZZVROMKHC=99<BFHGFGIIF>638AFFFE@922:HWbjkg_TJFIN110,))+/1/+)((((((()-4<BB=6/*()+/341,)((((((((())+06;>@BDGJNQOIA82/-*)),39;840-+**)((((((((((((((()*++)(((((()))(((().9GRXYWUTTROIC>=@EKNNMKJIE<318@DC@=9302;GUajmj`TIDFJ//.+)(*,.,*(((((((()+18?A=70+)()+--,*((((((((()*,/48;=?BFINQRME<50.-*))-5;>=:7410.,)((((((((((((((()**)(((((())))(((),5BLRTUWYYXTNFA?BFMSTRNJF@70.4;><953125<EP]eif^RG@AE+++)(()***)(((((((((*.5<?>93.+)())))(((((((())+-0479:<?CHLPSRJ@70,+*)()-4:=>>=<;84/*(((((((((((((((()*)((((((())(((((+1;DHKOTXZYUOGB@BFMSVUPHA92,+.3642/026:?FMV]a_YPE=<?)))(((((((((((((((((),29=>;72.+))(((((((((()*+.157888:?EJNRTQH<2,*))((),269;>ACC@90*((((((((((((((((())((((((((((((((*.5;?AFMSWVRLFBABEJOSSNF<4-*)*,.-,,.39>CGKPSVWUND;89(((((((((((((((((((()+/59<<;72/,*)(((((((()*+-15897658>EKOSTPG;1+)(((()+/246;AFGB90*(((((((((((((((((((((((((((((((((),1579>FMRSPKFCBBDGJNNJB81+)(()))*+.49?CFHHIKOQMD944(((((((((((((((((((((),/48<=:741.+)((()****+-/38:96446;BIMOQNF;1+)(((((*-0027=CE@80*((((((((((((((((((((((((((((((((((*-024:BKRSPKGDDDEFHIHD<4.*(((((()+059=@A@?>BHLJA60.(((((((((((((((((((((()+/4:=<:974/*((),/.,,,.159:85446:?DGJLLF=3-*)(((()+-./27=?=7/*(((((((((((((((((((((((((((((((((()*,.29BLSUQLGDDDFGGFC=60+)((((((),159;;9756:AED<3,*(((((((((((((((((((((((),17;<<==;4-)(*/31.,,-058853368;>ACFHIF>6/,)(((((*+,,.269:60+)(((((((()((((((((((((((((()))((((()*,18CMUUQJC?>@DFFD@:3-*)(((((()+/36652//15:=<7/*(((((((((((((((((((((((((*/48;=@B?7/*)+153.+*,.3541027;@BCDEGGD=71.*)(((()***+.15862,)(((((()**)((((((((((((((()*+*)((((()+08CMTTNE<658=AB@>93-+**))((()*,.00/-,-/25663-)(((()))((((((((((((((((((*-26:>BDA9/*)+142-*)*,021-,07?EIJIHGFB;630-*(((((())*,.2685/+)(((()*++)((((((((((((((()+,+)((((()+08CMROH>4.,/49;::94/.//-*))*+,,+++,-.0122220,)()((*+*)(((((((((((((((((*-15:>CEB9/*)+031,)((*.0.+*.7AJOPNLIE@9543/+)((((((()+,16972-*((((*,-,*((((((((((((((()+-,*((((()+08CLPKB8/*)*-25567412441-+*+./.+)*,/1343100.+)(",rivers:[{name:`남한강`,half:4.4,line:[[79.5,-51.9],[78.7,-53.3],[78,-55],[77.3,-56.7],[76.7,-58.6],[76.2,-60.4],[75.6,-62.3],[75.1,-64.2],[74.6,-66],[74,-67.8],[73.3,-69.4],[72.5,-70.7],[71.6,-71.6],[70.7,-71.9],[69.9,-71.6],[69.4,-70.7],[69.1,-69.4],[68.9,-67.8],[68.8,-66.1],[68.7,-64.3],[68.7,-62.4],[68.7,-60.5],[68.6,-58.6],[68.6,-56.7],[68.5,-54.8],[68.3,-53.1],[68,-51.7],[67.6,-50.7],[67.1,-50.1],[66.5,-50],[65.8,-50.4],[65.2,-51.2],[64.7,-52.4],[64.2,-53.9],[63.7,-55.5],[63.3,-57.3],[62.8,-59.1],[62.3,-61],[61.8,-62.9],[61.2,-64.8],[60.5,-66.6],[59.8,-68.5],[58.9,-70.3],[58,-72],[56.9,-73.7],[55.7,-75.3],[54.5,-76.8],[53.1,-78.2],[51.6,-79.4],[50,-80.6],[48.4,-81.7],[46.7,-82.7],[44.9,-83.5],[43.1,-84.2],[41.2,-84.7],[39.3,-85],[37.4,-85.1],[35.4,-85.1],[33.5,-84.9],[31.6,-84.5],[29.8,-83.9],[28,-83.2],[26.3,-82.2],[24.6,-81.2],[23,-80.1],[21.3,-79.1],[19.8,-78],[18.4,-77.2],[17.2,-76.6],[16.4,-76.4],[16,-76.7],[16,-77.5],[16.4,-78.8],[17.1,-80.3],[17.9,-81.8],[19,-83.4],[20.2,-84.9],[21.5,-86.2],[22.8,-87.5],[24,-88.7],[24.9,-89.8],[25.3,-90.8],[25.2,-91.7],[24.5,-92.4],[23.6,-93.2],[22.5,-94],[21.5,-95],[20.7,-96.2],[19.9,-97.5],[19.2,-99.1],[18.5,-100.7],[17.7,-102.4],[16.8,-104.1],[16,-105.8],[15.2,-107.6],[14.5,-109.4],[13.9,-111.2]]},{name:`금강`,half:3.8,line:[[3.5,111.6],[3.5,110.7],[3.5,109.9],[3.7,109.1],[3.8,108.2],[3.7,107.2],[3.5,106],[3,104.8],[2.6,103.7],[2,102.8],[1.5,102],[1,101.5],[.5,101],[-0,100.7],[-.5,100.5],[-1.1,100.6],[-1.8,100.9],[-2.5,101.3],[-3.1,101.6],[-3.7,101.7],[-4,101.3],[-4.1,100.6],[-3.9,99.7],[-3.5,98.5],[-3.1,97.2],[-2.8,95.9],[-2.8,94.7],[-3,93.9],[-3.4,93.3],[-4.1,93],[-4.9,92.8],[-5.8,92.7],[-6.6,92.6],[-7.3,92.5],[-7.9,92.4],[-8.6,92.3],[-9.1,92.1],[-9.7,91.7],[-10.1,91],[-10.4,90],[-10.6,88.8],[-10.7,87.6],[-10.7,86.4],[-10.7,85.4],[-10.8,84.6],[-11.1,84],[-11.5,83.6],[-12,83.2],[-12.4,82.6],[-12.8,81.7],[-13.1,80.6],[-13.4,79.4],[-13.8,78.3],[-14.2,77.6],[-14.8,77.4],[-15.6,77.7],[-16.4,78.4],[-17.1,79.2],[-17.8,80.1],[-18.5,80.6],[-19,80.6],[-19.5,80.1],[-19.8,79.1],[-20.1,77.7],[-20.4,76.2],[-20.7,74.8],[-21.1,73.4],[-21.6,72.3],[-22.2,71.5],[-22.9,71],[-23.7,70.9],[-24.7,71],[-25.7,71.3],[-26.9,71.5],[-28.1,71.6],[-29.3,71.3],[-30.5,70.8],[-31.6,69.9],[-32.6,68.9],[-33.6,67.8],[-34.6,66.7],[-35.7,65.7],[-36.8,64.7],[-37.9,63.9],[-39,63.1],[-40.1,62.3],[-41.2,61.7],[-42.3,61.4],[-43.5,61.4],[-44.8,61.7],[-46,62.5],[-47.2,63.5],[-48.3,64.7],[-49.5,66],[-50.6,67.4],[-51.7,68.8],[-52.8,70.2],[-53.9,71.6],[-55,72.8],[-56.1,73.8],[-57.3,74.4],[-58.6,74.7],[-60,74.5],[-61.4,74],[-63,73.3],[-64.5,72.4],[-66.1,71.5],[-67.6,70.8],[-69,70.3],[-70.3,70.2],[-71.5,70.5],[-72.7,71.2],[-73.8,72.3],[-74.9,73.6],[-75.9,75.1],[-76.9,76.7],[-77.8,78.3],[-78.7,80],[-79.6,81.8]]},{name:`달천`,half:2.1,line:[[24.2,51.1],[23.6,51.8],[22.9,52.9],[22.2,54.1],[21.4,55.2],[20.6,55.8],[19.7,55.6],[18.9,54.6],[18.1,53.3],[17.7,51.8],[17.5,50.3],[17.4,48.9],[17.4,47.6],[17.3,46.4],[17.2,45.3],[17,44.1],[16.7,43.1],[16.3,42.3],[15.8,42],[15.1,42.5],[14.4,43.6],[13.5,44.9],[12.6,46],[11.9,46.8],[11.4,47],[11.2,46.5],[11.3,45.5],[11.6,44.2],[11.9,42.8],[12.1,41.6],[12.2,40.5],[12.5,39.3],[13,37.9],[13.6,36.4],[14.3,34.9],[14.8,33.7],[15.2,33],[15.4,32.7],[15.6,32.5],[15.9,32.1],[16.3,31.8],[16.7,31.8],[17.2,31.9],[17.6,31.9],[17.8,31.3],[18,30.1],[18,28.6],[18.1,26.8],[18.1,24.9],[18.2,23.1],[18.2,21.6],[18.3,20.5],[18.5,19.6],[18.7,18.8],[18.9,18.1],[19.1,17.4],[19.2,16.6],[19.3,15.7],[19.5,14.7],[19.8,13.9],[20.1,12.9],[20.4,11.7],[20.6,10.3],[20.6,8.8],[20.6,7.3],[20.6,6],[21,4.8],[21.7,3.8],[22.6,3.1],[23.4,2.2],[24.1,1.1],[24.5,-.3],[24.8,-1.8],[25,-3.3],[25.1,-4.9],[25.2,-6.6],[25.3,-8.3],[25.2,-10.1],[24.8,-11.7],[24.2,-13.2],[23.6,-14.7],[23.3,-16.1],[23.4,-17.4],[23.7,-18.4],[24,-19.4],[23.9,-20.3],[23.7,-21.3],[23.4,-22.2],[23.6,-22.9],[24.2,-23.1],[25,-23],[25.8,-23],[26.2,-23.1],[26.4,-23.5],[26.8,-24],[27.9,-24.3],[29.2,-24.4],[30.6,-24.5],[31.5,-24.6],[31.7,-24.8],[31.6,-25.2],[31.6,-25.7],[31.8,-26.2],[32.1,-26.7],[31.8,-27.2],[30.7,-27.7],[29.2,-28.1],[27.3,-28.7],[25.5,-29.3],[23.6,-29.9],[21.7,-30.7],[20,-31.6],[18.3,-32.6],[16.8,-33.9],[15.5,-35.3],[14.2,-36.9],[13.1,-38.5],[12.1,-40.2],[11.1,-41.9],[10.3,-43.8],[9.6,-45.6],[9,-47.5],[8.6,-49.5],[8.2,-51.4],[8,-53.4],[8,-55.4],[8,-57.4],[8.2,-59.4],[8.5,-61.3],[9,-63.2],[9.6,-65.1],[10.3,-67],[11.1,-68.8],[12,-70.4],[12.8,-71.9],[13.4,-72.9]]},{name:`미호강`,half:2,line:[[-20.1,-60.2],[-20.6,-59.1],[-21.2,-57.6],[-21.9,-55.8],[-22.7,-54.1],[-23.5,-52.3],[-24.3,-50.7],[-25.3,-49.3],[-26,-47.8],[-26.4,-46.3],[-26.5,-44.6],[-26.2,-42.9],[-25.5,-41.1],[-24.8,-39.3],[-24,-37.5],[-23.2,-35.8],[-22.3,-34.1],[-21.3,-32.5],[-20.4,-31],[-19.8,-29.4],[-19.6,-27.6],[-19.8,-25.7],[-20.1,-23.8],[-20.4,-22],[-20.7,-20.1],[-20.9,-18.5],[-21.2,-17.1],[-21.4,-16],[-21.2,-15.1],[-20.6,-14.4],[-19.8,-13.6],[-19.4,-12.7],[-19.7,-11.6],[-20.5,-10.3],[-21.5,-9.1],[-22.6,-7.9],[-23.9,-6.7],[-25.3,-5.6],[-26.9,-4.5],[-28.5,-3.5],[-30.2,-2.5],[-32,-1.6],[-33.7,-.7],[-35.4,.2],[-37.1,1.2],[-38.7,2.3],[-40.2,3.4],[-41.6,4.8],[-42.9,6.3],[-44,7.9],[-45,9.6],[-45.9,11.4],[-46.7,13.2],[-47.5,15],[-48.2,16.9],[-48.9,18.8],[-49.5,20.7],[-49.9,22.6],[-50.3,24.5],[-50.5,26.5],[-50.5,28.5],[-50.5,30.5],[-50.4,32.5],[-50.2,34.4],[-50,36.3],[-49.9,38.1],[-50,39.8],[-50.3,41.3],[-50.7,42.6],[-51.1,43.8],[-51.2,45.2],[-51,46.8],[-50.6,48.6],[-50.3,50.2],[-50.1,51.4]]},{name:`무심천`,half:1.6,line:[[4.8,44.7],[4,45.4],[2.8,46.4],[1.5,47.5],[0,48.7],[-1.5,49.9],[-2.9,51.2],[-4.4,52.5],[-5.8,53.6],[-7.4,54.7],[-9,55.7],[-10.6,56.6],[-12.3,57.4],[-13.8,57.8],[-15,57.6],[-15.6,56.8],[-15.8,55.5],[-15.8,54],[-15.7,52.4],[-15.6,50.9],[-15.5,49.6],[-15.8,48.5],[-16.5,47.8],[-17.7,47.3],[-19.4,47.1],[-21.3,46.8],[-23.2,46.5],[-25.2,45.9],[-27,45.3],[-28.8,44.4],[-30.6,43.5],[-32.2,42.3],[-33.7,41.1],[-35.1,39.7],[-36.4,38.1],[-37.5,36.5],[-38.5,34.8],[-39.3,33],[-39.9,31.1],[-40.2,29.2],[-40.4,27.2],[-40.4,25.3],[-40.4,23.3],[-40.3,21.3],[-40.1,19.3],[-39.8,17.4],[-39.2,15.5],[-38.4,13.8],[-37.4,12],[-36.3,10.4],[-35.1,8.9],[-33.7,7.5],[-32.2,6.1],[-30.7,4.9],[-29.4,3.7],[-28.4,2.6],[-28.1,1.5],[-28.6,.6],[-29.6,-.1],[-30.6,-.6],[-31.4,-.9]]}],roads:[[[-26,64],[-23,60.9],[-20.9,58],[-20.1,55],[-20,52],[-20,49],[-20,46],[-19.9,43.1],[-19,40]],[[-19,40],[-15.9,38.9],[-13,37.9],[-10,36.7],[-7.1,35.1],[-4.5,32.8],[-2.5,30],[-1.4,27],[-1.1,24],[-1.3,21],[-2.4,18],[-4.3,15.3],[-7,13.1],[-10,11.3],[-13,10.1],[-16,9.3],[-19,9.1],[-22,9.2],[-24.8,9.2],[-26.5,7.7],[-26.7,5],[-25.8,2],[-23.8,-.7],[-21,-3.2],[-18,-5.1],[-15,-6.3],[-12.2,-7.8],[-10.1,-10.1],[-8,-13]],[[-8,-13],[-7.1,-16.1],[-6.3,-19],[-5.4,-22],[-4.8,-25],[-4,-28],[-3.2,-31],[-3,-34],[-2.5,-37],[-.8,-39.5],[2,-40.8],[5,-40.9],[7.8,-40.1],[10.3,-37.9],[12.5,-35],[15,-32],[17.6,-29],[19.1,-26],[19.2,-23],[19,-20.2],[19,-18]],[[19,-18],[19.1,-21.1],[19.2,-24],[18.8,-26.8],[17.1,-28.7],[15,-29]],[[15,-29],[18,-29.2],[20.3,-30.3],[22.4,-32.2],[25,-33.6],[28,-34.9],[30.9,-37],[34,-40]],[[-19,40],[-19.9,43.1],[-20,46],[-20,49],[-20,52],[-19.9,55],[-19.1,57.8],[-16.9,59.5],[-14,60.1],[-11,60.3],[-8,60.2],[-5,60],[-2,59.9],[1,59.4],[4,59.1],[7,59],[10,59],[13,59],[16,59.3],[19,59.7],[22,59.5],[24.7,57.8],[26.9,55],[28.1,52.1],[27.4,50],[25.5,49.5],[24,50]],[[-8,-13],[-9.6,-9.9],[-9.2,-7],[-6.9,-4],[-4.1,-1],[-1.9,1.9],[-1,5]],[[-8,-13],[-9.8,-16.1],[-12.1,-19],[-15,-21.8],[-18,-23.6],[-21,-24.5],[-24,-25.7],[-26.5,-27.6],[-28,-29]],[[15,-29],[15.1,-31.2],[13.2,-34],[11,-37],[8.7,-39.5],[6,-40.8],[3,-41.1],[.4,-41.9],[-1.2,-43.9],[-1,-46]],[[34,-40],[30.9,-40.2],[28,-41.1],[25,-42.3],[22.1,-43.9],[19.5,-46.2],[17.5,-49],[16.4,-52],[16.1,-55],[16.3,-58],[17.4,-61],[19.1,-64],[20,-67],[19.2,-69.8],[18,-72]],[[19,-18],[19.1,-21.1],[19.3,-24],[19.7,-27],[20.6,-29.9],[22.4,-32.2],[25,-33.6],[28,-34.5],[31,-34.9],[34,-34.1],[37,-31.9],[39.9,-29],[42.2,-26],[43.7,-23.1],[46,-20]]],bridges:[{x:-20,z:47.01,a:3.003,half:1.6,river:`무심천`},{x:21.08,z:-31.03,a:2.675,half:2.1,river:`달천`},{x:-20.03,z:-24.18,a:-1.744,half:2,river:`미호강`}],place:{naru:[-26.1,64.4],beopjusa:[24.1,50.1],sangdang:[-.6,5.3],jeungpyeong:[-8.3,-13.4],goesan:[19.1,-18.4],bulsan:[15,-28.8],jincheon:[-27.5,-29.1],eumseong:[-.7,-46],dalcheon:[27,-35],tangeum:[18.5,-72],suanbo:[45.8,-20.4],cheongju:[-19,24],chungju:[34,-55]}},sp=Math.PI*2,cp=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},lp=(e,t,n)=>{let r=1e9;for(let i=1;i<n.length;i++){let a=n[i-1],o=n[i],s=o[0]-a[0],c=o[1]-a[1],l=e-a[0],u=t-a[1];if(r<1e8){let e=Math.sqrt(r)+Math.abs(s)+Math.abs(c);if(l>e||l<-e||u>e||u<-e)continue}let d=(l*s+u*c)/(s*s+c*c||1);d=d<0?0:d>1?1:d;let f=l-s*d,p=u-c*d,m=f*f+p*p;m<r&&(r=m)}return Math.sqrt(r)},up={pine1:[.35],pine2:[.4],oak:[.4],stump:[.6,!1],rock1:[.85],rock2:[2],jangseung:[.3],haystack:[.95],cart:[1],tent:[1.55],crates:[.95],tower:[1.45],grave:[1.25,!1],pagoda:[.9],jars:[.75,!1],turret:[2.5],turretB:[2.5],rubble:[1.1,!1],snag:[.35],arbor:[3.4],boat:[1.3,!1],beacon:[1.7],brazier:[.35,!1],fire:[.5,!1],lantern:[.4,!1]},dp={choga:[5.2,3.6],ruin:[5,3.4],wall:[2.4,.7],curtain:[8.5,.5],spikes:[2.4,.6,!1],gatehouse:[12,2.6],rampart:[6,2.4],hanok:[9.6,4.4],hall:[13.2,5.6],rail:[3,.3,!1],chogaB:[5.2,3.6],chogaC:[5.2,3.6],gatehouseB:[12,2.6],rampartB:[6,2.4],rampartC:[6,2.4],hanokB:[9.6,4.4],hallB:[13.2,5.6]};function fp(e,t){let n=cp(501),r=[];for(let i of e)if(!t(i)){if(i.k===`choga`){let e=n();i.k=e<.3?`choga`:e<.58?`chogaB`:e<.84?`chogaC`:`ruin`}/^(choga[BC]|hanokB|hallB|ruin)$/.test(i.k)&&r.push({x:i.x,z:i.z,r:{hallB:6.4,hanokB:4.8}[i.k]||3.6,hot:n()<(i.k===`hallB`?1:.5)})}return r}var pp=e=>e.filter(e=>e.hot).map(e=>({x:e.x+e.r*.22,z:e.z+.3,y:e.r>5?1.35:.7}));function mp(e){let t=Math.cos(e.a||0),n=Math.sin(e.a||0),r=e.s||1;if(up[e.k]){let[t,n=!0]=up[e.k];return[{x:e.x,z:e.z,r:t*r,tall:n}]}if(!dp[e.k])return[];let[i,a,o=!0]=dp[e.k],s=a/2+.15,c=Math.max(1,Math.ceil((i-a)/1.1));return Array.from({length:c+1},(r,l)=>{let u=-(i-a)/2+(i-a)*l/c;return{x:e.x+u*t,z:e.z-u*n,r:s,tall:o}})}var hp={jeolla:function(){let e=cp(77),t=[42,72],n=[],r=(e,t,r,i=0,a=1)=>n.push({k:e,x:t,z:r,a:i,s:a}),i=e=>15+2.5*Math.sin(e*.13),a=e=>-28+2*Math.sin(e*.2),o=[[[0,71],[0,60],[-1,52],[5,44],[13,37],[14,29],[6,22],[0,18],[0,12],[-4,7],[-11,3],[-15,-6],[-8,-14],[4,-19],[8,-27],[8,-34],[2,-42],[-4,-50],[0,-58],[0,-68]],[[13,37],[24,38],[32,33],[33,24],[31,17],[31,9],[28,2],[31,-8],[22,-16],[4,-19]],[[-11,3],[-24,6],[-33,0],[-35,-13]],[[2,-42],[-16,-44],[-30,-38]],[[2,-42],[20,-45],[30.5,-46.5],[32,-52]]],s=[0,31].map(e=>({x:e,z:i(e)})),c=[{x:13,z:34,r:5,foes:{yari:6,sam:1}},{x:31,z:32,r:6,foes:{yari:5,sam:4},more:{yari:5,sam:2}},{x:-2,z:6.5,r:5,foes:{yari:7,gun:2},more:{yari:3,sam:3}},{x:-13.5,z:-5,r:5,foes:{yari:6,sam:4},ambush:!0},{x:-33,z:0,r:7,foes:{yari:6,gun:3},more:{sam:4}},{x:-35,z:-14,r:5,foes:{sam:5},ambush:!0},{x:31,z:-9,r:7.5,foes:{yari:7,sam:3,gun:2},more:{yari:6,sam:4},must:!0},{x:8,z:-29,r:6,foes:{yari:8,sam:5,gun:2},more:{yari:7,sam:4},must:!0},{x:-30,z:-38,r:7,foes:{yari:6,sam:4},more:{yari:4,gun:2},captive:!0},{x:32,z:-52,r:6.5,foes:{yari:6,gun:3},more:{sam:4}},{x:-4,z:-49,r:5,foes:{yari:5,sam:5},more:{yari:6,gun:1}},{x:5.5,z:24,r:4,foes:{yari:5,sam:2}},{x:31.5,z:11,r:4,foes:{yari:5,sam:3}},{x:19,z:-17,r:4.5,foes:{yari:4,sam:4},ambush:!0},{x:-15,z:-44,r:4.5,foes:{yari:5,sam:3},ambush:!0},{x:19,z:-46,r:4.5,foes:{yari:6,sam:2,gun:1}}].map((e,t)=>({...e,n:t})),l=[{x:34.5,z:30.2},{x:-36,z:-2.2},{x:-37.6,z:-17.4,point:1},{x:34.6,z:-54.4},{x:-9.5,z:56.5},{x:17,z:10.5}].map((e,t)=>({...e,n:t})),u=[{x:3.4,z:61,name:`마지막 고을`},{x:8.8,z:19.4,name:`개울가`},{x:.5,z:-15.6,name:`고개 아래`},{x:5.6,z:-40.5,name:`금산 길목`}].map((e,t)=>({...e,n:t})),d=[[27.4,31.2],[34.4,36],[27,-5.4],[35.4,-6],[11.6,-23.4],[4.8,-28],[5.4,-21.4],[-26.4,-34.6],[29,-49],[35.4,-51.6],[31.2,-56.2],[-7.4,-47],[3.4,-61],[-3.6,-60]],f=[{x:0,z:60,r:13,name:`마지막 고을`},{x:13,z:36,r:8,name:`묵은 논길`},{x:31,z:32,r:8,name:`불탄 마을`},{x:0,z:13,r:6,name:`돌다리 개울`},{x:-14,z:-4,r:8,name:`솔숲`},{x:-33,z:-1,r:8,name:`무너진 절터`},{x:-36,z:-15,r:6,name:`옛 무덤`},{x:31,z:-9,r:9,name:`골짜기 진지`},{x:8,z:-28,r:6,name:`웅치 고개`},{x:-30,z:-38,r:9,name:`포로 우리`},{x:32,z:-52,r:9,name:`군량 터`},{x:0,z:-62,r:9,name:`금산성 앞`}];r(`choga`,-8,63,.25),r(`choga`,9.5,58,-.35),r(`choga`,-9.5,52.5,.1),r(`choga`,16.5,64,-.1),r(`choga`,-18.5,60,.5),r(`jars`,-4.6,60.4),r(`jars`,5.8,55.6),r(`haystack`,13.6,53.6),r(`haystack`,-15.4,55.2,1,.85),r(`cart`,-4.4,49.4,2.2),r(`jangseung`,-2.6,46.6),r(`jangseung`,1.2,45.2,.2);for(let[e,t,n]of[[-12.2,66.6,0],[-14.6,66.4,.05],[5.4,62.6,1.5],[12.4,60.8,0],[-5.4,54.2,1.5],[-13.4,57.2,.1],[-15.6,48.6,.3]])r(`wall`,e,t,n);let p=[[21,47,6.5,5],[22,28.5,5,4.2],[-9,36,6.5,5],[-23.5,38,6,5.5],[-11,25.5,6.5,3.6],[-26,25.5,6,4]];for(let[t,n,i,a]of p)for(let o=-i+.7;o<i-.3;o+=.95)for(let i=-a+.7;i<a-.3;i+=.95)e()<.93&&r(`rice`,t+o+e()*.16,n+i+e()*.16,e()*6,.8+e()*.35);r(`ruin`,28,27.4,.3),r(`ruin`,37,27,-.5),r(`ruin`,36.8,38.6,1.3),r(`ruin`,27.4,43.4,-.2),r(`jars`,36,29),r(`cart`,26.4,34.4,.8),r(`wall`,32.4,41.6,.1),r(`crates`,36.8,32.4,.4),r(`pagoda`,-29.6,-5.8),r(`pagoda`,-38.4,-5.4,0,.7),r(`lantern`,-30.4,3.4),r(`lantern`,-36,3.6),r(`wall`,-38.4,1.6,1.4),r(`wall`,-38.6,-1.2,1.6),r(`ruin`,-36.6,7.8,.15);for(let[t,n,i]of[[-32.8,-17.4,1],[-37.8,-13.6,.85],[-34.8,-20.6,1.1],[-39,-20,.9]])r(`grave`,t,n,e()*6,i);let m=(e,t,n)=>{r(`curtain`,e-n,t-4.8),r(`tent`,e-n*5,t-1.4,n*1.5),r(`banner`,e+n*3.8,t-4.3),r(`banner`,e-n*6.2,t-4.6),r(`brazier`,e+n*3.2,t+2)};m(31,-9,-1),m(-30,-38,1),m(32,-52,-1),r(`crates`,37,-49.4,.5),r(`crates`,28.4,-55.6,-.3),r(`tower`,14.6,-21.6),r(`banner`,4.4,-30.2),r(`banner`,11.8,-30.2),r(`brazier`,4.6,-24.8),r(`brazier`,11.4,-25.2),r(`spikes`,2.6,-24.2,.3),r(`spikes`,13.6,-31.2,-.4),r(`spikes`,-4.6,9.8,.1),r(`spikes`,4.6,9.4,-.15);for(let[e,t,n]of[[-6,-62.6,.1],[8.4,-63.4,-.2],[-12.6,-62,.05],[13.6,-62.4,.1]])r(`spikes`,e,t,n);r(`brazier`,-4.2,-67.6),r(`brazier`,4.2,-67.6),r(`banner`,-8,-56),r(`banner`,7.4,-55);for(let e of s)r(`bridge`,e.x,e.z);for(let e of u)r(`fire`,e.x,e.z);for(let t=-45;t<46;t+=2.7)(t<3||t>13.2)&&(r(`rock2`,t,a(t)+e()-.5,e()*6,.95+e()*.3),r(`rock2`,t+1.3,a(t)-3.1+e(),e()*6,.8+e()*.45),e()<.5&&r(`pine1`,t+1,a(t)+3+e(),e()*6,.8+e()*.3));for(let t=-68;t<74;t+=3.2)for(let n of[-1,1])r(`rock2`,n*(43+e()),t,e()*6,.7+e()*.5),r(e()<.6?`pine2`:`oak`,n*(46+e()*2),t+e()*2,e()*6,.9+e()*.3),r(`pine2`,n*(50+e()*3),t+e()*2,e()*6,1+e()*.3);for(let t of[-1,1])for(let n=23.5;n<44;n+=2.8)r(`rock2`,t*n,-69.4+e(),e()*6,.95+e()*.4);let h=fp(n,e=>e.z>46),g=n.flatMap(mp),_=(e,t)=>Math.min(...o.map(n=>lp(e,t,n))),v=[[0,60,9],[0,-60,15],...c.map(e=>[e.x,e.z,e.r]),...l.map(e=>[e.x,e.z,1.8]),...u.map(e=>[e.x,e.z,2.6]),...d.map(([e,t])=>[e,t,1.3])],y=(e,t,n)=>_(e,t)>2+n&&Math.abs(t-i(e))>3+n*.4&&v.every(([r,i,a])=>Math.hypot(e-r,t-i)>a+n*.5)&&p.every(([n,r,i,a])=>Math.abs(e-n)>i+.4||Math.abs(t-r)>a+.4)&&g.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+n),b=(t,r,i,a,o=.8,s=1.25)=>{for(let c=0;c<t;c++){let t=(e()*2-1)*41,c=(e()*2-1)*70;if(!a(t,c)||!y(t,c,i))continue;let l={k:r[Math.floor(e()*r.length)],x:t,z:c,a:e()*sp,s:o+e()*(s-o)};n.push(l),g.push(...mp(l))}};b(900,[`pine1`,`pine2`,`pine1`,`oak`],1.5,(e,t)=>t<9&&t>-26&&e<24),b(420,[`pine1`,`oak`,`oak`],1.9,(e,t)=>t<-31),b(260,[`oak`,`oak`,`pine1`],2.6,(e,t)=>t>18||e>20),b(160,[`rock1`],1.3,()=>!0,.6,1.3),b(60,[`stump`],1.2,(e,t)=>t<9,.8,1.15);let x=n.length;for(let t=0;t<1500;t++){let t=(e()*2-1)*42,n=(e()*2-1)*71;_(t,n)>1.9&&Math.abs(n-i(t))>2.3&&p.every(([e,r,i,a])=>Math.abs(t-e)>i||Math.abs(n-r)>a)&&v.slice(2,18).every(([e,r,i])=>Math.hypot(t-e,n-r)>i*.75)&&d.every(([e,r])=>Math.hypot(t-e,n-r)>1.2)&&g.every(e=>Math.hypot(e.x-t,e.z-n)>e.r+.2)&&r(e()<.16?`bush`:`tuft`,t,n,e()*6,.7+e()*.7)}for(let[e,t]of[[-43,-3.2],[3.2,27.8],[34.2,43]])for(let n=e,r=Math.ceil((t-e)/1.3),a=0;a<=r;a++)n=e+(t-e)*a/r,g.push({x:n,z:i(n),r:1.5,tall:!1});for(let e of c)(e.must||e.captive)&&g.push({x:e.x,z:e.z,r:1.05,tall:!0});for(let e of l)g.push({x:e.x,z:e.z,r:.55,tall:!1});let S=Array.from({length:63},(e,t)=>[-56+t*1.8,i(-56+t*1.8)]),C=[...v.slice(0,-d.length).map(([e,t,n],r)=>r?[e,t,n*.8]:[e,t,7])];return{ridge:{at:a,gap:[3,13.2]},burn:h,size:t,roads:o,packs:c,chests:l,rests:u,areas:f,put:n,soft:x,solids:g,water:S,paddies:p,clear:C,wall:-70,bridges:s,fires:[...n.filter(e=>e.k===`brazier`||e.k===`fire`).map(e=>({x:e.x,z:e.z,y:e.k===`fire`?.35:1.3})),...pp(h)],kegs:d}},chungcheong:function(){let e=op,t=cp(131),n=[54,86],r=[],i=(e,t,n,i=0,a=1)=>r.push({k:e,x:t,z:n,a:i,s:a}),a=e.place,o=e.roads,s=e.rivers.map(t=>t.name===`달천`?{...t,line:t.line.filter(t=>Math.hypot(t[0]-e.place.beopjusa[0],t[1]-e.place.beopjusa[1])>17)}:t),c=e.bridges,l=(t,n)=>{let r=Math.max(0,Math.min(e.nx-1.001,t-e.x0)),i=Math.max(0,Math.min(e.nz-1.001,n-e.z0)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=(t,n)=>(e.hill.charCodeAt(n*e.nx+t)-40)/60;return(l(a,o)*(1-s)+l(a+1,o)*s)*(1-c)+(l(a,o+1)*(1-s)+l(a+1,o+1)*s)*c},u=[{id:`cheongju`,name:`청주성`,x:a.cheongju[0],z:a.cheongju[1]+11.5,w:28,d:23},{id:`chungju`,name:`충주성`,x:a.chungju[0],z:a.chungju[1]+11.5,w:28,d:23}],d=(e,t)=>Math.min(...s.map(n=>lp(e,t,n.line)-n.half)),f=(e,t)=>Math.min(...o.map(n=>lp(e,t,n))),p=(e,t,n)=>u.some(r=>Math.hypot((e-r.x)/(r.w/2+n),(t-r.z+r.d/2)/(r.d/2+n))<1.06),m=(e,t,n)=>{let r=null,i=1e9;for(let a of s)if(!n||a.name===n)for(let n of a.line){let o=Math.hypot(n[0]-e,n[1]-t);o<i&&(i=o,r={x:e+(n[0]-e)*(o-a.half)/o,z:t+(n[1]-t)*(o-a.half)/o,a:Math.atan2(n[0]-e,n[1]-t)})}return r},[h,g]=a.naru,_=a.tangeum,v=a.beopjusa,y=a.sangdang,b=a.jeungpyeong,x=a.bulsan,S=a.dalcheon,C=a.goesan,w=a.suanbo,T=a.eumseong,E=a.jincheon,D=[{x:-20,z:52,r:5,foes:{yari:6,sam:1}},{x:u[0].x+7,z:u[0].z+5.5,r:4.5,foes:{yari:6,gun:2},more:{yari:4,sam:3}},{x:2,z:58,r:5,foes:{yari:6,sam:2},ambush:!0},{x:y[0],z:y[1]-1,r:6,foes:{yari:6,sam:4},more:{gun:3,sam:2}},{x:b[0]+3,z:b[1]-3,r:6,foes:{yari:7,sam:3,gun:2},more:{yari:6,sam:3}},{x:E[0]+1,z:E[1]+1,r:6,foes:{yari:7,gun:3},more:{yari:5,sam:4},must:!0},{x:0,z:-30,r:5,foes:{yari:6,sam:4},ambush:!0},{x:T[0],z:T[1]+1,r:5,foes:{yari:6,sam:3,gun:2},more:{yari:5,sam:3}},{x:x[0]-1,z:x[1],r:5,foes:{yari:7,sam:3,gun:2},more:{yari:6,sam:4},must:!0},{x:C[0],z:C[1],r:5,foes:{yari:6,sam:4},more:{yari:5,gun:2}},{x:S[0]+4,z:S[1]-1,r:6,foes:{yari:8,sam:5},more:{yari:6,sam:4}},{x:w[0]-2,z:w[1],r:6,foes:{yari:6,sam:4,gun:2},more:{yari:5,sam:3},captive:!0},{x:_[0]+1,z:_[1]+3,r:5,foes:{sam:6,gun:3},more:{yari:6}}].map((e,t)=>({...e,n:t})),ee=[{x:v[0]+6,z:v[1]-5},{x:y[0]+4,z:y[1]-4,point:1},{x:_[0]-2.5,z:_[1]+5,point:1},{x:w[0]+3,z:w[1]-4},{x:E[0]-5,z:E[1]-4},{x:C[0]-3.4,z:C[1]+3.6}].map((e,t)=>({...e,n:t})),te=[{x:h+4,z:g-1.5,name:`금강 나루`},{x:v[0]-4,z:v[1]+4.5,name:`법주사`},{x:b[0]-4.4,z:b[1]+2,name:`증평 주막`},{x:x[0]-5,z:x[1]-3.6,name:`달천 들머리`}].map((e,t)=>({...e,n:t})),ne=[{x:h,z:g,r:9,name:`금강 나루`},{x:v[0],z:v[1],r:10,name:`속리산 법주사`},{x:-19,z:45,r:5,name:`남석교`},{x:u[0].x,z:u[0].z+4,r:8,name:`청주성 앞`},{x:y[0],z:y[1],r:8,name:`상당산성`},{x:b[0],z:b[1],r:8,name:`증평 장터`},{x:E[0],z:E[1],r:8,name:`진천 들`},{x:0,z:-30,r:6,name:`모래재`},{x:T[0],z:T[1],r:7,name:`음성 골짜기`},{x:C[0],z:C[1],r:7,name:`괴산 고을`},{x:S[0]+3,z:S[1],r:7,name:`달천 들판`},{x:w[0],z:w[1],r:8,name:`수안보 말 우리`},{x:_[0],z:_[1],r:8,name:`탄금대`},{x:u[1].x,z:u[1].z+4,r:7,name:`충주성 앞`}];for(let e of u){i(`gatehouseB`,e.x,e.z);let t=e.w/2,n=e.d/2,r=e.z-n,a=[];for(let i=0;i<=720;i++){let o=Math.PI/2+i/720*sp,s=Math.cos(o),c=Math.sin(o),l=e=>Math.sign(e)*Math.abs(e)**.78;a.push([e.x+t*l(s),r+n*l(c)-(c>.9?0:.5*Math.sin(o*5))])}let o=a.filter(([t,n])=>!(n>r&&Math.abs(t-e.x)<5.9));o.unshift([e.x-5.9,e.z]),o.push([e.x+5.9,e.z]);let s=0,c=o.map((e,t)=>t?s+=Math.hypot(e[0]-o[t-1][0],e[1]-o[t-1][1]):0),l=Math.round(s/5.6),u=e=>{let t=Math.max(1,c.findIndex(t=>t>=e-1e-6)),n=(e-c[t-1])/(c[t]-c[t-1]||1);return[o[t-1][0]+(o[t][0]-o[t-1][0])*n,o[t-1][1]+(o[t][1]-o[t-1][1])*n]};for(let e=0;e<l;e++){let[t,n]=u(s*e/l),[r,a]=u(s*(e+1)/l),o=-Math.atan2(a-n,r-t);i(e%5==3?`rampartB`:e%2?`rampartC`:`rampart`,(t+r)/2,(n+a)/2,o),e&&e%4==2&&i(e%8==2?`turretB`:`turret`,t,n,o)}for(let t of[-1,1])i(`banner`,e.x+t*6.6,e.z+2),i(`brazier`,e.x+t*3.6,e.z+2.6)}{let[e,t]=a.cheongju;i(`hallB`,e,t-5.6),i(`hanokB`,e-8.6,t+.6,Math.PI/2-.25,.82),i(`hanok`,e+8.6,t+.6,-Math.PI/2+.25,.82),i(`lantern`,e-3,t),i(`lantern`,e+3,t),i(`jars`,e-6.6,t+6.4),i(`snag`,e+6,t+6.4,1,1.1),i(`crates`,e+3.4,t+7,.4),i(`rubble`,e-2.6,t+4.4,1,.8),i(`rubble`,e+9.6,t+6,3)}{let[e,t]=a.chungju;i(`hallB`,e,t-5.6),i(`hanokB`,e-8.6,t+.4,Math.PI/2-.25,.82),i(`tent`,e+7.6,t-.6,-1.3),i(`tent`,e+6.4,t+4.4,-1.1),i(`tower`,e-6.8,t+6.6);for(let n of[-4,-2,2,4])i(`banner`,e+n,t-.8);i(`cart`,e+1,t+5.6,1.1),i(`rubble`,e-3.4,t+4.4,2,.9),i(`rubble`,e+9.8,t+7.6,4,.9)}{let e=m(h,g,`금강`),t=Math.sin(e.a),n=Math.cos(e.a);i(`jetty`,e.x-t*.6,e.z-n*.6,e.a),i(`boat`,e.x+t*1.2+n*3,e.z+n*1.2-t*3,e.a+1.3),i(`boat`,e.x+t*1.8-n*4,e.z+n*1.8+t*4,e.a+1.9),i(`choga`,h-7.6,g-2.4,.5),i(`choga`,h+14,g-2,-.5,.9),i(`jars`,h-3.6,g-4.4),i(`cart`,h+6.4,g+1,2),i(`jangseung`,h+2,g-7),i(`jangseung`,h+11.4,g-7,.3),i(`haystack`,h-9.4,g+2.6)}{let[e,t]=v;i(`hall`,e+1,t-7.4,0,.95),i(`hanok`,e+9.4,t+1,-Math.PI/2,.9),i(`hanokB`,e-9.6,t-3,Math.PI/2,.8),i(`pagoda`,e+1,t+.6,0,1.35),i(`lantern`,e-2.4,t-3),i(`lantern`,e+4.4,t-3),i(`oak`,e-6.6,t+3,0,1.2)}{let[e,t]=y;for(let n=0;n<6;n++){let r=-.5+n*.62;i([`rampartC`,`rampart`,`rampartB`,`rampartC`,`rampartB`,`rampartC`][n],e+Math.cos(r)*8.6,t-1-Math.sin(r)*8.6,Math.PI/2+r)}i(`beacon`,e+1.4,t-4.6),i(`banner`,e-3.6,t-3),i(`crates`,e+4,t+.4,.5),i(`brazier`,e-3.4,t+3.4)}let O=([e,t],n)=>{for(let[r,a,o,s,c]of n){let n=e+a,l=t+o;f(n,l)>(r===`choga`?4.7:2.1)*(c||1)&&d(n,l)>2.4&&i(r,n,l,s,c||1)}};O(b,[[`choga`,-6.6,-3.4,.4],[`choga`,6.6,2.4,-.5,.9],[`choga`,-3,7.4,.1,.85],[`choga`,9.6,-5,.9,.9],[`jars`,-4,-.6,0],[`cart`,4,4.6,.7],[`haystack`,8.4,-1.4,0,.8],[`wall`,-8,1.4,1.2],[`crates`,1.6,-6.4,.3],[`jangseung`,-2.6,3.6,0]]),O(C,[[`choga`,-6.4,-2,.5],[`choga`,-3.6,6.8,-.2,.9],[`ruin`,4.6,5.4,.4],[`choga`,5.4,-4.4,-.6,.9],[`jars`,-3.2,2.4,0],[`haystack`,-7,2.6,0,.8],[`wall`,1.4,7.6,.1]]),O(T,[[`choga`,-5.6,-1.6,1.1,.9],[`choga`,2,-6,.1,.9],[`haystack`,5,-3.6,0,.8],[`spikes`,3.4,3.2,.4]]),O(E,[[`tent`,-5,-2,1.5],[`banner`,3.8,-3.8,0],[`brazier`,3.4,2.6,0],[`curtain`,0,-5.4,0],[`crates`,-4.4,3.4,.4]]),O(x,[[`tent`,-5.6,2.2,1.3],[`banner`,2.6,-4.2,0],[`brazier`,-3.6,3.4,0],[`spikes`,-2.4,-4.6,.3]]);for(let e=0;e<26;e++){let e=S[0]+4+(t()*2-1)*9,n=S[1]-1+(t()*2-1)*6;f(e,n)>2&&d(e,n)>1.4&&i(`spears`,e,n,t()*6,.8+t()*.4)}{let[e,t]=w;for(let[n,r,a,o]of[[e+1.4,t-6.6,9,5]]){for(let e=-a/2+1.5;e<a/2;e+=3)i(`rail`,n+e,r-o/2),Math.abs(e)>1&&i(`rail`,n+e,r+o/2);for(let e=-o/2+1.25;e<o/2;e+=2.5)i(`rail`,n-a/2,r+e,Math.PI/2,.83),i(`rail`,n+a/2,r+e,Math.PI/2,.83);i(`haystack`,n-2.6,r-.8,1,.7)}i(`tent`,e+4.6,t+2.4,-1.4),i(`brazier`,e-4.4,t+3)}{let[e,t]=_,n=m(e,t);i(`arbor`,e,t-1.6,.35),i(`rock2`,e-5.6,t-2.4,1,1),i(`rock2`,e+5.6,t-3.4,3,.9),i(`rock2`,e-3,t-5.4,5,1.1),i(`pine2`,e+6.4,t-.4,0,1.1),i(`pine2`,e-6.4,t+1,2,1),i(`boat`,n.x+Math.sin(n.a)*2.4,n.z+Math.cos(n.a)*2.4,n.a+1.4)}for(let e=r.length;e--;){let t=r[e];!/^(jetty|boat|arbor|rock|pine|gate|ramp|turret)/.test(t.k)&&d(t.x,t.z)<({choga:2.6,hall:4,hanok:3}[t.k]||.7)*t.s&&r.splice(e,1)}let re=Object.values(a),k=[],ie=Array.from({length:6e3},()=>[(t()*2-1)*47,(t()*2-1)*78,2.6+t()*3,2.4+t()*2.2]);for(let[e,t,n,r]of[[-40,53,6,4],[-33,52,5,3.4],[-8.6,51.6,5.4,3],[8,53,5,3],[-41,4,4.6,6],[-38,-12,5.6,4.6],[-18,-18,5,3.4],[-34,-42,5.6,5],[-11,-46,5,4],[-44,-30,5,4.4],[8,-40,4.6,3],[12,-9,4,4.4],[-6,-58,6,4],[-3,21,3,4.6],...ie])k.length<17&&k.every(i=>Math.abs(i[0]-e)>i[2]+n+.5||Math.abs(i[1]-t)>i[3]+r+.5)&&f(e,t)<17&&[[0,0],[n,r],[-n,r],[n,-r],[-n,-r],[n,0],[-n,0],[0,r],[0,-r]].every(([n,r])=>l(e+n,t+r)<.07&&Math.abs(t)<74&&d(e+n,t+r)>1.4&&f(e+n,t+r)>2.2&&!p(e+n,t+r,2.4)&&re.every(i=>Math.hypot(i[0]-e-n,i[1]-t-r)>7))&&k.push([e,t,n,r]);for(let[e,n,r,a]of k)t()<.28&&k.every(t=>Math.abs(t[0]-e-r-3.4)>t[2]+3||Math.abs(t[1]-n)>t[3]+2.4)&&f(e+r+3.4,n)>4.6&&l(e+r+3.4,n)<.1&&d(e+r+3.4,n)>3&&i(`choga`,e+r+3.4,n,1.4+t()*.5,.85),i(`rice`,e,n);for(let e of c)i(`bridge`,e.x,e.z,e.a,1.06);for(let e of te)i(`fire`,e.x,e.z);let ae=fp(r,()=>!1),oe=r.flatMap(mp);for(let e=-56;e<57;e+=1.9)for(let t=-88;t<89;t+=1.9)l(e,t)>.24&&f(e,t)>3&&oe.push({x:e,z:t,r:1.35,tall:!0});for(let e of s)for(let t=1;t<e.line.length;t++){let[n,r]=e.line[t-1],[i,a]=e.line[t],o=Math.hypot(i-n,a-r)||1,s=Math.ceil(o/1.1),l=e.half>3?[-e.half+1.3,0,e.half-1.3]:[0];for(let t=0;t<s;t++)for(let u of l){let l=n+(i-n)*t/s-(a-r)/o*u,d=r+(a-r)*t/s+(i-n)/o*u;Math.abs(l)<57&&Math.abs(d)<89&&c.every(t=>Math.hypot(t.x-l,t.z-d)>e.half+1.5)&&oe.push({x:l,z:d,r:e.half>3?2:e.half-.2,tall:!1})}}let A=[[h,g,7],[v[0],v[1],8],[y[0],y[1],7],...D.map(e=>[e.x,e.z,e.r]),...ee.map(e=>[e.x,e.z,1.8]),...te.map(e=>[e.x,e.z,2.6])],j=(e,t,n)=>f(e,t)>2.3+n&&d(e,t)>.8+n*.4&&!p(e,t,2.2)&&l(e,t)<.3&&A.every(([r,i,a])=>Math.hypot(e-r,t-i)>a+n*.5)&&k.every(([n,r,i,a])=>Math.abs(e-n)>i+.8||Math.abs(t-r)>a+.8)&&oe.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+n*.8),se=(e,n,i,a,o=.8,s=1.3)=>{for(let c=0;c<e;c++){let e=(t()*2-1)*53,c=(t()*2-1)*84;if(!a(e,c)||!j(e,c,i))continue;let l={k:n[Math.floor(t()*n.length)],x:e,z:c,a:t()*sp,s:o+t()*(s-o)};r.push(l),oe.push(...mp(l))}};se(2600,[`pine1`,`oak`,`pine2`],1.3,(e,t)=>l(e,t)>.04||nm(e*.09,t*.09)>.66),se(300,[`oak`],2.6,()=>!0,1,1.45),se(150,[`rock1`],1.3,()=>!0,.5,1.2),se(60,[`stump`],1.2,(e,t)=>l(e,t)>.03,.8,1.1),se(420,[`bush`],.7,(e,t)=>nm(e*.14+5,t*.14)>.5,.8,1.3);for(let e of D)(e.must||e.captive)&&oe.push({x:e.x,z:e.z,r:1.05,tall:!0});for(let e of ee)oe.push({x:e.x,z:e.z,r:.55,tall:!1});let ce=[...A.map(([e,t,n])=>[e,t,n*.7]),...u.flatMap(e=>[[e.x,e.z+4,4.5],[e.x,e.z-e.d/2,e.d*.34],[e.x-5,e.z-e.d/2,e.d*.28],[e.x+5,e.z-e.d/2,e.d*.28]])];return{hill:l,burn:ae,size:n,roads:o,packs:D,chests:ee,rests:te,areas:ne,put:r,soft:r.length,solids:oe,water:s[0].line,waters:s,castles:u,paddies:k,clear:ce,bridges:c,gates:u.map(e=>({x:e.x,z:e.z})),fires:[...r.filter(e=>e.k===`brazier`||e.k===`fire`).map(e=>({x:e.x,z:e.z,y:e.k===`fire`?.35:1.3})),...pp(ae)],kegs:[]}}},gp={},_p=e=>gp[e]||=am(hp[e]()),em=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e),tm=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},nm=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=em(e-n),a=em(t-r);return(tm(n,r)*(1-i)+tm(n+1,r)*i)*(1-a)+(tm(n,r+1)*(1-i)+tm(n+1,r+1)*i)*a},rm=e=>e.waters||[{line:e.water,half:1.95}],im=(e,t,[n,r,i,a])=>{let o=Math.abs(e-n)-i+1.3,s=Math.abs(t-r)-a+1.3;return Math.hypot(Math.max(0,o),Math.max(0,s))+Math.min(0,Math.max(o,s))-1.3+(nm(e*.5+9,t*.5)-.5)*.7};function am(e){let[t,n]=e.size,r=rm(e),i=(e,t)=>{let n=99;for(let i of r)n=Math.min(n,lp(e,t,i.line)-i.half);return n};e.height=(r,a)=>{if(e.hill){let o=e.hill(r,a),s=Math.max(Math.abs(r)-t,Math.abs(a)-n),c=i(r,a),l=nm(r*.17,a*.17)-.5,u=em((o-.05)/.22)*(.7+o*7.5)*(1+l*.7);return s>0&&(u=(u*1.5+em(s/10)*3+s*.1)*(a>n?.35:1)),u*=em((c-.6)/5),c<.5?u-.6*em((.5-c)/1.6):u}let o=Math.abs(r)-t+.6,s=-a-n-(e.wall===void 0?0:Math.abs(r)<26?9:2),c=a-n-1,l=i(r,a),u=0,d=Math.max(o,s),f=nm(r*.07,a*.07)*.65+nm(r*.19,a*.19)*.35;d>0&&(u+=(1-Math.exp(-((d/9)**1.5)))*(3.5+9*f)+d*.16*(1+f)),c>0&&(u+=em(c/12)*1.6*f);let p=a-e.ridge.at(r)+1.5,[m,h]=e.ridge.gap,g=Math.max(m-r,r-h);return g>-1&&(u=Math.max(u,em(1-Math.abs(p)/5.2)*em((g+1)/5)*(2.6+2.4*f))),u*=em((l-1)/9),l<.5&&(u-=.6*em((.5-l)/1.6)),u};let a=cp(909),o=[],s=e=>Math.abs(e.x)>t-.5||e.z<-n+.5||e.z>n+2;for(let t of e.put){if(t.k===`tuft`||t.k===`rice`||s(t)&&/^(rock2|pine|oak)/.test(t.k))continue;let n=e.height(t.x,t.z);if(t.k===`rock2`&&n>.6){if(a()<.45)continue;o.push({...t,y:n-.5-a()*.5,s:t.s*(.65+a()*.55)})}else o.push(n>.12&&/^(pine|oak|bush|rock)/.test(t.k)?{...t,y:n-.1}:t)}for(let r=0;r<5200;r++){let r=(a()*2-1)*(t+30),s=(a()*2-1)*(n+26),c=e.height(r,s),l=Math.max(Math.abs(r)-t,-s-n,s-n);if(c<.5&&(l<3||e.hill)||i(r,s)<1.5||a()>(l>14?.34:.62)*(.35+nm(r*.11+40,s*.11))||l<2.5&&l>-1&&a()<.5)continue;let u=a(),d=nm(r*.06,s*.06+7)>.5?u<.75?`pine2`:`pine1`:u<.7?`oak`:`pine1`;o.push(a()<.09?{k:`rock2`,x:r,z:s,y:c-.7,a:a()*sp,s:(l>4?.6:.3)+a()*(l>4?.8:.35)}:a()<.16?{k:`bush`,x:r,z:s,y:c-.05,a:a()*sp,s:.9+a()*.8}:{k:d,x:r,z:s,y:c-.15,a:a()*sp,s:.85+a()*.65})}for(let t of e.paddies){let[e,n,r,i]=t;for(let s=-r;s<r;s+=.56)for(let r=-i;r<i;r+=.5){let i=e+s+a()*.1,c=n+r+a()*.1;im(i,c,t)<-.55&&a()<.96&&o.push({k:`rice`,x:i,z:c,a:a()*6,s:.72+a()*.3})}}let c=(t,n)=>e.roads.every(e=>lp(t,n,e)>2.2);for(let e of r)for(let n=1;n<e.line.length;n++){let[r,s]=e.line[n-1],[l,u]=e.line[n],d=Math.hypot(l-r,u-s)||1;for(let n=0;n<d*1.6;n++){let n=a(),f=(a()<.5?-1:1)*(e.half+.25+a()*a()*1.5),p=r+(l-r)*n-(u-s)/d*f,m=s+(u-s)*n+(l-r)/d*f;Math.abs(p)>t+20||!c(p,m)||i(p,m)<.1||o.push(a()<.2?{k:`rock1`,x:p,z:m,y:-.12,a:a()*6,s:.16+a()*.3}:{k:`reed`,x:p,z:m,y:-.12,a:a()*6,s:.8+a()*.7})}}{let t=cp(77);for(let r of o)if(/^(pine|oak)/.test(r.k)){let i=99;for(let t of e.burn)i=Math.min(i,Math.hypot(t.x-r.x,t.z-r.z));let a=(e.castles||[]).some(e=>Math.hypot((r.x-e.x)/(e.w/2+8),(r.z-e.z+e.d/2)/(e.d/2+9))<1);t()<(a?.8:i<13?.5:.1)*(r.z>n-24&&e.ridge?.3:1)&&(r.k=`snag`,r.s=Math.min(1.35,r.s*1.05))}}return e.show=o,e}var G={hp:100,speed:5.4,radius:.38,arrows:12,maxArrows:12,slash:[{clip:`slash1`,dur:.42,hit:.15,chain:.24,range:2.15,arc:1.25,dmg:16,push:1.6,step:1.1,stop:.045},{clip:`slash2`,dur:.42,hit:.15,chain:.24,range:2.15,arc:1.25,dmg:16,push:1.6,step:1.1,stop:.045},{clip:`slash3`,dur:.62,hit:.27,chain:.46,range:2.75,arc:1.75,dmg:34,push:5,step:1.6,stop:.09,heavy:!0},{clip:`spin`,dur:.74,hit:.22,chain:.6,range:3.1,arc:3.2,dmg:38,push:6.5,step:.8,stop:.1,heavy:!0,spin:!0,name:`회오리 베기`}],kick:{clip:`kick`,dur:.5,hit:.16,chain:.34,range:2.1,arc:.95,dmg:14,push:24,step:.9,stop:.08,heavy:!0,launch:!0,name:`밀어차기`},leap:{dur:.56,at:.2,dist:3.6,safe:.3,arrows:3,fan:.17,dmg:26,name:`물러나 쏘기`},pierce:{clip:`pierce`,dur:.56,hit:.15,chain:.4,range:3.4,arc:.42,dmg:52,push:7,step:3,stop:.1,heavy:!0,through:!0,name:`꿰뚫기`},guard:{dur:.42,window:.22,daze:1.3,spirit:12,boss:2},counter:{clip:`rise`,dur:.56,hit:.13,chain:.36,range:3.2,arc:.9,dmg:64,push:7,step:2.8,stop:.13,heavy:!0,through:!0,name:`되받아 베기`},brink:{window:.22,slow:.75,keep:1.4},crash:{speed:4.5,dmg:16,wall:22},dash:{clip:`dash`,dur:.46,hit:.13,chain:.28,range:2.6,arc:1.2,dmg:26,push:3.2,step:3.2,stop:.06,heavy:!0},bow:{full:.8,min:.22,dmgMin:10,dmgMax:42,speedMin:17,speedMax:34,turn:.45,release:.34},roll:{dur:.46,safe:.35,dist:4.2,dashWindow:.25},hurt:{dur:.3,safe:.7},spirit:{max:100,hit:3,kill:7,arrow:4},call:{dur:1,go:.4,kind:`rain`,radius:6.5,waves:5,gap:.16,dmg:22},arrowPerKill:2},om={yari:{model:`yari`,hp:42,speed:2.9,radius:.36,keep:2.1,front:.45,atk:[{clip:`thrust`,hitClip:.62,dur:1.15,windup:.72,range:2.9,arc:.32,dmg:13,lunge:.9}],rest:[1,2],weight:1},sam:{model:`sam`,hp:58,speed:3.6,radius:.38,keep:1.7,guard:.55,atk:[{clip:`slash1`,hitClip:.15,dur:.95,windup:.55,range:2,arc:1,dmg:12,lunge:.8},{clip:`slash3`,hitClip:.27,dur:1.35,windup:.85,range:2.4,arc:.9,dmg:20,lunge:1.4},{clip:`slash1`,hitClip:.15,dur:1.55,windup:.7,range:1.5,arc:.8,dmg:16,lunge:4.4,rush:!0,pick:.7}],rest:[.8,1.6],weight:1.2},gun:{model:`gun`,hp:30,speed:2.6,radius:.36,keep:9,flee:4.2,shoot:{aim:.9,lock:.22,dmg:18,range:16,after:2.6},rest:[.6,1.4],weight:.9},vanguard:{model:`sam`,name:`선봉장`,boss:!0,scale:1.22,tint:`#ff9a86`,hp:1150,speed:3.9,radius:.5,keep:2.2,weight:6,rest:[.55,1.1],atk:[{clip:`slash1`,hitClip:.15,dur:.9,windup:.5,range:2.7,arc:1.1,dmg:14,lunge:1.6,next:1},{clip:`slash2`,hitClip:.15,dur:1.05,windup:.42,range:2.7,arc:1.1,dmg:14,lunge:1.6},{clip:`slash3`,hitClip:.27,dur:2.3,windup:1.05,range:4.6,arc:.55,dmg:30,lunge:.4,wave:!0,open:1.1,pick:2},{clip:`slash3`,hitClip:.27,dur:1.9,windup:.95,range:3.1,arc:3.2,dmg:24,lunge:0,spin:!0,open:.8,pick:1.4}]}};Object.assign(om,{spearlord:{model:`yari`,name:`쌍창 장수`,boss:!0,scale:1.22,tint:`#ffc9a0`,hp:1050,speed:3.5,radius:.5,keep:2.6,weight:6,front:.7,turn:3.2,rest:[.5,1],hint:`앞은 막힙니다. 옆과 뒤를 노리세요`,atk:[{clip:`thrust`,hitClip:.62,dur:1,windup:.55,range:3.7,arc:.3,dmg:15,lunge:.8,next:1},{clip:`thrust`,hitClip:.62,dur:1.2,windup:.45,range:3.7,arc:.3,dmg:15,lunge:1},{clip:`thrust`,hitClip:.62,dur:2.6,windup:1,range:2.2,arc:.8,dmg:28,lunge:7.5,rush:!0,open:1.5,pick:1.8},{clip:`thrust`,hitClip:.62,dur:1.9,windup:.9,range:3.6,arc:3.2,dmg:20,lunge:0,spin:!0,open:.7,pick:1.1}]},gunlord:{model:`gun`,name:`철포 대장`,boss:!0,scale:1.22,tint:`#ffd9a8`,hp:820,speed:3.2,radius:.5,keep:8.5,flee:5,weight:5,rest:[.4,.9],hint:`나무 상자 뒤에 숨으면 총알이 막힙니다`,shoot:{aim:1.15,lock:.3,dmg:20,range:20,after:2,fan:[-.17,0,.17]}}}),Object.assign(om,{rider:{model:`yari`,name:`기마 장수`,boss:!0,scale:1.2,tint:`#c7b2e8`,hp:1350,speed:5.2,radius:.7,keep:6.5,weight:8,turn:3.4,rest:[.5,1],hint:`돌기둥이나 벽을 등지고 돌진을 꾀어내세요`,ride:{windup:.95,lock:.24,speed:15,max:15,width:1.15,dmg:26,brake:.7,thrown:2.8,foot:13,mount:.9,armour:.55,wall:90},stomp:{clip:`ride`,hitClip:.4,dur:1.5,windup:.85,range:3.4,arc:3.2,dmg:20,lunge:0,spin:!0,stomp:!0,open:.4},atk:[{clip:`thrust`,hitClip:.62,dur:1,windup:.52,range:3.6,arc:.32,dmg:15,lunge:1.4,next:1},{clip:`thrust`,hitClip:.62,dur:1.2,windup:.42,range:3.6,arc:.32,dmg:15,lunge:1.2},{clip:`thrust`,hitClip:.62,dur:1.8,windup:.85,range:3.5,arc:3.2,dmg:20,lunge:0,spin:!0,open:.8}]}});var sm={militia:{name:`의병`,model:`militia`,speed:4.9,radius:.36,near:3,see:9,atk:{clip:`thrust`,hitClip:.62,dur:1,hit:.42,range:2.7,arc:.4,dmg:9,push:1.4},gap:1.1},monk:{name:`승병`,model:`monk`,speed:5,radius:.4,near:2.4,see:8,atk:{clip:`slash1`,dur:.75,hit:.32,range:2.5,arc:1.3,dmg:15,push:2.4},gap:.7,skill:{clip:`slash3`,dur:1,hit:.5,radius:4.2,dmg:34,push:7,cool:14}}},cm={near:2,set:2.4,fuse:3.4,radius:6.2,hurt:40,dmg:400},lm={r:.34,radius:3.4,dmg:75,hurt:22,fuse:.28,roll:10},um={see:7.5,ambush:2},dm={attackers:3,shooters:2},fm={wake:30,leave:24,back:13,ambush:6,chest:{hp:.35,spirit:35},rest:2.6},K={"last-fortress":{kegs:[[-5.5,-5],[5.8,-4.2],[-10.5,2.5],[9.8,4.6]],name:`마지막 산성`,scene:`fortress`,mood:`dusk`,note:`성문과 사다리로 밀려드는 적을 막아 내세요. 공세를 네 번 버티면 이깁니다.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},solids:[],ladders:[{x:-9.4,z:-9.3},{x:9.4,z:-9.3}],waves:[{yari:12,sam:3,most:9,every:.55},{yari:12,sam:6,gun:5,most:12,every:.5,ladders:!0},{yari:14,sam:10,gun:7,most:15,every:.42,ladders:!0},{vanguard:1,yari:8,sam:3,gun:2,most:6,every:2.4}]},jeolla:{name:`전라도`,land:`jeolla`,mood:`morning`,next:`geumsan`,note:``,size:[42,72],front:-68.3,start:64,edge:16.4,gate:{x:0,z:-70,w:1.6},plant:{x:0,z:-66.9},wall:[-7.5,7.5],help:{yari:12,sam:5,most:9,every:.7}},chungcheong:{name:`충청도`,land:`chungcheong`,mood:`morning`,draft:!0,note:``,size:[54,86],front:-85,start:61,startX:-24,edge:16.4,gate:{x:34,z:-43.5,w:1.6},plant:{x:34,z:-40.4},wall:[],help:{yari:12,sam:6,gun:2,most:10,every:.7},ally:`monk`},"cheongju-out":{kegs:[[-4.2,9.2],[4.4,-2.2],[-6.2,-6.4],[6.8,-11.4]],name:`청주성 밖`,scene:`out-plain`,mood:`night`,next:`cheongju`,ally:`monk`,note:``,size:[17,24],front:-20.3,start:21,edge:16.4,gate:{x:0,z:-22,w:1.6},plant:{x:0,z:-18.9},camps:[{x:-8,z:7.5,foes:{yari:5,gun:3},more:{yari:5,sam:3}},{x:8,z:-4,foes:{yari:4,sam:3,gun:3},more:{yari:5,sam:3,gun:2}}],wall:[-10.5,-7.5,7.5,10.5],help:{yari:8,sam:5,gun:2,most:9,every:.8}},geumsan:{kegs:[[-4.6,-5.6],[4.8,-5],[9.8,-1],[-9,4.4]],name:`금산성`,before:`jeolla`,start:10,scene:`in-mountain`,mood:`morning`,note:`마을을 나서 개울과 웅치 고개를 지나 금산성까지 걸어갑니다. 진지 두 곳에서 화약을 빼앗아야 성문을 엽니다.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-6.2,z:-9.9},{x:6.2,z:-9.9},{x:-11,z:-4.4},{x:11,z:-1.6}],waves:[{yari:16,most:10,every:.5},{yari:14,sam:6,gun:3,most:13,every:.45,ladders:!0},{spearlord:1,yari:10,most:6,every:2.2}]},cheongju:{kegs:[[-6.4,-5.4],[6.2,-5.8],[9.2,2.6],[-9.4,1.6]],name:`청주성`,before:`cheongju-out`,start:10.5,scene:`in-town`,mood:`night`,ally:`monk`,note:`승병이 함께 싸웁니다. 조총이 많으니 상자 뒤로 피하세요.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-7.4,z:-9.9},{x:7.4,z:-9.9},{x:-11.8,z:-4},{x:11.8,z:-2}],waves:[{gun:6,yari:8,most:10,every:.5},{gun:9,sam:6,yari:8,most:14,every:.45,ladders:!0},{gunlord:1,gun:6,sam:6,most:7,every:2}]},"chungju-out":{kegs:[[-3.6,9.6],[3,-2],[-9,-9],[2.6,-13.4]],name:`충주성 밖`,scene:`out-pens`,mood:`dusk`,mission:`rescue`,next:`chungju`,ally:[`monk`],note:``,size:[17,24],front:-20.3,start:21,edge:16.4,gate:{x:0,z:-22,w:1.6},plant:{x:0,z:-18.9},camps:[{x:8,z:11,foes:{yari:5,sam:2},more:{yari:4,sam:2}},{x:-8,z:2.5,foes:{yari:4,sam:2,gun:2},more:{yari:5,sam:3}},{x:7.5,z:-7,foes:{yari:4,sam:3,gun:2},more:{yari:5,sam:4}}],wall:[-10.5,-7.5,7.5,10.5],help:{yari:10,sam:6,gun:2,most:10,every:.7}},chungju:{kegs:[[-9.8,-1.5],[9.6,-1],[-3.2,8.4],[3.6,8]],name:`충주성`,before:`chungju-out`,start:10,scene:`in-drill`,mood:`morning`,ally:[`monk`],note:`세 우리에 갇힌 의병을 풀어 주면 함께 싸웁니다. 성 안에서는 기마 장수가 달려듭니다.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-12.8,z:1},{x:-8.4,z:-9.9},{x:8.4,z:-9.9}],waves:[{yari:10,gun:4,most:11,every:.5},{yari:12,sam:9,gun:5,most:15,every:.42,ladders:!0},{rider:1,yari:6,sam:4,gun:2,most:4,every:3.2}]},yard:{name:`빈 마당`,size:[15,11],waves:[{yari:5,sam:2,gun:1},{yari:7,sam:3,gun:3},{yari:4,sam:2,gun:2,vanguard:1}]}},pm=[{yari:12,sam:4,gun:3,most:11,every:.5,ladders:!0},{yari:12,sam:8,gun:5,most:14,every:.42,ladders:!0}];for(let e of[`last-fortress`,`geumsan`,`cheongju`,`chungju`])K[e+`-raid`]={...K[e],before:void 0,raid:!0,mood:`dusk`,start:3,waves:pm,note:`되찾은 성에 적이 다시 쳐들어왔습니다. 공세를 두 번 막아 내세요.`};for(let e of Object.values(K))if(e.land){let t=_p(e.land);Object.assign(e,{camps:t.packs,solids:t.solids,kegs:t.kegs})}var mm=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],hm=4,gm=1.7,_m=[],eh=class{constructor(e){this.m=new Map;for(let t of e){let e=t.r+gm,n=e=>Math.floor(e/hm);for(let r=n(t.x-e);r<=n(t.x+e);r++)for(let i=n(t.z-e);i<=n(t.z+e);i++){let e=r*4096+i,n=this.m.get(e);n||this.m.set(e,n=[]),n.push(t)}}}at(e,t){return this.m.get(Math.floor(e/hm)*4096+Math.floor(t/hm))||_m}},th=class{constructor(e,[t,n],r=-n){this.solids=e,this.near=new eh(e),this.sx=t,this.sz=n,this.w=t*2+1,this.h=n*2+1,this.shut=new Uint8Array(this.w*this.h),this.made=new Map;for(let e=0;e<this.h;e++)for(let i=0;i<this.w;i++)(e-n<r+.35||Math.abs(i-t)>t-.35||this.near.at(i-t,e-n).some(r=>Math.hypot(r.x-i+t,r.z-e+n)<r.r+.42))&&(this.shut[e*this.w+i]=1)}cell(e){return Math.max(0,Math.min(this.h-1,Math.round(e.z+this.sz)))*this.w+Math.max(0,Math.min(this.w-1,Math.round(e.x+this.sx)))}clear(e,t,n=.4){let r=t.x-e.x,i=t.z-e.z,a=r*r+i*i||1e-6,o=Math.ceil(Math.sqrt(a)/2),s=t=>{let o=Math.max(0,Math.min(1,((t.x-e.x)*r+(t.z-e.z)*i)/a));return o!==0&&Math.hypot(e.x+r*o-t.x,e.z+i*o-t.z)<t.r+n},c=null;for(let t=0;t<=o;t++){let n=this.near.at(e.x+r*t/(o||1),e.z+i*t/(o||1));if(n!==c&&n.some(s))return!1;c=n}return!0}open(e){let t={x:Math.max(.5-this.sx,Math.min(this.sx-.5,e.x)),z:Math.max(.5-this.sz,Math.min(this.sz-.5,e.z))};if(!this.shut[this.cell(t)])return t;let n=Math.round(t.x+this.sx),r=Math.round(t.z+this.sz),i=t,a=1e9;for(let e=-5;e<=5;e++)for(let o=-5;o<=5;o++){let s=n+o,c=r+e;if(s<0||c<0||s>=this.w||c>=this.h||this.shut[c*this.w+s])continue;let l={x:s-this.sx,z:c-this.sz},u=Math.hypot(l.x-t.x,l.z-t.z);u<a&&(a=u,i=l)}return i}field(e){let t=this.cell(e),n=this.made.get(t);if(n)return n;n=new Float32Array(this.w*this.h).fill(1e9),n[t]=0;let r=[t];for(let e=0;e<r.length;e++){let t=r[e],i=t%this.w,a=t/this.w|0;for(let[e,o]of mm){let s=i+e,c=a+o;if(s<0||c<0||s>=this.w||c>=this.h)continue;let l=c*this.w+s,u=n[t]+(e&&o?1.41:1);this.shut[l]||e&&o&&(this.shut[a*this.w+s]||this.shut[c*this.w+i])||u>=n[l]-.001||(n[l]=u,r.push(l))}}return this.made.size>40&&this.made.delete(this.made.keys().next().value),this.made.set(t,n),n}turn(e,t){let n=Math.atan2(t.x-e.x,t.z-e.z);if(this.clear(e,t))return n;let r=this.field(t),i=Math.round(e.x+this.sx),a=Math.round(e.z+this.sz),o=1e9,s=null;for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++){let c=i+n,l=a+t;if(c<0||l<0||c>=this.w||l>=this.h)continue;let u={x:c-this.sx,z:l-this.sz},d=Math.hypot(u.x-e.x,u.z-e.z),f=r[l*this.w+c]+d;d>.3&&f<o&&this.clear(e,u,.3)&&(o=f,s=u)}return s?Math.atan2(s.x-e.x,s.z-e.z):n}},nh=Math.PI*2,rh=(e,t,n)=>Math.max(t,Math.min(n,e)),ih=(e,t,n)=>e+(t-e)*n,ah=e=>((e=(e+Math.PI)%nh)<0?e+nh:e)-Math.PI,oh=(e,t,n)=>e+rh(ah(t-e),-n,n),q=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),sh=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z);function ch(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var lh=()=>({skill:!1,mx:0,mz:0,aim:0,slash:!1,bow:!1,roll:!1,call:!1,guard:!1,trick:!1});function uh(e,t,n,r,i){let a=Math.sin(r),o=Math.cos(r),s=i;for(let r of e){if(!r.tall)continue;let e=r.x-t,i=r.z-n,c=e*a+i*o;if(c<0)continue;let l=e*e+i*i-c*c;l<r.r*r.r&&(s=Math.min(s,Math.max(0,c-Math.sqrt(r.r*r.r-l))))}return s}var dh=class{constructor(e=`yard`,t=1,n={},r=null){this.mods={melee:1,bow:1,arrows:0,call:1,spirit:1,hp:0,foe:1,hurt:1,attackers:dm.attackers,...n};let i=this.mods;this.maxHp=G.hp+i.hp,this.maxArrows=G.maxArrows+i.arrows,this.stage=K[e],this.rnd=ch(t),this.events=[],this.time=0,this.freeze=0,this.wave=-1,this.pause=1.2,this.over=null,this.id=0,this.slow=0,this.kegs=(this.stage.kegs||[]).map(([e,t],n)=>({n,x:e,z:t,vx:0,vz:0,fuse:0,gone:!1})),this.enemies=[],this.arrows=[],this.zones=[];let a=[...this.stage.solids||[],...(this.stage.cover||[]).map(([e,t])=>({x:e,z:t,r:.85,tall:!0}))];this.solids=a,this.queue=[],this.allies=[];for(let e of[this.stage.ally||[],r?.friends||[]].flat())this.join(e,(this.allies.length%2?-1:1)*(1.6+this.allies.length*.5),(this.stage.start??3)+1);this.p={x:this.stage.startX||0,z:this.stage.start??3,dir:Math.PI,hp:this.maxHp,arrows:this.maxArrows,spirit:0,state:`move`,t:0,safe:0,combo:0,buffer:null,moving:0,pull:0,kx:0,kz:0,dash:0,kills:0,counter:0,chain:0,chainT:0},r?(this.p.hp=Math.min(this.maxHp,Math.max(r.hp,0)+Math.round(this.maxHp*.4)),this.p.spirit=r.spirit,this.p.kills=r.kills,this.before=r.time):this.before=0,this.stage.camps&&this.settle()}set solids(e){this.blocks=e,this.routes=new th(e,this.stage.size,this.stage.front),this.near=this.routes.near}get solids(){return this.blocks}join(e,t,n){let r=this.allies.length,i={kind:e,n:r,d:sm[e],x:t,z:n,dir:Math.PI,state:`move`,t:0,gap:1+r*.3,cool:3,moving:0};return this.allies.push(i),i}emit(e,t={}){this.events.push({type:e,...t})}range(e,t){return e+(t-e)*this.rnd()}spawn(e,t,n){let r=om[e],i={id:++this.id,kind:e,d:r,x:t,z:n,dir:sh({x:t,z:n},this.p),hp:Math.round(r.hp*this.mods.foe),maxHp:Math.round(r.hp*this.mods.foe),state:`come`,t:0,rest:this.range(.2,1),kx:0,kz:0,side:this.rnd()<.5?-1:1,moving:0,atk:null};return r.ride&&(i.mounted=!0,i.radius=1),this.enemies.push(i),this.emit(`spawn`,{e:i}),i}nextWave(){this.wave++;let e=this.stage.waves[this.wave];if(!e){this.over=`win`,this.emit(`win`);return}let[t,n]=this.stage.size,r=Object.entries(e).filter(([e])=>om[e]).flatMap(([e,t])=>Array(t).fill(e)),i=r.length;if(!this.stage.gate)r.forEach((e,r)=>this.spawn(e,om[e].boss?0:ih(-t+2,t-2,(r+.5)/i),-n+this.range(.6,2.4)));else{let t=r.filter(e=>om[e].boss),n=r.filter(e=>!om[e].boss);for(let e=n.length-1;e>0;e--){let t=Math.floor(this.rnd()*(e+1));[n[e],n[t]]=[n[t],n[e]]}this.queue=[...t,...n],this.next=0,this.plan=e}this.emit(`wave`,{n:this.wave+1,of:this.stage.waves.length,boss:Object.keys(e).some(e=>om[e]?.boss)})}step(e,t){if(this.freeze>0){this.freeze-=e,t.slash&&this.want(`slash`,t),t.roll&&this.want(`roll`,t),t.trick&&this.want(`trick`,t),t.guard&&this.want(`guard`,t),t.call&&this.want(`call`,t);return}this.time+=e,this.over!==`lose`&&this.player(e,t),this.slow=Math.max(0,this.slow-e);let n=this.slow>0?e*.22:e;for(let e of this.enemies)this.enemy(e,n);this.powder(e);for(let n of this.allies)this.friend(n,e,t.skill);this.shots(e),this.fields(e),this.crowd();for(let e of[this.p,...this.allies,...this.alive()])this.bound(e,e.d?.radius||G.radius);this.enemies=this.enemies.filter(e=>e.state!==`dead`||e.t<4),this.arrive(e),this.goal?this.quest(e):this.over||this.queue.length||this.enemies.some(e=>e.state!==`dead`)||(this.pause-=e,this.pause<=0&&(this.pause=1.6,this.nextWave()))}arrive(e){if(!this.queue.length||this.over||(this.next-=e,this.next>0||this.alive().length>=this.plan.most))return;if(this.stage.edge){let e=this.rnd()<.5?-1:1,t=this.spawn(this.queue.shift(),e*this.stage.edge,rh(this.p.z+this.range(-1,7),this.stage.front+4,this.stage.size[1]-2));t.inside=!0,this.next=this.plan.every*this.range(.6,1.4);return}let t=this.queue.shift(),n=this.stage.gate,r=this.plan.ladders&&!om[t].boss&&this.rnd()<.45?this.stage.ladders[Math.floor(this.rnd()*this.stage.ladders.length)]:null;this.next=this.plan.every*this.range(.6,1.4);let i=r?this.spawn(t,r.x+this.range(-.3,.3),r.z):this.spawn(t,om[t].boss?n.x:n.x+this.range(-n.w,n.w),n.z-this.range(1.5,4));r&&(i.state=`drop`,i.t=0,i.dir=0,this.emit(`drop`,{x:i.x,z:i.z}))}settle(){let e=this.stage;if(this.goal=`camps`,this.set_=0,this.camps=e.camps.map((e,t)=>({...e,n:t,taken:!1})),this.gateOpen=!1,e.land){let t=this.land=_p(e.land);this.chests=t.chests.map(e=>({...e,open:!1})),this.rests=t.rests.map(e=>({...e,lit:!1})),this.rest=this.rests[0],this.rest.lit=!0,this.areas=new Set;for(let e of this.camps)e.set=!1}else for(let e of this.camps){let t=Object.entries(e.foes).flatMap(([e,t])=>Array(t).fill(e));t.forEach((n,r)=>{let i=r/t.length*nh+e.n,a=2.2+r%3*.75,o=this.spawn(n,e.x+Math.cos(i)*a,e.z+.6+Math.sin(i)*a*.8);o.state=`watch`,o.camp=e.n,o.inside=!0,o.dir=Math.atan2(Math.cos(i),Math.sin(i)+.4)})}for(let t of e.wall){let n=this.spawn(`gun`,t,e.front-1.1);Object.assign(n,{perch:3.1,inside:!0,dir:0})}}pitch(e){e.set=!0;let t=Object.entries(e.foes).flatMap(([e,t])=>Array(t).fill(e));t.forEach((n,r)=>{let i=r/t.length*nh+e.n,a=(e.ambush?4.6:2.2)+r%3*.75,o=this.routes.open({x:e.x+Math.cos(i)*a,z:e.z+.6+Math.sin(i)*a*.8}),s=this.spawn(n,o.x,o.z);Object.assign(s,{state:e.ambush?`drop`:`watch`,camp:e.n,inside:!0,home:o,dir:Math.atan2(Math.cos(i),Math.sin(i)+.4)}),e.ambush&&(s.t=0,this.emit(`drop`,{x:o.x,z:o.z}))}),e.ambush&&(e.up=!0,this.emit(`ambush`,{x:e.x,z:e.z}))}roam(){let e=this.p,t=this.land;if(e.state!==`dead`){for(let t of this.camps){let n=q(t,e);if(!t.set){n<(t.ambush?fm.ambush:fm.wake)&&this.pitch(t);continue}if(t.taken)continue;let r=this.enemies.filter(e=>e.camp===t.n&&e.state!==`dead`).length;t.more&&t.up&&!t.out&&r<=3?(t.out=!0,Object.entries(t.more).flatMap(([e,t])=>Array(t).fill(e)).forEach((e,n)=>{let r=this.routes.open({x:t.x+(n%4-1.5)*1.1,z:t.z-3}),i=this.spawn(e,r.x,r.z);Object.assign(i,{inside:!0,camp:t.n,home:r}),this.set(i,`come`,{rest:this.range(.5,1.6)})}),this.emit(`more`,{x:t.x,z:t.z})):r||t.more&&!t.out||(t.taken=!0,this.won=(this.won||0)+1,t.must||t.captive?(e.hp=Math.min(this.maxHp,e.hp+Math.round(this.maxHp*.25)),e.arrows=this.maxArrows,t.captive&&this.emit(`joined`,{a:this.join(`militia`,t.x,t.z+1.6)}),this.emit(`taken`,{x:t.x,z:t.z,n:t.n,captive:!!t.captive,left:this.camps.filter(e=>e.must&&!e.taken).length})):this.emit(`clear`,{x:t.x,z:t.z,n:t.n}),this.goal===`camps`&&this.camps.every(e=>e.taken||!e.must)&&(this.goal=`plant`,this.emit(`goal`,{goal:`plant`})))}for(let t of this.chests)!t.open&&q(t,e)<1.55&&(t.open=!0,e.hp=Math.min(this.maxHp,e.hp+Math.round(this.maxHp*fm.chest.hp)),e.arrows=this.maxArrows,e.spirit=Math.min(G.spirit.max,e.spirit+fm.chest.spirit),this.emit(`chest`,{x:t.x,z:t.z,n:t.n,point:t.point||0}));for(let t of this.rests)if(q(t,e)<fm.rest&&this.rest!==t&&!this.enemies.some(t=>t.state!==`dead`&&t.state!==`watch`&&!t.perch&&q(t,e)<12)){this.rest=t;let n=!t.lit;t.lit=!0,n&&(e.hp=this.maxHp,e.arrows=this.maxArrows),this.emit(`rest`,{x:t.x,z:t.z,n:t.n,name:t.name,first:n})}for(let n of t.areas)!this.areas.has(n.name)&&q(n,e)<n.r&&(this.areas.add(n.name),this.emit(`area`,{name:n.name}))}}revive(){if(!this.land)return!1;let e=this.p,t=this.rest;this.over=null,this.freeze=this.slow=0,this.zones=[],this.arrows=[],this.queue=[],this.goal===`plant`&&(this.called=!1,this.set_=0),Object.assign(e,{x:t.x,z:t.z+1.6,hp:this.maxHp,arrows:this.maxArrows,kx:0,kz:0,combo:0,buffer:null,safe:1.5,chain:0}),this.set(e,`move`),this.allies.forEach((t,n)=>{t.x=e.x+(n?-1.5:1.5),t.z=e.z+1,this.set(t,`move`)}),this.enemies=this.enemies.filter(e=>e.state!==`dead`&&(e.home||e.perch));for(let e of this.enemies)e.home&&(e.x=e.home.x,e.z=e.home.z,e.away=!1,e.kx=e.kz=0,e.hp=e.maxHp,this.set(e,`watch`),this.camps[e.camp].up=!1);return this.emit(`revive`,{x:e.x,z:e.z}),!0}homeward(e,t,n){if(n>fm.leave?e.away=!0:n<fm.back&&(e.away=!1),!e.away)return!1;if(q(e,e.home)<1.2)return e.away=!1,this.set(e,`watch`),this.enemies.some(t=>t.camp===e.camp&&t.state!==`dead`&&t.state!==`watch`)||(this.camps[e.camp].up=!1),!0;let r=this.routes.turn(e,e.home);return e.dir=oh(e.dir,r,9*t),e.x+=Math.sin(r)*e.d.speed*t,e.z+=Math.cos(r)*e.d.speed*t,e.moving=1,this.bound(e,e.d.radius),!0}wake(e){this.camps[e].up=!0;for(let t of this.enemies)t.camp===e&&t.state===`watch`&&this.set(t,`come`,{rest:this.range(.3,1.3)});this.emit(`alarm`,{x:this.camps[e].x,z:this.camps[e].z,n:e})}target(){return this.goal===`camps`?this.camps.filter(e=>!e.taken&&(!this.land||e.must)).reduce((e,t)=>q(e,this.p)<q(t,this.p)?e:t):this.goal===`plant`?this.stage.plant:this.goal===`enter`?{x:this.stage.gate.x,z:this.stage.front}:null}quest(e){if(this.over)return;let t=this.stage,n=this.p;if(this.land&&this.roam(),!(this.land&&this.goal===`camps`)){if(this.goal===`camps`){for(let e of this.camps)if(e.up&&!e.out&&this.alive().filter(t=>t.camp===e.n).length<=3){e.out=!0;let t=e.x<0?1:-1;Object.entries(e.more).flatMap(([e,t])=>Array(t).fill(e)).forEach((n,r)=>{let i=this.spawn(n,e.x-t*(1.2+r%4*.8)-t*.4,e.z-1.4-(r>>2)*.8);i.inside=!0,i.camp=e.n,this.set(i,`come`,{rest:this.range(.5,1.6)})}),this.emit(`more`,{x:e.x,z:e.z})}for(let e of this.camps)if(!e.taken&&e.out&&!this.enemies.some(t=>t.camp===e.n&&t.state!==`dead`)){if(e.taken=!0,n.hp=Math.min(this.maxHp,n.hp+Math.round(this.maxHp*.25)),n.arrows=this.maxArrows,t.mission===`rescue`){let t=this.join(`militia`,e.x,e.z+1.5);this.emit(`joined`,{a:t})}this.emit(`taken`,{x:e.x,z:e.z,n:e.n,left:this.camps.filter(e=>!e.taken).length})}this.camps.every(e=>e.taken)&&(this.goal=`plant`,this.emit(`goal`,{goal:`plant`}))}else if(this.goal===`plant`){let r=q(n,t.plant)<cm.near;if(r&&!this.called){this.called=!0,this.queue=Object.entries(t.help).filter(([e])=>om[e]).flatMap(([e,t])=>Array(t).fill(e));for(let e=this.queue.length-1;e>0;e--){let t=Math.floor(this.rnd()*(e+1));[this.queue[e],this.queue[t]]=[this.queue[t],this.queue[e]]}this.plan=t.help,this.next=.6,this.emit(`help`)}if(r&&n.state===`move`&&(this.set_+=e),this.set_>=cm.set){this.goal=`fuse`;let e=t.mission===`rescue`;this.fuse=e?.05:cm.fuse,e||this.emit(`fuse`,{x:t.plant.x,z:t.front,r:cm.radius,t:cm.fuse})}}else if(this.goal===`fuse`){if(this.fuse-=e,this.fuse>0)return;let r={x:t.gate.x,z:t.front};this.goal=`enter`,this.gateOpen=!0,this.queue=[];let i=t.mission===`rescue`;if(this.emit(`gate`,{...r,r:cm.radius,ram:i}),i)return;for(let e of this.alive())q(e,r)<cm.radius&&this.hurt(e,cm.dmg,sh(r,e),9,{heavy:!0});q(n,r)<cm.radius&&this.harm(cm.hurt,sh(r,n),null),this.freeze=Math.max(this.freeze,.08)}else this.goal===`enter`&&Math.abs(n.x-t.gate.x)<2&&n.z<t.front+1.5&&this.p.state!==`dead`&&(this.over=`next`,this.emit(`next`,{to:t.next}))}}want(e,t){let n=this.p,r=n.buffer;e===`slash`&&r&&r.what!==`slash`&&r.until>=this.time||e===`call`&&n.spirit<G.spirit.max||(n.buffer={what:e,aim:t.aim,mx:t.mx,mz:t.mz,until:this.time+(e===`call`?.7:.28)})}set(e,t,n){e.state=t,e.t=0,Object.assign(e,n)}player(e,t){let n=this.p,r=G;n.t+=e,n.safe=Math.max(0,n.safe-e),n.dash=Math.max(0,n.dash-e),t.slash&&this.want(`slash`,t),t.roll&&this.want(`roll`,t),t.trick&&this.want(`trick`,t),t.guard&&this.want(`guard`,t),t.call&&this.want(`call`,t),n.counter=Math.max(0,n.counter-e),n.chainT>0&&(n.chainT-=e)<=0&&(n.chain=0),n.buffer&&n.buffer.until<this.time&&(n.buffer=null);let i=Math.hypot(t.mx,t.mz),a=i>.01?t.mx/Math.max(1,i):0,o=i>.01?t.mz/Math.max(1,i):0,s=0,c=0;n.moving=0;let l=n.state===`move`||n.state===`draw`||(n.state===`slash`||n.state===`guard`)&&(n.t>(n.atk?.hit??.1)+.05||n.t<.07);if(n.buffer?.what===`roll`&&l){let e=n.buffer;n.buffer=null;let t=Math.hypot(e.mx,e.mz)>.1?Math.atan2(e.mx,e.mz):n.dir;n.rolls=(n.rolls||0)+1,this.set(n,`roll`,{dir:t,combo:0}),this.emit(`roll`,{x:n.x,z:n.z,dir:t})}else if(n.buffer?.what===`guard`&&(n.state===`move`||n.state===`draw`||n.state===`slash`&&(n.t>n.atk.hit+.03||n.t<.08))){let e=n.buffer;n.buffer=null;let t=e.aim,r=3.6;for(let e of this.alive())e.state===`attack`&&!e.done&&q(e,n)<r&&(r=q(e,n),t=sh(n,e));this.set(n,`guard`,{dir:t,combo:0}),this.emit(`guard`,{x:n.x,z:n.z,dir:t})}else n.buffer?.what===`trick`&&n.state===`slash`&&n.t>=n.atk.hit+.04&&n.combo>=1&&n.combo<=3?this.trick():n.buffer?.what===`slash`&&(n.state===`guard`&&n.counter>0||n.state===`move`||n.state===`draw`||n.state===`slash`&&n.t>=n.atk.chain)?this.slash():n.buffer?.what===`call`&&(n.state===`move`||n.state===`draw`||n.state===`slash`&&n.t>n.atk.hit+.03)&&(n.buffer=null,n.spirit=0,this.set(n,`call`,{safe:r.call.dur,done:!1}),this.emit(`call`,{x:n.x,z:n.z}));if(n.state===`move`)s=a*r.speed,c=o*r.speed,n.moving=Math.min(1,i),i>.1&&(n.dir=oh(n.dir,Math.atan2(a,o),14*e)),t.bow?n.arrows>0?(this.set(n,`draw`,{pull:0}),this.emit(`draw`)):n.dry||(n.dry=!0,this.emit(`empty`)):n.dry=!1;else if(n.state===`draw`){let i=r.bow,l=n.pull;n.pull=Math.min(1,n.t/i.full),n.dir=oh(n.dir,t.aim,16*e),s=a*r.speed*i.turn,c=o*r.speed*i.turn,l<1&&n.pull>=1&&this.emit(`full`,{x:n.x,z:n.z}),t.bow||(n.t>=i.min?this.loose(t.aim):this.set(n,`move`))}else if(n.state===`slash`){let t=n.atk;if(n.t-e<t.hit+.04){let e=t.step/(t.hit+.04);s=Math.sin(n.dir)*e,c=Math.cos(n.dir)*e}!n.done&&n.t>=t.hit&&(n.done=!0,this.strike(t)),n.t>=t.dur&&this.set(n,`move`,{combo:0})}else if(n.state===`roll`){let e=r.roll,t=n.t/e.dur,i=e.dist/e.dur*(1.5-t);s=Math.sin(n.dir)*i,c=Math.cos(n.dir)*i,n.t>=e.dur&&this.set(n,`move`,{dash:e.dashWindow})}else if(n.state===`guard`)n.t>=r.guard.dur&&this.set(n,`move`);else if(n.state===`leap`){let e=r.leap,t=Math.min(1,n.t/(e.dur*.75)),i=t<1?e.dist/(e.dur*.75)*(1.5-t):0;if(s=-Math.sin(n.dir)*i,c=-Math.cos(n.dir)*i,!n.done&&n.t>=e.at){n.done=!0;let t=Math.min(e.arrows,n.arrows);for(let r=0;r<t;r++){let i=n.dir+(r-(t-1)/2)*e.fan;n.arrows--,this.arrows.push({id:++this.id,x:n.x+Math.sin(i)*.6,z:n.z+Math.cos(i)*.6,dir:i,s:30,dmg:e.dmg*this.mods.bow,pierce:!1,seen:new Set,life:1,rise:0,far:1,gone:0})}this.emit(t?`loose`:`empty`,{x:n.x,z:n.z,dir:n.dir,full:!1})}n.t>=e.dur&&this.set(n,`move`,{dash:r.roll.dashWindow})}else n.state===`release`?n.t>=r.bow.release&&this.set(n,`move`):n.state===`hurt`?n.t>=r.hurt.dur&&this.set(n,`move`):n.state===`call`&&(!n.done&&n.t>=r.call.go&&(n.done=!0,this.rain()),n.t>=r.call.dur&&this.set(n,`move`));this.push(n,e),n.x+=s*e,n.z+=c*e,this.bound(n,r.radius)}slash(){let e=this.p,t=e.buffer;e.buffer=null;let n=e.counter>0,r=!n&&e.dash>0,i=r||n?0:e.state===`slash`?e.combo%4:0,a=n?G.counter:r?G.dash:G.slash[i];e.counter=0;let o=t.aim,s=.6;for(let n of this.alive()){if(n.perch)continue;let r=q(e,n),i=Math.abs(ah(sh(e,n)-t.aim));r<a.range+a.step+.4&&i<s&&(s=i,o=sh(e,n))}this.set(e,`slash`,{atk:a,done:!1,dir:o,combo:n?0:r?1:i+1,dash:0}),a.name&&this.emit(`word`,{x:e.x,z:e.z,text:a.name}),this.emit(`swing`,{x:e.x,z:e.z,dir:o,n:r||n?3:i,atk:a})}trick(){let e=this.p,t=e.combo;e.buffer=null;let n=e.dir,r=.7;for(let t of this.alive()){if(t.perch)continue;let i=Math.abs(ah(sh(e,t)-e.dir));q(e,t)<5&&i<r&&(r=i,n=sh(e,t))}if(t===2){this.set(e,`leap`,{dir:n,done:!1,combo:0,safe:Math.max(e.safe,G.leap.safe)}),this.emit(`leap`,{x:e.x,z:e.z,dir:n}),this.emit(`word`,{x:e.x,z:e.z,text:G.leap.name});return}let i=t===1?G.kick:G.pierce;this.set(e,`slash`,{atk:i,done:!1,dir:n,combo:+(t===1)}),this.emit(`word`,{x:e.x,z:e.z,text:i.name}),this.emit(`swing`,{x:e.x,z:e.z,dir:n,n:3,atk:i})}alive(){return this.enemies.filter(e=>e.state!==`dead`)}strike(e){let t=this.p,n=0;for(let r of this.alive()){let i=q(t,r);r.perch||i>e.range+r.d.radius||i>.7&&Math.abs(ah(sh(t,r)-t.dir))>e.arc||(n++,this.hurt(r,e.dmg*this.mods.melee,sh(t,r),e.push,{heavy:e.heavy,melee:!0,through:e.through,launch:e.launch}))}for(let r of this.kegs)if(!r.gone&&(e.launch||e.heavy)&&q(t,r)<e.range+.3&&Math.abs(ah(sh(t,r)-t.dir))<e.arc){let i=e.launch?t.dir:sh(t,r);r.vx=Math.sin(i)*lm.roll,r.vz=Math.cos(i)*lm.roll,this.light(r,e.launch?.75:.45),n||=1}n&&(this.freeze=e.stop,this.gain(G.spirit.hit*n))}gain(e){this.p.spirit=Math.min(G.spirit.max,this.p.spirit+e*this.mods.spirit)}loose(e){let t=this.p,n=G.bow,r=t.pull,i=ih(n.speedMin,n.speedMax,r),a=null,o=.34;for(let n of this.alive()){let r=Math.abs(ah(sh(t,n)-e));n.perch&&r<o&&q(t,n)<21&&(o=r,a=n)}a&&(e=sh(t,a)),t.arrows--,t.dir=e,this.arrows.push({id:++this.id,x:t.x+Math.sin(e)*.7,z:t.z+Math.cos(e)*.7,dir:e,s:i,dmg:ih(n.dmgMin,n.dmgMax,r)*this.mods.bow,pierce:r>=1,seen:new Set,life:1.4,up:a?.id,rise:a?a.perch:0,far:a?q(t,a)-.7:1,gone:0}),this.set(t,`release`),this.emit(`loose`,{x:t.x,z:t.z,dir:e,full:r>=1})}rain(){let e=this.p,t=G.call,n=null,r=-1;for(let i of this.alive()){let a=this.alive().filter(e=>q(e,i)<t.radius*.7).length-q(e,i)*.05;a>r&&(r=a,n=i)}let i=n||{x:e.x+Math.sin(e.dir)*5,z:e.z+Math.cos(e.dir)*5};this.zones.push({kind:`rain`,x:i.x,z:i.z,r:t.radius,left:t.waves,next:.35}),this.emit(`rain`,{x:i.x,z:i.z,r:t.radius})}parry(e){let t=this.p,n=G.guard;return e.parried===e.swings||(e.parried=e.swings,t.counter=G.brink.keep,t.safe=Math.max(t.safe,.45),this.freeze=Math.max(this.freeze,.09),this.gain(n.spirit),this.emit(`parry`,{x:(t.x+e.x)/2,z:(t.z+e.z)/2,dir:sh(t,e),e}),this.emit(`word`,{x:t.x,z:t.z,text:`쳐내기`}),e.d.boss?(e.turned=(e.turned||0)+1,e.turned>=n.boss&&(e.turned=0,this.set(e,`open`,{long:1.7}))):(this.set(e,`stagger`,{long:n.daze}),e.kx+=Math.sin(sh(t,e))*2,e.kz+=Math.cos(sh(t,e))*2)),!1}light(e,t=lm.fuse){!e.gone&&!(e.fuse>0)&&(e.fuse=t,this.emit(`lit`,{k:e}))}powder(e){for(let t of this.kegs){if(t.gone)continue;let n=Math.hypot(t.vx,t.vz);if(n>.1){t.x+=t.vx*e,t.z+=t.vz*e;let r=Math.exp(-1.2*e);t.vx*=r,t.vz*=r;let[i,a]=this.stage.size;n>3&&(this.alive().some(e=>!e.perch&&q(e,t)<e.d.radius+lm.r)||this.near.at(t.x,t.z).some(e=>q(e,t)<e.r+lm.r)||Math.abs(t.x)>i-.4||t.z>a-.4||t.z<(this.stage.front??-a)+.4)&&(t.fuse=Math.min(t.fuse,.001))}if(t.fuse>0&&(t.fuse-=e)<=0){t.gone=!0,this.emit(`boom`,{x:t.x,z:t.z,r:lm.radius,n:t.n});for(let e of this.alive())!e.perch&&q(e,t)<lm.radius&&this.hurt(e,lm.dmg,sh(t,e),11,{heavy:!0,launch:!0});q(this.p,t)<lm.radius*.8&&this.harm(lm.hurt,sh(t,this.p),null);for(let e of this.kegs)e!==t&&q(e,t)<lm.radius&&this.light(e,.18);this.freeze=Math.max(this.freeze,.06)}}this.kegs=this.kegs.filter(e=>!e.gone)}harm(e,t,n,r=!1){if(this.over)return!1;let i=this.p;if(i.state===`guard`&&i.t<G.guard.window&&n&&!r)return this.parry(n);i.state===`roll`&&i.t<G.brink.window&&i.brink!==i.rolls&&(i.brink=i.rolls,i.counter=G.brink.keep,this.slow=G.brink.slow,this.gain(8),this.emit(`brink`,{x:i.x,z:i.z})),e=Math.round(e*(1+Math.max(0,this.mods.foe-1)*.5)*this.mods.hurt);let a=this.p;return this.over||a.safe>0||a.state===`roll`&&a.t<G.roll.safe?(a.state===`roll`&&this.emit(`dodge`,{x:a.x,z:a.z}),!1):(a.hp=Math.max(0,a.hp-e),a.kx=Math.sin(t)*4,a.kz=Math.cos(t)*4,a.safe=G.hurt.safe,a.buffer=null,this.freeze=Math.max(this.freeze,.05),this.emit(`ouch`,{x:a.x,z:a.z,dir:t,dmg:e,from:n}),a.hp<=0?(this.set(a,`dead`),this.over=`lose`,this.emit(`lose`)):this.set(a,`hurt`,{combo:0}),!0)}friend(e,t,n){let r=e.d,i=this.p,a={x:i.x+[1.5,-1.6,.8,-2.4][e.n%4],z:i.z+[.6,.9,2.2,-.4][e.n%4]},o=this.alive().filter(e=>!e.perch&&e.state!==`watch`);e.t+=t,e.gap-=t,e.cool=Math.max(0,e.cool-t),e.moving=0;let s=null,c=1e9;for(let t of o){let n=q(e,t);n<c&&q(t,a)<r.see&&(c=n,s=t)}if(r.skill&&n&&e.cool<=0&&e.state!==`skill`&&this.over!==`lose`&&(this.set(e,`skill`,{done:!1,cool:r.skill.cool}),this.emit(`skill`,{x:e.x,z:e.z,r:r.skill.radius})),e.state===`skill`){let t=r.skill;if(!e.done&&e.t>=t.hit){e.done=!0,this.emit(`slam`,{x:e.x,z:e.z,r:t.radius});for(let n of o)q(e,n)<t.radius&&this.hurt(n,t.dmg,sh(e,n),t.push,{heavy:!0})}e.t>=t.dur&&this.set(e,`move`);return}if(e.state===`attack`){let t=r.atk;if(!e.done&&e.t>=t.hit){e.done=!0,this.emit(`aswing`,{x:e.x,z:e.z,dir:e.dir,atk:t,n:0});for(let n of o)q(e,n)<t.range+n.d.radius&&Math.abs(ah(sh(e,n)-e.dir))<t.arc&&this.hurt(n,t.dmg,sh(e,n),t.push,{ally:!0})}e.t>=t.dur&&this.set(e,`move`,{gap:r.gap});return}let l=null;if(s){if(e.dir=oh(e.dir,sh(e,s),9*t),c<r.atk.range*.85){e.gap<=0&&this.set(e,`attack`,{done:!1});return}l=s}else q(e,a)>r.near&&(l=a);if(l){let n=this.routes.turn(e,l);e.dir=oh(e.dir,n,9*t),e.x+=Math.sin(n)*r.speed*t,e.z+=Math.cos(n)*r.speed*t,e.moving=1,this.bound(e,r.radius)}}hurt(e,t,n,r,i={}){let a=Math.abs(ah(n+Math.PI-e.dir)),o=e.d;if(e.state===`watch`&&(i.rain||(t*=um.ambush,i.ambush=!0),e.state=`come`,this.wake(e.camp)),i.melee&&o.guard&&e.state===`come`&&a<.9&&!i.heavy&&!i.through&&this.rnd()<o.guard)e.guardT=.3,this.set(e,`guard`),this.emit(`block`,{x:e.x,z:e.z,dir:n,e}),e.kx+=Math.sin(n)*2,e.kz+=Math.cos(n)*2;else{if(o.front&&i.melee&&!i.through&&a<.6&&e.state!==`stagger`&&(t*=1-o.front),o.ride&&e.mounted&&e.state!==`thrown`&&!i.rain&&(t*=1-o.ride.armour),o.boss&&(e.state===`open`||e.state===`thrown`||e.state===`reload`)&&(t*=1.5),t=Math.round(t*this.range(.92,1.08)),e.hp-=t,!i.ally){let e=this.p;e.chain++,e.chainT=2.4,e.chain>(e.best||0)&&(e.best=e.chain)}if(i.launch&&!o.boss&&(e.fly={t:.5,seen:new Set([e.id])}),e.kx+=Math.sin(n)*r/o.weight,e.kz+=Math.cos(n)*r/o.weight,this.emit(`hit`,{x:e.x,z:e.z,dir:n,dmg:t,e,heavy:!!i.heavy,arrow:!!i.arrow,dead:e.hp<=0,ambush:!!i.ambush,y:e.perch||0}),e.hp<=0){this.set(e,`dead`,{dir:n+Math.PI});let t=this.p;if(t.kills++,this.gain(G.spirit.kill),i.melee&&(t.arrows=Math.min(this.maxArrows,t.arrows+G.arrowPerKill)),this.emit(`kill`,{x:e.x,z:e.z,dir:n,e,last:!this.alive().length}),o.boss)for(let t of this.alive())this.hurt(t,999,sh(e,t),3,{})}else o.boss||this.set(e,`stagger`,{long:i.launch?1:i.arrow?.75:i.heavy?.6:.34})}}enemy(e,t){let n=this.p,r=e.d;if(e.t+=t,e.moving=0,this.push(e,t),e.fly&&this.flight(e,t),e.state===`dead`)return;let i=q(e,n),a=sh(e,n),o=this.over===`lose`;if(e.state===`watch`){i<um.see&&!o&&this.wake(e.camp);return}if(e.state===`stagger`){e.t>=e.long&&this.set(e,`come`,{rest:Math.max(e.rest,.15)});return}if(e.state===`guard`){e.t>=.3&&(e.rest=0,this.set(e,`come`));return}if(e.state===`drop`){e.t>=.7&&this.set(e,`come`,{rest:.5});return}if(r.ride&&this.horse(e,t,i,a,o))return;if(e.state===`open`){e.t>=e.long&&this.set(e,`come`,{rest:this.range(...r.rest)});return}if(e.state===`attack`){let o=e.atk;if(e.t<o.windup*.8&&(e.dir=oh(e.dir,a,(r.turn||(r.boss?4:3))*t)),o.rush){if(e.t>o.windup&&e.t<o.windup+.5){let i=o.lunge/.5;if(e.x+=Math.sin(e.dir)*i*t,e.z+=Math.cos(e.dir)*i*t,this.bound(e,r.radius),!e.struck&&q(e,n)<o.range){let t=this.harm(o.dmg,e.dir,e);if(e.state!==`attack`)return;e.struck=t}r.boss?this.emit(`crack`,{x:e.x,z:e.z,dir:e.dir}):this.emit(`scuff`,{x:e.x,z:e.z})}}else if(e.t>o.windup-.14&&e.t<o.windup+.05){let n=o.lunge/.19;e.x+=Math.sin(e.dir)*n*t,e.z+=Math.cos(e.dir)*n*t,this.bound(e,r.radius)}if(!e.done&&e.t>=o.windup){if(e.done=!0,this.emit(`eswing`,{x:e.x,z:e.z,dir:e.dir,e,atk:o}),!o.rush&&i<o.range+G.radius&&(i<.6||Math.abs(ah(a-e.dir))<o.arc)&&(this.harm(o.dmg,e.dir,e),e.state!==`attack`))return;o.wave&&this.zones.push({kind:`crack`,x:e.x,z:e.z,dir:e.dir,s:13,len:0,max:11,w:.75,dmg:20,hit:!1})}e.t>=o.dur&&(o.next!==void 0&&i<r.keep+2.5?this.begin(e,r.atk[o.next]):o.open?this.set(e,`open`,{long:o.open}):this.set(e,`come`,{rest:this.range(...r.rest)}));return}if(e.state===`aim`){let n=r.shoot;if(e.t<n.aim-n.lock&&(e.dir=oh(e.dir,a,3.2*t)),e.t>=n.aim){for(let t of n.fan||[0]){let r=e.dir+t,o=uh(this.solids,e.x,e.z,r,n.range),s=Math.abs(Math.sin(ah(a-r)))*i,c=i<o&&Math.cos(ah(a-r))>0&&s<G.radius+.08;this.emit(`shot`,{x:e.x,z:e.z,dir:r,len:c?i:o,e,wall:!c&&o<n.range}),c&&this.harm(e.perch?Math.round(n.dmg*.6):n.dmg,r,e,!0);for(let t of this.kegs){let n=(t.x-e.x)*Math.sin(r)+(t.z-e.z)*Math.cos(r);!e.perch&&n>0&&n<(c?i:o)&&Math.abs((t.x-e.x)*Math.cos(r)-(t.z-e.z)*Math.sin(r))<lm.r+.1&&this.light(t)}}this.set(e,`reload`)}return}if(e.state===`reload`){e.t>=r.shoot.after&&this.set(e,`come`,{rest:this.range(...r.rest)});return}if(this.stage.gate&&!e.inside&&e.z<this.stage.front+r.radius+.2){let n=this.stage.gate,i=rh(e.x,n.x-n.w+.3,n.x+n.w-.3),a=Math.atan2(i-e.x,1);e.dir=oh(e.dir,a,7*t),e.x+=Math.sin(a)*r.speed*t,e.z+=Math.cos(a)*r.speed*t,e.moving=1,this.bound(e,r.radius);return}if(e.home&&this.homeward(e,t,i)||(e.rest-=t,e.dir=oh(e.dir,a,7*t),o))return;let s=this.enemies.filter(t=>t!==e&&t.state===`attack`).length,c=!r.shoot||!e.camp&&e.camp!==0||uh(this.solids,e.x,e.z,a,i)>=i-.1;if(r.shoot&&c){if(e.rest<=0&&i<r.shoot.range*.8&&(i>2||r.boss)&&(!e.perch||n.z<this.stage.front+11)&&this.enemies.filter(e=>e.state===`aim`).length<dm.shooters){this.set(e,`aim`),this.emit(`aim`,{e});return}}else if(r.atk&&e.rest<=0&&(s<this.mods.attackers||r.boss)){let t=r.atk.filter((e,t)=>i<e.range+e.lunge*.8&&!(t&&r.atk[t-1].next===t));if(t.length){let n=t.reduce((e,t)=>e+(t.pick||1),0)*this.rnd(),r=0;for(;r<t.length-1&&(n-=t[r].pick||1)>0;)r++;this.begin(e,t[r]);return}}if(e.perch)return;let l=0,u=0;r.flee&&i<r.flee?l=-1:!c||i>r.keep+(e.rest>0&&!r.shoot&&!r.boss?1.1:0)?l=1:u=e.side*.35;let d=r.speed*(l<0?.8:1),f=l>0?this.routes.turn(e,n):a,p=Math.sin(f)*l+Math.cos(a)*u,m=Math.cos(f)*l-Math.sin(a)*u;l>0&&f!==a&&(e.dir=oh(e.dir,f,9*t)),e.x+=p*d*t,e.z+=m*d*t,e.moving=Math.min(1,Math.hypot(p,m)),this.bound(e,r.radius)}flight(e,t){let n=e.fly,r=G.crash;if((n.t-=t)<=0||Math.hypot(e.kx,e.kz)<r.speed*.5){e.fly=null;return}for(let t of this.alive())if(!t.perch&&!n.seen.has(t.id)&&q(t,e)<t.d.radius+e.d.radius+.25){n.seen.add(t.id);let i=Math.atan2(e.kx,e.kz);this.hurt(t,r.dmg,i,5,{heavy:!0}),this.emit(`crash`,{x:t.x,z:t.z})}if(e.state===`dead`)return;let[i,a]=this.stage.size,o=e.x+Math.sign(e.kx)*.3,s=e.z+Math.sign(e.kz)*.3;if(Math.abs(o)>i-e.d.radius||s>a-e.d.radius||s<(this.stage.front??-a)+e.d.radius||this.near.at(e.x,e.z).some(t=>Math.hypot(t.x-e.x,t.z-e.z)<t.r+e.d.radius+.12)){e.fly=null;let t=Math.atan2(-e.kx,-e.kz);e.kx*=-.2,e.kz*=-.2,this.hurt(e,r.wall,t,0,{heavy:!0}),this.emit(`crash`,{x:e.x,z:e.z,wall:!0})}}horse(e,t,n,r,i){let a=e.d.ride,o=this.p;if(e.state===`ready`)return e.t<a.windup-a.lock&&(e.dir=oh(e.dir,r,5*t)),e.t>=a.windup&&(this.set(e,`charge`,{gone:0,hitP:!1}),this.emit(`charge`,{x:e.x,z:e.z,dir:e.dir,e})),!0;if(e.state===`charge`){let n=a.speed*t,r=e.x+Math.sin(e.dir)*n,i=e.z+Math.cos(e.dir)*n,[s,c]=this.stage.size,l=(this.stage.front??-c)+1;e.moving=1,e.gone+=n;let u=this.near.at(r,i).find(e=>Math.hypot(e.x-r,e.z-i)<e.r+.75),d=Math.abs(r)>s-1||i>c-1||i<l;if(u||d)return e.mounted=!1,e.foot=0,this.set(e,`thrown`),this.emit(`thrown`,{x:e.x,z:e.z,dir:e.dir,e}),this.hurt(e,a.wall,e.dir+Math.PI,0,{heavy:!0}),this.freeze=Math.max(this.freeze,.1),e.kx=Math.sin(e.dir)*-3,e.kz=Math.cos(e.dir)*-3,!0;e.x=r,e.z=i,this.emit(`hoof`,{x:r,z:i,dir:e.dir});let f=Math.abs((o.x-r)*Math.cos(e.dir)-(o.z-i)*Math.sin(e.dir)),p=Math.abs((o.x-r)*Math.sin(e.dir)+(o.z-i)*Math.cos(e.dir));!e.hitP&&f<a.width&&p<1.6&&(e.hitP=this.harm(a.dmg,e.dir,null)||this.p.state===`roll`);for(let t of this.alive())t!==e&&!t.d.boss&&!t.perch&&!t.fly&&q(t,e)<1.5&&this.hurt(t,12,e.dir+(this.rnd()<.5?.8:-.8),16,{heavy:!0,launch:!0,ally:!0});return e.gone>=a.max&&this.set(e,`brake`),!0}if(e.state===`brake`){let n=a.speed*.45*Math.max(0,1-e.t/a.brake)*t;return e.x+=Math.sin(e.dir)*n,e.z+=Math.cos(e.dir)*n,this.bound(e,1),e.moving=.5,e.t>=a.brake&&this.set(e,`come`,{rest:this.range(...e.d.rest)}),!0}if(e.state===`thrown`)return e.t>=a.thrown&&this.set(e,`come`,{rest:.4}),!0;if(e.state===`mount`)return e.t>=a.mount&&(e.mounted=!0,this.set(e,`come`,{rest:.5})),!0;if(!e.mounted)return e.foot+=t,e.foot>a.foot&&e.state===`come`&&!i&&(this.set(e,`mount`),this.emit(`mount`,{x:e.x,z:e.z,e}),!0);if(e.state!==`come`||this.stage.gate&&!e.inside)return!1;if(e.rest-=t,i)return!0;if(e.rest<=0&&n<3)return this.begin(e,e.d.stomp),!0;if(e.rest<=0&&n>4&&n<a.max&&uh(this.solids,e.x,e.z,r,n)>=n-.2)return this.set(e,`ready`),this.emit(`ready`,{e,len:a.max,w:a.width,t:a.windup}),!0;let s=n<e.d.keep-1?-.7:n>e.d.keep+2.5?.8:.12,c=this.routes.turn(e,s>.5?o:{x:e.x+Math.cos(r)*e.side*2+Math.sin(r)*s*2,z:e.z-Math.sin(r)*e.side*2+Math.cos(r)*s*2}),l=e.x,u=e.z;return e.dir=oh(e.dir,c,4.5*t),e.x+=Math.sin(e.dir)*e.d.speed*t,e.z+=Math.cos(e.dir)*e.d.speed*t,this.bound(e,.9),e.moving=1,Math.hypot(e.x-l,e.z-u)<e.d.speed*t*.4&&(e.jam=(e.jam||0)+t,e.jam>.3&&(e.jam=0,e.side*=-1)),!0}begin(e,t){e.swings=(e.swings||0)+1,this.set(e,`attack`,{atk:t,done:!1,struck:!1}),this.emit(`warn`,{e,atk:t})}push(e,t){if(e.perch){e.kx=e.kz=0;return}e.x+=e.kx*t,e.z+=e.kz*t;let n=Math.exp(-7*t);e.kx*=n,e.kz*=n}bound(e,t){if(e.perch)return;let[n,r]=this.stage.size,i=this.stage.gate,a=(this.stage.front??-r)+t,o=e.kind in om;o&&e.z>=a+.2&&(e.inside=!0),i&&o&&!e.inside&&e.z<a-.05&&Math.abs(e.x-i.x)<i.w+1.2&&(e.x=rh(e.x,i.x-i.w,i.x+i.w));let s=i&&Math.abs(e.x-i.x)<=i.w+.01;e.x=rh(e.x,-n+t,n-t),e.z=rh(e.z,s&&o&&!e.inside?-r-9:a,r-t);for(let n of this.near.at(e.x,e.z)){let r=Math.hypot(e.x-n.x,e.z-n.z),i=n.r+t;if(r<i){let t=r>.001?i/r:1;e.x=n.x+(e.x-n.x)*t,e.z=n.z+(e.z-n.z)*t}}if(e===this.p)for(let i of this.kegs){let o=Math.hypot(e.x-i.x,e.z-i.z),s=lm.r+t;if(o<s&&o>.001){i.x+=(i.x-e.x)/o*(s-o),i.z+=(i.z-e.z)/o*(s-o),i.x=rh(i.x,-n+.5,n-.5),i.z=rh(i.z,a,r-.5);for(let e of this.near.at(i.x,i.z)){let t=Math.hypot(i.x-e.x,i.z-e.z),n=e.r+lm.r;t<n&&t>.001&&(i.x=e.x+(i.x-e.x)*n/t,i.z=e.z+(i.z-e.z)*n/t)}}}}crowd(){let e=this.alive().filter(e=>!e.perch&&e.state!==`watch`);this.p.state!==`roll`&&this.p.state!==`dead`&&e.push(this.p);for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n],a=r.d?.radius||G.radius,o=i.d?.radius||G.radius,s=i.x-r.x,c=i.z-r.z,l=Math.hypot(s,c)||.001,u=a+o+(r.d&&i.d?.42:.12)-l;if(u<=0)continue;let d=r.d?r.d.weight:2,f=i.d?i.d.weight:2,p=u/l/(d+f);r.x-=s*p*f,r.z-=c*p*f,i.x+=s*p*d,i.z+=c*p*d}}shots(e){for(let t of this.arrows){let n=Math.ceil(t.s*e/.3);for(let r=0;r<n&&t.life>0;r++){t.x+=Math.sin(t.dir)*t.s*e/n,t.z+=Math.cos(t.dir)*t.s*e/n,t.gone+=t.s*e/n;for(let e of this.alive())if(!(t.seen.has(e.id)||e.perch&&t.up!==e.id||t.up&&t.gone>4&&t.gone<t.far-2||Math.hypot(e.x-t.x,e.z-t.z)>e.d.radius+.22)){if(t.seen.add(e.id),this.hurt(e,t.dmg,t.dir,t.pierce?3.4:1.6,{arrow:!0,heavy:t.pierce}),this.gain(G.spirit.arrow),t.pierce)this.freeze=.03;else{t.life=0;break}}}t.life-=e;let[r,i]=this.stage.size;(Math.abs(t.x)>r+.5||Math.abs(t.z)>i+.5||this.stage.camps&&!t.up&&t.z<this.stage.front||this.near.at(t.x,t.z).some(e=>e.tall&&!t.up&&Math.hypot(e.x-t.x,e.z-t.z)<e.r)||!t.up&&this.kegs.some(e=>Math.hypot(e.x-t.x,e.z-t.z)>lm.r+.3?!1:(this.light(e),!0)))&&(t.life>0&&this.emit(`stick`,{x:t.x,z:t.z,dir:t.dir}),t.life=0)}this.arrows=this.arrows.filter(e=>e.life>0)}fields(e){for(let t of this.zones)if(t.kind===`rain`){if(t.next-=e,t.next<=0&&t.left>0){t.left--,t.next=G.call.gap,this.emit(`volley`,{x:t.x,z:t.z,r:t.r});for(let e of this.alive())Math.hypot(e.x-t.x,e.z-t.z)<t.r&&this.hurt(e,G.call.dmg*this.mods.call,sh(t,e),.8,{arrow:!0,rain:!0})}t.done=t.left<=0}else{t.len+=t.s*e;let n={x:t.x+Math.sin(t.dir)*t.len,z:t.z+Math.cos(t.dir)*t.len};this.emit(`crack`,{...n,dir:t.dir}),!t.hit&&Math.hypot(this.p.x-n.x,this.p.z-n.z)<t.w+G.radius&&this.harm(t.dmg,t.dir,null)&&(t.hit=!0),t.done=t.len>=t.max}this.zones=this.zones.filter(e=>!e.done)}},fh=class{constructor(t){let n=new st({color:`#ffd27a`,transparent:!0,opacity:.8,depthWrite:!1}),r=[0,0,.55,-.34,0,-.1,0,0,.1,0,0,.55,0,0,.1,.34,0,-.1],i=new tt;i.setAttribute(`position`,new nn(r,3)),n.side=2,this.arrow=new e(i,n),this.arrow.renderOrder=3,this.rm=new B({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv*2.-1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float k, t; void main(){ float r = length(u), a = atan(u.x, u.y)/6.2832+.5; if (r > 1.) discard; float rim = smoothstep(.80,.84,r); float on = step(a, k); vec3 c = mix(vec3(1.,.72,.30), vec3(1.6,1.35,.8), on); float al = rim*mix(.45, .95, on) + (1.-rim)*(.07+.05*sin(t*4.)); gl_FragColor = vec4(c, al); }`}),this.ring=new e(new at(2,2).rotateX(-Math.PI/2),this.rm),this.ring.renderOrder=2,t.add(this.arrow,this.ring),this.t=0,this.hide();let a=n=>{let r=new e(new me(.8,1,36).rotateX(-Math.PI/2),new st({color:n,transparent:!0,depthWrite:!1}));return r.renderOrder=3,r.visible=!1,t.add(r),r};this.spot=a(`#ffe6b0`),this.foe=a(`#ff5a3c`),this.st=1}hide(){this.arrow.visible=this.ring.visible=!1}click(e){this.spot.position.set(e.x,.08,e.z),this.st=0}point(e,t){this.st=Math.min(1,this.st+t*2.6),this.spot.visible=this.st<1,this.spot.scale.setScalar(.62-this.st*.4),this.spot.material.opacity=.9*(1-this.st),this.foe.visible=!!e,e&&(this.foe.position.set(e.x,.07,e.z),this.foe.scale.setScalar((e.mounted?1.3:e.d.radius)+.32),this.foe.material.opacity=.8)}update(e,t,n,r){this.t+=t;let i=e.goal&&!e.over?e.target():null,a=e.p;if(!i)return this.hide();let o=Math.hypot(i.x-a.x,i.z-a.z),s=e.land&&o>3?e.routes.turn(a,i):Math.atan2(i.x-a.x,i.z-a.z),c=Math.atan2(Math.sin(s-(this.a||0)),Math.cos(s-(this.a||0))),l=this.a=e.land?(this.a||0)+c*Math.min(1,t*7):s,u=1.35+Math.sin(this.t*4)*.09;this.arrow.visible=o>(e.goal===`camps`?6:3),this.arrow.position.set(a.x+Math.sin(l)*u,.09,a.z+Math.cos(l)*u),this.arrow.rotation.y=l;let d=e.goal===`plant`;this.ring.visible=d||e.goal===`enter`,this.ring.position.set(i.x,.06,i.z+(d?0:.6)),this.ring.scale.setScalar(d?n:1.6),this.rm.uniforms.k.value=d?e.set_/r:0,this.rm.uniforms.t.value=this.t}},ph=class{constructor(e){this.scene=e,this.o=new Map;let t=[[.001,0],[.23,0],[.29,.16],[.32,.38],[.29,.6],[.23,.76],[.001,.76]].map(e=>new r(...e));this.body=new h(t,14),this.hoop=new ir(.305,.018,5,18).rotateX(Math.PI/2),this.wood=new pn({color:`#8a3322`,roughness:.75}),this.iron=new pn({color:`#2b2c30`,roughness:.5,metalness:.6})}make(){let t=new d,n=new d;n.add(new e(this.body,this.wood));for(let t of[.18,.58]){let r=new e(this.hoop,this.iron);r.position.y=t,n.add(r)}n.position.y=-.38;let r=new d;return r.add(n),r.position.y=.38,t.add(r),t.userData.t=r,t.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),t}update(e,t,n){let r=new Set(e.kegs);for(let[e,t]of this.o)r.has(e)||(t.removeFromParent(),this.o.delete(e));for(let r of e.kegs){let e=this.o.get(r);e||(e=this.make(),this.scene.add(e),this.o.set(r,e));let i=Math.hypot(r.vx,r.vz),a=e.userData.t;e.position.set(r.x,0,r.z),i>.4?(e.rotation.y=Math.atan2(r.vx,r.vz),a.rotation.x+=i*n/.32):a.rotation.x*=Math.exp(-8*n),r.fuse>0&&(t.fizz(r.x,.85,r.z),i>3&&t.dust(r.x,r.z,1,.6))}}},mh=128,hh=class{constructor(t){let n=new fr;n.setAttribute(`position`,new nn([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.at=new k(new Float32Array(512),4),this.v=new k(new Float32Array(512),4),this.at.setUsage(l),this.v.setUsage(l),n.setAttribute(`at`,this.at),n.setAttribute(`v`,this.v),this.o=new e(n,new B({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec4 at, v; varying vec2 q; varying vec4 w; varying float px; void main(){ q = position.xy; w = v; px = at.w; vec4 m = viewMatrix*vec4(at.xyz, 1.); m.xy += position.xy*vec2(at.w, .075); gl_Position = projectionMatrix*m; }`,fragmentShader:`varying vec2 q; varying vec4 w; varying float px; void main(){ float x = q.x*.5 + .5, e = step(1. - .028/px, abs(q.x)) + step(.64, abs(q.y)); vec3 c = x < w.x ? mix(vec3(.62, .07, .04), vec3(.93, .23, .12), smoothstep(-1., .8, q.y)) : x < w.y ? vec3(1., .84, .45) : vec3(.07, .06, .06); if (x < w.x) c = mix(c, vec3(1.), w.w*.7); if (e > .5) c = vec3(.02); gl_FragColor = vec4(c, w.z*(x < w.y || e > .5 ? .95 : .72)); }`})),this.o.frustumCulled=!1,this.o.renderOrder=20,t.add(this.o),this.s=new Map}update(e,t,n){let r=0,i=e.p,a=new Set;for(let o of e.enemies){if(o.d.boss||r>=mh)continue;a.add(o.id);let e=this.s.get(o.id),s=Math.max(0,o.hp/o.maxHp);e||this.s.set(o.id,e={k:s,lag:s,a:0,hit:0,wait:0}),s<e.k&&(e.hit=1,e.wait=.28),e.k=s,e.wait>0?e.wait-=t:e.lag=Math.max(s,e.lag-t*1.5),e.hit=Math.max(0,e.hit-t*5);let c=o.state===`dead`?+(o.t<.35):+(o===n||o.state!==`watch`&&(s<1||Math.hypot(o.x-i.x,o.z-i.z)<7.5));if(e.a+=(c-e.a)*Math.min(1,t*(c?14:8)),e.a<.03)continue;let l=o.fly&&!o.perch?Math.sin(Math.min(1,1-o.fly.t/.5)*Math.PI)*.8:0;this.at.setXYZW(r,o.x,2.12+(o.perch||0)+l,o.z,o===n?.56:.46),this.v.setXYZW(r,s,e.lag,e.a,e.hit),r++}for(let e of this.s.keys())a.has(e)||this.s.delete(e);this.o.geometry.instanceCount=r,this.o.visible=r>0,this.at.needsUpdate=this.v.needsUpdate=!0}},gh=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),_h=class{constructor(){this.reset()}reset(){this.to=this.foe=this.was=null,this.once=this.held=!1,this.long=this.stuck=0}over(e,t,n=1){let r=null,i=n;for(let n of e.alive()){if(n.perch)continue;let e=Math.min(gh(n,t),t.body?gh(n,t.body):1e9)-(n.d.radius-.36)-(n.mounted?.6:0);e<i&&(i=e,r=n)}return r}press(e,t){this.held=this.once=!0,this.long=this.stuck=0,this.foe=this.over(e,t),this.to=this.foe?null:e.routes.open(t)}release(){this.held=!1}stop(){this.to=this.foe=null,this.once=!1}update(e,t,n,r=!1){let i=e.p,a={mx:0,mz:0,slash:!1,aim:Math.atan2(t.x-i.x,t.z-i.z)};this.held&&(this.long+=n);let o=this.held&&this.long>.2;if(r)return a.slash=this.once||o,this.stop(),a;if(this.foe&&!e.alive().includes(this.foe)&&(this.foe=this.held?this.over(e,t,2.2)||this.over(e,i,2.9):null,!this.foe&&this.held&&(this.to={x:i.x,z:i.z})),this.held&&!this.foe&&this.long>.2&&(this.foe=this.over(e,t)),this.foe){let t=this.foe;return a.aim=Math.atan2(t.x-i.x,t.z-i.z),gh(t,i)>1.75+t.d.radius+(t.mounted?.5:0)?this.go(e,t,a,n):(a.slash=this.once||o,this.once=!1,this.held||(this.foe=null),a)}return this.once=!1,this.held&&this.to&&gh(t,i)>.6&&(this.to=e.routes.open(t)),this.to?gh(this.to,i)<.22?(this.held||(this.to=null),a):this.go(e,this.to,a,n):a}go(e,t,n,r){let i=e.p,a=e.routes.turn(i,t);return n.mx=Math.sin(a),n.mz=Math.cos(a),i.state===`move`&&!this.held?(this.stuck+=r,(!this.was||gh(this.was,i)>.5)&&(this.was={x:i.x,z:i.z},this.stuck=0),this.stuck>.7&&(this.stop(),n.mx=n.mz=0)):this.stuck=0,n}},eg=3,tg=e=>document.querySelector(e),ng=class{constructor(){this.c=tg(`#mini`),this.g=this.c.getContext(`2d`),this.big=!1,this.t=0,this.c.hidden=!0}begin(e){if(this.L=e.land||null,this.c.hidden=!this.L,this.size(!1),!this.L)return;let t=this.L,[n,r]=t.size;this.base=document.createElement(`canvas`),this.base.width=n*2*eg,this.base.height=r*2*eg;let i=this.base.getContext(`2d`);i.scale(eg,eg),i.translate(n,r),i.lineCap=i.lineJoin=`round`,i.fillStyle=`#6d6a4c`,i.fillRect(-n,-r,n*2,r*2),i.fillStyle=`#5b6a55`;for(let[e,n,r,a]of t.paddies)i.fillRect(e-r,n-a,r*2,a*2);let a=(e,t,n)=>{i.beginPath(),e.forEach(([e,t],n)=>n?i.lineTo(e,t):i.moveTo(e,t)),i.lineWidth=t,i.strokeStyle=n,i.stroke()};for(let e of t.waters||[{line:t.water,half:1.95}])a(e.line,e.half*2,`#5f8b99`);for(let e of t.roads)a(e,2.8,`#c9b384`);for(let e of t.put){let t={pine1:`#3f4c33`,pine2:`#3f4c33`,oak:`#4b5a37`,rock1:`#4a463f`,rock2:`#3a3733`,choga:`#d9c08a`,ruin:`#2c2622`,tent:`#b9ab8d`,wall:`#8b8375`}[e.k];t&&(i.fillStyle=t,i.beginPath(),i.arc(e.x,e.z,{choga:2.4,ruin:2.3,rock2:1.9*e.s,tent:1.5}[e.k]||1.1,0,7),i.fill())}i.fillStyle=`#2b2723`,t.wall!==void 0&&(i.fillRect(-23,t.wall-1.5,21,3),i.fillRect(2,t.wall-1.5,21,3));for(let e of t.castles||[])i.lineWidth=2.6,i.strokeStyle=`#2b2723`,i.strokeRect(e.x-e.w/2,e.z-e.d,e.w,e.d),i.fillStyle=`#c9b384`,i.fillRect(e.x-1.8,e.z-1.5,3.6,3);this.fog=document.createElement(`canvas`),this.fog.width=this.base.width,this.fog.height=this.base.height;let o=this.f=this.fog.getContext(`2d`);o.fillStyle=`#14110e`,o.fillRect(0,0,this.fog.width,this.fog.height),o.globalCompositeOperation=`destination-out`,this.last=null}size(e){this.big=e,this.c.classList.toggle(`big`,e);let t=Math.min(2,devicePixelRatio),n=e?Math.min(innerHeight*.78,900):190,r=e?n*(this.L?this.L.size[0]/this.L.size[1]:84/144):190;this.c.style.width=r+`px`,this.c.style.height=n+`px`,this.c.width=r*t,this.c.height=n*t,this.r=t,this.t=0}toggle(){this.L&&this.size(!this.big)}seen(e,t){return this.f.getImageData((e+this.L.size[0])*eg,(t+this.L.size[1])*eg,1,1).data[3]<128}update(e,t){if(!this.L||(this.t-=t)>0)return;this.t=.1;let n=e.p,r=this.L,[i,a]=r.size,o=this.g,s=this.c.width,c=this.c.height;if(!this.last||Math.hypot(n.x-this.last.x,n.z-this.last.z)>1){this.last={x:n.x,z:n.z};let e=(n.x+i)*eg,t=(n.z+a)*eg,o=this.f.createRadialGradient(e,t,45*.7,e,t,45);o.addColorStop(0,`#000`),o.addColorStop(1,`#0000`),this.f.fillStyle=o,this.f.fillRect(e-45,t-45,90,90),this.open=new Set([...r.chests.filter(e=>this.seen(e.x,e.z)).map(e=>`c`+e.n),...r.packs.filter(e=>this.seen(e.x,e.z)).map(e=>`p`+e.n),...r.rests.filter(e=>this.seen(e.x,e.z)).map(e=>`r`+e.n)])}let l=this.big?c/(a*2):s/52,u=this.big?s/2:s/2-n.x*l,d=this.big?c/2:c/2-n.z*l;o.setTransform(1,0,0,1,0,0),o.fillStyle=`#14110e`,o.fillRect(0,0,s,c),o.setTransform(l,0,0,l,u,d),o.imageSmoothingEnabled=!0,o.drawImage(this.base,-i,-a,i*2,a*2),o.drawImage(this.fog,-i,-a,i*2,a*2);let f=this.r/l,p=(e,t,n,r,i)=>{o.fillStyle=r,o.strokeStyle=`#14110e`,o.lineWidth=1.2*f,o.beginPath(),i?o.rect(e-n*f,t-n*f,n*2*f,n*2*f):o.arc(e,t,n*f,0,7),o.fill(),o.stroke()};for(let t of e.rests)this.open.has(`r`+t.n)&&p(t.x,t.z,4.5,t.lit?`#ff9a3c`:`#8a7b68`);for(let t of e.chests)this.open.has(`c`+t.n)&&!t.open&&p(t.x,t.z,4,`#ffe08a`,!0);for(let t of e.camps)(t.must||t.captive)&&!t.taken&&(t.must||this.open.has(`p`+t.n))&&p(t.x,t.z,6,t.captive?`#8fd08a`:`#e0452f`,!0);for(let t of e.enemies)t.state!==`dead`&&t.state!==`watch`&&!t.perch&&p(t.x,t.z,2.6,`#ff6a50`);for(let t of e.allies)p(t.x,t.z,3,`#9fd0ff`);o.save(),o.translate(n.x,n.z),o.rotate(-n.dir),o.scale(f,f),o.beginPath(),o.moveTo(0,8),o.lineTo(5.5,-6),o.lineTo(0,-3),o.lineTo(-5.5,-6),o.closePath(),o.fillStyle=`#fff`,o.strokeStyle=`#14110e`,o.lineWidth=1.5,o.fill(),o.stroke(),o.restore()}};async function rg(e,t){let n=await fetch(t);if(!n.ok)throw Error(`${t} ${n.status}`);let r=await n.arrayBuffer(),i=new Uint8Array(r,0,2);return i[0]===31&&i[1]===139&&(r=await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()),e.parseAsync(r,t.slice(0,t.lastIndexOf(`/`)+1))}var ig=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+m.name+`;`+o.toString()+m.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)}function p(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function m(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){f(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,u){return l.length>0?p(e,t,n,c[a],s[u]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[u]]),i})}}})(),ag={coat:[`#4a2c1c`,.55],mane:[`#15110f`,.8],hoof:[`#1d1815`,.6],saddle:[`#7c1f18`,.85],tack:[`#2a1a12`,.6],plate:[`#26262c`,.35],iron:[`#4a4c52`,.4]},og=null,sg=async e=>{let t=await rg(new gn().setMeshoptDecoder(ig),`${e}models/horse.glb`);t.scene.traverse(e=>{if(e.isMesh){let[t,n]=ag[e.material.name]||ag.coat;e.material=new pn({color:t,roughness:n,side:e.material.name===`saddle`?2:0,metalness:e.material.name===`plate`||e.material.name===`iron`?.4:0}),e.castShadow=e.receiveShadow=!0}}),og=t.scene},cg=[[`bl`,0],[`br`,.12],[`fl`,.42],[`fr`,.56]],lg={bl:0,fr:0,br:.5,fl:.5},ug=class{constructor(e,t){this.o=new d,this.body=og.clone(!0),this.o.add(this.body),this.o.scale.setScalar(t),e.add(this.o),this.p={},this.body.traverse(e=>{/^(up|lo|neck|tail)/.test(e.name)&&(this.p[e.name]||=e)});for(let e of[`fl`,`fr`,`bl`,`br`])this.p[`up_`+e].attach(this.p[`lo_`+e]);this.t=0,this.seat=0,this.rear=0,this.away=0,this.home=!0}gait(e,t,n){this.t+=e*(t>.75?2.3:1.5+t),this.rear+=(+!!n-this.rear)*Math.min(1,e*9);let r=this.p,i=this.t*Math.PI*2,a=t>.75,o=Math.min(1,t*1.4)*(1-this.rear);for(let[e,t]of cg){let n=i+(a?t:lg[e])*Math.PI*2,s=e[0]===`b`,c=Math.sin(n)*(a?.85:.5)*o,l=Math.max(0,Math.cos(n))*(a?1.35:.9)*o;r[`up_`+e].rotation.x=-c-(s?-.55:.9)*this.rear,r[`lo_`+e].rotation.x=s?l*.8+.3*this.rear:l+1.5*this.rear}let s=a?Math.sin(i+.6):Math.sin(i*2)*.4;this.body.position.y=s*.07*o+this.rear*.38,this.body.position.z=this.rear*-.25,this.body.rotation.x=s*-.07*o-this.rear*.72,r.neck.rotation.x=s*.13*o+(a?.22:0)+this.rear*.35+Math.sin(this.t*1.3)*.03*(1-o),r.tail.rotation.x=(a?-.75:-.12)-s*.15,r.tail.rotation.z=Math.sin(this.t*3)*.14,this.seat=this.body.position.y}drop(){this.o.removeFromParent()}},dg=64,fg=class{constructor(t,n=`#dbe8ff`,r=.15){this.life=r,this.s=[];let i=this.g=new tt;this.p=new mn(new Float32Array(384),3),this.a=new mn(new Float32Array(256),2);for(let e of[this.p,this.a])e.setUsage(l);i.setAttribute(`position`,this.p),i.setAttribute(`a`,this.a);let a=[];for(let e=0;e<63;e++)a.push(e*2,e*2+1,e*2+2,e*2+2,e*2+1,e*2+3);i.setIndex(a),this.u={c:{value:new z(n)},k:{value:1}},this.o=new e(i,new B({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:this.u,vertexShader:`attribute vec2 a; varying vec2 q; void main(){ q = a; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 q; uniform vec3 c; uniform float k; void main(){ float f = q.y*q.y, e = smoothstep(.72, .98, q.x)*smoothstep(1.02, .97, q.x); float al = f*(smoothstep(.0, 1., q.x)*.42 + e*1.1); gl_FragColor = vec4(mix(c, vec3(1.), e*.7)*(1. + e*1.3), al*k); }`})),this.o.frustumCulled=!1,this.o.renderOrder=6,this.o.visible=!1,t.add(this.o)}color(e,t=1){this.u.c.value.set(e),this.u.k.value=t}add(e,t){this.s.push({b:e.clone(),t:t.clone(),age:0}),this.s.length>dg&&this.s.shift()}cut(){this.s.length=0}update(e){for(let t of this.s)t.age+=e;for(;this.s.length&&this.s[0].age>this.life;)this.s.shift();let t=this.s.length;this.o.visible=t>1,t<2||(this.s.forEach((e,t)=>{this.p.setXYZ(t*2,e.b.x,e.b.y,e.b.z),this.p.setXYZ(t*2+1,e.t.x,e.t.y,e.t.z);let n=1-e.age/this.life;this.a.setXY(t*2,0,n),this.a.setXY(t*2+1,1,n)}),this.p.needsUpdate=this.a.needsUpdate=!0,this.g.setDrawRange(0,(t-1)*6))}drop(){this.o.removeFromParent(),this.g.dispose(),this.o.material.dispose()}},pg=8,mg=new I,hg=new I,gg=new L,_g=new I;new I(0,1,0);var e_=class{constructor(e,t=150){this.hem=e,this.k=t,this.at=Array.from({length:pg},(t,n)=>{let r=n/pg*Math.PI*2;return new I(Math.cos(r)*e.r,-e.down,-Math.sin(r)*e.r)}),this.p=null,this.u={value:Array.from({length:pg},()=>new I)},this.t=Math.random()*9,this.floor={value:-9},this.ground=0}update(e,t,n){t.updateWorldMatrix(!0,!1),this.t+=e;let r=this.hem.most;this.floor.value=(this.ground-n.position.y)/n.scale.y,gg.copy(n.quaternion).invert(),this.p||=this.at.map(e=>({x:e.clone().applyMatrix4(t.matrixWorld),v:new I,o:null}));let i=e>0?Math.max(1,Math.min(8,Math.ceil(e*120))):0,a=i?e/i:0;for(let o=0;o<pg;o++){let s=this.p[o];mg.copy(this.at[o]).applyMatrix4(t.matrixWorld),s.x.distanceToSquared(mg)>1.4&&(s.x.copy(mg),s.v.set(0,0,0),s.o=null),s.o||=mg.clone();let c=e>1e-4?hg.subVectors(mg,s.o).divideScalar(e).multiplyScalar(.62):hg.set(0,0,0),l=Math.min(6,Math.hypot(c.x,c.z)),u=c.x,d=c.y,f=c.z,p=s.o.x,m=s.o.y,h=s.o.z;for(let e=1;e<=i;e++){let t=e/i,n=Math.sin(this.t*13+o*2.4)*l*1.6;s.v.x+=((p+(mg.x-p)*t-s.x.x)*this.k-(s.v.x-u)*11)*a,s.v.y+=((m+(mg.y-m)*t-s.x.y)*this.k*1.3-(s.v.y-d)*13+n)*a,s.v.z+=((h+(mg.z-h)*t-s.x.z)*this.k-(s.v.z-f)*11)*a,s.x.addScaledVector(s.v,a)}s.o.copy(mg),hg.subVectors(s.x,mg);let g=hg.length();g>r&&(hg.multiplyScalar(r/g),s.x.addVectors(mg,hg),s.v.multiplyScalar(.7)),_g.copy(this.at[o]).setY(0).normalize().transformDirection(t.matrixWorld);let _=hg.dot(_g);_<-.05&&hg.addScaledVector(_g,-(_+.05)*.85),this.u.value[o].copy(hg).applyQuaternion(gg).divideScalar(n.scale.x)}}},t_={head:`attribute vec2 _cloth; uniform vec3 uSway[8]; uniform float uFloor;`,body:`if (_cloth.x > 0.) { float cs = mod(_cloth.y, 8.), cf = fract(cs); int ca = int(floor(cs)); int cb = ca == 7 ? 0 : ca + 1; transformed += mix(uSway[ca], uSway[cb], cf*cf*(3. - 2.*cf))*_cloth.x; transformed.y = max(transformed.y, uFloor + .02*_cloth.x); }`},n_={},r_=new L,i_=new I,a_=new I(0,1,0),o_=new I,s_=new I,c_={f:new w,m:new O,s:new ht(new I,3.4),on:!1},l_=e=>{e.updateMatrixWorld(),c_.f.setFromProjectionMatrix(c_.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),c_.on=!0},u_=(e,[t,n])=>{e.drawRange.start=t,e.drawRange.count=n};function d_(e,t){let n=e.userData.lod;if(!n)return;let r=n[+!t];u_(e.geometry,n[0]),e.onBeforeRender=(e,t,n,i)=>u_(i,r),e.onAfterRender=(e,t,r,i)=>u_(i,n[0]),e.onBeforeShadow=(e,t,r,i,a)=>u_(a,n[2]),e.onAfterShadow=(e,t,r,i,a)=>u_(a,n[0])}var f_=class{constructor(){this.vx=this.vz=0,this.lean=0}read(e,t){if((this.x===void 0||Math.hypot(e.x-this.x,e.z-this.z)>2)&&(this.x=e.x,this.z=e.z,this.dir=e.dir),t<.003)return this;let n=1-Math.exp(-t/.055);this.vx+=((e.x-this.x)/t-this.vx)*n,this.vz+=((e.z-this.z)/t-this.vz)*n;let r=Math.atan2(Math.sin(e.dir-this.dir),Math.cos(e.dir-this.dir))/t;this.x=e.x,this.z=e.z,this.dir=e.dir,this.v=Math.hypot(this.vx,this.vz);let i=Math.atan2(this.vx,this.vz)-e.dir;i=Math.atan2(Math.sin(i),Math.cos(i)),this.back=this.v>.22&&Math.abs(i)>(this.back?1.45:1.75),this.back&&(i-=Math.sign(i)*Math.PI);let a=this.v>.22?Math.max(-1.5,Math.min(1.5,i)):0;return this.a=(this.a||0)+(a-(this.a||0))*Math.min(1,t*10),this.lean+=(Math.max(-.2,Math.min(.2,-r*.035*Math.min(1,this.v/4)))-this.lean)*Math.min(1,t*9),this}get speed(){return(this.v||0)*(this.back?-1:1)}};function p_(e){let t=0,n=null,r=0,i=null,a=new I;return e.traverse(e=>{if(!e.isSkinnedMesh)return;let o=e.skeleton.bones.findIndex(e=>e.name===`wr`),s=e.geometry,c=s.attributes.position,l=s.attributes.skinIndex,u=s.attributes.skinWeight;if(!(o<0))for(let s=0;s<c.count;s++){let d=0;for(let e=0;e<4;e++)l.getComponent(s,e)===o&&(d+=u.getComponent(s,e));if(d<.9)continue;a.fromBufferAttribute(c,s).applyMatrix4(e.bindMatrix).applyMatrix4(e.skeleton.boneInverses[o]);let f=a.length();f>t&&(t=f,n=a.clone()),a.y>r&&(r=a.y,i=a.clone())}}),i&&r>.55&&(n=i),n&&{tip:n,base:n.clone().multiplyScalar(r>.55?.5:.22)}}var m_=e=>(e.userData.hit={value:0},e.userData.warn={value:0},e.onBeforeCompile=t=>{t.uniforms.uHit=e.userData.hit,t.uniforms.uWarn=e.userData.warn,e.userData.sway&&(t.uniforms.uSway=e.userData.sway,t.uniforms.uFloor=e.userData.floor,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+t_.head).replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
`+t_.body)),t.fragmentShader=t.fragmentShader.replace(`void main() {`,`uniform float uHit, uWarn;
void main() {`).replace(`#include <opaque_fragment>`,`float fr = pow(1. - min(1., abs(dot(normalize(normal), normalize(vViewPosition)))), 3.); outgoingLight += vec3(.55, .62, .75) * fr * .06 + diffuseColor.rgb * vec3(.17, .18, .20); outgoingLight = mix(outgoingLight, vec3(1.0, .93, .80), uHit) + vec3(1., .86, .6) * fr * uHit * 9.; outgoingLight += vec3(1., .28, .08) * uWarn * (fr * .85 + .03);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`fighter`+!!e.userData.sway,e),h_=class{constructor(e,t=1,n){let r=n_[e];this.clips=r.clips,this.blade=r.blade,this.info=r.info.clips,this.o=sn(r.scene),this.o.scale.setScalar(t),this.bones={},this.mats=[],this.cloth=r.info.hem?new e_(r.info.hem,[`yari`,`gun`,`sam`].includes(e)?210:150):null,this.o.traverse(t=>{t.isBone&&(this.bones[t.name]=t),t.isMesh&&(t.material=t.material.clone(),this.cloth&&t.geometry.attributes._cloth&&(t.material.userData.sway=this.cloth.u,t.material.userData.floor=this.cloth.floor),m_(t.material),n&&t.material.color.set(n),this.mats.push(t.material),d_(t,e===`hero`))}),this.mix=new gt(this.o),this.cur=null,this.flash=0,this.warn=0,this.away=!1,this.owed=0}play(e,{speed:t=1,fade:n=.12,again:r=!1}={}){if(this.name===e&&!r)return this.cur.timeScale=t,this.cur;let i=this.clips[e];if(!i)return this.cur;let a=this.mix.clipAction(i),o=this.info[e].loop,s=this.cur;return a.reset(),a.setLoop(o?le:P,1/0),a.clampWhenFinished=!0,a.timeScale=t,a.setEffectiveWeight(1),a.enabled=!0,a.play(),s&&s!==a&&(n>0?s.crossFadeTo(a,n,!1):s.stop()),this.cur=a,this.name=e,a}gait(e,t=1,n=`idle`){let r=e=>this.info[e].events.speed*t,i=Math.abs(e),a=this.name===`run`||this.name===`walk`?this.name:null;if(i<.22)return this.play(n,{fade:.2});let o=i>(a===`run`?.62:.72)*r(`run`)?`run`:`walk`,s=a&&a!==o?this.cur.time/this.info[a].duration:a||(this.lead=!this.lead)?0:.5,c=Math.max(.55,Math.min(1.9,i/r(o)))*Math.sign(e);this.play(o,{speed:c,fade:a?.16:.1}),a!==o&&(this.cur.time=s*this.info[o].duration)}step(){if(this.name!==`run`&&this.name!==`walk`)return this.half=-1,!1;let e=Math.floor(this.cur.time/this.info[this.name].duration*2);if(e===this.half)return!1;let t=this.half>=0;return this.half=e,t}twist(e){if(this.away||Math.abs(e)<.02)return;let t=this.bones.hips,n=this.bones.chest;t.quaternion.premultiply(r_.setFromAxisAngle(a_,e)),n.quaternion.premultiply(r_.setFromAxisAngle(a_,-e*.82))}hang(e){this.away||this.cloth?.update(e,this.bones.hips,this.o)}at(e,t,n){this.o.position.x=e,this.o.position.z=t,this.o.rotation.y=n}sweep(e,t,n){if(!t||!this.blade||e<1e-4)return this.mix.update(e);let r=Math.min(12,Math.max(1,Math.ceil(e*260))),i=this.bones.wr,a=this.o.position.x,o=this.o.position.z,s=t.s.length>0;for(let c=1;c<=r;c++)this.mix.update(e/r),n&&s&&(this.o.position.x=n.x+(a-n.x)*c/r,this.o.position.z=n.z+(o-n.z)*c/r),i.updateWorldMatrix(!0,!1),t.update(e/r),s_.copy(this.blade.tip).applyMatrix4(i.matrixWorld),o_.copy(this.blade.base).applyMatrix4(i.matrixWorld),t.add(o_,s_);this.o.position.x=a,this.o.position.z=o}update(e,t,n){if(c_.s.center.copy(this.o.position).y+=1,c_.on&&!c_.f.intersectsSphere(c_.s))this.away||(this.away=!0,this.home=this.o.parent,this.o.removeFromParent()),this.owed+=e,this.flash=0;else{this.away&&(this.away=!1,this.home.add(this.o),this.mix.update(this.owed),this.owed=0,this.cloth&&(this.cloth.p=null),t=null),this.sweep(e,t,n),this.flash=Math.max(0,this.flash-e*13);for(let t of this.mats)t.userData.hit.value=Math.min(.075,this.flash*.08),t.userData.warn.value+=(this.warn-t.userData.warn.value)*Math.min(1,e*14)}}world(e,t){return this.bones[e].updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.bones[e].matrixWorld)}drop(){this.o.removeFromParent(),this.o.traverse(e=>{e.isSkinnedMesh&&e.skeleton.dispose()}),this.mats.forEach(e=>e.dispose()),this.mix.stopAllAction()}},g_=class{constructor(e){this.f=new h_(`hero`),e.add(this.f.o),this.key=``,this.pace=new f_,this.tip=0,this.tv=0,this.trail=new fg(e,`#cfe0ff`,.17),this.f.bones.wr.scale.setScalar(1.25)}drop(){this.f.drop(),this.trail.drop()}sync(e,t,n){let r=this.f,i=this.pace.read(e,t);r.o.rotation.set(0,0,0),r.at(e.x,e.z,e.dir),this.foot=!1;let a=e.state+(e.state===`slash`?e.atk.clip:``),o=a!==this.key||e.t<this.t;if(this.key=a,this.t=e.t,e.state===`move`?(r.gait(e.moving>.1?Math.max(2,i.speed):0,1,this.alert?`ready`:`idle`),this.foot=r.step(),this.went&&!(e.moving>.1)&&(this.tv=1.7),this.went=e.moving>.1):this.went=!1,e.state!==`move`&&o){let t=e.state;t===`slash`?r.play(e.atk.clip,{fade:.05,again:!0}):t===`guard`?r.play(`parry`,{fade:.03,again:!0}):t===`leap`?r.play(`leap`,{fade:.04,again:!0}):t===`draw`?r.play(`draw`,{fade:.08,again:!0}):t===`release`?r.play(`release`,{fade:.02,again:!0}):t===`roll`?r.play(`roll`,{fade:.04,again:!0,speed:1}):t===`hurt`?r.play(`hit`,{fade:.04,again:!0}):t===`call`?r.play(`call`,{fade:.08,again:!0}):t===`dead`&&r.play(`fall`,{fade:.06,again:!0})}{let t=e.atk,n=0;if(e.state===`slash`&&t.spin){let r=Math.max(0,Math.min(1,(e.t-t.hit*.7)/(t.dur*.62-t.hit*.7)));n=-Math.PI*2*(1-(1-r)**2)}r.o.rotation.y=e.dir+n,r.o.position.y=e.state===`leap`?Math.sin(Math.min(1,e.t/.42)*Math.PI)*.75:0}let s=e.state===`leap`||e.state===`draw`||e.state===`release`;r.bones.wr.scale.setScalar(s?.001:1.25);let c=e.atk,l=e.state===`slash`&&c.clip!==`kick`&&e.t>c.hit-(c.spin?.1:c.clip===`slash3`?.085:.07)&&e.t<c.hit+(c.spin?.3:.13);o&&(this.trail.cut(),e.state===`slash`&&this.trail.color(c.clip===`rise`?`#8fd0ff`:c.heavy?`#ffd890`:`#cfe0ff`,c.heavy?1.15:.95)),r.update(t,l?this.trail:null,this.was),l||this.trail.update(t),this.was={x:r.o.position.x,z:r.o.position.z},this.tv+=(-170*this.tip-17*this.tv)*Math.min(t,.02),this.tip+=this.tv*Math.min(t,.02),e.state===`move`&&(r.o.quaternion.multiply(r_.setFromAxisAngle(i_.set(0,0,1),i.lean)),r.o.quaternion.multiply(r_.setFromAxisAngle(i_.set(1,0,0),this.tip))),r.hang(t)}},__=class{constructor(e,t){this.scene=e,this.f=new h_(t.d.model),e.add(this.f.o),this.key=``,this.t=0,this.pace=new f_}sync(e,t){let n=this.f,r=this.pace.read(e,t);n.at(e.x,e.z,e.dir);let i=e.state!==this.key||e.t<this.t;if(this.key=e.state,this.t=e.t,e.state===`move`)n.gait(r.speed);else if(i){let t=e.state===`skill`?e.d.skill:e.d.atk;n.play(t.clip,{again:!0,fade:.08,speed:(t.hitClip||(t.clip===`slash3`?.27:.15))/t.hit})}else e.done&&(n.cur.timeScale=.8);let a=e.state===`attack`?e.d.atk:e.state===`skill`?e.d.skill:null,o=a&&a.clip!==`thrust`&&e.t>a.hit-.16&&e.t<a.hit+.14;o&&!this.trail&&(this.trail=new fg(this.scene,`#dfe6cf`,.15)),i&&this.trail?.cut(),n.update(t,o?this.trail:null,this.was),o||this.trail?.update(t),this.was={x:n.o.position.x,z:n.o.position.z},e.state===`move`&&n.twist(r.a),n.hang(t)}drop(){this.f.drop(),this.trail?.drop()}},e1=class{horse(e,t){let n=this.h,r=n.o;if(e.mounted&&e.state!==`dead`){r.position.set(e.x,0,e.z),r.rotation.y=e.dir,n.home=!0,n.away=0;let i=e.state===`charge`?1:e.state===`brake`?.5:e.moving>.3?.6:0;n.gait(t,i,e.state===`attack`&&e.t<e.atk.windup||e.state===`ready`&&e.t<.45);return}if(n.home&&(n.home=!1,n.away=0,n.turn=r.rotation.y+1.9),n.away+=t,e.state===`mount`){let i=(1-Math.min(1,e.t/e.d.ride.mount))*9;r.position.set(e.x-Math.sin(e.dir)*i,0,e.z-Math.cos(e.dir)*i),r.rotation.y=e.dir,r.visible=!0,n.gait(t,.9,!1);return}r.rotation.y+=(n.turn-r.rotation.y)*Math.min(1,t*5);let i=n.away<.35?0:9;r.position.x+=Math.sin(r.rotation.y)*i*t,r.position.z+=Math.cos(r.rotation.y)*i*t,n.gait(t,+!!i,n.away<.5),r.visible=n.away<2.6}rider(e,t){let n=this.f,r=e.d,i=e.state!==this.key;if(this.key=e.state,this.t=e.t,n.warn=e.state===`ready`?e.t/r.ride.windup:e.state===`attack`&&e.t<e.atk.windup?e.t/e.atk.windup:0,e.mounted&&e.state!==`dead`){n.play(e.state===`charge`||e.state===`ready`?`charge`:`ride`,{fade:.12,speed:e.moving>.3?1.6:1}),n.at(e.x-Math.sin(e.dir)*.06,e.z-Math.cos(e.dir)*.06,e.dir);let t=this.h.rear;n.o.position.y=.74+this.h.seat*1.1,n.o.rotation.order=`YXZ`,n.o.rotation.x=-t*.45}else if(e.state===`thrown`){i&&n.play(`fall`,{fade:.05,again:!0,speed:1.1});let t=Math.min(1,e.t/.5);n.at(e.x,e.z,e.dir),n.o.rotation.x=0,n.o.position.y=(1-t)*.74+Math.sin(t*Math.PI)*.7,e.t>r.ride.thrown-.5&&n.play(`idle`,{fade:.4})}else{n.at(e.x,e.z,e.dir),n.o.rotation.x=0;let t=Math.max(0,(e.t/r.ride.mount-.6)/.4);n.o.position.y=t*.74,n.play(t>.4?`ride`:`idle`,{fade:.2})}n.update(t),n.hang(t)}constructor(e,t){let n=t.d;this.f=new h_(n.model,n.scale||1,n.tint),this.f.o.scale.multiplyScalar(n.boss?1:.97+t.id*7%7*.01),e.add(this.f.o),this.key=``,this.t=0,this.boss=!!n.boss,this.scene=e,n.model===`sam`&&this.f.bones.wr.scale.setScalar(1.18),this.pace=new f_,this.size=this.f.o.scale.x,this.f.mix.setTime(t.id*.37%2),n.ride&&(this.h=new ug(e,1.16))}drop(){this.f.drop(),this.h?.drop(),this.trail?.drop()}jolt(e,t){this.j={x:Math.sin(e),z:Math.cos(e),a:this.j?.a>0?this.j.a:0,v:7.5*t/(this.boss?3:1)}}sway(e){let t=this.j;if(t){for(let n=Math.max(1,Math.ceil(e*120)),r=0;r<n;r++)t.v+=(-190*t.a-15*t.v)*e/n,t.a+=t.v*e/n;Math.abs(t.a)<.003&&Math.abs(t.v)<.05?this.j=null:this.f.o.quaternion.premultiply(r_.setFromAxisAngle(i_.set(t.z,0,-t.x),t.a))}}sync(e,t){if(this.h&&this.horse(e,t),this.h&&(e.mounted||e.state===`thrown`||e.state===`mount`))return this.rider(e,t);let n=this.f,r=this.pace.read(e,t);n.o.rotation.set(0,0,0),n.at(e.x,e.z,e.dir);let i=e.state+(e.atk?.clip||``),a=i!==this.key||e.t<this.t-1e-6;if(this.key=i,this.t=e.t,n.warn=0,e.state===`watch`)n.play(`idle`,{fade:.16});else if(e.state===`come`)n.gait(r.speed,this.size,`ready`);else if(e.state===`attack`){let t=e.atk;a&&n.play(t.clip,{speed:t.hitClip/t.windup,fade:.1,again:!0}),e.t>=t.windup&&(n.cur.timeScale=(n.info[t.clip].duration-t.hitClip)/(t.dur-t.windup)*.9+.1),n.warn=e.t<t.windup?Math.min(1,e.t/t.windup*1.3):0}else a&&(e.state===`aim`?n.play(`aim`,{fade:.1,again:!0}):e.state===`reload`?(n.play(`fire`,{fade:.02,again:!0}),this.re=.45):e.state===`stagger`?n.play((this.n=(this.n||e.id)+1)%2?`hit`:`hit2`,{fade:.03,again:!0,speed:.36/Math.min(e.long,.7)}):e.state===`guard`?n.play(`slash2`in n.clips?`slash2`:`hit`,{fade:.04,again:!0,speed:.4}):e.state===`open`?n.play(`hit`,{fade:.2,again:!0,speed:.3}):e.state===`dead`&&(this.high=Math.min(1.1,Math.hypot(e.kx,e.kz)*.11)*+!e.perch,this.spin=this.high>.35?(e.id*7%5-2)*.5:0,n.play(this.high<.35&&e.id%2?`fall2`:`fall`,{fade:.05,again:!0})));e.state===`reload`&&this.re>0&&(this.re-=t)<=0&&n.play(`reload`,{fade:.15,again:!0,speed:1.6/Math.max(.6,e.d.shoot.after-.45)}),e.state===`aim`&&(n.warn=Math.min(1,e.t/e.d.shoot.aim)),e.state===`drop`?(n.o.position.y=Math.max(0,1-e.t/.55)**1*2.6,a&&n.play(`walk`,{again:!0})):e.state!==`dead`&&(n.o.position.y=e.perch||0),e.fly&&!e.perch&&(n.o.position.y+=Math.sin(Math.min(1,1-e.fly.t/.5)*Math.PI)*.8),n.o.rotation.x=e.fly&&e.state!==`dead`?-.55*Math.sin(Math.min(1,1-e.fly.t/.5)*Math.PI):0,e.state===`dead`&&(n.o.position.y=(e.perch||0)-Math.max(0,e.t-2.6)*.45+this.high*Math.sin(Math.min(1,e.t/.5)*Math.PI)),e.state===`dead`&&(n.o.rotation.y+=this.spin*Math.min(1,e.t/.5)),this.sway(t);let o=e.state===`attack`&&(e.atk.clip.startsWith(`slash`)||e.atk.spin)&&e.t>e.atk.windup-.2&&e.t<e.atk.windup+.16;o&&(this.trail||=new fg(this.scene,this.boss?`#ff8a50`:`#ff9d6e`,.16)),n.update(t,o?this.trail:null,this.was),o||this.trail?.update(t),this.was={x:n.o.position.x,z:n.o.position.z},e.state===`come`&&n.twist(r.a),n.hang(t)}},t1=2600;new I;var n1=e=>{let t=document.createElement(`canvas`);return t.width=t.height=64,e(t.getContext(`2d`)),new rt(t)},r1=()=>n1(e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`#fff`),t.addColorStop(.35,`#fffa`),t.addColorStop(1,`#fff0`),e.fillStyle=t,e.fillRect(0,0,64,64)}),i1=()=>n1(e=>{for(let t=0;t<26;t++){let n=t*2.4,r=Math.sqrt(t/26)*17,i=32+Math.cos(n)*r,a=32+Math.sin(n)*r,o=e.createRadialGradient(i,a,0,i,a,14);o.addColorStop(0,`#ffffff2e`),o.addColorStop(1,`#fff0`),e.fillStyle=o,e.fillRect(0,0,64,64)}}),a1=new Map,o1=e=>{let t=e.type+(e.fragmentShader||``)+!!e.map;a1.has(t)&&a1.get(t)!==e?e.dispose():a1.set(t,e)},s1=class{constructor(e,t,n){let r=this.g=new tt;this.n=0,this.p=new Float32Array(t1*3),this.c=new Float32Array(t1*4),this.s=new Float32Array(t1),this.v=new Float32Array(t1*3),this.l=new Float32Array(t1*2),this.k=new Float32Array(t1*4),this.a=new Float32Array(t1),r.setAttribute(`position`,new mn(this.p,3)),r.setAttribute(`color`,new mn(this.c,4)),r.setAttribute(`size`,new mn(this.s,1)),this.m=new B({uniforms:{map:{value:t},H:{value:900}},transparent:!0,depthWrite:!1,blending:n,vertexShader:`attribute float size; attribute vec4 color; varying vec4 c; uniform float H; void main(){ c = color; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = size * H * projectionMatrix[1][1] * .5 / gl_Position.w; }`,fragmentShader:`uniform sampler2D map; varying vec4 c; void main(){ float a = texture2D(map, gl_PointCoord).a * c.a; if(a < .003) discard; gl_FragColor = vec4(c.rgb, a);
#include <colorspace_fragment>
}`}),this.o=new V(r,this.m),this.o.frustumCulled=!1,this.o.renderOrder=5,e.add(this.o)}add(e,t,n,r,i,a,o,s,c,l,u,d=1,f=0){if(this.few?.()&&Math.random()<.5)return;let p=this.n<t1?this.n++:Math.random()*t1|0;this.p.set([e,t,n],p*3),this.v.set([r,i,a],p*3),this.c.set([o.r,o.g,o.b,s],p*4),this.a[p]=s,this.l.set([c,c],p*2),this.k.set([l,u,d,f],p*4)}update(e){for(let t=0;t<this.n;t++){if(this.l[t*2]-=e,this.l[t*2]<=0){let e=--this.n;if(t!==e)for(let[n,r]of[[this.p,3],[this.v,3],[this.c,4],[this.l,2],[this.k,4],[this.a,1]])n.copyWithin(t*r,e*r,e*r+r);t--;continue}let n=1-this.l[t*2]/this.l[t*2+1],r=Math.exp(-this.k[t*4+2]*e);for(let n=0;n<3;n++)this.v[t*3+n]*=r,this.p[t*3+n]+=this.v[t*3+n]*e;this.v[t*3+1]-=this.k[t*4+3]*e,this.p[t*3+1]<.03&&(this.p[t*3+1]=.03,this.v[t*3+1]*=-.35),this.s[t]=this.k[t*4]+(this.k[t*4+1]-this.k[t*4])*Math.sqrt(n),this.c[t*4+3]=this.a[t]*Math.min(1,(1-n)*1.6)}this.g.setDrawRange(0,this.n);for(let e of[`position`,`color`,`size`])this.g.attributes[e].needsUpdate=!0}},c1=e=>new z(e),J=(e,t)=>e+Math.random()*(t-e),Y={fire:c1(`#ffb14a`),hot:c1(`#fff0c0`),dust:c1(`#a58b66`),smoke:c1(`#b9b3aa`),ink:c1(`#0d0c10`),blue:c1(`#9cc8ff`),red:c1(`#ff4a26`),earth:c1(`#5d482f`)};Y.fire.multiplyScalar(2.2),Y.hot.multiplyScalar(3);var l1=new B({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},c:{value:c1(`#dfeaff`)},w:{value:1}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t, w; uniform vec3 c; void main(){ float head = t*1.5, a = smoothstep(head-.75, head, u.x)*step(u.x, head); float edge = pow(u.y, 2.2)*smoothstep(1., .93, u.y); float fade = 1.-smoothstep(.55, 1., t); float line = smoothstep(.86,.95,u.y)*smoothstep(1.,.97,u.y); gl_FragColor = vec4(c*(edge*.75+line*1.8)*w, a*fade*(edge*.8+line)); }`});function u1(e,t,n,r=40){let i=[],a=[],o=[];for(let s=0;s<=r;s++){let c=s/r,l=n-2*n*c;for(let[n,r]of[[e,0],[t,1]])i.push(Math.sin(l)*n,0,Math.cos(l)*n),a.push(c,r);if(s<r){let e=s*2;o.push(e,e+1,e+2,e+1,e+3,e+2)}}let s=new tt;return s.setAttribute(`position`,new nn(i,3)),s.setAttribute(`uv`,new nn(a,2)),s.setIndex(o),s}var d1=new at(2,2).rotateX(-Math.PI/2),f1=class{constructor(e){this.scene=e,this.glow=new s1(e,r1(),2),this.mist=new s1(e,i1(),1),this.glow.o.renderOrder=6,this.live=[],this.few=!1,this.glow.few=this.mist.few=()=>this.few,this.shake=0,this.arrowGeo=new rr(.013,.013,.8,5).rotateX(Math.PI/2),this.arrowMat=new pn({color:`#cdb88c`,roughness:.8}),this.stuck=[],this.lights=[0,1,2].map(()=>{let t=new ut(`#ffb060`,0,9,1.8);return t.position.y=1.2,e.add(t),t}),this.ink=n1(e=>{e.fillStyle=`#fff`;for(let t=0;t<40;t++){let t=Math.random()*7,n=Math.random()**1.6*28,r=(1-n/32)*J(2,9);e.beginPath(),e.ellipse(32+Math.cos(t)*n,32+Math.sin(t)*n,r,r*J(.5,1),t,0,7),e.fill()}})}put(e,t,n,r){return this.scene.add(e),this.live.push({o:e,t:0,life:t,fn:n,end:r}),e}light(e,t,n,r,i,a=`#ffb060`){let o=this.lights.reduce((e,t)=>e.intensity<t.intensity?e:t);o.position.set(e,t,n),o.color.set(a),o.intensity=r,o.userData={power:r,life:i,t:0}}dust(e,t,n=6,r=1,i=.1){for(let a=0;a<n;a++){let n=Math.random()*7,a=J(.3,1.5)*r;this.mist.add(e,i,t,Math.cos(n)*a,J(.2,.8)*r,Math.sin(n)*a,Y.dust,J(.18,.34),J(.4,.8),.22*r,.95*r,3)}}sparks(e,t,n,r,i=12,a=1){for(let o=0;o<i;o++){let i=r+J(-.9,.9),o=J(2,8)*a;this.glow.add(e,t,n,Math.sin(i)*o,J(.5,5)*a,Math.cos(i)*o,Math.random()<.4?Y.hot:Y.fire,1,J(.12,.38),J(.05,.11),.02,3,12)}}flame(e,t,n){this.glow.add(e+J(-.13,.13),t+J(-.05,.1),n+J(-.13,.13),J(-.1,.1),J(.9,1.7),J(-.1,.1),Math.random()<.3?Y.fire:Y.red,.75,J(.3,.6),J(.32,.5),.06,.6),Math.random()<.12&&this.glow.add(e,t+.4,n,J(-.4,.4),J(1.5,3),J(-.4,.4),Y.hot,1,J(.6,1.3),.04,.02,.4,-.3)}swing(t){let n=t.atk,r=l1.clone();r.uniforms.w.value=n.heavy?1.7:1,r.uniforms.c.value=c1(t.foe?`#ff9a6a`:n.heavy?`#fff0c8`:`#d8e6ff`).multiplyScalar(n.spin?.55:n.clip===`slash3`?.1:.12);let i=new e(u1(n.range*.42,n.range*(t.k||1),Math.min(n.arc,3)+.15),r),a=new d;a.add(i),a.position.set(t.x,t.y||1.05,t.z),a.rotation.y=t.dir,i.rotation.set(t.n===2?.3:.05,0,(t.n%2?-1:1)*(t.n===2?.05:.16)),t.n%2&&(i.scale.x=-1),this.put(a,n.heavy?.26:.2,e=>r.uniforms.t.value=e,()=>{i.geometry.dispose(),o1(r)})}hit(e){let t=1.1+(e.y||0),n=performance.now(),r=n-(this.lastHit||0)<30?++this.run:this.run=0,i=r?.35:1;this.lastHit=n,this.sparks(e.x,t,e.z,e.dir,Math.ceil((e.heavy?20:11)*i),e.heavy?1.25:.9),this.glow.add(e.x,t+.1,e.z,0,0,0,Y.fire,.34*i,.1,e.heavy?.55:.35,e.heavy?1:.6);for(let n=0;n<(e.dead?16:5)*!e.y;n++){let n=e.dir+J(-.6,.6),r=J(1,5);this.mist.add(e.x,t,e.z,Math.sin(n)*r,J(0,3),Math.cos(n)*r,Y.ink,.8,J(.25,.55),J(.06,.16),J(.12,.3),3,9)}e.y||this.dust(e.x,e.z,e.heavy?7:3,e.heavy?1.2:.8),e.heavy&&!r&&this.light(e.x,1.4,e.z,9,.14)}kill(t){if(t.e.perch)return;let n=new st({map:this.ink,color:`#100d0d`,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),r=new e(d1,n);r.position.set(t.x+Math.sin(t.dir)*.9,.015+Math.random()*.01,t.z+Math.cos(t.dir)*.9),r.rotation.y=Math.random()*7;let i=J(.7,1.1);this.put(r,9,e=>{r.scale.setScalar(i*Math.min(1,e*60)),n.opacity=.55*Math.min(1,(1-e)*3)},()=>o1(n)),setTimeout(()=>this.dust(t.x+Math.sin(t.dir)*.6,t.z+Math.cos(t.dir)*.6,12,1.3),560)}block(e){this.sparks(e.x-Math.sin(e.dir)*.4,1.25,e.z-Math.cos(e.dir)*.4,e.dir+Math.PI,20,1),this.light(e.x,1.3,e.z,10,.1,`#ffe0a0`)}aimLine(t,n,r,i,a,o=[0]){let s=new st({color:`#ff3a1c`,transparent:!0,opacity:0,depthWrite:!1,blending:2}),c=new d,l=new at(1,i).rotateX(-Math.PI/2).translate(0,0,i/2),u=o.map(t=>{let n=new e(l,s),r=new d;return r.rotation.y=t,r.add(n),c.add(r),n});return c.position.set(t,.06,n),c.rotation.y=r,this.put(c,a,e=>{for(let t of u)t.scale.x=.2*(1-e)+.03;s.opacity=.25+.75*e**2},()=>{o1(s),l.dispose()})}lane(t,n,r,i,a,o){let s=new B({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float y = 1. - u.y, e = abs(u.x - .5)*2.; float rim = smoothstep(.88,.96,e), a = fract(y*5. - t*3. - e*.45), arrow = smoothstep(.62,.70,a)*smoothstep(1.,.92,a); float fill = step(y, t)*.20 + .08; gl_FragColor = vec4(1.,.27,.12, max(max(fill, rim*.8), arrow*.45)*smoothstep(0.,.12,t)*smoothstep(1.,.86,y)); }`}),c=new at(a*2,i).rotateX(-Math.PI/2).translate(0,0,i/2),l=new e(c,s);return l.position.set(t,.05,n),l.rotation.y=r,l.renderOrder=2,this.put(l,o,e=>s.uniforms.t.value=e,()=>{o1(s),c.dispose()})}hoof(e){let t=Math.random()<.5?.3:-.3;this.dust(e.x-Math.sin(e.dir)*.9+Math.cos(e.dir)*t,e.z-Math.cos(e.dir)*.9-Math.sin(e.dir)*t,1,1.7),Math.random()<.3&&this.mist.add(e.x,.1,e.z,J(-2,2),J(2,5),J(-2,2),Y.earth,.9,.5,.08,.16,2,12),this.shake=Math.max(this.shake,.05)}thrown(e){this.crash({x:e.x+Math.sin(e.dir)*.9,z:e.z+Math.cos(e.dir)*.9,wall:!0}),this.dust(e.x,e.z,26,2.2),this.sparks(e.x+Math.sin(e.dir),1.2,e.z+Math.cos(e.dir),e.dir+Math.PI,26,1.4),this.shake=Math.max(this.shake,.55),this.light(e.x,1.6,e.z,24,.2)}sector(t,n,r,i,a,o,s=`#ff4a22`){let c=new B({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},c:{value:c1(s)},hw:{value:a}},vertexShader:`varying vec2 u; void main(){ u = uv*2.-1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t, hw; uniform vec3 c; void main(){ float r = length(u), a = abs(atan(u.x, -u.y)); if(r > 1. || a > hw) discard; float rim = smoothstep(.94,.985,r) + (hw < 3.1 ? smoothstep(.045, .0, (hw-a)*r) : 0.); float fill = step(r, t)*.22 + .07; gl_FragColor = vec4(c, max(fill, rim*.8)*smoothstep(0.,.12,t)); }`}),l=new e(d1,c);return l.position.set(t,.05,n),l.scale.set(i,1,i),l.rotation.y=r,l.renderOrder=2,this.put(l,o,e=>c.uniforms.t.value=e,()=>o1(c))}shot(t){let n=t.e.perch||0,r=1.32+n,i=t.x+Math.sin(t.dir)*1.1,a=t.z+Math.cos(t.dir)*1.1;for(let e=0;e<16;e++){let e=t.dir+J(-.22,.22),n=J(1,7);this.mist.add(i,r,a,Math.sin(e)*n,J(-.2,.7),Math.cos(e)*n,Y.smoke,J(.25,.5),J(.6,1.5),.16,J(.7,1.3),4,-.4)}this.sparks(i,r,a,t.dir,14,1.1),this.glow.add(i,r,a,0,0,0,Y.hot,1,.07,1,1.6),this.light(i,r,a,26,.1);let o=new st({color:`#ffd9a0`,transparent:!0,blending:2,depthWrite:!1}),s=new e(new un(.03,.03,Math.hypot(t.len,n)).translate(0,0,Math.hypot(t.len,n)/2),o);s.position.set(t.x,1.3+n,t.z),s.rotation.set(Math.atan2(n,t.len),t.dir,0,`YXZ`),this.put(s,.09,e=>o.opacity=1-e,()=>{o1(o),s.geometry.dispose()})}slam(e){this.sector(e.x,e.z,0,e.r,3.2,.3,`#ffd98a`);for(let t=0;t<40;t++){let n=t/40*6.283,r=J(5,9);this.mist.add(e.x+Math.cos(n)*.6,.12,e.z+Math.sin(n)*.6,Math.cos(n)*r,J(.3,1.6),Math.sin(n)*r,Y.dust,.5,J(.4,.7),.3,1.3,3.4)}this.sparks(e.x,.3,e.z,0,24,1.2),this.light(e.x,1.3,e.z,22,.25,`#ffd28a`),this.shake=Math.max(this.shake,.32)}rain(e){this.sector(e.x,e.z,0,e.r,3.2,.38,`#a9c4e8`)}volley(t){for(let n=0;n<26;n++){let n=Math.random()*7,r=Math.sqrt(Math.random())*t.r,i=t.x+Math.cos(n)*r,a=t.z+Math.sin(n)*r,o=new e(this.arrowGeo,this.arrowMat),s=Math.random()*.12;o.rotation.set(J(.95,1.2),J(-.5,.5),0),this.put(o,.22+s,(e,t)=>{let n=Math.max(0,1-Math.max(0,t-s)/.22);o.position.set(i,.28+n*9,a-n*3)},()=>{this.dust(i,a,1,.8),this.sparks(i,.15,a,n,2,.5),this.stick(i,a,o.rotation.x,o.rotation.y,.28)})}this.shake=Math.max(this.shake,.16)}stick(t,n,r,i,a){let o=new e(this.arrowGeo,this.arrowMat);o.position.set(t,a,n),o.rotation.set(r,i,0,`YXZ`),this.scene.add(o),this.stuck.push(o),this.stuck.length>46&&this.stuck.shift().removeFromParent()}parry(t){let n=new B({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv*2.-1.; vec4 c = modelViewMatrix * vec4(0.,0.,0.,1.); gl_Position = projectionMatrix * (c + vec4(position.xy*2.4, 0., 0.)); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float r = length(u), a = atan(u.y, u.x); float ring = smoothstep(.10, 0., abs(r - .25 - t*.65)); float star = pow(max(0., cos(a*2.+.6)), 40.)*smoothstep(1., 0., r)*1.6 + pow(max(0., sin(a*3.)), 60.)*smoothstep(.7, 0., r); float k = 1.-t; gl_FragColor = vec4(vec3(1.7,1.6,1.25)*(ring + star*k), (ring*.8 + star)*k*k); }`}),r=new e(new at(1,1),n);r.position.set(t.x,1.3,t.z),r.renderOrder=5,this.put(r,.3,e=>n.uniforms.t.value=e,()=>{o1(n),r.geometry.dispose()}),this.sparks(t.x,1.3,t.z,t.dir+1.57,20,1.3),this.sparks(t.x,1.3,t.z,t.dir-1.57,20,1.3),this.light(t.x,1.6,t.z,30,.18,`#fff0d0`),this.shake=Math.max(this.shake,.2)}brink(e){for(let t=0;t<34;t++){let n=t/34*6.283;this.glow.add(e.x+Math.cos(n)*.5,.5,e.z+Math.sin(n)*.5,Math.cos(n)*6,0,Math.sin(n)*6,Y.blue,.7,.45,.35,.05,4)}}kick(e){let t=e.x+Math.sin(e.dir)*1.3,n=e.z+Math.cos(e.dir)*1.3;for(let r=0;r<18;r++){let r=e.dir+J(-.5,.5),i=J(4,11);this.mist.add(t,J(.6,1.2),n,Math.sin(r)*i,J(0,1.2),Math.cos(r)*i,Y.dust,.5,J(.2,.45),.2,J(.6,1.1),5)}this.dust(e.x,e.z,6,1)}jab(t,n,r=`#ffb98a`){let i=new B({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},c:{value:c1(r)}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t; uniform vec3 c; void main(){ float y = 1. - u.y, w = abs(u.x - .5)*2., h = min(1., t*3.2 + .25); gl_FragColor = vec4(c*1.3, smoothstep(h - .7, h, y)*step(y, h)*smoothstep(1., .2, w)*(1. - smoothstep(.25, 1., t))); }`}),a=new e(new at(.16,n).rotateX(-Math.PI/2).translate(0,0,n/2+.5),i);a.position.set(t.x,t.y||1.2,t.z),a.rotation.y=t.dir,this.put(a,.2,e=>i.uniforms.t.value=e,()=>{o1(i),a.geometry.dispose()})}streak(t,n){{let r=new B({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float h = min(1., t*2.4), w = abs(u.x - .5)*2., y = 1. - u.y; float body = smoothstep(h - .8, h, y)*step(y, h)*(1. - smoothstep(0., .25 + .75*(h - y) , w)); gl_FragColor = vec4(vec3(1.4,1.55,1.9), body*(1. - smoothstep(.5, 1., t))); }`}),i=new e(new at(.9,n+1.2).rotateX(-Math.PI/2).translate(0,0,(n+1.2)/2),r);i.position.set(t.x,1.15,t.z),i.rotation.y=t.dir,this.put(i,.3,e=>r.uniforms.t.value=e,()=>{o1(r),i.geometry.dispose()})}for(let e=0;e<26;e++){let e=J(0,n),r=J(-.25,.25);this.glow.add(t.x+Math.sin(t.dir)*e+Math.cos(t.dir)*r,J(1,1.35),t.z+Math.cos(t.dir)*e-Math.sin(t.dir)*r,Math.sin(t.dir)*5,0,Math.cos(t.dir)*5,Math.random()<.5?Y.blue:Y.hot,.55,J(.12,.28),J(.12,.3),.02,4)}}ghost(e,t,n){for(let n=0;n<5;n++)this.glow.add(e+J(-.2,.2),.3+n*.32,t+J(-.2,.2),0,0,0,Y.blue,.16,.3,.7,.4)}crash(e){this.sparks(e.x,1,e.z,0,10,.9),this.dust(e.x,e.z,e.wall?16:8,1.5),this.shake=Math.max(this.shake,e.wall?.24:.12)}boom(t){this.sector(t.x,t.z,0,t.r,3.2,.22,`#ffb45a`),this.glow.add(t.x,2.1,t.z,0,0,0,Y.hot,.8,.1,2.6,3.6),this.light(t.x,1.8,t.z,44,.45),this.shake=Math.max(this.shake,.6);for(let e=0;e<46;e++){let e=J(0,6.3),n=J(1,9),r=Math.random();this.mist.add(t.x,J(.2,1.1),t.z,Math.cos(e)*n,J(.5,6),Math.sin(e)*n,new z(1.35-r*.55,.36-r*.26,.035),.9,J(.22,.6),J(.5,1),J(1.1,2.1),3.4,-1)}setTimeout(()=>{for(let e=0;e<22;e++){let e=J(0,6.3),n=J(.5,5),r=J(.1,.24);this.mist.add(t.x,J(.3,1.4),t.z,Math.cos(e)*n,J(.8,3.4),Math.sin(e)*n,new z(r,r*.9,r*.82),.55,J(.9,1.9),.6,J(1.6,2.8),2.4,-.7)}},170),this.sparks(t.x,.8,t.z,0,40,1.6);let n=new st({map:this.ink,color:`#0c0a09`,transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),r=new e(d1,n);r.position.set(t.x,.018,t.z),r.scale.setScalar(1.7),this.put(r,40,e=>n.opacity=.7*Math.min(1,(1-e)*4),()=>o1(n))}taken(e){for(let t=0;t<36;t++){let t=Math.random()*7,n=J(.5,3);this.glow.add(e.x+Math.cos(t)*.7,J(.1,1),e.z+Math.sin(t)*.7,Math.cos(t)*n*.4,J(1.5,4.5),Math.sin(t)*n*.4,Y.fire,.8,J(.5,1.1),.1,.02,1.6,.5)}this.dust(e.x,e.z,14,1.3),this.light(e.x,1.4,e.z,16,.5)}fizz(e,t,n){for(let r=0;r<3;r++)this.glow.add(e,t,n,J(-1.6,1.6),J(.8,3.4),J(-1.2,1.8),Math.random()<.5?Y.hot:Y.fire,1,J(.15,.4),J(.06,.12),.02,2,9);Math.random()<.5&&this.mist.add(e,t+.1,n,J(-.2,.2),J(.6,1.3),J(-.2,.3),Y.smoke,.3,J(.6,1.1),.12,.6,1,-.3)}blast(e){let t=e.z+.5;if(e.ram)this.dust(e.x,t,46,2.6,.8),this.shake=.8,this.planks(e,t);else{this.glow.add(e.x,1.7,t,0,0,0,Y.hot,1,.16,5,9),this.light(e.x,2.2,t+1.5,130,.7,`#ffb060`),this.shake=1;for(let n=0;n<70;n++){let n=J(-1.5,1.5),r=J(2,11),i=J(.2,1);this.glow.add(e.x+J(-1,1),J(.4,2.6),t,Math.sin(n)*r,J(1,7)*i,Math.cos(n)*r*.8,Math.random()<.35?Y.fire:Y.red,.8,J(.3,.8),J(.7,1.5),.15,2.6,-1)}for(let n=0;n<60;n++){let n=J(-1.6,1.6),r=J(1,8),i=Math.random();this.mist.add(e.x+J(-1.3,1.3),J(.3,2.8),t,Math.sin(n)*r,J(.6,3.8),Math.cos(n)*r*.7,new z(.1+i*.16,.09+i*.14,.085+i*.12),.62,J(1.1,2.8),J(.6,1.1),J(1.8,3.4),2.4,-.7)}for(let n=0;n<80;n++){let n=J(-1.5,1.5),r=J(1.5,13),i=Math.random();this.mist.add(e.x+J(-1.2,1.2),J(.4,2.6),t+J(0,.8),Math.sin(n)*r,J(.5,7),Math.cos(n)*r*.85,new z(1.35-i*.55,.36-i*.26,.035),.9,J(.28,.75),J(.7,1.2),J(1.4,2.6),3.2,-1.2)}this.sparks(e.x,1.6,t,0,90,1.9),this.planks(e,t),this.scorch(e,t)}}planks(t,n){let r=this.plank||=new pn({color:`#4a3424`,roughness:.9});for(let i=0;i<34;i++){let i=new e(this.box||=new un(1,1,1),r),a=J(.35,1.7),o=J(-1.25,1.25),s=J(3,11),c=new I(Math.sin(o)*s,J(2.5,8.5),Math.cos(o)*s),l=new I(J(-9,9),J(-9,9),J(-9,9));i.scale.set(J(.1,.34),.07,a),i.position.set(t.x+J(-1.5,1.5),J(.4,2.8),n),i.rotation.set(J(0,6),J(0,6),0),i.castShadow=!0;let u=0,d=!1;this.put(i,14,(e,t)=>{let n=Math.min(.05,t-u);u=t,d?e>.85&&(i.position.y-=n*.1):(c.y-=17*n,i.position.addScaledVector(c,n),i.rotation.x+=l.x*n,i.rotation.y+=l.y*n,Math.random()<.25&&t<1&&this.glow.add(i.position.x,i.position.y,i.position.z,0,.4,0,Y.fire,.7,.3,.22,.05),i.position.y<.06&&(i.position.y=.06,Math.abs(c.y)<3?(d=!0,i.rotation.x=J(-.08,.08),i.rotation.z=J(-.08,.08),this.dust(i.position.x,i.position.z,2,.8)):(c.y*=-.32,c.x*=.5,c.z*=.5,l.multiplyScalar(.5))))})}}scorch(t,n){let r=new st({map:this.ink,color:`#0c0a09`,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),i=new e(d1,r);i.position.set(t.x,.02,n+1.2),i.scale.set(3.4,1,2.6),this.put(i,60,()=>{},()=>o1(r))}clear(){for(let e of this.live)e.o.removeFromParent(),e.end?.();this.live=[];for(let e of this.stuck)e.removeFromParent();this.stuck=[],this.glow.n=this.mist.n=0}crack(e){for(let t=0;t<2;t++)this.mist.add(e.x+J(-.35,.35),.1,e.z+J(-.35,.35),J(-.6,.6),J(1.5,4),J(-.6,.6),Math.random()<.5?Y.earth:Y.dust,.8,J(.3,.6),.14,J(.4,.8),2,9);this.glow.add(e.x,.15,e.z,0,J(.5,1.5),0,Y.fire,.5,.25,.5,.1),this.shake=Math.max(this.shake,.06)}update(e){this.glow.update(e),this.mist.update(e),this.shake*=Math.exp(-7*e);for(let t of this.lights)if(t.intensity>0){let n=t.userData;n.t+=e,t.intensity=n.power*Math.max(0,1-n.t/n.life)}this.live=this.live.filter(t=>{t.t+=e;let n=Math.min(1,t.t/t.life);return t.fn?.(n,t.t),t.t<t.life&&!t.stop||(t.o.removeFromParent(),t.end?.(),!1)})}},p1=class{start(){if(this.x)return;let e=this.x=new AudioContext;this.out=e.createGain(),this.out.gain.value=this.volume??.8;let t=e.createDynamicsCompressor();this.out.connect(t).connect(e.destination);let n=(this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate)).getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.beat=0,this.next=e.currentTime+.3}loud(e){this.volume=e,this.out&&(this.out.gain.value=e)}hush(e){this.x&&(e?this.x.suspend():this.x.resume())}n(e,t,n,r,i=`bandpass`,a=1,o=0){let s=this.x;if(!s)return;let c=s.currentTime+o,l=s.createBufferSource(),u=s.createBiquadFilter(),d=s.createGain();l.buffer=this.noise,u.type=i,u.Q.value=a,u.frequency.setValueAtTime(e,c),u.frequency.exponentialRampToValueAtTime(t,c+n),d.gain.setValueAtTime(r,c),d.gain.exponentialRampToValueAtTime(.001,c+n),l.connect(u).connect(d).connect(this.out),l.start(c,Math.random()),l.stop(c+n)}t(e,t,n,r,i=`sine`,a=0){let o=this.x;if(!o)return;let s=o.currentTime+a,c=o.createOscillator(),l=o.createGain();c.type=i,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(t,s+n),l.gain.setValueAtTime(r,s),l.gain.exponentialRampToValueAtTime(.001,s+n),c.connect(l).connect(this.out),c.start(s),c.stop(s+n)}play(e){let t=.92+Math.random()*.16;switch(e.type){case`swing`:this.n(900*t,e.atk.heavy?260:420,e.atk.heavy?.26:.16,e.atk.heavy?1.3:.9,`bandpass`,1,.06);break;case`eswing`:this.n(700*t,300,.18,.2,`bandpass`,1.2);break;case`hit`:this.n(2600*t,500,.07,.5,`bandpass`,.8),this.t((e.heavy?130:170)*t,48,e.heavy?.26:.15,e.heavy?1.3:.9),e.heavy&&this.n(300,60,.3,.5,`lowpass`);break;case`block`:for(let e of[2100,3170,4630])this.t(e*t,e*.98,.32,.1,`triangle`);this.n(6e3,3e3,.05,.4,`highpass`);break;case`kill`:this.n(420,80,.3,.45,`lowpass`,1,.5);break;case`draw`:this.n(300,900,.5,.06,`bandpass`,6);break;case`full`:this.t(1250,1300,.18,.1,`triangle`);break;case`loose`:this.t(e.full?210:300,90,.2,.4,`triangle`),this.n(3e3,700,.22,e.full?.5:.3,`bandpass`,1);break;case`roll`:this.n(500*t,160,.3,.3,`lowpass`);break;case`aim`:this.t(620,880,.8,.05,`square`);break;case`warn`:e.e.d.boss&&this.t(180,320,.4,.3,`sawtooth`);break;case`shot`:this.n(5e3,120,.55,1,`lowpass`),this.t(120,38,.3,.9),this.n(900,200,1.2,.14,`lowpass`,1,.1);break;case`ouch`:this.t(220,70,.22,.7,`triangle`),this.n(900,200,.14,.5,`lowpass`);break;case`call`:this.t(196,294,.5,.3,`sawtooth`),this.t(294,392,.7,.22,`sawtooth`,.25);break;case`volley`:for(let e=0;e<4;e++)this.n(3600*t,900,.2,.5,`bandpass`,2,e*.03);this.n(260,60,.3,.5,`lowpass`,1,.2);break;case`crack`:this.n(180,50,.18,.22,`lowpass`);break;case`slam`:this.t(110,32,.5,1),this.n(400,60,.5,.7,`lowpass`);for(let e of[1870,2630])this.t(e,e,.8,.07,`triangle`);break;case`aswing`:this.n(800*t,350,.18,.22,`bandpass`,1.2);break;case`wave`:[0,.28,.56,.7].forEach((e,t)=>this.drum(t===3?1.1:.8,e));break;case`win`:[392,440,523,659,784].forEach((e,t)=>this.t(e,e,.9,.16,`triangle`,t*.16));break;case`lose`:[330,294,247,196].forEach((e,t)=>this.t(e,e*.98,1.1,.18,`triangle`,t*.3));break;case`guard`:this.n(1300*t,2400,.1,.35,`bandpass`,2);break;case`ready`:this.t(520,980,.28,.3,`sawtooth`),this.t(980,430,.5,.26,`sawtooth`,.26),this.n(1800,700,.7,.35,`bandpass`,3,.1);break;case`charge`:for(let e=0;e<12;e++)this.t(120,55,.09,.6,`sine`,e*.085),this.n(500,160,.05,.4,`lowpass`,1,e*.085);break;case`thrown`:this.n(900,60,.5,1.3,`lowpass`),this.t(110,40,.4,1.2),this.t(900,380,.6,.26,`sawtooth`,.1);break;case`mount`:this.t(1400,2100,.25,.2,`triangle`),this.t(1400,2100,.25,.2,`triangle`,.3);break;case`joined`:[440,554,659].forEach((e,t)=>this.t(e,e,.4,.14,`triangle`,t*.09));break;case`parry`:for(let[e,n]of[[1480,.3],[2230,.24],[3390,.18],[5120,.12]])this.t(e*t,e*.985,.75,n,`triangle`);this.n(7e3,2500,.07,1.1,`highpass`),this.t(140,60,.2,.8);break;case`brink`:this.t(900,220,.5,.22,`sine`),this.n(4e3,500,.5,.5,`bandpass`,2);break;case`leap`:this.n(400,900,.2,.5,`bandpass`,1);break;case`crash`:this.n(700,90,.22,.9,`lowpass`),this.t(150,50,.2,.9);break;case`lit`:this.n(5200,7e3,.5,.4,`bandpass`,3);break;case`boom`:this.n(2600,45,1.1,1.3,`lowpass`),this.t(95,28,.8,1.2);break;case`alarm`:for(let e=0;e<5;e++)this.t(880,860,.16,.13,`triangle`,e*.13),this.t(1410,1400,.12,.06,`triangle`,e*.13);break;case`more`:case`help`:this.t(147,220,.7,.28,`sawtooth`),this.drum(.9,.1),this.drum(.9,.4);break;case`taken`:[523,659,784].forEach((e,t)=>this.t(e,e,.5,.15,`triangle`,t*.1)),this.t(130,60,.25,.6);break;case`fuse`:this.n(5200,7e3,e.t,.4,`bandpass`,3);break;case`gate`:this.n(3e3,40,1.9,1.3,`lowpass`),this.t(80,24,1.3,1.3);for(let e=0;e<9;e++)this.n(1400,300,.1,.32,`bandpass`,2,.25+Math.random()*1.1);break;case`next`:[294,392,440].forEach((e,t)=>this.t(e,e,.6,.15,`triangle`,t*.12));break;case`empty`:this.t(300,260,.08,.15,`square`)}}drum(e=.6,t=0){e*=.5,this.t(105,46,.42,e,`sine`,t),this.n(700,120,.1,e*.35,`lowpass`,1,t)}music(e){let t=this.x;if(t)for(;this.next<t.currentTime+.15;){let n=this.next-t.currentTime,r=this.beat++%12;(e>0?[0,3,4,6,9,10].includes(r):[0,6].includes(r))&&this.drum((r===0?.42:.26)*(e>0?1:.6),Math.max(0,n)),e>.5&&[2,5,8,11].includes(r)&&this.n(5e3,2500,.05,.08,`highpass`,1,Math.max(0,n)),this.next+=e>.5?.165:.2}}},m1={easy:{name:`쉬움`,note:`적이 약하고 덜 덤빕니다`,foe:.8,hurt:.6,attackers:2},normal:{name:`보통`,note:`처음 만든 그대로입니다`,foe:1,hurt:1,attackers:3},hard:{name:`어려움`,note:`적이 단단하고 넷까지 함께 덤빕니다`,foe:1.2,hurt:1.35,attackers:4}},h1={auto:{name:`자동`,ratio:2,shadow:4096},high:{name:`최고`,ratio:2,shadow:4096},low:{name:`낮음`,ratio:.75,shadow:1024}},g1=`last-stand-options`,_1={level:`normal`,quality:`auto`,volume:8,calm:!1,taught:[]},e0=class{constructor(e=globalThis.localStorage){this.store=e,Object.assign(this,_1,{taught:[]});let t;try{t=JSON.parse(e?.getItem(g1)||`{}`)}catch{t={}}t&&typeof t==`object`&&(Object.hasOwn(m1,t.level)&&(this.level=t.level),Object.hasOwn(h1,t.quality)&&(this.quality=t.quality),Number.isFinite(t.volume)&&(this.volume=Math.max(0,Math.min(10,t.volume))),this.calm=t.calm===!0,Array.isArray(t.taught)&&(this.taught=t.taught.filter(e=>typeof e==`string`)))}set(e,t){this[e]=t;try{this.store?.setItem(g1,JSON.stringify(Object.fromEntries(Object.keys(_1).map(e=>[e,this[e]]))))}catch{}}learned(e){this.taught.includes(e)||this.set(`taught`,[...this.taught,e])}mods(e){let t=m1[this.level];return{...e,foe:e.foe*t.foe,hurt:t.hurt,attackers:t.attackers}}},t0=[{id:`move`,text:`<kbd>왼쪽 클릭</kbd> 으로 땅을 눌러 움직이세요`,need:3,count:(e,t,n)=>n.walked},{id:`slash`,text:`<kbd>Shift</kbd> 를 누른 채 <kbd>왼쪽 버튼</kbd> 을 누르고 있으면 제자리에서 이어 벱니다`,need:1,count:e=>+(e.type===`swing`&&e.n===2)},{id:`bow`,text:`<kbd>오른쪽 버튼</kbd> 을 누르고 있다가 활이 반짝이면 놓으세요`,need:1,count:e=>e.type===`loose`&&e.full?1:0},{id:`roll`,text:`<kbd>Space</kbd> 로 구르세요. 구르는 동안은 맞지 않습니다`,need:1,count:e=>+(e.type===`roll`)}],n0=[{id:`hunt`,on:(e,t)=>e.type===`wave`&&e.n===1,text:`적을 누르면 다가가 벱니다. 누르고 있으면 계속 이어서 벱니다`},{id:`rest`,on:e=>e.type===`rest`,text:`모닥불에 불을 붙였습니다. 쓰러지면 여기서 다시 일어납니다`},{id:`chest`,on:(e,t)=>!!t.chests?.some(e=>!e.open&&Math.hypot(e.x-t.p.x,e.z-t.p.z)<9),text:`상자에 다가가면 열립니다. 체력과 화살, 기세가 찹니다`},{id:`tab`,on:(e,t)=>!!t.land&&t.time>14,text:`<kbd>Tab</kbd> 을 누르면 지도가 커집니다`},{id:`aim`,on:e=>e.type===`aim`,text:`붉은 선은 조총이 겨누는 곳입니다. 가늘어지면 <kbd>Space</kbd>`},{id:`guard`,on:(e,t)=>e.type===`warn`&&!e.e.d.boss&&Math.hypot(e.e.x-t.p.x,e.e.z-t.p.z)<3.5,text:`적이 붉게 빛나며 내리치는 순간 <kbd>F</kbd> 로 쳐내고 바로 베세요`},{id:`trick`,on:(e,t)=>e.type===`wave`&&e.n===2,text:`한 번 벤 뒤 <kbd>오른쪽 버튼</kbd> 은 발차기, 두 번 벤 뒤에는 물러나 쏘기`},{id:`keg`,on:(e,t)=>t.wave>=0&&t.kegs.some(e=>Math.hypot(e.x-t.p.x,e.z-t.p.z)<3),text:`붉은 화약통은 쏘거나 차면 터집니다`},{id:`call`,on:(e,t)=>t.p.spirit>=100,text:`기세가 찼습니다. <kbd>Q</kbd> 로 화살비를 부르세요`},{id:`open`,on:e=>e.type===`warn`&&e.e.d.boss,text:`붉은 바닥에서 벗어나세요. 적장이 멈칫할 때 베면 더 아픕니다`},{id:`skill`,on:(e,t)=>t.allies.some(e=>e.d.skill&&e.cool<=0)&&t.alive().length>2,text:`<kbd>1</kbd> 을 누르면 승병이 둘레의 적을 날립니다`}],r0=class{constructor(e){this.o=e}begin(e,t){this.steps=t?t0.filter(e=>!this.o.taught.includes(e.id)):[],this.k=0,this.got=0,this.hold=this.steps.length>0,this.show=null,this.left=0,this.wait=0,this.at={x:e.p.x,z:e.p.z}}skip(e){this.hold&&(t0.forEach(e=>this.o.learned(e.id)),this.end(e))}end(e){this.hold=!1,this.show=null,e.pause=1}update(e,t,n){if(this.hold){e.pause=1;let r=e.p,i={walked:Math.hypot(r.x-this.at.x,r.z-this.at.z)};if(this.at={x:r.x,z:r.z},r.arrows=Math.max(r.arrows,1),this.wait>0){if((this.wait-=n)>0)return;if(this.k++,this.got=0,this.k>=this.steps.length)return this.end(e)}let a=this.steps[this.k];for(let n of a.id===`move`?[{}]:t)this.got+=a.count(n,e,i);this.show={text:a.text,n:`${this.k+1} / ${this.steps.length}`,done:this.got>=a.need,skip:!0},this.got>=a.need&&(this.o.learned(a.id),this.wait=.7)}else if(this.left>0)(this.left-=n)<=0&&(this.show=null);else if(!e.over){for(let n of n0)if(!this.o.taught.includes(n.id)&&(t.some(t=>n.on(t,e))||n.on({},e))){this.o.learned(n.id),this.show={text:n.text},this.left=5;return}}}},i0=1/30,a0=[`여름`,`가을`,`겨울`,`봄`],o0=(e,t,n)=>[e,t,n],s0=[{ground:o0(.5,.62,.26),leaf:[o0(.9,1.05,.55),.1],bloom:[o0(.9,1.05,.55),.1],bush:[o0(.9,1.05,.55),.1],grass:[o0(.95,1.1,.5),.25],rice:[o0(.75,1.25,.4),.5,1],bare:0,snow:0,air:`#cfe0ea`},{ground:o0(.66,.55,.27),leaf:[o0(3.4,1.35,.3),.92],bloom:[o0(3.3,2,.35),.9],bush:[o0(2.6,.95,.35),.75],grass:[o0(1.9,1.35,.55),.85],rice:[o0(2.7,1.9,.55),.95,1.15],bare:.22,snow:0,air:`#e6d8c0`},{ground:o0(.6,.55,.42),leaf:[o0(1.5,1.1,.7),.9],bloom:[o0(1.5,1.1,.7),.9],bush:[o0(1.3,1,.7),.85],grass:[o0(1.7,1.45,.95),.9],rice:[o0(1.7,1.4,.8),.9,.28],bare:.94,snow:1,air:`#dfe7f0`},{ground:o0(.56,.66,.3),leaf:[o0(1.35,1.75,.55),.6],bloom:[o0(4.1,2.75,3.1),.95],bush:[o0(1.4,1.7,.55),.55],grass:[o0(1.1,1.4,.5),.5],rice:[o0(.95,1.5,.5),.6,.5],bare:.12,snow:0,air:`#dbe4ea`}],c0=[[0,`#9db8ff`,1.75,`#8ea4d8`,`#544e5a`,1.95,`#0b0f1c`,[7,18,-3],52],[4.2,`#9db8ff`,1.3,`#8197cc`,`#4c4650`,1.5,`#10162a`,[9,15,-1],50],[5.4,`#ffc0a0`,1,`#9aa8d2`,`#5a4c4c`,1.35,`#5d5f7c`,[13,9,2],36],[7,`#ffe0b4`,2.8,`#bcd0ec`,`#7a6850`,1.55,`#a5afbb`,[12,12,5],14],[10,`#fff1d6`,3.3,`#c9dcf0`,`#7d705a`,1.7,`#a9b7c2`,[7,17,6],10],[14,`#fff3dc`,3.3,`#c9dcf0`,`#7d705a`,1.7,`#a9b7c2`,[-4,18,7],10],[17,`#ffe2b8`,2.8,`#a9bde0`,`#6a5338`,1.35,`#7d8597`,[-10,13,5],24],[18.8,`#ffb87c`,2.4,`#a4a9d6`,`#6e5444`,1.6,`#4c4254`,[-14,8,3],36],[20.2,`#a9b4f0`,1.3,`#8c9ad0`,`#524a58`,1.8,`#171b2e`,[-6,13,-2],48],[22,`#9db8ff`,1.75,`#8ea4d8`,`#544e5a`,1.95,`#0b0f1c`,[4,18,-3],52],[24,`#9db8ff`,1.75,`#8ea4d8`,`#544e5a`,1.95,`#0b0f1c`,[7,18,-3],52]].map(e=>e.map(e=>typeof e==`string`?new z(e):e)),l0=(e,t,n)=>e+(t-e)*n,u0=e=>e*e*(3-2*e);function d0(e){let t=(e-17+1e-6)/48,n=Math.floor(t),r=t-n;return{now:(n%4+4)%4,next:((n+1)%4+4)%4,k:u0(Math.max(0,(r-.67)/.33))}}var f0=e=>(e%24+24)%24;function p0(e){let t=d0(e),n=f0(e);return`${a0[t.k>.5?t.next:t.now]} · ${n<4.5?`깊은 밤`:n<6.5?`새벽`:n<11?`아침`:n<16.5?`낮`:n<19.5?`해 질 녘`:`밤`}`}var m0=e=>Math.floor((e-7)/24+1)*24+7,h0={leaf:{value:new T},bloom:{value:new T},bush:{value:new T},grass:{value:new T},rice:{value:new T},tall:{value:1},stone:{value:new T(1.02,1.04,1.08,.62)},none:{value:new T(0,0,0,0)}},g0={value:0},_0={value:0},ev={value:new I(.5,.62,.26)},tv=class{constructor(e,t,n){this.scene=e,this.sun=t,this.sky=n,this.fire=26,this.bare=-1,this.want=0,this.snap=!0,this.crowns=[],this.t=0;let r=new Float32Array(1560),i=new Float32Array(520);for(let e=0;e<520;e++)r[e*3]=Math.random(),r[e*3+1]=Math.random(),r[e*3+2]=Math.random(),i[e]=Math.random();let a=new tt;a.setAttribute(`position`,new mn(r,3)),a.setAttribute(`s`,new mn(i,1));let o=this.u={t:{value:0},at:{value:new I},col:{value:new z},kind:{value:0},H:{value:800},lit:{value:1}};this.air=new V(a,new B({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`attribute float s; uniform float t, kind, H; uniform vec3 at; varying float vS, vA; void main(){ vec3 v = kind > 2.5 ? vec3(.0) : vec3(.35, kind > 1.5 ? -1.5 : -.85, .25); vec3 q = position*vec3(40., 13., 34.) + v*t*(.7 + s*.7) + vec3(sin(t*(.6 + s) + s*40.), kind > 2.5 ? sin(t*.7 + s*50.)*.5 : 0., cos(t*(.5 + s) + s*70.))*(kind > 1.5 && kind < 2.5 ? .35 : .9); vec3 b = vec3(40., 13., 34.); q = mod(q - at + b*.5, b) - b*.5 + at; q.y = kind > 2.5 ? .4 + mod(q.y, 1.6) : mod(q.y, 13.); vS = s; vA = smoothstep(20., 13., length(q.xz - at.xz)); vec4 m = viewMatrix*vec4(q, 1.); gl_Position = projectionMatrix*m; gl_PointSize = H*(kind > 2.5 ? .16 : kind > 1.5 ? .075 : .13)*(.6 + s*.8)/-m.z; }`,fragmentShader:`uniform float t, kind, lit; uniform vec3 col; varying float vS, vA; void main(){ vec2 p = gl_PointCoord*2. - 1.; float a; vec3 c = col; if (kind > 2.5) { float d = length(p); a = (exp(-d*d*9.) + exp(-d*d*60.)*2.)*smoothstep(-.2, .9, sin(t*(1.2 + vS) + vS*60.)); c *= 2.; } else if (kind > 1.5) a = smoothstep(1., .35, length(p))*.85; else { float r = t*(1. + vS*2.) + vS*20.; p = mat2(cos(r), -sin(r), sin(r), cos(r))*p; p.y /= .35 + .5*abs(sin(r*.7)); a = smoothstep(1., .8, length(p*vec2(1., 1.6))); c *= .75 + vS*.5; } if (a*vA < .02) discard; gl_FragColor = vec4(c*(kind > 2.5 ? 1. : lit), a*vA); }`})),this.air.frustumCulled=!1,this.air.renderOrder=4,e.add(this.air),this.max=520}crown(e){this.crowns.push({g:e,n:e.index.count}),this.bare=-1}set(e,t,n,r){let i=d0(e),a=s0[i.now],o=s0[i.next],s=i.k,c=f0(e),l=1;for(;c0[l][0]<c;)l++;let u=c0[l-1],d=c0[l],f=(c-u[0])/(d[0]-u[0]),p=this.sun,m=_0.value=l0(a.snow,o.snow,s);p.color.lerpColors(u[1],d[1],f),p.intensity=l0(u[2],d[2],f)*(1-m*.16),this.sky.color.lerpColors(u[3],d[3],f),this.sky.groundColor.lerpColors(u[4],d[4],f),this.sky.intensity=l0(u[5],d[5],f),p.userData.from=u[7].map((e,t)=>l0(e,d[7][t],f)),this.fire=l0(u[8],d[8],f),this.scene.environmentIntensity=this.sky.intensity*.3*(.35+.65*Math.min(1,p.intensity/2.8)),this.sky.intensity*=.8;let h=this.scene.fog.color.lerpColors(u[6],d[6],f),g=Math.min(1,Math.max(0,(p.intensity-1.6)/1.2));g0.value+=(this.want-g0.value)*(this.snap?1:Math.min(1,n*.8)),this.snap=!1;let _=g0.value,v=_*(.35+.65*g);this.g||=[`#d9a078`,`#8b8d92`,`#5a4a3e`,`#4a443e`].map(e=>new z(e)),p.intensity*=1-.26*v,p.color.lerp(this.g[0],.42*v),this.sky.intensity*=1-.14*v,this.sky.color.lerp(this.g[1],.6*v),this.sky.groundColor.lerp(this.g[2],.6*v),this.fire=Math.max(this.fire,l0(this.fire,32,_));let y=Math.min(1,Math.max(0,(p.intensity-1.6)/1.2));this.c||=new z,h.lerp(this.c.set(a.air).lerp(new z(o.air),s),.3*y*(1-_)),h.lerp(this.g[3],.88*v),this.scene.background.copy(h),ev.value.set(...a.ground.map((e,t)=>l0(e,o.ground[t],s)));for(let e of[`leaf`,`bloom`,`bush`,`grass`,`rice`])h0[e].value.set(...a[e][0].map((t,n)=>l0(t,o[e][0][n],s)),l0(a[e][1],o[e][1],s));if(_>0&&m<.5){ev.value.lerp(this.ash||=new I(.36,.32,.23),.62*_);for(let e of[`leaf`,`bloom`,`bush`,`grass`,`rice`]){let t=h0[e].value;t.set(l0(t.x,.92,.72*_),l0(t.y,.78,.72*_),l0(t.z,.5,.72*_),Math.max(t.w,.72*_))}}h0.tall.value=l0(a.rice[2],o.rice[2],s);let b=Math.round(Math.max(l0(a.bare,o.bare,s),.34*_)*25)/25;if(b!==this.bare){this.bare=b;for(let e of this.crowns)e.g.setDrawRange(0,Math.round(e.n/6*(1-b))*6)}let x=s>.5?i.next:i.now,S=Math.abs(s-.5)*2,C=c<4.5||c>20,w=this.u;this.t+=n,w.t.value=this.t,w.at.value.set(t.x,6,t.z),w.H.value=r,w.lit.value=C?.55:1;let[T,E,D]=_>.3&&x!==2?[2,`#8a837b`,170]:x===0?[3,`#c8ff70`,C?70:0]:x===1?[1,`#d9772a`,70]:x===2?[2,`#f4f8ff`,520]:[1,`#ffc9d6`,120];w.kind.value=T,w.col.value.set(E),this.air.geometry.setDrawRange(0,Math.round(D*S)),this.air.visible=D>0&&S>.02}},nv={value:0},rv=18,iv=new Set([`tuft`,`rice`,`fern`,`grave`,`bridge`,`reed`]),av={oak:[`oak`,`oak2`],pine2:[`pine2`,`pine2b`],bush:[`bush`,`bush2`,`fern`],rock1:[`rock1`,`rock1b`,`rock1c`],rock2:[`rock2`,`rock2b`,`rock2c`]},ov={oak:`leaf`,oak2:`bloom`,bush:`bush`,bush2:`bush`,fern:`grass`,tuft:`grass`,rice:`rice`,reed:`grass`},sv={pine1:[3.04,4.21,2.46],pine2:[3.04,4.21,2.46],pine2b:[2.9,3.92,2.61],"pine1-wood":[1.6,1.5,1.42],"pine2-wood":[1.45,1.42,1.38],"pine2b-wood":[1.55,1.46,1.38],oak:[2.9,3.19,2.32],oak2:[2.61,2.9,2.32],tuft:[3.2,3.6,2.4],rice:[3,3.8,2.2],rock1:[2.6,2.75,3],rock2b:[2.6,2.75,3],rock2c:[2.6,2.75,3],rock1c:[2.3,2.4,2.6],rock1b:[1.25,1.4,1.6],rock2:[1.2,1.5,2]},cv;function lv(e,t,n,r){return cv||=Promise.all([`pine`,`leaf`,`rock`].map(n=>rg(e,`${t}models/nature-${n}.glb`))).then(e=>{let t={};for(let i of e)for(let e of[...i.scene.children])e.updateMatrixWorld(!0),t[e.name]=[],e.traverse(i=>{if(!i.isMesh)return;let a=i.geometry.clone().applyMatrix4(i.matrixWorld);a.rotateY(Math.PI),t[e.name].push({g:a,mat:fv(i.material.clone(),e.name,i.material.name,n)}),i.material.name.startsWith(`card_oak`)&&r.crown(a)});return t.rice=[{g:uv(),mat:fv(new pn({side:2}),`rice`,`rice`,n)}],t.rice[0].mat.color.setRGB(.12,.2,.04),t.reed=[{g:dv(),mat:fv(new pn({side:2}),`reed`,`reed`,n)}],t.reed[0].mat.color.setRGB(.23,.27,.09),t}).catch(e=>{throw cv=null,e})}function uv(){let e=[],t=[],n=[];for(let r=0;r<24;r++){let i=r*2.4,a=Math.sqrt((r+.5)/24),o=.74-.26*a+.08*Math.sin(r*5),s=.05+.36*a,c=Math.cos(i),l=Math.sin(i),u=.022,d=e.length/3;for(let[n,r]of[[0,1],[.55,.85],[1,0]]){let i=c*(.07*a+s*n*n),d=l*(.07*a+s*n*n),f=o*(n-.16*a*n*n);for(let n of r?[-1,1]:[0])e.push(i-l*u*r*n,f,d+c*u*r*n),t.push(c*.35,.9,l*.35)}n.push(d,d+1,d+2,d+2,d+1,d+3,d+2,d+3,d+4)}let r=new tt;return r.setAttribute(`position`,new nn(e,3)),r.setAttribute(`normal`,new nn(t,3)),r.setIndex(n),r}function dv(){let e=[],t=[],n=[];for(let r=0;r<13;r++){let i=r*2.4,a=Math.sqrt(r/13),o=Math.cos(i),s=Math.sin(i),c=1.25-.45*a+.12*Math.sin(r*3),l=.22*a,u=.1+.22*a,d=.02,f=e.length/3;for(let[n,r]of[[0,1],[.6,.8],[1,0]]){let i=o*(l+u*n*n),a=s*(l+u*n*n);for(let l of r?[-1,1]:[0])e.push(i-s*d*r*l,c*n,a+o*d*r*l),t.push(o*.3,.9,s*.3)}n.push(f,f+1,f+2,f+2,f+1,f+3,f+2,f+3,f+4)}let r=new tt;return r.setAttribute(`position`,new nn(e,3)),r.setAttribute(`normal`,new nn(t,3)),r.setIndex(n),r}function fv(e,t,n,r){let i=n.startsWith(`card_`),a=!i&&/^(pine|oak)/.test(t),o=i||!a&&t in ov,s=a?h0.none:t.startsWith(`rock`)?h0.stone:h0[ov[t]]||h0.none;e.metalness=0,e.roughness=.92,e.transparent=!1,e.depthWrite=!0,e.alphaTest=i?.45:0,e.vertexColors=i,e.alphaToCoverage=i,e.side=o?2:0;for(let t of[e.map,e.normalMap])t&&(t.anisotropy=4);return e.color.setRGB(...sv[t+(a?`-wood`:``)]||(a?[1.9,1.8,1.7]:[1.6,1.6,1.6])),e.onBeforeCompile=e=>{e.uniforms.uTint=s,i&&(e.uniforms.uWind=nv,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ vec3 wr = instanceMatrix[3].xyz; float wa = uWind*1.1 + wr.x*.35 + wr.z*.2, wh = smoothstep(.5, 6., position.y); transformed.xz += vec2(.10, .05)*(sin(wa) + .5*sin(wa*2.3 + 1.))*wh + vec2(.022, .026)*sin(uWind*3.7 + position.x*4.1 + position.z*3.3 + wr.x); }`),e.fragmentShader=e.fragmentShader.replace(`#include <alphatest_fragment>`,`{ vec2 tz = vMapUv*vec2(textureSize(map, 0)), dx = dFdx(tz), dy = dFdy(tz); diffuseColor.a = min(1., diffuseColor.a*(1. + max(0., .5*log2(max(dot(dx, dx), dot(dy, dy))))*.35)); vec3 fN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); diffuseColor.a *= smoothstep(.18, .48, abs(dot(fN, normalize(vViewPosition)))); }
#include <alphatest_fragment>`)),e.uniforms.uTall=t===`rice`?h0.tall:{value:1},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTall;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.y *= uTall;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uTint;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(.3, .6, .1))*uTint.rgb, uTint.a);`),o&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,U.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`)))},e.customProgramCacheKey=()=>`nature`+o+i+(t===`rice`),r(e,!0)}function pv(e,t,n){let r=new O,a=new L,o=new I(0,1,0),s=new I,c=new I,l=new Map;e.forEach((e,n)=>{let r=av[e.k],i=r?r[Math.abs(Math.floor(e.x*7.3+e.z*3.1+n))%r.length]:e.k;if(!t[i])return;let a=`${i}|${Math.floor(e.x/rv)}|${Math.floor(e.z/rv)}`;l.has(a)||l.set(a,[]),l.get(a).push(e)});for(let[e,u]of l){let l=e.split(`|`)[0];for(let{g:e,mat:d}of t[l]){let t=new i(e,d,u.length);u.forEach((e,n)=>{let i=e.s??1;t.setMatrixAt(n,r.compose(s.set(e.x,e.y||0,e.z),a.setFromAxisAngle(o,e.a||0),c.set(i,i,i)))}),t.castShadow=!iv.has(l),t.receiveShadow=!0,t.computeBoundingSphere(),n.add(t)}}}var mv;async function hv(e,t,n){return mv||=rg(e,`${t}models/props.glb`).then(e=>{e.scene.updateMatrixWorld(!0);let t={};for(let r of[...e.scene.children]){let e=[];r.traverse(t=>{if(t.isMesh){let r=t.geometry.clone().applyMatrix4(t.matrixWorld);r.rotateY(Math.PI),e.push({g:r,mat:n(t.material.name)})}}),t[r.name]=e}return t}).catch(e=>{throw mv=null,e})}function gv(t,n,r,i){let a=new d,o={};pv(t.show,n,a);let s=_v(t,a,i),c=ny(t.burn.filter(e=>e.hot));a.add(c.o);let l=(t,r,i,s,c=0,l=0)=>{let u=new d;for(let{g:r,mat:i}of n[t]){let t=new e(r,i);t.castShadow=t.receiveShadow=!0,u.add(t)}return u.position.set(r,c,i),u.rotation.y=l,a.add(u),s&&(o[s]=u),u};for(let e of t.packs)e.must?l(`pile`,e.x,e.z,`pile`+e.n):e.captive&&l(`cage`,e.x,e.z,`pile`+e.n);for(let e of t.chests)l(`chest`,e.x,e.z),l(`lid`,e.x,e.z-.34,`lid`+e.n,.56);t.wall!==void 0&&l(`front`,0,t.wall);let u=t.gates||[{x:0,z:t.wall}];u.forEach((e,t)=>{let n=t===u.length-1,r=n?``:t;l(`doorL`,e.x,e.z,`doorL`+r),l(`doorR`,e.x,e.z,`doorR`+r),n&&l(`keg`,e.x,e.z+1.8,`keg`)});let f=rm(t),[p,m]=t.size,h=(()=>{let e=.9,t=Math.ceil((p*2+56)/e),n=Math.ceil((m*2+56)/e),r=-p-28,i=-m-28,a=new Float32Array((t+1)*(n+1)),o=new Map,s=[],c=[],l=[],u=f.map(e=>[e.line[0],e.line.at(-1)].filter(e=>Math.abs(e[0])<p+2&&Math.abs(e[1])<m+2));for(let o=0;o<=n;o++)for(let n=0;n<=t;n++){let s=r+n*e,c=i+o*e,l=-9;f.forEach((e,t)=>{let n=e.half+.35-lp(s,c,e.line);if(n>-1.2)for(let r of u[t]){let t=Math.hypot(r[0]-s,r[1]-c)/9;t<1&&(n-=(1-t)*e.half*1.15)}l=Math.max(l,n)}),a[o*(t+1)+n]=l}let d=(n,l)=>{let u=l*(t+1)+n;return o.has(u)||(o.set(u,s.length/3),s.push(r+n*e,0,i+l*e),c.push(a[u])),o.get(u)};for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n;if(Math.max(a[r],a[r+1],a[r+t+1],a[r+t+2])<=0)continue;let i=d(n,e),o=d(n+1,e),s=d(n,e+1),c=d(n+1,e+1);l.push(i,s,o,o,s,c)}let h=new tt;return h.setAttribute(`position`,new nn(s,3)),h.setAttribute(`ed`,new nn(c,1)),h.setIndex(l),h.computeVertexNormals(),h})(),g={uT:{value:0},uN:{value:r},uSnow:_0,uGm:g0},_=new pn({color:`#46676b`,roughness:.16,transparent:!0,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});_.defines={USE_UV:``},_.onBeforeCompile=e=>{Object.assign(e.uniforms,g),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float ed; varying float vE; varying vec3 vR;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vE = ed; vR = (modelMatrix*vec4(position, 1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vE; varying vec3 vR; uniform float uGm, uT, uSnow; uniform sampler2D uN; vec3 rip; float dp;`).replace(`#include <map_fragment>`,`
    vec2 wu = vR.xz*.42; rip = texture2D(uN, wu*.55 + vec2(-uT*.05, .01*uT)).xyz + texture2D(uN, wu*1.5 + vec2(-uT*.10, -.02*uT)).xyz - 1.; float ed = vE + rip.x*.10;
    dp = smoothstep(.05, 1.9, ed); vec3 v = normalize(cameraPosition - vR); float fr = pow(1. - max(0., v.y), 2.2);
    vec3 deep = mix(vec3(.060, .078, .050), vec3(.010, .040, .046), dp); vec3 sky = mix(vec3(.30, .40, .48), vec3(.55, .62, .66), smoothstep(-.2, .5, rip.x + rip.y));
    float glint = smoothstep(.50, .78, rip.x*.9 + rip.y*.7); float cl = smoothstep(.40, .62, texture2D(uN, vR.xz*.012 + rip.xy*.02 + uT*.002).x*.6 + texture2D(uN, vR.xz*.031 - uT*.003 + rip.xy*.03).y*.4); diffuseColor.rgb = mix(deep, sky, .06 + fr*.40 + glint*.30 + cl*.26); diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(.33))*vec3(.80, .78, .72), uGm*.72);
    float foam = smoothstep(.30, .06, abs(ed - .16 - rip.y*.14))*smoothstep(-.05, .25, rip.x); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.66, .70, .66), foam*.42);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.66, .76, .84) + rip.x*.12, uSnow*.8*smoothstep(1.4, .3, ed + rip.y*.3)); diffuseColor.a = mix(.35, .96, smoothstep(.0, .9, ed))*smoothstep(-.02, .12, ed);`).replace(`#include <normal_fragment_maps>`,`normal = normalize(normal + vec3(rip.xy*.55, 0.));`)};{let t=new e(h,_);t.position.y=-.16,t.receiveShadow=!0,t.renderOrder=1,a.add(t)}let v=new Set;return{o:a,parts:o,info:{solids:t.solids,fires:t.fires.map(e=>{let n=t.rests.findIndex(t=>t.x===e.x&&t.z===e.z);return n<0?e:{...e,rest:n,off:n>0}})},reset(){v.clear();for(let e in o)e.startsWith(`lid`)&&(o[e].rotation.x=0)},open(e){v.add(o[`lid`+e])},update(e){g.uT.value+=e,s.value=c.t.value=g.uT.value;for(let t of v)t.rotation.x+=(-1.9-t.rotation.x)*Math.min(1,e*6)}}}function _v(e,t,n){let[r,a]=e.size,o=[],s=[],c=[],l={value:0};for(let e=0;e<13;e++){let t=e*2.4+1,n=Math.sqrt((e+.5)/13),r=Math.cos(t),i=Math.sin(t),a=.34-.12*n+.07*Math.sin(e*7),l=.3*n,u=.05+.1*n,d=.021,f=o.length/3;for(let[e,t]of[[0,1],[.6,.75],[1,0]]){let n=r*(l+u*e*e),c=i*(l+u*e*e);for(let l of t?[-1,1]:[0])o.push(n-i*d*t*l,a*e,c+r*d*t*l),s.push(r*.25,.95,i*.25)}c.push(f,f+1,f+2,f+2,f+1,f+3,f+2,f+3,f+4)}let u=new tt;u.setAttribute(`position`,new nn(o,3)),u.setAttribute(`normal`,new nn(s,3)),u.setIndex(c);let d=new pn({roughness:1,side:2});d.onBeforeCompile=e=>{e.uniforms.uT=l,e.uniforms.uGr=ev,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT; varying float vH;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vH = position.y*3.; vec3 wo = instanceMatrix[3].xyz; float gu = sin(uT*1.3 + wo.x*.35 + wo.z*.22)*.5 + sin(uT*2.9 + wo.x*1.3 - wo.z*.9)*.28; transformed.xz += vec2(.10, .05)*gu*vH*vH;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uGr; varying float vH;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= uGr*mix(.17, .60, clamp(vH, 0., 1.));`).replace(`#include <normal_fragment_begin>`,U.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`))},d.customProgramCacheKey=()=>`meadow`,n(d,!0);let f=new Map,p=new Map,m=(e,t)=>e*4096+t,h=(e,t,n)=>{for(let r=Math.floor(e-n);r<=e+n;r++)for(let i=Math.floor(t-n);i<=t+n;i++)Math.hypot(r+.5-e,i+.5-t)<n+.3&&p.set(m(r,i),1)};for(let t of e.solids)t.r>.5&&!(e.height(t.x,t.z)>.4)&&h(t.x,t.z,t.r);for(let[t,n,r]of e.clear)h(t,n,r*.55);for(let t of e.burn)h(t.x,t.z,t.r*.95);let g=5,_=()=>(g=g*16807%0x7fffffff)/0x7fffffff,v=rm(e),y=new O,b=new L,x=new I(0,1,0),S=new I,C=new I,w=new z,T=Math.round(r*a*4*(e.thick||3));for(let t=0;t<T;t++){let t=(_()*2-1)*(r+8),n=(_()*2-1)*(a+8),i=nm(t*.13,n*.13)*.6+nm(t*.45+3,n*.45)*.4;if(_()>(e.thick?(i-.47)*4.5:.25+i*1.15)||p.has(m(Math.floor(t),Math.floor(n))))continue;let o=9;for(let r of e.roads)o=Math.min(o,lp(t,n,r));if(o<1.35+_()*1.1||v.some(e=>lp(t,n,e.line)<e.half+.5)||e.paddies.some(e=>Math.abs(t-e[0])<e[2]+1&&Math.abs(n-e[1])<e[3]+1&&im(t,n,e)<.15)||e.castles?.some(e=>Math.hypot((t-e.x)/(e.w/2),(n-e.z+e.d/2)/(e.d/2))<1.08))continue;let s=Math.floor(t/16)+`,`+Math.floor(n/16);f.has(s)||f.set(s,[]);let c=nm(t*.06+20,n*.06),l=.85+_()*.5;f.get(s).push([t,e.height(t,n)-.03,n,_()*6,.7+i*.8+_()*.25,w.setRGB((.78+c*.42)*l,(1+c*.06)*l,(.62+c*.1)*l).clone()])}for(let e of f.values()){let n=new i(u,d,e.length);e.forEach(([e,t,r,i,a,o],s)=>{n.setMatrixAt(s,y.compose(S.set(e,t,r),b.setFromAxisAngle(x,i),C.set(a,a*(.8+s%5*.1),a))),n.setColorAt(s,o)}),n.receiveShadow=!0,n.computeBoundingSphere(),t.add(n)}return l}function ey(e){let t=new at(240,240,176,176).rotateX(-Math.PI/2),n=t.attributes.position;for(let t=0;t<n.count;t++)n.setY(t,e.height(n.getX(t),n.getZ(t)));return t.computeVertexNormals(),t}function ty(e){let t=(e.size[0]+12)*2,n=(e.size[1]+12)*2,r=e=>{let r=document.createElement(`canvas`);r.width=t*e,r.height=n*e;let i=r.getContext(`2d`);return i.fillStyle=`#000`,i.fillRect(0,0,r.width,r.height),{c:r,g:i,lay(a,o,s){let c=document.createElement(`canvas`);c.width=r.width,c.height=r.height;let l=c.getContext(`2d`);l.scale(e,e),l.translate(t/2,n/2),l.lineCap=l.lineJoin=`round`,s(l),i.globalCompositeOperation=o,i.filter=a?`blur(${a}px)`:`none`,i.drawImage(c,0,0),i.filter=`none`},done(){i.globalCompositeOperation=`source-over`,i.strokeStyle=`#000`,i.lineWidth=6,i.strokeRect(0,0,r.width,r.height);let e=new rt(r);return e.flipY=!1,e.generateMipmaps=!1,e.minFilter=M,e}}},i=(e,t,n,r)=>{e.beginPath(),e.arc(t,n,r,0,7),e.fill()},a=(e,t,n,r)=>{e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.lineWidth=n,e.strokeStyle=r,e.stroke()},o=r(4);o.lay(4,`lighter`,t=>{for(let n of e.roads)a(t,n,3.6,`#f00`);t.fillStyle=`#f00`;for(let[n,r,a]of e.clear)i(t,n,r,a)}),o.lay(4,`lighter`,t=>{for(let n of rm(e))a(t,n.line,n.half*2+2.3,`#00f`)}),o.lay(1,`lighter`,t=>{t.fillStyle=`#0f0`;for(let n of e.paddies){let[e,r,i,a]=n;for(let o=-a-1;o<a+1;o+=.25){let a=null;for(let s=-i-1;s<=i+1.01;s+=.25){let c=s<=i+1&&im(e+s,r+o,n)<0;c&&a===null&&(a=s),!c&&a!==null&&(t.fillRect(e+a,r+o,s-a,.3),a=null)}}}});let s=r(3),c=(e,t)=>{let n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`),i=r.createRadialGradient(32,32,0,32,32,32);return i.addColorStop(0,`rgba(${e},${t})`),i.addColorStop(.55,`rgba(${e},${t})`),i.addColorStop(1,`rgba(${e},0)`),r.fillStyle=i,r.fillRect(0,0,64,64),n},l=c(`255,0,0`,.42),u=c(`0,255,0`,.55);return s.lay(0,`lighter`,t=>{t.globalCompositeOperation=`lighter`;let n=(e,n,r,i)=>t.drawImage(e,n-i,r-i,i*2,i*2);for(let t of e.show)/^(pine|oak)/.test(t.k)?(n(l,t.x,t.z,3.4*t.s),n(u,t.x,t.z,1)):/^(rock|bush|stump)/.test(t.k)&&n(u,t.x,t.z,(t.k===`rock2`?2.6:1.1)*t.s)}),s.lay(1.5,`lighter`,t=>{t.fillStyle=`rgb(0,150,0)`;for(let n of e.solids)n.tall&&n.r>.6&&!(e.height(n.x,n.z)>.3)&&i(t,n.x,n.z,n.r+.55);for(let n of e.rests)i(t,n.x,n.z,2)}),s.lay(3,`lighter`,t=>{t.fillStyle=`#00f`;for(let n of e.burn)i(t,n.x,n.z,n.r),i(t,n.x+n.r*.8,n.z+n.r*.5,n.r*.45),i(t,n.x-n.r*.7,n.z+n.r*.7,n.r*.35);for(let n of e.put)/^(rampartB|gatehouseB|turretB)$/.test(n.k)&&i(t,n.x,n.z,2.4)}),{t:o.done(),shade:s.done(),ground:ey(e),box:[-t/2,-n/2,1/t,1/n]}}function ny(e,t=34){let n=[],r=[],i={value:0},a=new tt;e.forEach((e,i)=>{for(let a=0;a<t;a++)n.push(e.x+e.r*.2,e.y??1.2,e.z-.3),r.push((a+i*.37%1)/t,(a*.618+i*.31)%1,e.r/5)}),a.setAttribute(`position`,new nn(n,3)),a.setAttribute(`q`,new nn(r,3));let o=document.createElement(`canvas`);o.width=o.height=64;{let e=o.getContext(`2d`);for(let t=0;t<26;t++){let n=t*2.4,r=Math.sqrt(t/26)*17,i=32+Math.cos(n)*r,a=32+Math.sin(n)*r,o=e.createRadialGradient(i,a,0,i,a,14);o.addColorStop(0,`#ffffff2e`),o.addColorStop(1,`#fff0`),e.fillStyle=o,e.fillRect(0,0,64,64)}}let s=new B({transparent:!0,depthWrite:!1,uniforms:{t:i,map:{value:new rt(o)},uGm:g0},vertexShader:`attribute vec3 q; uniform float H, t, uGm; varying float vA, vU; varying vec2 vR; void main(){ float u = fract(q.x + t*.055), s = q.y*6.283; vU = u; vec3 p = position + vec3(cos(s)*(.5 + u*1.6) + u*u*7., u*15., sin(s)*(.5 + u*1.4) - u*2.5)*vec3(1., .6 + q.z*.5, 1.); vec4 m = viewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*m; float size = (1.5 + u*5.4)*q.z; gl_PointSize = min(420., size*projectionMatrix[1][1]*(H*.5)/-m.z); vA = uGm*smoothstep(0., .10, u)*pow(1. - u, 1.1)*1.0*smoothstep(4.5, 11., -m.z); float r = s + t*(.12 + q.y*.1); vR = vec2(cos(r), sin(r)); }`,fragmentShader:`uniform sampler2D map; varying float vA, vU; varying vec2 vR; void main(){ vec2 p = gl_PointCoord - .5; p = mat2(vR.x, -vR.y, vR.y, vR.x)*p + .5; float a = texture2D(map, p).a*vA; if (a < .004) discard; gl_FragColor = vec4(mix(vec3(.030, .027, .025), vec3(.210, .195, .182), smoothstep(0., .7, vU)), a);
#include <colorspace_fragment>
}`});s.uniforms.H={value:900};let c=new V(a,s);return c.frustumCulled=!1,c.renderOrder=7,c.onBeforeRender=e=>{s.uniforms.H.value=e.domElement.height},c.visible=e.length>0,{o:c,t:i}}var ry=`modulepreload`,iy=function(e,t){return new URL(e,t).href},ay={},oy={},sy=function(e){return e.pathname.endsWith(`.css`)},cy=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ly=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=iy(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=sy(i);return cy(ay,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?oy[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:ry,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete oy[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(oy[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},uy=(e,t,n=1,r=0,i=1,a=.3,o=0)=>(e.onBeforeCompile=s=>{s.uniforms.tri={value:e.userData.map},s.uniforms.triN={value:e.userData.bump},s.vertexShader=s.vertexShader.replace(`#include <common>`,`#include <common>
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
    gBurn = smoothstep(.12, .78, vTn.z*1.05 + (lm - .9)*-.12 + (texture2D(tri, vTu*.21).g - .12)*1.1*vTn.z); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.020, .018, .016)*(.6 + lm*.6), gBurn*.93);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor*(.45 + nTx.z*.75) + gBurn*.2, .12, 1.);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{ vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition), n0 = normal, q1p = cross(q1, n0), q0p = cross(n0, q0); vec2 s0 = dFdx(vTu), s1 = dFdy(vTu); vec3 tT = q1p*s0.x + q0p*s1.x, tB = q1p*s0.y + q0p*s1.y; float dt = max(dot(tT, tT), dot(tB, tB)); if (dt > 0.) { dt = inversesqrt(dt); normal = normalize(n0 + (tT*(nTx.x - .5) + tB*(nTx.y - .5))*dt*${(2*i).toFixed(2)}); } }`)},e.customProgramCacheKey=()=>`skin`+[t,n,r,i,a,o],e),dy={stone:[`granite`,.42,3.4,`#8b8d8f`,.62,1.2,.26],rock:[`granite`,.6,3.3,`#858078`,.75,1.5,.4],rooftile:[`weather`,.55,4.2,`#565c61`,.72,.9,.55],dkwood:[`timber`,.8,1.05,`#c0b4a4`,0,1.1,.3],timber:[`timber`,.8,1.9,`#d6cdbd`,0,1.3,.35],wood:[`timber`,.8,1.8,`#d0b492`,0,1.1,.3],rafter:[`timber`,.8,1.25,`#c49a80`,0,1,.3],char:[`timber`,1,10.3,`#1d1917`,.85,1.8,.4],danred:[`timber`,.8,10.3,`#7f3022`,.5,1,.16,.22],dangreen:[`timber`,.8,10.3,`#3c6b58`,.5,1,.16,.22],danblue:[`timber`,.8,10.3,`#30507a`,.5,1,.16,.18],ochre:[`timber`,.8,10.3,`#b58a3c`,.5,1,.16,.18],lime:[`limewash`,.45,3.7,`#c2baa8`,.85,1.1,.08],paper:[`limewash`,.9,3.7,`#d3c8ac`,.4,.4,.1],clay:[`limewash`,.55,3.7,`#8a725a`,.9,1.6,.12],soot:[`weather`,.6,4.2,`#4a433c`,.8,1.3,.3],thatch:[`thatch`,.55,2.6,`#d2bb90`,0,1.3,.12],straw:[`thatch`,.8,3.2,`#d8c092`,0,1,.35],iron:[`weather`,1.2,4.2,`#46484d`,.7,.7,.2],rope:[`timber`,1,10.3,`#97815a`,.5,1,.2],cloth:[`limewash`,.5,3.7,`#cbbd9c`,.45,.5,.06],banner:[0,0,0,`#2a4a7c`],hole:[0,0,0,`#0c0b0c`],needle:[0,0,0,`#4c6a35`],needled:[0,0,0,`#27391f`],leaf:[0,0,0,`#5c6f38`],leafd:[0,0,0,`#2c3d1c`],grass:[0,0,0,`#7d8a45`]},fy={value:new I(0,-99,0)},py=(e,t=!1)=>{let n=e.onBeforeCompile,r=e.customProgramCacheKey();return e.onBeforeCompile=(r,i)=>{n.call(e,r,i),r.uniforms.uEye=fy,r.uniforms.uSnow=_0,r.uniforms.uGm=g0,r.vertexShader=r.vertexShader.replace(`void main() {`,`varying vec3 vSee, vTop;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
#ifdef USE_INSTANCING
vSee = (modelMatrix * instanceMatrix * vec4(position, 1.)).xyz; vTop = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
#else
vSee = (modelMatrix * vec4(position, 1.)).xyz; vTop = normalize(mat3(modelMatrix) * normal);
#endif`),r.fragmentShader=r.fragmentShader.replace(`void main() {`,`varying vec3 vSee, vTop; uniform vec3 uEye; uniform float uSnow, uGm; float sH(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5); } float sN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(sH(i), sH(i + vec2(1, 0)), f.x), mix(sH(i + vec2(0, 1)), sH(i + vec2(1, 1)), f.x), f.y); }
void main() {
vec3 eA = uEye - cameraPosition, eB = vSee - cameraPosition; float eL = length(eA), eT = dot(eB, eA)/eL, eR = length(eB - eA*(eT/eL)); if (vSee.y > .5 && eT < eL - .7 && eR < ${t?`3.5`:`2.6`}) { float eK = mix(.22, 1., smoothstep(${t?`2.4, 3.5`:`1.7, 2.6`}, eR)); vec2 eP = mod(floor(gl_FragCoord.xy), 4.); float eD = mod(eP.x*5. + eP.y*7. + eP.x*eP.y*3., 16.)/16.; if (eD >= eK) discard; }
`).replace(`#include <color_fragment>`,`#include <color_fragment>
if (uGm > 0.) { float so = sN(vSee.xz*.42 + vSee.y*vec2(.5, .3))*.62 + sN(vSee.xz*1.7 + vSee.y*vec2(.25, -.4))*.38; diffuseColor.rgb *= mix(1., ${t?`.78`:`.42`}, smoothstep(.38, .74, so)*uGm); }
if (uSnow > 0.) { float sk = (sN(vSee.xz*1.6)*.6 + sN(vSee.xz*5.1)*.4 - .5)*.7; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.47, .52, .60), smoothstep(${t?`.45, .95`:`.40, .72`}, vTop.y + sk)*smoothstep(0., 1., uSnow*1.5 - .25 + sk)*${t?`.82`:`.95`}); }`)},e.customProgramCacheKey=()=>`sieve`+t+r,e};function my(){let e=new Uint8Array(1048576),t=Array.from({length:4096},(e,t)=>{let n=Math.sin(t*127.1+(t/64|0)*311.7)*43758.5453;return n-Math.floor(n)}),n=e=>e*e*(3-2*e);for(let r=0;r<512;r++)for(let i=0;i<512;i++){let a=i/512*64,o=r/512*64,s=a|0,c=o|0,l=n(a-s),u=n(o-c),d=(e,n)=>t[(c+n)%64*64+(s+e)%64],f=(r*512+i)*4;e[f]=e[f+1]=e[f+2]=255*((d(0,0)*(1-l)+d(1,0)*l)*(1-u)+(d(0,1)*(1-l)+d(1,1)*l)*u),e[f+3]=255}let r=new sr(e,512,512);return r.wrapS=r.wrapT=fn,r.magFilter=M,r.minFilter=p,r.generateMipmaps=!0,r.needsUpdate=!0,r}async function hy(t,n,r,a=!0){let o=new fe,s=async(e,t,n)=>{let i=await o.loadAsync(`${r}tex/${e}.jpg`);return i.wrapS=i.wrapT=fn,i.repeat.set(t,t),i.anisotropy=8,n&&(i.colorSpace=tr),i},[c,l,u]=await Promise.all([s(`park_dirt`,16,!0),s(`park_dirt_n`,16),s(`withered_grass`,16,!0)]),d={uAsh:{value:await s(`ash`,16,!0)},uTm:{value:0},uSky:{value:new z},gmap:{value:u},uC:{value:new T},uG:{value:0},uL:{value:0},uM:{value:null},uB:{value:new T},uSnow:_0,uW:{value:0},uGr:ev,uS:{value:null},uEye:fy,uNz:{value:my()}};t.background=new z(`#1b2233`),t.fog=new tn(`#1b2233`,26,52);let f=new e(new at(80,80).rotateX(-Math.PI/2),new pn({map:c,normalMap:l,roughness:.95,color:`#ffffff`}));{let e=f.material;e.onBeforeCompile=e=>{Object.assign(e.uniforms,d),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; uniform sampler2D gmap, uAsh; uniform vec4 uC; uniform float uG, uL, uSnow, uW, uTm; uniform vec3 uSky; uniform vec3 uGr; uniform sampler2D uM, uS; uniform vec4 uB; uniform vec3 uEye; float gW = 0., gP = 0.; uniform sampler2D uNz; float ns(vec2 p){ return texture2D(uNz, p*.015625).r; }`).replace(`#include <map_fragment>`,`#include <map_fragment>
float q = ns(vW.xz*.22)*.6 + ns(vW.xz*.7)*.3 + ns(vW.xz*2.3)*.1; diffuseColor.rgb = pow(diffuseColor.rgb, vec3(.86)) * mix(vec3(.80, .78, .74), vec3(1.32, 1.26, 1.16), q); if (uG > 0.) { float e = (ns(vW.xz*.9)*.6 + ns(vW.xz*2.7)*.4 - .5)*2.2, bare = min(abs(vW.x - sin(vW.z*.16)*3.) - 1.7, min(distance(vW.xz, uC.xy) - 4., distance(vW.xz, uC.zw) - 4.)); bare = min(bare, max(-vW.z - 1000., vW.z + 17.)); float k = smoothstep(-.5, .8, bare + e); vec3 g = texture2D(gmap, vMapUv*1.3).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, g*uGr*mix(.65, 1.3, q), k*uG); } if (uL > 0.) {
  // hills between the eye and the hero are cut through
  { vec3 eA = uEye - cameraPosition, eB = vW - cameraPosition; float eL = length(eA), eT = dot(eB, eA)/eL, eR = length(eB - eA*(eT/eL)); if (vW.y > .45 && eT < eL - .7 && eR < 2.8) { vec2 eP = mod(floor(gl_FragCoord.xy), 4.); if (mod(eP.x*5. + eP.y*7. + eP.x*eP.y*3., 16.)/16. >= mix(.2, 1., smoothstep(1.8, 2.8, eR))) discard; } }
  vec2 mu = (vW.xz - uB.xy)*uB.zw; vec3 mk = texture2D(uM, mu).rgb, sh = texture2D(uS, mu).rgb; float e = ns(vW.xz*.9)*.6 + ns(vW.xz*2.7)*.4 - .5, fine = ns(vW.xz*6.)*.6 + ns(vW.xz*13.)*.4;
  float k = smoothstep(.40, .64, 1. - mk.r + e*.62), bk = smoothstep(.30, .80, mk.b + e*.4), pd = smoothstep(.38, .55, mk.g); vec3 up = inverseTransformDirection(normalize(vNormal), viewMatrix); float steep = smoothstep(.76, .50, abs(up.y) + e*.16);
  vec3 dirt = diffuseColor.rgb*vec3(.60, .63, .66), gt = texture2D(gmap, vMapUv*1.3).rgb; float lm = dot(gt, vec3(.3, .6, .1)); float big = ns(vW.xz*.045 + 4.), mid = ns(vW.xz*.17);
  vec3 grass = mix(gt, vec3(lm)*1.35, .82)*uGr*mix(vec3(.78, .90, .70), vec3(1.12, .96, .66), smoothstep(.3, .75, big))*mix(.55, 1.12, mid*.6 + q*.4);
  vec3 path = dirt*mix(.80, 1.10, smoothstep(.55, .95, mk.r + e*.25))*mix(.88, 1.08, fine); vec3 c = mix(path, grass, k);
  { float pu = ns(vW.xz*.27 + 21.)*.7 + ns(vW.xz*1.1 + 3.)*.3 + e*.10; float rim_ = smoothstep(.655, .72, pu)*(1. - k)*(1. - steep); gP = (1. - smoothstep(.04, .25, sh.g))*smoothstep(.705, .735, pu)*(1. - k)*(1. - steep)*(1. - smoothstep(.05, .2, vW.y))*(1. - uSnow); c *= 1. - rim_*.45; { float cl = smoothstep(.35, .70, ns(vW.xz*.55 + vec2(uTm*.02, 0.) + (ns(vW.xz*3.1 + uTm*.35) - .5)*.5)*.65 + ns(vW.xz*1.9 + uTm*.05)*.35); c = mix(c, mix(dirt*.42, uSky, .10 + cl*.40), gP*.92); } }
  float bare = smoothstep(.62, .80, ns(vW.xz*.33 + 11.) + e*.3)*k*.55; c = mix(c, dirt*.86, bare);
  vec3 litter = mix(vec3(.105, .078, .042), vec3(.070, .082, .034), smoothstep(.35, .7, mid + e*.5))*mix(.65, 1.45, fine); c = mix(c, litter, min(.86, sh.r*1.05)*smoothstep(-.35, .3, e + sh.r*.5));
  float slope = smoothstep(.96, .80, abs(up.y)); c = mix(c, litter*1.25, slope*.55*(1. - sh.r)); vec3 rt = texture2D(map, vec2(vW.x + vW.z*.6, vW.y*1.5)*.23).rgb; vec3 rock = mix(vec3(dot(rt, vec3(.33))), rt, .35)*vec3(1.0, .98, .92)*mix(.45, 1.15, ns(vec2(vW.x + vW.z, vW.y*3.)*1.1)); rock = mix(rock, grass*.75, smoothstep(.45, .7, ns(vW.xz*.8 + 3.))*.7); c = mix(c, rock, steep*.85);
  c = mix(c, mix(vec3(.13, .105, .072), vec3(.24, .21, .16), smoothstep(.45, .8, fine))*mix(.75, 1.1, q), bk);
  float dyke = smoothstep(.10, .34, mk.g)*(1. - pd); c = mix(c, grass*.80, dyke*.8); vec3 pool = mix(vec3(.050, .055, .030), vec3(.085, .105, .080), smoothstep(.35, .8, ns(vW.xz*.5 + 7.))); c = mix(c, pool, pd); gW = max(pd, gP);
  { float b = smoothstep(.18, .62, sh.b + e*.42*step(.02, sh.b)); vec3 ash = texture2D(uAsh, vW.xz*.31).rgb*vec3(.62, .66, .70); c = mix(c, ash*mix(.55, 1.15, fine), b*.92*(1. - pd)); }
  c *= 1. - sh.g*.52; diffuseColor.rgb = c;
  if (uSnow > 0.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.37, .42, .49)*(.78 + q*.36)*(1. - sh.g*.3), smoothstep(.0, .5, uSnow*1.1 - .78 + e*.95 + k*.62)*(1. - bk*.4)*(1. - steep*.7)); } else if (uSnow > 0.) { float sd = ns(vW.xz*.35)*.55 + ns(vW.xz*1.9)*.45; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.37, .42, .49)*(.78 + q*.36), smoothstep(.30, .62, uSnow*.62 + sd*.45 - .22)); } if (uW > 0. && uL < .5) { float a = ns(vW.xz*.21 + 9.)*.62 + ns(vW.xz*.8 + 2.)*.38, f2 = ns(vW.xz*6.)*.6 + ns(vW.xz*13.)*.4, big = ns(vW.xz*.09 + 3.); vec3 c = diffuseColor.rgb*mix(1., mix(.42, .74, big), uW); c *= mix(vec3(1.), vec3(.95, .97, 1.02), uW); vec3 ash = texture2D(uAsh, vW.xz*.31).rgb*vec3(.62, .66, .70); c = mix(c, ash*mix(.55, 1.15, f2), smoothstep(.44, .86, a + (f2 - .5)*.30)*.88*uW); { float e = (ns(vW.xz*.9)*.6 + ns(vW.xz*2.7)*.4 - .5), pu = ns(vW.xz*.27 + 21.)*.7 + ns(vW.xz*1.1 + 3.)*.3 + e*.10; gP = smoothstep(.735, .765, pu)*(1. - uSnow)*smoothstep(.3, .9, uW); c *= 1. - smoothstep(.68, .755, pu)*.4*uW; float cl = smoothstep(.35, .70, ns(vW.xz*.55 + vec2(uTm*.02, 0.) + (ns(vW.xz*3.1 + uTm*.35) - .5)*.5)*.65 + ns(vW.xz*1.9 + uTm*.05)*.35); c = mix(c, mix(diffuseColor.rgb*.25, uSky, .10 + cl*.40), gP*.92); gW = gP; } diffuseColor.rgb = c; }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .10, gW);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
if (gW > 0.) normal = normalize(mix(normal, normalize(vNormal), gW));`)}}let p=f.geometry;f.receiveShadow=!0,t.add(f);let m=new A(`#ffe2b8`,2.6);m.castShadow=!0,m.shadow.mapSize.set(2048,2048),Object.assign(m.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:2,far:45}),m.shadow.bias=-5e-4,m.shadow.intensity=.8,m.shadow.normalBias=.03,t.add(m,m.target);let h=new S(`#a9bde0`,`#6a5338`,1.25);t.add(h);let[g,_]=K.yard.size,v=new i(new rr(.09,.12,2.1,7),new pn({color:`#5a3d28`,roughness:.9}),400),y=new O,b=0,x=(e,t)=>{y.makeRotationY(b),y.setPosition(e,.95+b*7%5*.04,t),v.setMatrixAt(b++,y)};for(let e=-g-.3;e<=g+.3;e+=.34)x(e,-_-.4),Math.abs(e)>99&&x(e,_+.4);for(let e=-_;e<=_;e+=.34)x(-g-.4,e),x(g+.4,e);v.count=b,v.castShadow=v.receiveShadow=!0;let C=e=>{d.uG.value=+!!e,e&&d.uC.value.set(e[0].x,e[0].z,e[1].x,e[1].z)},w=e=>{d.uL.value=+!!e;let t=e?3:1;f.geometry=e?e.ground:p;{let t=e?19:15;Object.assign(m.shadow.camera,{left:-t,right:t,top:t,bottom:-t}),m.shadow.camera.updateProjectionMatrix()}c.repeat.set(16*t,16*t),l.repeat.set(16*t,16*t),e&&(d.uM.value=e.t,d.uS.value=e.shade,d.uB.value.set(...e.box))};if(!a)return{sun:m,sky:h,field:C,wide:w,ripple:l,wreck:e=>d.uW.value=e,tick:(e,t)=>{d.uTm.value=e,d.uSky.value.copy(t).lerp(new z().setScalar(t.r*.3+t.g*.6+t.b*.1),.65)},update(){}};t.add(v);let E=[[-1,-1],[1,-1]].map(([e,n])=>{let r=new ut(`#ff9040`,30,13,1.7);return r.position.set(e*(g-1),2,n*(_-1)),t.add(r),r}),D=0;return{sun:m,sky:h,update(e){D+=e,E.forEach((e,t)=>e.intensity=30+Math.sin(D*11+t*2)*4+Math.sin(D*23+t)*3)}}}var gy=e=>document.querySelector(e),_y=new I,e2=class{constructor(){this.nums=[],this.begin(G.maxArrows)}begin(e){gy(`#arrows`).replaceChildren(...Array.from({length:e},()=>document.createElement(`i`))),this.pips=[...gy(`#arrows`).children],this.old={}}set(e,t,n){this.old[e]!==t&&(this.old[e]=t,n(t))}say(e,t=``){let n=gy(`#msg`);if(n.textContent=e,t){let e=document.createElement(`small`);e.textContent=t,n.append(e)}n.style.opacity=1,clearTimeout(this.tm),this.tm=setTimeout(()=>n.style.opacity=0,2300)}place(e){let t=gy(`#place`);t.textContent=e,t.style.opacity=1,clearTimeout(this.pm),this.pm=setTimeout(()=>t.style.opacity=0,2600)}sky(e){this.set(`sky`,e,()=>gy(`#sky`).textContent=e)}lesson(e){let t=e?e.text+(e.n||``)+!!e.done:``;this.set(`ls`,t,()=>{let t=gy(`#lesson`);t.hidden=!e,e&&(t.classList.toggle(`done`,!!e.done),t.innerHTML=`${e.n?`<b>${e.n}</b>`:``}<span>${e.text}</span>${e.skip?`<small>안내 건너뛰기 <kbd>Enter</kbd></small>`:``}`)})}hurt(e){let t=gy(`#flash`);t.style.transition=`none`,t.style.opacity=e?.25:.75,requestAnimationFrame(()=>{t.style.transition=`opacity .45s`,t.style.opacity=0})}number(e,t){let n=document.createElement(`div`);n.className=`num`+(e.heavy?` h`:``)+(e.me?` me`:``),n.textContent=e.dmg,gy(`#hud`).append(n),this.nums.push({d:n,x:e.x,y:2.1+(e.y||0),z:e.z,t:0,j:Math.random()*40-20}),this.cam=t,this.nums.length>40&&this.nums.shift().d.remove()}word(e,t,n){let r=document.createElement(`div`);r.className=`num word`,r.textContent=e,gy(`#hud`).append(r),this.nums.push({d:r,x:t.x,y:2.7,z:t.z,t:0,j:0}),this.cam=n}update(e,t){this.set(`cb`,e.p.chain,e=>{let t=gy(`#combo`);t.classList.toggle(`on`,e>2),e>2&&(t.firstChild.textContent=e,t.classList.remove(`pop`),t.offsetWidth,t.classList.add(`pop`),t.dataset.k=e>=40?3:e>=20?2:1)});let n=e.p;this.set(`hp`,n.hp,t=>{let n=`scaleX(${t/e.maxHp})`;gy(`.hp i`).style.transform=n,gy(`.hp b`).style.transform=n}),this.set(`sp`,Math.round(n.spirit),e=>{gy(`.sp i`).style.transform=`scaleX(${e/100})`,gy(`.sp`).classList.toggle(`full`,e>=100),gy(`#callkey`).classList.toggle(`on`,e>=100)}),this.set(`ar`,n.arrows,e=>this.pips.forEach((t,n)=>t.classList.toggle(`x`,n>=e)));let r=e.allies.find(e=>e.d.skill);this.set(`al`,r?Math.ceil(r.cool):-1,e=>{gy(`#skillkey`).hidden=e<0,r&&(gy(`#skillkey span`).textContent=`${r.d.name} 내려치기${e>0?` ${e}초`:``}`),gy(`#skillkey`).style.opacity=e>0?.5:1});let i=e.alive().length+e.queue.length,a=e.camps?.filter(t=>!e.land||t.must),o=a?.filter(e=>e.taken).length,s=e.stage.mission===`rescue`,c={camps:s?`붙잡힌 의병을 풀어 주세요 · ${o} / ${e.camps?.length}`:`적 진지에서 화약통을 빼앗으세요 · ${o} / ${a?.length}`,plant:s?`의병과 함께 성문을 미세요`:`성문 앞에 화약을 놓으세요`,fuse:`성문에서 물러서세요`,enter:`부서진 성문으로 들어가세요`};this.set(`wv`,e.goal?e.goal+o:e.wave+`/`+i,()=>gy(`#wave`).textContent=e.goal?c[e.goal]:e.wave>=0&&!e.over?`공세 ${e.wave+1} / ${e.stage.waves.length} · 남은 적 ${i}`:``);let l=e.enemies.find(e=>e.d.boss&&e.state!==`dead`);this.set(`bs`,l?l.hp:-1,e=>{if(gy(`#boss`).hidden=e<0,l){gy(`#boss span`).textContent=l.d.name;let t=`scaleX(${Math.max(0,e/l.maxHp)})`;gy(`#boss i`).style.transform=t,gy(`#boss b`).style.transform=t}}),this.nums=this.nums.filter(e=>(e.t+=t,e.t>.8?(e.d.remove(),!1):(_y.set(e.x,e.y+e.t*1.1,e.z).project(this.cam),e.d.style.transform=`translate(${(_y.x*.5+.5)*innerWidth+e.j}px,${(-_y.y*.5+.5)*innerHeight}px) translate(-50%,-50%) scale(${1+Math.max(0,.15-e.t)*5})`,e.d.style.opacity=Math.min(1,(.8-e.t)*3),!0)))}},t2=[[`jeolla`],[`chungcheong`],[`gyeongsang-west`],[`gyeonggi`,`gangwon`,`hwanghae`,`pyeongan`,`hamgyeong`],[`gyeongsang-east`]],n2={sword:{name:`환도`,max:5,text:e=>`베기 피해 +${e*12}%`},bow:{name:`활`,max:5,text:e=>`활 피해 +${e*14}%, 화살 +${e*2}`},call:{name:`호령`,max:5,text:e=>`호령 피해 +${e*20}%, 기세 +${e*8}%`},body:{name:`체력`,max:5,text:e=>`체력 +${e*15}`}},r2={jeolla:`의병 부대와 군량`,chungcheong:`승병`,"gyeongsang-west":`당파와 편곤`,gyeonggi:`화차`,gangwon:`산포수`,hwanghae:`화살비 호령`,pyeongan:`대형 화포`,hamgyeong:`기마대`,"gyeongsang-east":`비격진천뢰`},i2=`last-stand-save`,a2=1,o2=class{constructor(e,t=globalThis.localStorage){this.map=e,this.store=t,this.by=Object.fromEntries(e.castles.map(e=>[e.id,e])),this.reset(),this.load()}region(e){return e.region_id||e.region}castles(e){return this.map.castles.filter(t=>this.region(t)===e)}reset(){this.s={v:a2,freed:[],points:0,skills:{sword:0,bow:0,call:0,body:0},best:{},raid:null,found:[],clock:17}}isFree(e){return this.s.freed.includes(e)}regionFree(e){return this.castles(e).every(e=>this.isFree(e.id))}tier(e){return t2.findIndex(t=>t.includes(e))}isOpen(e){if(this.isFree(e))return!0;let t=this.by[e],n=this.region(t),r=this.tier(n);if(!t2.slice(0,r).flat().every(e=>this.regionFree(e)))return!1;if(e===this.map.castles[0].id)return!0;let i=this.castles(n).findIndex(t=>t.id===e);return r===3||i===0||t.links.some(e=>this.isFree(e)&&this.region(this.by[e])===n)}strike(e){let t=this.s.freed.length;if(t<2||t%2||t>=this.map.castles.length)return null;let n=this.s.freed.filter(t=>t!==e);return n[(t/2-1)%n.length]}defend(){return this.s.raid?(this.s.raid=null,this.s.points++,this.save(),1):0}strength(e){return 1+this.s.freed.filter(t=>t!==e).length*.07}win(e,t={}){let n=!this.isFree(e),r=this.region(this.by[e]),i=this.regionFree(r);this.s.clock=m0(this.s.clock),n&&(this.s.freed.push(e),this.s.points+=2,this.s.raid=this.strike(e)),t.time&&(!this.s.best[e]||t.time<this.s.best[e])&&(this.s.best[e]=Math.round(t.time));let a=!i&&this.regionFree(r)?r:null;return a&&(this.s.points+=1),this.save(),{first:n,region:a,reward:a?r2[a]:null,points:n?2+ +!!a:0,done:this.s.freed.length===this.map.castles.length}}find(e,t){return!t||this.s.found.includes(e)?0:(this.s.found.push(e),this.s.points+=t,this.save(),t)}learn(e){let t=this.s;return!n2[e]||t.points<1||t.skills[e]>=n2[e].max?!1:(t.points--,t.skills[e]++,this.save(),!0)}cut(e){return!!this.s.raid&&this.s.raid!==e}mods(e){let t=this.s.skills;return{melee:1+t.sword*.12,bow:1+t.bow*.14,arrows:t.bow*2-(e&&this.cut(e)?6:0),call:1+t.call*.2,spirit:1+t.call*.08,hp:t.body*15,foe:e?this.strength(e):1}}save(){try{this.store?.setItem(i2,JSON.stringify(this.s))}catch{}}load(){try{let e=JSON.parse(this.store?.getItem(i2)||`null`);if(!e||e.v!==a2||!Array.isArray(e.freed))return;this.s={...this.s,points:Math.max(0,e.points|0),best:e.best||{},clock:Number.isFinite(e.clock)?Math.max(17,e.clock):17,found:Array.isArray(e.found)?[...new Set(e.found.filter(e=>typeof e==`string`))]:[],raid:e.freed.includes(e.raid)&&this.by[e.raid]?e.raid:null,freed:[...new Set(e.freed.filter(e=>this.by[e]))],skills:Object.fromEntries(Object.keys(n2).map(t=>[t,Math.min(n2[t].max,Math.max(0,e.skills?.[t]|0))]))}}catch{}}},s2={jeolla:`#c98a4b`,chungcheong:`#d2a94a`,"gyeongsang-west":`#8f9f52`,gyeonggi:`#a983a8`,gangwon:`#5f9a94`,hwanghae:`#c46f5c`,pyeongan:`#6f9163`,hamgyeong:`#6c84b4`,"gyeongsang-east":`#c4705f`},c2=`http://www.w3.org/2000/svg`,l2=(e,t={},n)=>{let r=document.createElementNS(c2,e);for(let e in t)r.setAttribute(e,t[e]);return n?.append(r),r},u2=e=>document.querySelector(e),d2=class{constructor(e,t){this.c=e,this.go=t;let n=e.map,r=e=>`${(e[0]??e.x)*100},${-(e[1]??e.y)*100}`,i=e=>`M`+e.map(r).join(`L`)+`Z`,a=n.regions.flatMap(e=>e.polygons).flatMap(e=>Array.isArray(e[0][0])?e[0]:e),o=a.map(e=>e[0]*100),s=a.map(e=>-e[1]*100),c=Math.min(...o)-40,l=Math.min(...s)-25,u=this.svg=l2(`svg`,{viewBox:`${c} ${l} ${Math.max(...o)-c+40} ${Math.max(...s)-l+45}`,role:`group`,"aria-label":`팔도 지도`}),d=l2(`g`,{class:`land`},u);this.reg={};for(let e of n.outline){let t=e.points||e.polygon||e.coordinates||e;l2(`path`,{d:(Array.isArray(t[0]?.[0])?t:[t]).map(i).join(``),class:`isle`},d)}for(let e of n.regions){let t=l2(`g`,{class:`region`},d);t.style.setProperty(`--c`,s2[e.id]);for(let n of e.polygons)l2(`path`,{d:(Array.isArray(n[0][0])?n:[n]).map(i).join(``)},t);this.reg[e.id]=t}for(let e of n.rivers||[]){let t=e.points||e.line||e.lines||e.coordinates||e.polylines;if(t)for(let e of Array.isArray(t[0][0])?t:[t])l2(`path`,{d:`M`+e.map(r).join(`L`),class:`river`},u)}let f=new Set;for(let t of n.castles)for(let n of t.links){let r=[t.id,n].sort().join();if(f.has(r))continue;f.add(r);let i=e.by[n];l2(`line`,{x1:t.x*100,y1:-t.y*100,x2:i.x*100,y2:-i.y*100,class:`road`},u)}for(let e of n.regions){let t=e.label,n=l2(`text`,{x:(t.x??t[0])*100,y:-(t.y??t[1])*100,class:`rname`},u);n.textContent=e.name}this.mark={};let p=new Set([`doksan`,`haengju`,`yeonan`,`last-fortress`,`geumsan`,`cheongju`,`pyeongyang`]);for(let e of n.castles){let t=l2(`g`,{class:`castle`,transform:`translate(${e.x*100} ${-e.y*100}) scale(1.75)`,tabindex:0,role:`button`},u);l2(`circle`,{r:11,class:`halo`},t),l2(`path`,{d:`M-6 5V-1H-4V-4H-1.5V-1H1.5V-4H4V-1H6V5Z`,class:`fort`},t);let n=l2(`g`,{class:`flag`},t);l2(`path`,{d:`M0 -4V-15`,class:`pole`},n),l2(`path`,{d:`M0 -15L9 -12L0 -9Z`},n);let r=p.has(e.id),i=l2(`text`,{x:r?-10:10,y:e.id===`hanseong`?-4:4,"text-anchor":r?`end`:`start`},t);i.textContent=e.name,t.onclick=()=>this.pick(e.id),t.onkeydown=t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),this.pick(e.id))},this.mark[e.id]=t}u2(`#mapbox`).append(u)}home(e){if(u2(`#base`).hidden=!e,e){let e=this.c.regionFree(`jeolla`);u2(`#base`).style.backgroundImage=`linear-gradient(#0d0b0a55, #0d0b0a22 40%, #0d0b0add), url(./tex/base-${e?`free`:`ruin`}.jpg)`,u2(`#bnote`).textContent=e?`전라도를 되찾았다. 마을에 사람들이 돌아온다`:`불탄 마을. 전라도를 되찾으면 사람들이 돌아온다`,this.base(),u2(`#tomap`).focus()}}show(e){u2(`#map`).hidden=!1,this.home(!1),this.draw(e);let t=this.c.by[this.c.s.raid]||this.c.map.castles.find(e=>this.c.isOpen(e.id)&&!this.c.isFree(e.id));this.pick(t?.id||this.c.map.castles[0].id)}draw(e){for(let e of this.c.map.regions){let t=this.c.castles(e.id),n=t.filter(e=>this.c.isFree(e.id)).length;this.reg[e.id].style.setProperty(`--k`,n/t.length)}for(let t of this.c.map.castles){let n=this.mark[t.id],r=this.c.isFree(t.id),i=this.c.isOpen(t.id);n.setAttribute(`class`,`castle ${r?`free`:i?`open`:`shut`}${e===t.id?` fresh`:``}${this.c.s.raid===t.id?` raid`:``}`),n.setAttribute(`aria-label`,`${t.name}, ${this.c.s.raid===t.id?`반격을 받는 중`:r?`되찾음`:i?`갈 수 있음`:`아직 갈 수 없음`}`)}u2(`#count`).textContent=`되찾은 성 ${this.c.s.freed.length} / ${this.c.map.castles.length}`;let t=this.c.by[this.c.s.raid];u2(`#alert`).textContent=t?`${t.name}에 적이 반격해 왔습니다. 두고 다른 성을 치면 화살이 6발 줄어듭니다`:``,this.base()}pick(e){this.sel=e;let t=this.c.by[e],n=this.c.isFree(e),r=this.c.isOpen(e),i=this.c.s.raid===e,a=K[i?e+`-raid`:e],o=this.c.map.regions.find(e=>e.id===this.c.region(t));for(let t in this.mark)this.mark[t].classList.toggle(`sel`,t===e);u2(`#cname`).textContent=t.name,u2(`#cregion`).textContent=`${o.name} · ${i?`반격을 받는 중`:n?`되찾은 성`:r?`적이 차지한 성`:`길이 막혀 있음`}`,u2(`.boss`).hidden=i,u2(`#cboss`).textContent=t.boss_name||t.boss,u2(`#cnote`).textContent=a?.note||``;let s=this.c.s.best[e];u2(`#cbest`).textContent=s?`가장 빠른 기록 ${Math.floor(s/60)}분 ${s%60}초`:``,u2(`#creward`).textContent=i?`막아 내면 거점 점수 +1`:`지역 해방 보상: ${r2[o.id]}`;let c=u2(`#go`);c.disabled=!r||!a,c.textContent=r?a?i?`막으러 가기`:n?`다시 싸우기`:`출진`:`아직 만드는 중입니다`:`앞의 성을 먼저 되찾으세요`,c.onclick=()=>{u2(`#map`).hidden=!0,this.go(e,i)}}base(){let e=this.c.s;u2(`#pts`).textContent=`남은 점수 ${e.points}`,u2(`#tobase`).textContent=e.points?`거점으로 · 쓸 점수 ${e.points}`:`거점으로`,u2(`#skills`).replaceChildren(...Object.entries(n2).map(([t,n])=>{let r=e.skills[t],i=document.createElement(`button`),a=document.createElement(`span`),o=document.createElement(`small`);return a.textContent=`${n.name} ${r} / ${n.max}`,o.textContent=r?n.text(r):`다음: ${n.text(1)}`,i.append(a,o),i.disabled=!e.points||r>=n.max,i.onclick=()=>{this.c.learn(t)&&this.base()},i}))}},f2=`varying vec2 vUv; void main(){ vUv = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;B.prototype.onBeforeCompile=function(e){if(this.userData.raw||e.fragmentShader.includes(`colorspace_fragment`))return;let t=e.fragmentShader.lastIndexOf(`}`);e.fragmentShader=e.fragmentShader.slice(0,t)+`
gl_FragColor.rgb = pow(max(gl_FragColor.rgb, 0.), vec3(2.2));
}`};var p2=(e,t)=>{let n=new B({uniforms:e,vertexShader:f2,fragmentShader:t,depthTest:!1,depthWrite:!1,toneMapped:!1});return n.userData.raw=!0,n},m2=(e=_)=>new ne(4,4,{type:e,depthBuffer:!1,generateMipmaps:!1}),h2=5,g2=class{constructor(t,n){this.r=t,this.scene=n,this.low=!1,this.w=0,this.t=0,this.on={ao:!0,bloom:!0},this.quad=new e(new tt().setAttribute(`position`,new nn([-1,-1,0,3,-1,0,-1,3,0],3))),this.quad.frustumCulled=!1,this.stage=new lt().add(this.quad),this.eye=new er,this.shade=m2(oe),this.soft=m2(oe),this.glow=Array.from({length:h2},()=>m2()),this.near=new O,this.world=new O;let i=()=>({value:new r});this.mShade=p2({d:{value:null},inv:{value:this.near},px:i(),R:{value:.75},S:{value:1}},`varying vec2 vUv; uniform sampler2D d; uniform mat4 inv; uniform vec2 px; uniform float R, S;
      vec3 at(vec2 u){ vec4 p = inv*vec4(u*2. - 1., texture2D(d, u).r*2. - 1., 1.); return p.xyz/p.w; }
      void main(){ float z = texture2D(d, vUv).r; if (z >= .99999) { gl_FragColor = vec4(1.); return; } vec3 p = at(vUv), a = at(vUv + vec2(px.x*1.5, 0.)) - p, b = p - at(vUv - vec2(px.x*1.5, 0.)), c = at(vUv + vec2(0., px.y*1.5)) - p, e = p - at(vUv - vec2(0., px.y*1.5)); vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(e.z) ? c : e));
      float r = min(S*R/-p.z, .12), sum = 0., t0 = 6.283*fract(52.9829189*fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); vec2 asp = vec2(px.x/px.y, 1.);
      for (int i = 0; i < 12; i++) { float k = (float(i) + .5)/12., t = t0 + float(i)*2.39996; vec3 v = at(vUv + vec2(cos(t), sin(t))*asp*r*sqrt(k)*k) - p; float l = dot(v, v); sum += max(0., dot(v, n) - .045 + p.z*.0008)/(l + .02)*max(0., 1. - l/(R*R))*sqrt(l + .02); }
      float ao = clamp(1. - sum/12.*2.6, 0., 1.); gl_FragColor = vec4(ao, fract(-p.z*.0078125*255.), floor(-p.z*.0078125*255.)/255., 1.); }`),this.mSoft=p2({m:{value:this.shade.texture},px:i()},`varying vec2 vUv; uniform sampler2D m; uniform vec2 px; float dz(vec4 c){ return (c.b*255. + c.g)*.5; } void main(){ vec4 c = texture2D(m, vUv); float z = dz(c), s = 0., w = 0.; for (int i = -2; i < 3; i++) for (int j = -2; j < 3; j++) { vec4 q = texture2D(m, vUv + vec2(i, j)*px); float k = exp(-abs(dz(q) - z)*3.)*(1. - .12*length(vec2(i, j))); s += q.r*k; w += k; } gl_FragColor = vec4(s/w, c.g, c.b, 1.); }`),this.mBright=p2({m:{value:null},px:i()},`varying vec2 vUv; uniform sampler2D m; uniform vec2 px; vec3 q(vec2 o){ vec3 c = min(texture2D(m, vUv + o*px).rgb, vec3(24.)); float l = max(c.r, max(c.g, c.b)); return c*max(0., l - 1.05)/max(l, .001)/(1. + l*.12); } void main(){ gl_FragColor = vec4((q(vec2(-1, -1)) + q(vec2(1, -1)) + q(vec2(-1, 1)) + q(vec2(1, 1)))*.25, 1.); }`),this.mDown=p2({m:{value:null},px:i()},`varying vec2 vUv; uniform sampler2D m; uniform vec2 px; void main(){ vec3 c = texture2D(m, vUv).rgb*4.; c += texture2D(m, vUv - px).rgb + texture2D(m, vUv + px).rgb + texture2D(m, vUv + vec2(px.x, -px.y)).rgb + texture2D(m, vUv + vec2(-px.x, px.y)).rgb; gl_FragColor = vec4(c/8., 1.); }`),this.mUp=p2({m:{value:null},px:i(),k:{value:1}},`varying vec2 vUv; uniform sampler2D m; uniform vec2 px; uniform float k; void main(){ vec3 c = vec3(0.); c += texture2D(m, vUv + vec2(-2., 0.)*px).rgb + texture2D(m, vUv + vec2(2., 0.)*px).rgb + texture2D(m, vUv + vec2(0., 2.)*px).rgb + texture2D(m, vUv + vec2(0., -2.)*px).rgb; c += 2.*(texture2D(m, vUv + px).rgb + texture2D(m, vUv - px).rgb + texture2D(m, vUv + vec2(px.x, -px.y)).rgb + texture2D(m, vUv + vec2(-px.x, px.y)).rgb); gl_FragColor = vec4(c/12.*k, 1.); }`),this.mUp.blending=5,this.mUp.blendSrc=this.mUp.blendDst=201,this.mOut=p2({m:{value:null},d:{value:null},a:{value:this.soft.texture},g:{value:this.glow[0].texture},px:i(),inv:{value:this.near},wld:{value:this.world},t:{value:0},uA:{value:1},uB:{value:1},uM:{value:0},fogC:{value:new z}},`float h2(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5); } float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
varying vec2 vUv; uniform sampler2D m, d, a, g; uniform vec2 px; uniform mat4 inv, wld; uniform float t, uA, uB, uM; uniform vec3 fogC;
      void main(){ vec3 c = texture2D(m, vUv).rgb; vec3 s = texture2D(m, vUv + vec2(px.x, 0.)).rgb + texture2D(m, vUv - vec2(px.x, 0.)).rgb + texture2D(m, vUv + vec2(0., px.y)).rgb + texture2D(m, vUv - vec2(0., px.y)).rgb; c = max(c + clamp((c - s*.25)*.45, -.12*c - .01, .20*c + .01), 0.);
      float l = max(c.r, max(c.g, c.b)), ao = mix(1., texture2D(a, vUv).r, uA*(1. - smoothstep(1.2, 3., l))); c *= mix(vec3(ao), vec3(1.), (1. - ao)*vec3(.10, .07, .05));
      if (uM > 0.) { float z = texture2D(d, vUv).r; vec4 q = inv*vec4(vUv*2. - 1., z*2. - 1., 1.); vec3 w = (wld*vec4(q.xyz/q.w, 1.)).xyz; float k = n2(w.xz*.11 + vec2(t*.05, t*.02))*.6 + n2(w.xz*.31 + vec2(-t*.07, t*.05))*.4; c = mix(c, fogC*1.25, z < .99999 ? smoothstep(.42, .88, k)*exp(-max(0., w.y)*1.1)*.17*uM : 0.); }
      c += texture2D(g, vUv).rgb*.55*uB; gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb += (h2(gl_FragCoord.xy + fract(t)*61.) - .5)*.016; }`),this.mOut.toneMapped=!0}size(){let e=this.r.getDrawingBufferSize(new r),t=this.low?0:this.r.getPixelRatio()>1.6?2:4;if(e.x===this.w&&e.y===this.h&&t===this.k)return;this.w=e.x,this.h=e.y,this.k=t,this.main?.depthTexture.dispose(),this.main?.dispose(),this.main=new ne(e.x,e.y,{type:_,samples:t,depthTexture:new ar(e.x,e.y)});let n=Math.ceil(e.x/2),i=Math.ceil(e.y/2);this.shade.setSize(n,i),this.soft.setSize(n,i),this.glow.forEach((e,t)=>e.setSize(Math.max(2,n>>t),Math.max(2,i>>t))),this.mShade.uniforms.px.value.set(1/n,1/i),this.mSoft.uniforms.px.value.set(1/n,1/i),this.mBright.uniforms.px.value.set(1/e.x,1/e.y),this.mOut.uniforms.px.value.set(1/e.x,1/e.y)}run(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.stage,this.eye)}async warm(e){this.size(),this.r.setRenderTarget(this.main);let t=this.r.compileAsync(this.scene,e);this.r.setRenderTarget(null),await t}draw(e,t=0,n=0){let r=this.r,i=this.mOut.uniforms;this.size(),this.t+=t;let a=r.autoClear,o=r.shadowMap.autoUpdate;r.shadowMap.needsUpdate,r.setRenderTarget(this.main),r.render(this.scene,e),r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!1,this.near.copy(e.projectionMatrixInverse),this.world.copy(e.matrixWorld);let s=this.on.ao&&!this.low;if(s&&(this.mShade.uniforms.d.value=this.main.depthTexture,this.mShade.uniforms.S.value=e.projectionMatrix.elements[5]*.5,this.run(this.mShade,this.shade),this.run(this.mSoft,this.soft)),this.on.bloom){let e=this.glow;this.mBright.uniforms.m.value=this.main.texture,this.run(this.mBright,e[0]);for(let t=1;t<h2;t++)this.mDown.uniforms.m.value=e[t-1].texture,this.mDown.uniforms.px.value.set(1/e[t-1].width,1/e[t-1].height),this.run(this.mDown,e[t]);r.autoClear=!1;for(let t=4;t>0;t--)this.mUp.uniforms.m.value=e[t].texture,this.mUp.uniforms.px.value.set(.5/e[t].width,.5/e[t].height),this.mUp.uniforms.k.value=.72,this.run(this.mUp,e[t-1]);r.autoClear=a}i.m.value=this.main.texture,i.d.value=this.main.depthTexture,i.t.value=this.t,i.uA.value=+!!s,i.uB.value=+!!this.on.bloom,i.uM.value=this.low?0:n,this.scene.fog&&i.fogC.value.copy(this.scene.fog.color),this.run(this.mOut,null),r.shadowMap.autoUpdate=o}},X=e=>document.querySelector(e),_2=new URLSearchParams(location.search),e4=X(`#c`),t4=new ap({canvas:e4,antialias:!1,powerPreference:`high-performance`});t4.shadowMap.enabled=!0,t4.shadowMap.type=1,U.tonemapping_pars_fragment=U.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 CustomToneMapping( vec3 color ) { vec3 c = ACESFilmicToneMapping(color); float l = dot(c, vec3(.299, .587, .114)); c = mix(vec3(l), c, .94); c += mix(vec3(-.010, .002, .020), vec3(.022, .009, -.020), smoothstep(.05, .75, l)); c = clamp(c, 0., 1.); return mix(c, c*c*(3. - 2.*c), .36); }`),t4.toneMapping=5,t4.toneMappingExposure=1.42;var n4=new lt,r4=new g2(t4,n4),i4=new an(35,1,.5,90),a4=new p1,Z=new e2,o4=new e0,s4=new r0(o4),c4=o4.calm,l4=1,u4=!1;a4.loud(o4.volume/10);function d4(){if(t4.setPixelRatio(l4),t4.setSize(innerWidth,innerHeight,!1),i4.aspect=innerWidth/innerHeight,i4.updateProjectionMatrix(),Q)for(let e of[Q.glow,Q.mist])e.m.uniforms.H.value=innerHeight*l4}var Q,$,f4,p4=new Map,m4=new Map,h4=new Map,g4=!1,_4=1,e3=new I(0,.6,3),t3=new I,n3=new ot,r3=new nr(new I(0,1,0),-.9),i3=new nr(new I(0,1,0),0),a3={x:0,z:0,body:t3},o3=new I,s3=new _h,c3=new ng,l3=new r(0,-.2),u3=new Set,d3={r:!1},f3={roll:!1,call:!1,skill:!1,guard:!1,trick:!1};addEventListener(`keydown`,e=>{if(e.code===`Escape`&&!e.repeat&&(u4||g4))return e.preventDefault(),l6(!u4);!u4&&g4&&(e.code===`Enter`&&$&&!e.repeat&&s4.skip($),(e.code===`Tab`||e.code===`Space`)&&e.preventDefault(),e.repeat||(u3.add(e.code),e.code===`Tab`&&c3.toggle(),e.code===`Space`&&(f3.roll=!0),e.code===`KeyF`&&(f3.guard=!0),e.code===`KeyQ`&&(f3.call=!0),(e.code===`Digit1`||e.code===`KeyE`)&&(f3.skill=!0)))}),addEventListener(`keyup`,e=>u3.delete(e.code)),addEventListener(`blur`,()=>{u3.clear(),s3.reset(),d3.r=!1,g4&&!rb&&!$.over&&l6(!0)}),e4.addEventListener(`pointerdown`,e=>{l3.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),e.button===0&&g4&&!u4&&!rb&&(p3(),s3.press($,a3),s3.to&&n6.click(s3.to)),e.button===2&&(d3.r=!0,f3.trick=!0,s3.held||s3.stop()),e.button===1&&(e.preventDefault(),f3.guard=!0)}),addEventListener(`pointerup`,e=>{e.button===0&&s3.release(),e.button===2&&(d3.r=!1)}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`pointermove`,e=>l3.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2));function p3(){n3.setFromCamera(l3,i4),n3.ray.intersectPlane(r3,t3),n3.ray.intersectPlane(i3,o3)&&(a3.x=o3.x,a3.z=o3.z)}function m3(e){p3();let t=s3.update($,a3,e,u3.has(`ShiftLeft`)||u3.has(`ShiftRight`)),n={...lh(),...t},r=Math.atan2(t3.x-$.p.x,t3.z-$.p.z);t.slash||(n.aim=r),n.bow=d3.r,n.roll=f3.roll,n.call=f3.call,n.skill=f3.skill,n.guard=f3.guard,n.trick=f3.trick,n.bow&&!s3.held&&(n.mx=n.mz=0),n.roll&&(n.mx=Math.sin(r),n.mz=Math.cos(r),s3.held||s3.stop());for(let e in f3)f3[e]=!1;return n}var h3=[],g3=[];function _3(e){if(!g3.length)return;let t=$.p;g3.sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z));for(let t of g3.splice(0,e))$.enemies.includes(t)&&p4.set(t.id,new e1(n4,t))}function e6(e){if(e.type===`swing`&&!e.now){h3.push({t:Math.max(0,e.atk.hit-.075),go:()=>{let t=$.p;t.state===`slash`&&t.atk===e.atk&&e6({...e,x:t.x,z:t.z,dir:t.dir,now:!0})}});return}a4.play(e);let t=c4?.25:1;switch(e.type){case`spawn`:g3.push(e.e);break;case`swing`:if(e.atk.clip===`kick`){Q.kick(e);break}if(e.atk.through){Q.streak(e,e.atk.step+1.6);break}Q.swing({...e,k:1.02}),e.atk.spin&&Q.dust(e.x,e.z,14,1.4),e.atk.heavy&&Q.dust(e.x,e.z,5,.9);break;case`eswing`:if(e.atk.clip===`thrust`&&!e.atk.spin){Q.jab({...e,y:e.e.d.boss?1.08:.9},e.atk.range);break}Q.swing({...e,foe:!0,n:e.atk.clip===`slash2`?1:e.atk.clip===`slash3`?2:0,y:e.e.d.boss?1.25:1,atk:e.atk.clip===`thrust`?{range:e.atk.range,arc:.16}:e.atk}),(e.atk.wave||e.atk.spin)&&(Q.shake=.35*t,Q.dust(e.x,e.z,16,1.8));break;case`hit`:Q.hit(e);{let t=p4.get(e.e.id);t&&(t.f.flash=e.heavy?1:.75,t.jolt(e.dir,e.heavy?1:.55))}Q.shake=Math.max(Q.shake,(e.heavy?.17:.05)*t),Z.number(e,i4);break;case`kill`:Q.kill(e),e.last&&!$.land&&(_4=.28);break;case`drop`:setTimeout(()=>Q.dust(e.x,e.z,8,1.1),540);break;case`block`:Q.block(e);break;case`word`:Z.word(e.text,e,i4);break;case`parry`:Q.parry(e),c4&&(Q.shake=.05);break;case`brink`:Q.brink(e),X(`#slowveil`).style.opacity=c4?.4:1;break;case`leap`:Q.dust(e.x,e.z,10,1.2);break;case`crash`:Q.crash(e);break;case`scuff`:Q.dust(e.x,e.z,1,.7);break;case`boom`:Q.boom(e),c4&&(Q.shake=.12);break;case`roll`:Q.dust(e.x,e.z,9,1);break;case`full`:Q.glow.add(e.x+Math.sin($.p.dir)*.8,1.45,e.z+Math.cos($.p.dir)*.8,0,0,0,new z(3,3.4,4),1,.22,.5,1.3);break;case`aim`:{let t=e.e.d.shoot,n=Q.aimLine(e.e.x,e.e.z,e.e.dir,t.range,t.aim,t.fan);m4.set(e.e.id,n);break}case`aswing`:e.atk.clip===`thrust`?Q.jab({...e,y:.95},e.atk.range,`#e6f0d0`):Q.swing(e);break;case`skill`:Q.dust(e.x,e.z,8,1);break;case`slam`:Q.slam(e),c4&&(Q.shake=.06);break;case`warn`:if(e.e.d.boss){let t=e.atk;m4.set(e.e.id,Q.sector(e.e.x,e.e.z,e.e.dir,t.wave?11:t.rush?t.lunge+t.range:t.range+t.lunge*.8,t.wave?.09:t.rush?.2:Math.min(t.arc,3.2),t.windup))}else p4.get(e.e.id)&&Q.glow.add(e.e.x,1.9,e.e.z,0,.4,0,new z(3,.9,.3),.9,.3,.5,.1);break;case`shot`:Q.shot(e),Q.shake=Math.max(Q.shake,.08*t);break;case`ouch`:Q.sparks(e.x,1.2,e.z,e.dir,8),Q.shake=.3*t,Z.hurt(c4),Z.number({...e,me:!0},i4);break;case`call`:X(`#dark`).style.opacity=c4?.2:.5;break;case`rain`:X(`#dark`).style.opacity=0,Q.rain(e);break;case`volley`:Q.volley(e);break;case`stick`:Q.stick(e.x,e.z,.06,e.dir,1);break;case`crack`:Q.crack(e);break;case`wave`:Z.say(e.boss?`${$.enemies.find(e=>e.d.boss)?.d.name||`적장`}이 나타났다`.replace(`수이`,`수가`):[`첫 번째`,`두 번째`,`세 번째`,`네 번째`][e.n-1]+` 공세`,e.boss?$.enemies.find(e=>e.d.boss)?.d.hint||`큰 기술 뒤의 빈틈을 노리세요`:``);break;case`taken`:ob.parts[`pile`+e.n].visible=!1,Q.taken(e),$.land?e.captive?Z.say(`의병이 합류했다`,`끝까지 함께 싸웁니다`):e.left&&Z.say(`화약통을 빼앗았다`,`진지가 한 곳 더 남았습니다`):K[sb].mission===`rescue`?Z.say(`의병이 합류했다`,e.left?`남은 우리로 가세요`:``):e.left&&Z.say(`화약통을 빼앗았다`,`남은 진지로 가세요`);break;case`ambush`:Z.say(`매복이다`),Q.shake=.12*t;break;case`chest`:{ob.kit.open(e.n),Q.taken(e);let t=a6.find(`${$.stage.land}-${e.n}`,e.point);Z.say(t?`숨은 상자를 찾았다`:`상자를 열었다`,t?`거점 점수 +${t}`:`체력과 화살, 기세가 찼습니다`);break}case`rest`:{let t=ob.fires.find(t=>t.rest===e.n);t&&(t.off=!1),Z.say(e.name,e.first?`모닥불을 피웠다. 체력과 화살이 찼습니다`:`여기서 다시 시작합니다`);break}case`area`:s4.hold||Z.place(e.name);break;case`joined`:r6.push(new __(n4,e.a));break;case`ready`:m4.set(e.e.id,Q.lane(e.e.x,e.e.z,e.e.dir,e.len,e.w,e.t));break;case`charge`:Q.dust(e.x,e.z,14,1.8);break;case`hoof`:Q.hoof(e);break;case`thrown`:Q.thrown(e),c4&&(Q.shake=.1),Z.say(`말에서 떨어졌다`,`지금 몰아치세요`);break;case`mount`:Z.say(`말을 불렀다`);break;case`more`:Q.dust(e.x,e.z,16,1.6);break;case`goal`:K[sb].mission===`rescue`?Z.say(`성문을 밀어 열어라`,`의병과 함께 빛나는 원 안에 서세요`):Z.say(`성문 앞에 화약을 놓아라`,`빛나는 원 안에 잠시 서 있으면 됩니다`);break;case`help`:Z.say(`적이 몰려온다`,`성벽 위의 조총병은 활로 쏠 수 있습니다`);break;case`fuse`:Q.sector(e.x,e.z+.4,0,e.r,3.2,e.t),Z.say(`물러서라`);break;case`gate`:for(let e of[`doorL`,`doorR`,`keg`])ob.parts[e].visible=!1;Q.blast(e),c4&&(Q.shake=.15),e.ram||ob.fires.push({x:-1.5,z:e.z-.6,y:.25},{x:1.4,z:e.z-.9,y:.3}),_4=.4,c6={x:0,z:e.z+5,t:2.1},setTimeout(()=>$.goal===`enter`&&Z.say(`성문이 부서졌다`,`안으로 들어가세요`),1500);break;case`next`:X(`#dark`).style.opacity=1,s6={hp:$.p.hp,spirit:$.p.spirit,kills:$.p.kills,time:$.time+$.before,friends:$.allies.filter(e=>e.kind===`militia`).map(e=>e.kind)},sb=e.to,setTimeout(t6,450);break;case`win`:ob.free?.(),Z.say(i6===`last-fortress`||K[sb].raid?`성을 지켜 냈다`:`성을 되찾았다`),setTimeout(m6,3e3);break;case`lose`:Z.say(`쓰러졌다`),setTimeout(g6,2200)}}async function t6(){let e=sb;try{await ob.dress?.(e)}catch{return p6(`싸움터를 불러오지 못했다`,`연결을 확인하고 다시 눌러 주세요`,``,`다시 불러오기`,t6,!0)}if(e===sb){K[e].land&&t4.compileAsync&&(X(`#dark`).style.opacity=1,e3.set(K[e].startX||0,.6,K[e].start),i4.position.set(e3.x,14,e3.z+15.5),i4.lookAt(e3),await r4.warm(i4),r4.draw(i4)),K[e].next&&ob.load(K[e].next).catch(()=>{}),K[e].before||(s6=null),s3.reset(),h3=[],g3=[],Q.clear(),c6=null;for(let e of p4.values())e.drop();p4.clear();for(let e of h4.values())e.removeFromParent();h4.clear(),m4.clear(),$=new dh(sb,+(_2.get(`seed`)||Date.now()%1e6),o4.mods(a6.mods(a6.by[i6]?i6:null)),s6),s4.begin($,sb===`last-fortress`&&!a6.isFree(sb)&&!rb),Z.begin($.maxArrows),c3.begin($),X(`#hud`).classList.toggle(`land`,!!$.land),X(`#tabkey`).hidden=!$.land,X(`#map`).hidden=X(`#result`).hidden=!0,e3.set($.p.x,.6,$.p.z),r6.forEach(e=>e.drop()),r6=$.allies.map(e=>new __(n4,e)),f4&&f4.drop(),f4=new g_(n4),g4=!0,_4=1,X(`#menu`).hidden=!0,X(`#hud`).hidden=!1,X(`#dark`).style.opacity=0,a4.start(),window.GAME.sim=$,$.land?Z.say(K[e].draft?K[e].name:`${K[K[e].next].name}을 되찾으러 간다`,`길은 여러 갈래입니다. 먼저 화약을 빼앗으세요`):$.goal?Z.say(K[e].mission===`rescue`?`붙잡힌 의병을 구하라`:`화약통을 빼앗아라`,`적이 눈치채기 전에 치면 두 배로 아픕니다`):K[e].before&&Z.say(`${K[e].name} 안마당`,`남은 적과 적장을 쓰러뜨리세요`)}}var n6,r6=[],i6=`last-fortress`,a6,o6,s6=null,c6=null;function l6(e){if(!(e&&(u4||!g4&&X(`#menu`).hidden))){u4=e,X(`#pause`).hidden=!e,X(`#pt`).textContent=g4?`멈춤`:`설정`,X(`#pgo`).textContent=g4?`계속하기`:`닫기`,X(`#pmore`).hidden=!g4,X(`#pmap`).hidden=!a6?.s.freed.length,a4.hush(e&&g4),e?(u6(),X(`#pgo`).focus()):g4||X(`#opt`).focus(),u3.clear(),d3.r=!1,s3.reset();for(let e in f3)f3[e]=!1}}function u6(){let e=(e,t,n)=>X(e).replaceChildren(...Object.entries(t).map(([t,r])=>{let i=document.createElement(`button`);return i.textContent=r.name,i.setAttribute(`aria-pressed`,o4[n]===t),i.onclick=()=>{o4.set(n,t),n===`quality`&&d6(),u6(),[...X(e).children].find(e=>e.getAttribute(`aria-pressed`)===`true`).focus()},i}));e(`#level`,m1,`level`),e(`#quality`,h1,`quality`),X(`#lnote`).textContent=m1[o4.level].note+(g4?`. 다음 싸움부터 바뀝니다`:``),X(`#vol`).value=o4.volume,X(`#calm`).checked=c4}function d6(e=o4.quality===`low`){let t=h1[e?`low`:`high`];l4=Math.min(devicePixelRatio,t.ratio),Q.few=e,r4.low=e,ob.lamps&&(ob.lamps[0].castShadow=!e);let n=ob.sun.shadow;n.mapSize.x!==t.shadow&&(n.mapSize.set(t.shadow,t.shadow),n.map?.dispose(),n.map=null),t4.shadowMap.autoUpdate=!e,d4()}function f6(){g4=!1,X(`#hud`).hidden=!0,X(`#result`).hidden=!0,_4=1}function p6(e,t,n,r,i,a){g4=!1,X(`#hud`).hidden=!0,X(`#rt`).textContent=e,X(`#rs`).textContent=t,X(`#rp`).textContent=n,X(`#rgo`).textContent=r,X(`#rgo`).onclick=i,X(`#rmap`).hidden=!a,X(`#result`).hidden=!1,X(`#rgo`).focus()}function m6(){if($.over!==`win`)return;if(K[sb].raid){let e=a6.defend();return p6(`반격을 막아 냈다`,`쓰러뜨린 적 ${$.p.kills}명`,e?`거점 점수 +${e}`:``,`지도로`,()=>{f6(),o6.show()})}let e=a6.by[i6],t=a6.win(i6,{time:$.time+$.before}),n=t.region&&a6.map.regions.find(e=>e.id===t.region);p6(t.done?`조선을 되찾았다`:i6===`last-fortress`?`${e.name}을 지켜 냈다`:`${e.name}을 되찾았다`,`쓰러뜨린 적 ${$.p.kills}명 · ${Math.floor(($.time+$.before)/60)}분 ${Math.floor(($.time+$.before)%60)}초`,[t.points?`거점 점수 +${t.points}`:``,n?`${n.name} 해방: ${t.reward}`:``].filter(Boolean).join(` · `),...i6===`last-fortress`&&t.first?[`산성 밖으로 나가기`,()=>{i6=`geumsan`,sb=`jeolla`,s6=null,t6()},!0]:[`지도로`,()=>{f6(),o6.show(t.first?i6:null)}])}function h6(){X(`#result`).hidden=!0,X(`#hud`).hidden=!1,s3.reset(),$.revive(),g3=[];for(let e of p4.values())e.drop();p4.clear();for(let e of $.enemies)p4.set(e.id,new e1(n4,e));f4.drop(),f4=new g_(n4),e3.set($.p.x,.6,$.p.z),g4=!0,_4=1}function g6(){if($.over===`lose`){if($.land)return p6(`쓰러졌다`,`쓰러뜨린 적 ${$.p.kills}명 · 빼앗은 진지와 연 상자는 그대로입니다`,``,`${$.rest.name}에서 일어나기`,h6,!0);p6(`쓰러졌다`,`쓰러뜨린 적 ${$.p.kills}명 · ${$.goal?`성 밖`:`${$.wave+1}번째 공세`}`,`구르기 직후 베면 돌진 베기가 나갑니다`,`다시 싸우기`,t6,!0)}}var _6=_2.has(`hour`)||_2.has(`season`)?(_2.get(`season`)||0)*24*2+24+ +(_2.get(`hour`)||10):null,eb=0,tb=1/120,nb=0,rb=null;function ib(t){let n=t;if(_4+=(1-_4)*Math.min(1,n*1.6),t*=_4<.97?_4:1,u4){r4.draw(i4);return}if(g4){let e=rb?{...lh(),...rb($)}:m3(n);for(nb=Math.min(nb+t,.1);nb>=tb;){if($.step(tb,e),nb-=tb,e=rb?{...lh(),...rb($)}:{...e,slash:!1,roll:!1,call:!1,skill:!1,guard:!1,trick:!1},!($.freeze>0)){for(let e of h3)e.t-=tb;let e=h3.filter(e=>e.t<=0);if(e.length){h3=h3.filter(e=>e.t>0);for(let t of e)t.go()}}let t=$.events.splice(0);s4.update($,t,tb);for(let e of t)e6(e)}Z.lesson(s4.show)}if(g4&&!$.over&&(a6.s.clock+=n*i0,(eb+=n)>30&&(eb=0,a6.save())),ob.time?.(_6??a6?.s.clock??17),Z.sky(p0(_6??a6?.s.clock??17)),$){_3(2),l_(i4);let r=$.freeze>0?t*.06:t;f4.sync($.p,r),$.allies.forEach((e,t)=>r6[t]?.sync(e,r));let i=new Set;for(let e of $.enemies){i.add(e.id),p4.get(e.id)?.sync(e,$.slow>0?r*.22:r);let t=m4.get(e.id);if(t){if(e.state===`aim`||e.state===`attack`||e.state===`ready`)t.position.x=e.x,t.position.z=e.z,t.rotation.y=e.dir;else{let n=Q.live.find(e=>e.o===t);n&&(n.stop=!0),m4.delete(e.id)}}}for(let[e,t]of p4)i.has(e)||(t.drop(),p4.delete(e));let a=new Set;for(let t of $.arrows){a.add(t.id);let n=h4.get(t.id);n||(n=new e(Q.arrowGeo,Q.arrowMat),n4.add(n),h4.set(t.id,n));let r=1.25+t.rise*Math.min(1,t.gone/t.far);n.position.set(t.x,r,t.z),n.rotation.set(-Math.atan2(t.rise,t.far),t.dir,0,`YXZ`);let i=t.pierce?new z(1.6,2,2.8):new z(.9,.85,.7);for(let e=0;e<(t.pierce?3:1);e++)Q.glow.add(t.x-Math.sin(t.dir)*e*.14,r,t.z-Math.cos(t.dir)*e*.14,0,0,0,i,t.pierce?.5:.25,.16,t.pierce?.16:.08,.02)}for(let[e,t]of h4)a.has(e)||(t.removeFromParent(),h4.delete(e));if(f4.alert=$.enemies.some(e=>e.state!==`dead`&&e.state!==`watch`&&!e.perch&&Math.hypot(e.x-$.p.x,e.z-$.p.z)<9),f4.foot&&Q.dust($.p.x-Math.sin($.p.dir)*.2,$.p.z-Math.cos($.p.dir)*.2,2,.6),cb.update($,Q,t),$.slow>0||(X(`#slowveil`).style.opacity=0),$.p.state===`roll`&&($.p.brink===$.p.rolls||Math.random()<.3)&&Q.ghost($.p.x,$.p.z),Z.update($,n),g4&&a4.music($.enemies.some(e=>e.d.boss&&e.state!==`dead`)?1:$.enemies.some(e=>e.state!==`dead`&&(!$.land||e.state!==`watch`))?.4:0),c3.update($,n),$.goal){if(ob.parts.keg.visible=$.set_>0&&!$.gateOpen&&$.stage.mission!==`rescue`,$.goal===`plant`&&$.stage.mission===`rescue`){let e=Math.min(1,$.set_/cm.set);for(let t of[`doorL`,`doorR`])ob.parts[t].position.z=e?Math.sin(performance.now()*.05)*.05*e:0}$.goal===`fuse`&&Q.fizz(0,1.45,$.stage.front+.2)}n6.update($,n,cm.near,cm.set);{let e=g4&&!rb&&!u4?s3.foe||s3.over($,a3):null;n6.point(e,n),lb.update($,t,e),e4.style.cursor=e?`crosshair`:`default`}if(c6&&(c6.t-=n)>0){let e=Math.min(1,n*6);e3.x+=(c6.x-e3.x)*e,e3.z+=(c6.z-e3.z)*e}fy.value.set($.p.x,1,$.p.z);let o=$.land?$.stage.size[0]-8:10,s=$.p,c=g4&&!rb?.16:0;c6?.t>0||(e3.x+=(rh(s.x+(t3.x-s.x)*c,-o,o)-e3.x)*Math.min(1,n*5),e3.z+=(s.z-($.goal?rh(($.stage.front+14.3-s.z)*.45,0,3):0)+(t3.z-s.z)*c-e3.z)*Math.min(1,n*5))}for(let e of ob.fires||[])!e.small&&!e.off&&Math.abs(e.z-e3.z)<24&&Math.abs(e.x-e3.x)<22&&Math.random()<n*26&&Q.flame(e.x,e.y??1.3,e.z);Q.update($?.freeze>0?t*.25:t);let r=Q.shake,i=performance.now()*.05,a=$?.land?1.16:1;i4.position.set(e3.x+Math.sin(i*1.3)*r,12.2*a+Math.sin(i*1.7)*r,e3.z+13.4*a+Math.sin(i)*r*.5),i4.lookAt(e3.x+Math.sin(i*1.3)*r*.7,.8,e3.z-1.5);let o=ob.sun.userData.from||[-9,17,5];ob.sun.position.set(e3.x+o[0],o[1],e3.z+o[2]),ob.sun.target.position.set(e3.x,0,e3.z),ob.update(n,e3,innerHeight*l4),r4.draw(i4,n,.35+.65*g0.value)}var ab=()=>{try{return!!JSON.parse(localStorage.getItem(`last-stand-save`))?.freed?.length}catch{return!1}},ob;window.GAME={ready:!1,frame:ib,begin:t6,go:e=>(sb=e,s6=null,t6()),setBot:e=>rb=e,fps:0,renderer:t4,scene:n4,cam:i4,pic:r4,Figure:h_,sound:a4,world:()=>ob,guide:()=>n6,draw:e=>r4.draw(e,0,.35+.65*g0.value)};var sb=_2.get(`stage`)||`last-fortress`;sb!==`yard`&&(i6=sb.replace(/-(out|raid)$/,``)),await(ob=await(sb===`yard`?hy:async function(t,n,r){let i=await hy(t,n,r,!1),{GLTFLoader:a}=await ly(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-17vQL2bM.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1]),import.meta.url),o=new fe,s=new a().setMeshoptDecoder(ig),c={},l={};await Promise.all([`granite`,`timber`,`limewash`,`weather`,`thatch`].flatMap(e=>[e,e+`_p`]).map(async e=>{let t=c[e]=await o.loadAsync(`${r}tex/${e}.jpg`);t.wrapS=t.wrapT=fn,e.endsWith(`_p`)||(t.colorSpace=tr),t.anisotropy=8}));{let e=document.createElement(`canvas`);e.width=256,e.height=128;let r=e.getContext(`2d`),i=r.createLinearGradient(0,0,0,128);for(let[e,t]of[[0,`#8d99a8`],[.3,`#a9b0b6`],[.47,`#d8d2c6`],[.52,`#6b6256`],[1,`#2a2520`]])i.addColorStop(e,t);r.fillStyle=i,r.fillRect(0,0,256,128),r.filter=`blur(6px)`;for(let e=0;e<46;e++){let t=e*2.4;r.fillStyle=e%3?`rgba(60,64,72,.30)`:`rgba(255,248,232,.55)`,r.beginPath(),r.ellipse(e*61.8%256,8+e*17.3%48,16+9*Math.sin(t),4+2*Math.cos(t),0,0,7),r.fill()}r.fillStyle=`rgba(255,240,210,1)`,r.beginPath(),r.arc(64,34,7,0,7),r.fill();let a=new rt(e);a.mapping=303,a.colorSpace=tr;let o=new ca(n);t.environment=o.fromEquirectangular(a).texture,o.dispose(),a.dispose()}let u=[],f={},p=e=>{if(f[e])return f[e];let[t,n,r,i,...a]=dy[e]||dy.wood,o=f[e]=new pn({color:i,roughness:e===`iron`?.5:.88,metalness:e===`iron`?.6:0,side:[`banner`,`cloth`,`needle`,`leaf`,`grass`].includes(e)?2:0});return t&&(o.userData.map=c[t],o.userData.bump=c[t+`_p`],uy(o,n,r,...a)),[`banner`,`hole`].includes(e)||py(o),e===`banner`&&u.push(o),o},m=new d,h=new pn({color:`#d6c6a4`,roughness:.88});h.userData.map=c.timber,h.userData.bump=c.timber_p,uy(h,.8,1.8),t.add(m);let g=[0,1,2,3].map(()=>{let e=new ut(`#ff8c3a`,26,11,1.7);return t.add(e),e});{let e=g[0],t=e.shadow;e.castShadow=!0,t.mapSize.set(1024,1024),t.camera.near=1.1,t.autoUpdate=!1,t.camera.far=11,t.bias=-.004,t.normalBias=.04,t.radius=3}let _=new tv(t,i.sun,i.sky),v=0,y=null,b=17,x=()=>lv(s,r,py,_),S=e=>{let n=K[e].scene||K[e].land;return K[e].land?l[n]||=Promise.all([hv(s,r,p),x()]).then(([e,r])=>{let a=gv(_p(n),{...e,...r},i.ripple,py);return a.o.visible=!1,a.land=_p(n),a.mask=ty(a.land),t.add(a.o),a}).catch(e=>{throw delete l[n],e}):l[n]||=Promise.all([rg(s,`${r}models/${n}.glb`),fetch(`${r}models/${n}.json`).then(e=>e.json()),x()]).then(([e,r,i])=>{let a=e.scene,o={};a.rotation.y=Math.PI,a.position.z=n.startsWith(`out`)?-22:-12,a.visible=!1,a.traverse(e=>{/^(door|pile|keg)/.test(e.name)&&(o[e.name]||=e),e.isMesh&&(e.material=p(e.material.name),e.castShadow=e.receiveShadow=!0)}),a.visible=!0;let s=new d;s.visible=!1,s.add(a),pv(r.nature||[],i,s);let c=_v({size:[17,n.startsWith(`out`)?24:12],thick:n===`fortress`?1.6:3.4,roads:n===`in-mountain`||n.startsWith(`out`)?[]:[[[0,-14],[0,14]]],waters:[],paddies:[],clear:[],burn:[],solids:r.solids,height:()=>0},s,py);t.add(s);for(let e in K)K[e].scene===n&&(K[e].solids=r.solids);return{o:s,info:r,parts:o,update:e=>{c.value+=e}}}).catch(e=>{throw delete l[n],e})},C=(e,t)=>K[e].raid?.45:e===`last-fortress`?.6:e===`jeolla`?.5+.5*Math.min(1,Math.max(0,(56-t)/26)):1,w=null,T={...i,fires:[],lamps:g,load:S,free:()=>{w=null,_.want=0,u.forEach(e=>e.color.set(`#2a4a7c`))},async dress(t){let n=K[t],r=await S(t);y&&(y.o.visible=!1),y=r,r.o.visible=!0,T.parts=r.parts;for(let e in r.parts)r.parts[e].visible=e!==`keg`;u.forEach(e=>e.color.set(t===`last-fortress`||n.raid?`#2a4a7c`:`#6e1c14`)),w=t,_.snap=!0,i.wreck(C(t,0)),i.field(r.info.camps||r.info.ground),i.wide(r.mask),r.reset?.(),T.kit=r,T.fires=r.info.fires.map(e=>({...e})),g.forEach((e,t)=>{let n=[...T.fires].sort((e,t)=>e.z-t.z)[t];e.position.set(n.x,(n.y??1.3)+.6,n.z)}),m.clear();for(let[t,r]of n.cover||[])for(let[n,i,a,o,s]of[[-.36,.34,0,.68,.1],[.36,.34,.06,.68,-.15],[0,1,.02,.64,.3]]){let c=new e(new un(o,o,o),h);c.position.set(t+n,i,r+a),c.rotation.y=s,c.castShadow=c.receiveShadow=!0,m.add(c)}},time(e){b=e},update(e,n,r=800){v+=e,nv.value=v,T.kit?.update?.(e),w&&(_.want=C(w,n?.z??60)),_.set(b,n||{x:0,z:0},e,r);let a=_.fire,o=n?T.fires.filter(e=>!e.off).sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z)):T.fires;if(o[0]&&n){let e=g.findIndex(e=>e.position.x===o[0].x&&e.position.z===o[0].z);if(e>0){let t=g[0],n=g[e],r=t.position.clone(),i=t.userData.k;t.position.copy(n.position),t.userData.k=n.userData.k,n.position.copy(r),n.userData.k=i}}g[0].shadow.needsUpdate=T.odd=!T.odd,i.tick(v,(T.air||=new z).copy(t.fog.color).lerp(i.sky.color,.35)),g.forEach((t,n)=>{let r=o[n];r?(t.position.x===r.x&&t.position.z===r.z||o.slice(0,4).some(e=>e.x===t.position.x&&e.z===t.position.z)||g.some(e=>e.position.x===r.x&&e.position.z===r.z)||(t.position.set(r.x,(r.y??1.3)+.6,r.z),t.userData.k=0),t.userData.k=Math.min(1,(t.userData.k??1)+e*2),t.intensity=(a+Math.sin(v*11+n*2)*4+Math.sin(v*23+n)*3)*t.userData.k):t.intensity=0})}};return T})(n4,t4,`./`)).dress?.(sb),Q=new f1(n4),n6=new fh(n4);var cb=new ph(n4),lb=new hh(n4);d4(),addEventListener(`resize`,d4),await async function(e,t=``){let n=new gn().setMeshoptDecoder(ig);await Promise.all(e.map(async e=>{let[r,i]=await Promise.all([rg(n,`${t}models/${e}.glb`),fetch(`${t}models/${e}.json`).then(e=>e.json())]);r.scene.traverse(e=>{if(e.isMesh){e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1,e.material.envMapIntensity=.6;for(let t of[e.material.map,e.material.normalMap,e.material.roughnessMap])t&&(t.anisotropy=8);e.material.normalScale?.setScalar(1.15),e.material.color.setScalar(1.22)}}),n_[e]={blade:p_(r.scene),scene:r.scene,clips:Object.fromEntries(r.animations.map(e=>[e.name,e])),info:i}}))}([`hero`,`yari`,`sam`,`gun`,`monk`,`militia`],`./`),await sg(`./`),window.GAME.fx=Q;var ub=[`hero`,`yari`,`sam`,`gun`,`monk`,`militia`].map((e,t)=>{let n=new h_(e);return n.play(`idle`),n.mix.update(.1),n.at(t-2.5,3,0),n4.add(n.o),n});{let e={x:0,z:0,dir:0,y:1,r:3,n:0,e:{x:0,z:0,d:{},id:0},atk:{range:2,arc:1,clip:`slash1`,step:1}};for(let t of[()=>Q.swing(e),()=>Q.jab(e,3),()=>Q.streak(e,3),()=>Q.sector(0,0,0,3,1,1),()=>Q.lane(0,0,0,5,1,1),()=>Q.aimLine(0,0,0,9,1),()=>Q.kill(e),()=>Q.parry(e),()=>Q.stick(0,0,.1,0,1)])t()}var db=new fg(n4);i4.position.set(0,12,16),i4.lookAt(0,.8,3),await r4.warm(i4),r4.draw(i4);for(let e of ub)e.o.removeFromParent();db.o.removeFromParent(),Q.clear(),Q.shake=0,d6(),X(`#calm`).onchange=e=>{c4=e.target.checked,o4.set(`calm`,c4)},X(`#vol`).oninput=e=>{o4.set(`volume`,+e.target.value),a4.loud(o4.volume/10)},X(`#pgo`).onclick=()=>l6(!1),X(`#opt`).onclick=()=>l6(!0),X(`#pagain`).onclick=()=>{l6(!1),t6()},X(`#pmap`).onclick=()=>{l6(!1),f6(),o6.show()},X(`#start`).disabled=!1,X(`#start`).textContent=ab()?`이어서 하기`:`싸우러 가기`,a6=new o2(await fetch(`./data/map.json`).then(e=>e.json())),X(`#tobase`).onclick=()=>o6.home(!0),X(`#tomap`).onclick=()=>{o6.home(!1),o6.draw()},o6=new d2(a6,(e,t)=>{i6=e,sb=t?e+`-raid`:K[e].before||e,s6=null,t6()}),X(`#rmap`).onclick=()=>{f6(),o6.show()},X(`#wipe`).onclick=()=>{confirm(`저장된 진행을 모두 지우고 처음부터 할까요?`)&&(a6.reset(),a6.save(),o6.show())},X(`#start`).onclick=()=>{a4.start(),X(`#menu`).hidden=!0,a6.s.freed.length?o6.show():t6()},Object.assign(window.GAME,{camp:a6,mapv:o6,opts:o4,teach:s4,pause:l6}),window.GAME.ready=!0,document.title=`ready 마지막 고을`,setTimeout(()=>document.title=`마지막 고을`,4e3);var fb=performance.now(),pb=16,mb=0,hb=!1;_2.has(`manual`)||t4.setAnimationLoop(e=>{let t=Math.min(.05,(e-fb)/1e3);pb+=(e-fb-pb)*.04,fb=e,window.GAME.fps=1e3/pb,(mb+=t)>2&&(mb=0,o4.quality===`auto`&&pb>21&&!u4&&(l4>1?(l4=Math.max(1,l4*.85),d4()):Q.few||d6(!0))),t4.shadowMap.autoUpdate||(t4.shadowMap.needsUpdate=hb=!hb),ib(t)});