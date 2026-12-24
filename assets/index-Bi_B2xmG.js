const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./GLTFLoader-BamHTMQ3.js","./GLTFLoader-CWL5hy99.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,A as n,An as r,B as i,Bn as a,C as o,Cn as s,D as c,Dn as l,E as u,En as d,Et as f,F as p,Fn as m,G as h,Gn as g,H as _,Hn as v,I as y,In as b,J as x,Jn as S,K as C,Kn as w,Ln as T,M as E,Mn as ee,N as te,Nn as ne,O as re,On as ie,P as ae,Pn as oe,Q as D,Qn as O,R as k,Rn as se,S as ce,Sn as A,T as j,Tn as le,Tt as ue,U as de,Un as fe,V as pe,Vn as me,Wn as he,X as ge,Xn as M,Y as _e,Yn as et,Z as tt,Zn as nt,_ as rt,_n as it,_t as at,a as ot,an as st,at as ct,b as lt,bn as ut,bt as dt,c as ft,cn as pt,ct as mt,d as ht,dt as gt,et as N,f as _t,ft as en,g as tn,gn as nn,gt as rn,h as an,hn as on,ht as sn,in as cn,it as ln,j as P,k as un,l as dn,ln as fn,lt as F,m as I,mt as pn,n as L,nn as R,nt as z,o as mn,ot as hn,p as gn,pt as _n,q as er,qn as tr,r as nr,rn as rr,rt as ir,s as ar,sn as or,st as sr,t as cr,tt as lr,un as ur,ut as dr,v as fr,vn as B,vt as pr,w as mr,wn as hr,wt as gr,x as _r,xn as ei,y as ti,z as ni,zn as ri}from"./GLTFLoader-CWL5hy99.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function ii(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ai(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var V={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},oi=class extends a{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ti(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ar(5,5,5),i=new B({name:`CubemapFromEquirect`,uniforms:v(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=er),new rt(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},si=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rt(1,10,null),this._boxMesh=new z(new ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=di(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ui(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=di(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ui(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ci(e,t,n){return new oi(e,{minFilter:x,generateMipmaps:t,type:ni,colorSpace:ge,depthBuffer:n})}function li(e,t,n){return new B({name:e,uniforms:t,vertexShader:V.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ui(e){return li(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function di(e){return li(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fi=256,pi=256,mi=512,hi=class{constructor(e){this._cubeMapGenerator=new si(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(w(6/i),16),fi),o=Math.min(2*a,pi),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ci(a,!1,!1),n.texture.minFilter=er);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gi());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(w(n),pi),mi);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ci(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gi(){return li(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var H={common:{diffuse:{value:new I(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new N},alphaMap:{value:null},alphaMapTransform:{value:new N},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new N}},envmap:{envMap:{value:null},envMapRotation:{value:new N},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new N}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new N}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new N},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new N},normalScale:{value:new b(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new N},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new N}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new N}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new N}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new I(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new I(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new N},alphaTest:{value:0},uvTransform:{value:new N}},sprite:{diffuse:{value:new I(0xffffff)},opacity:{value:1},center:{value:new b(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new N},alphaMap:{value:null},alphaMapTransform:{value:new N},alphaTest:{value:0}}},_i={basic:{uniforms:M([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:V.meshbasic_vert,fragmentShader:V.meshbasic_frag},lambert:{uniforms:M([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new I(0)},envMapIntensity:{value:1}}]),vertexShader:V.meshlambert_vert,fragmentShader:V.meshlambert_frag},phong:{uniforms:M([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new I(0)},specular:{value:new I(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:V.meshphong_vert,fragmentShader:V.meshphong_frag},standard:{uniforms:M([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new I(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:V.meshphysical_vert,fragmentShader:V.meshphysical_frag},toon:{uniforms:M([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new I(0)}}]),vertexShader:V.meshtoon_vert,fragmentShader:V.meshtoon_frag},matcap:{uniforms:M([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:V.meshmatcap_vert,fragmentShader:V.meshmatcap_frag},points:{uniforms:M([H.points,H.fog]),vertexShader:V.points_vert,fragmentShader:V.points_frag},dashed:{uniforms:M([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:V.linedashed_vert,fragmentShader:V.linedashed_frag},depth:{uniforms:M([H.common,H.displacementmap]),vertexShader:V.depth_vert,fragmentShader:V.depth_frag},normal:{uniforms:M([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:V.meshnormal_vert,fragmentShader:V.meshnormal_frag},sprite:{uniforms:M([H.sprite,H.fog]),vertexShader:V.sprite_vert,fragmentShader:V.sprite_frag},background:{uniforms:{uvTransform:{value:new N},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:V.background_vert,fragmentShader:V.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new N}},vertexShader:V.backgroundCube_vert,fragmentShader:V.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:V.cube_vert,fragmentShader:V.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:V.equirect_vert,fragmentShader:V.equirect_frag},distance:{uniforms:M([H.common,H.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:V.distance_vert,fragmentShader:V.distance_frag},shadow:{uniforms:M([H.lights,H.fog,{color:{value:new I(0)},opacity:{value:1}}]),vertexShader:V.shadow_vert,fragmentShader:V.shadow_frag}};_i.physical={uniforms:M([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new N},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new N},clearcoatNormalScale:{value:new b(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new N},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new N},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new N},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new N},sheen:{value:0},sheenColor:{value:new I(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new N},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new N},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new N},transmissionSamplerSize:{value:new b},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new N},attenuationDistance:{value:0},attenuationColor:{value:new I(0)},specularColor:{value:new I(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new N},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new N},anisotropyVector:{value:new b},anisotropyMap:{value:null},anisotropyMapTransform:{value:new N}}]),vertexShader:V.meshphysical_vert,fragmentShader:V.meshphysical_frag};var ea={r:0,b:0,g:0},ta=new lr,na=new N;na.set(-1,0,0,0,1,0,0,0,1);function ra(e,t,n,r,i,a){let o=new I(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new hi(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(ea,S(e)),n.buffers.color.setClear(ea.r,ea.g,ea.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new z(new ar(1,1,1),new B({name:`BackgroundCubeMaterial`,uniforms:v(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ta.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(na),l.material.toneMapped=an.getTransfer(i.colorSpace)!==nn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new z(new sn(2,2),new B({name:`BackgroundMaterial`,uniforms:v(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=an.getTransfer(i.colorSpace)!==nn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ia(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function aa(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function oa(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(O(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&O(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&O(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function sa(e){let t=this,n=null,r=0,i=!1,a=!1,o=new pn,s=new N,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ca=256,la=3,ua=20,da=256,fa=16,pa=3,ma=new T,ha=new I,ga=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new si(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ma}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ha));let h=new rt(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ca,w(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ca:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ci(e,!1,!1),n=Math.log2(e)-la;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ci(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_a(),this._integrationMaterial=eo());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fa);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pa)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(da*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=to());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function _a(){return li(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${da}u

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
	`)}function eo(){return li(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fa}},`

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
	`)}function to(){return li(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ua}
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
	`)}function no(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new oi(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ga(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ga(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ro(e){let n={};function r(t){if(n[t]!==void 0)return n[t];let r=e.getExtension(t);return n[t]=r,r}return{has:function(e){return r(e)!==null},init:function(){r(`EXT_color_buffer_float`),r(`WEBGL_clip_cull_distance`),r(`OES_texture_float_linear`),r(`EXT_color_buffer_half_float`),r(`WEBGL_multisampled_render_to_texture`),r(`WEBGL_render_shared_exponent`)},get:function(e){let n=r(e);return n===null&&t(`WebGLRenderer: `+e+` extension not supported.`),n}}}function io(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?d:le)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ao(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function oo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:g(`WebGLInfo: Unknown draw mode:`,r)}}}}function so(e,t,n){let r=new WeakMap,i=new se;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ce(h,p,m,u);g.type=te,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new b(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function co(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uo(e,t,n,i,o,s){let c=new a(t,n,{type:e,depthBuffer:o,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,d=null,f=null,p=new dn;p.setAttribute(`position`,new E([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute(`uv`,new E([0,2,0,0,2,0],2));let m=new cn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new z(p,m),g=new en(-1,1,1,-1,0,1),_=null,v=null,y=!1,b,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){c.setSize(e,t),l!==null&&l.setSize(e,t),d!==null&&d.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=c.width,n=c.height;S.length>0&&l===null&&(l=new a(t,n,{type:ni,depthBuffer:!1,stencilBuffer:!1}),d=new a(t,n,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let i=o===!0&&S.some(e=>e.needsDepthTexture===!0);i!==(c.depthTexture!==null)&&(i===!0&&f===null&&(f=new u(t,n),s===!0&&(f.format=j,f.type=r)),c.dispose(),c.depthTexture=i?f:null,c.resolveDepthBuffer=i,c.storeMultisampledDepthBuffer=i);for(let e=0;e<S.length;e++){let r=S[e];r.setSize&&r.setSize(t,n),i&&r.needsDepthTexture===!0&&r.setDepthTexture&&r.setDepthTexture(f)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(c.width!==e||c.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(c),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=b,y=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=c,i=l;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===l?d:l))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,m.defines={},an.getTransfer(_)===`srgb`&&(m.defines.SRGB_TRANSFER=``);let t=lo[v];t&&(m.defines[t]=``),m.needsUpdate=!0}m.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(h,g),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),d!==null&&d.dispose(),f!==null&&f.dispose(),p.dispose(),m.dispose()}}var fo=new A,po=new u(1,1),mo=new fr(1),ho=new ce,go=new _r,_o=new ti,es=[],ts=[],ns=new Float32Array(16),rs=new Float32Array(9),is=new Float32Array(4);function as(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=es[i];if(a===void 0&&(a=new Float32Array(i),es[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function os(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ss(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cs(e,t){let n=ts[t];n===void 0&&(n=new Int32Array(t),ts[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ls(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(os(n,t))return;e.uniform2fv(this.addr,t),ss(n,t)}}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(os(n,t))return;e.uniform3fv(this.addr,t),ss(n,t)}}function fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(os(n,t))return;e.uniform4fv(this.addr,t),ss(n,t)}}function ps(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(os(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ss(n,t)}else{if(os(n,r))return;is.set(r),e.uniformMatrix2fv(this.addr,!1,is),ss(n,r)}}function ms(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(os(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ss(n,t)}else{if(os(n,r))return;rs.set(r),e.uniformMatrix3fv(this.addr,!1,rs),ss(n,r)}}function hs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(os(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ss(n,t)}else{if(os(n,r))return;ns.set(r),e.uniformMatrix4fv(this.addr,!1,ns),ss(n,r)}}function gs(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(os(n,t))return;e.uniform2iv(this.addr,t),ss(n,t)}}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(os(n,t))return;e.uniform3iv(this.addr,t),ss(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(os(n,t))return;e.uniform4iv(this.addr,t),ss(n,t)}}function nc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(os(n,t))return;e.uniform2uiv(this.addr,t),ss(n,t)}}function ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(os(n,t))return;e.uniform3uiv(this.addr,t),ss(n,t)}}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(os(n,t))return;e.uniform4uiv(this.addr,t),ss(n,t)}}function oc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function sc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?oc(po):fo,n.setTexture2D(t||a,i)}function cc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||go,i)}function lc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?oc(mo):_o,n.setTextureCube(t||a,i)}function uc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ho,i)}function dc(e){switch(e){case 5126:return ls;case 35664:return us;case 35665:return ds;case 35666:return fs;case 35674:return ps;case 35675:return ms;case 35676:return hs;case 5124:case 35670:return gs;case 35667:case 35671:return _s;case 35668:case 35672:return ec;case 35669:case 35673:return tc;case 5125:return nc;case 36294:return rc;case 36295:return ic;case 36296:return ac;case 35678:case 36198:case 36298:case 36306:case 35682:return sc;case 35679:case 36299:case 36307:return cc;case 35680:case 36300:case 36308:case 36293:return lc;case 36289:case 36303:case 36311:case 36292:return uc}}function fc(e,t){e.uniform1fv(this.addr,t)}function pc(e,t){let n=as(t,this.size,2);e.uniform2fv(this.addr,n)}function mc(e,t){let n=as(t,this.size,3);e.uniform3fv(this.addr,n)}function hc(e,t){let n=as(t,this.size,4);e.uniform4fv(this.addr,n)}function gc(e,t){let n=as(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _c(e,t){let n=as(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function el(e,t){let n=as(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tl(e,t){e.uniform1iv(this.addr,t)}function nl(e,t){e.uniform2iv(this.addr,t)}function rl(e,t){e.uniform3iv(this.addr,t)}function il(e,t){e.uniform4iv(this.addr,t)}function al(e,t){e.uniform1uiv(this.addr,t)}function ol(e,t){e.uniform2uiv(this.addr,t)}function sl(e,t){e.uniform3uiv(this.addr,t)}function cl(e,t){e.uniform4uiv(this.addr,t)}function ll(e,t,n){let r=this.cache,i=t.length,a=cs(n,i),o;os(r,a)||(e.uniform1iv(this.addr,a),ss(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?oc(po):fo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ul(e,t,n){let r=this.cache,i=t.length,a=cs(n,i);os(r,a)||(e.uniform1iv(this.addr,a),ss(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||go,a[e])}function dl(e,t,n){let r=this.cache,i=t.length,a=cs(n,i),o;os(r,a)||(e.uniform1iv(this.addr,a),ss(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?oc(mo):_o;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function fl(e,t,n){let r=this.cache,i=t.length,a=cs(n,i);os(r,a)||(e.uniform1iv(this.addr,a),ss(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ho,a[e])}function pl(e){switch(e){case 5126:return fc;case 35664:return pc;case 35665:return mc;case 35666:return hc;case 35674:return gc;case 35675:return _c;case 35676:return el;case 5124:case 35670:return tl;case 35667:case 35671:return nl;case 35668:case 35672:return rl;case 35669:case 35673:return il;case 5125:return al;case 36294:return ol;case 36295:return sl;case 36296:return cl;case 35678:case 36198:case 36298:case 36306:case 35682:return ll;case 35679:case 36299:case 36307:return ul;case 35680:case 36300:case 36308:case 36293:return dl;case 36289:case 36303:case 36311:case 36292:return fl}}var ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dc(t.type)}},hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pl(t.type)}},gl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_l=/(\w+)(\])?(\[|\.)?/g;function eu(e,t){e.seq.push(t),e.map[t.id]=t}function tu(e,t,n){let r=e.name,i=r.length;for(_l.lastIndex=0;;){let a=_l.exec(r),o=_l.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){eu(n,l===void 0?new ml(s,e,t):new hl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gl(s),eu(n,e)),n=e}}}var nu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);tu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ru(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var iu=37297,au=0;function ou(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var su=new N;function cu(e){an._getMatrix(su,an.workingColorSpace,e);let t=`mat3( ${su.elements.map(e=>e.toFixed(4))} )`;switch(an.getTransfer(e)){case tt:return[t,`LinearTransferOETF`];case nn:return[t,`sRGBTransferOETF`];default:return O(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function lu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ou(e.getShaderSource(t),r)}return i}var uu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},du=new T;function fu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function pu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function mu(e){return e!==``}function hu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _u=/^[ \t]*#include +<([\w\d./]+)>/gm;function ed(e){return e.replace(_u,td)}function td(e,t){let n=V[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ed(n)}var nd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(e){return e.replace(nd,id)}function id(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ad(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var od={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},sd={302:`ENVMAP_MODE_REFRACTION`},cd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ld(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return od[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:sd[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:cd[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(mu).join(`
`),p=fu(a),m=i.createProgram(),h,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mu).join(`
`)).length>0&&(h+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mu).join(`
`)).length>0&&(_+=`
`)):(h=[ad(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(mu).join(`
`),_=[ad(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:V.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=uu[t];return n===void 0?(O(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,V.colorspace_pars_fragment,function(e,t){let n=cu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(an.getLuminanceCoefficients(du),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${du.x.toFixed(4)}, ${du.y.toFixed(4)}, ${du.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(mu).join(`
`)),o=ed(o),o=hu(o,n),o=gu(o,n),s=ed(s),s=hu(s,n),s=gu(s,n),o=rd(o),s=rd(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+h+o,b=v+_+s,x=ru(i,i.VERTEX_SHADER,y),S=ru(i,i.FRAGMENT_SHADER,b);i.attachShader(m,x),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,S);else{let e=lu(i,x,`vertex`),n=lu(i,S,`fragment`);g(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):O(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new nu(i,m),T=pu(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,iu)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=au++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=S,this}var ud=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fd(e),t.set(e,n)),n}},fd=class{constructor(e){this.id=ud++,this.code=e,this.usedTimes=0}};function pd(e,t,n,r,i,a){let o=new C,s=new dd,c=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,d,h){var g;let _=u.fog,v=d.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=p[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&O(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,ee,te,ne,re;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=_i[S];ee=e.vertexShader,te=e.fragmentShader}else{ee=i.vertexShader,te=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ne=e.id,re=t.id}let ie=e.getRenderTarget(),ae=e.state.buffers.depth.getReversed(),oe=d.isInstancedMesh===!0,D=d.isBatchedMesh===!0,k=!!i.map,se=!!i.matcap,ce=!!x,A=ce&&x.isPMREMTexture===!0,j=!!i.aoMap,le=!!i.lightMap,ue=!!i.bumpMap&&i.wireframe===!1,de=!!i.normalMap,fe=!!i.displacementMap,pe=!!i.emissiveMap,me=!!i.metalnessMap,he=!!i.roughnessMap,ge=i.anisotropy>0,M=i.clearcoat>0,_e=i.diffuseRoughness>0,et=i.dispersion>0,tt=i.retroreflectivity>0,nt=i.iridescence>0,rt=i.sheen>0,it=i.transmission>0,at=ge&&!!i.anisotropyMap,ot=M&&!!i.clearcoatMap,st=M&&!!i.clearcoatNormalMap,ct=M&&!!i.clearcoatRoughnessMap,lt=_e&&!!i.diffuseRoughnessMap,ut=nt&&!!i.iridescenceMap,dt=nt&&!!i.iridescenceThicknessMap,ft=rt&&!!i.sheenColorMap,pt=rt&&!!i.sheenRoughnessMap,mt=!!i.specularMap,ht=!!i.specularColorMap,gt=!!i.specularIntensityMap,N=it&&!!i.transmissionMap,_t=it&&!!i.thicknessMap,en=!!i.gradientMap,tn=!!i.alphaMap,nn=i.alphaTest>0,rn=!!i.alphaHash,on=!!i.extensions,sn=0;i.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(sn=e.toneMapping);let cn=A?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ln={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:te,defines:i.defines,customVertexShaderID:ne,customFragmentShaderID:re,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:D,batchingColor:D&&d._colorsTexture!==null,instancing:oe,instancingColor:oe&&d.instanceColor!==null,instancingMorph:oe&&d.morphTexture!==null,outputColorSpace:ie===null?e.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:an.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:k,matcap:se,envMap:ce,envMapMode:ce&&x.mapping,envMapPMREM:A,envMapMaxLod:A?cn.length-1:null,envMapSize:A?cn[0].width:null,aoMap:j,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:fe,emissiveMap:pe,normalMapObjectSpace:de&&i.normalMapType===1,normalMapTangentSpace:de&&i.normalMapType===0,packedNormalMap:de&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:at,clearcoat:M,clearcoatMap:ot,clearcoatNormalMap:st,clearcoatRoughnessMap:ct,diffuseRoughness:_e,diffuseRoughnessMap:lt,dispersion:et,retroreflection:tt,iridescence:nt,iridescenceMap:ut,iridescenceThicknessMap:dt,sheen:rt,sheenColorMap:ft,sheenRoughnessMap:pt,specularMap:mt,specularColorMap:ht,specularIntensityMap:gt,transmission:it,transmissionMap:N,thicknessMap:_t,gradientMap:en,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tn,alphaTest:nn,alphaHash:rn,combine:i.combine,mapUv:k&&m(i.map.channel),aoMapUv:j&&m(i.aoMap.channel),lightMapUv:le&&m(i.lightMap.channel),bumpMapUv:ue&&m(i.bumpMap.channel),normalMapUv:de&&m(i.normalMap.channel),displacementMapUv:fe&&m(i.displacementMap.channel),emissiveMapUv:pe&&m(i.emissiveMap.channel),metalnessMapUv:me&&m(i.metalnessMap.channel),roughnessMapUv:he&&m(i.roughnessMap.channel),anisotropyMapUv:at&&m(i.anisotropyMap.channel),clearcoatMapUv:ot&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:st&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:pt&&m(i.sheenRoughnessMap.channel),specularMapUv:mt&&m(i.specularMap.channel),specularColorMapUv:ht&&m(i.specularColorMap.channel),specularIntensityMapUv:gt&&m(i.specularIntensityMap.channel),transmissionMapUv:N&&m(i.transmissionMap.channel),thicknessMapUv:_t&&m(i.thicknessMap.channel),alphaMapUv:tn&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(de||ge),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:d.isPoints===!0&&!!v.attributes.uv&&(k||tn),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&de===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:d.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:sn,decodeVideoTexture:k&&i.map.isVideoTexture===!0&&an.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&i.emissiveMap.isVideoTexture===!0&&an.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:on&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(on&&i.extensions.multiDraw===!0||D)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ln.vertexUv1s=c.has(1),ln.vertexUv2s=c.has(2),ln.vertexUv3s=c.has(3),c.clear(),ln},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(h(t,e),g(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=_i[t];n=l.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=d.get(n);return r===void 0?(r=new ld(e,n,t,i),u.push(r),d.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:u,dispose:function(){s.dispose()}}}function md(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function hd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _d(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||hd),r.length>1&&r.sort(t||gd),i.length>1&&i.sort(t||gd)}}}function ef(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _d,e.set(t,[i])):n>=r.length?(i=new _d,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function tf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new T,color:new I};break;case`SpotLight`:n={position:new T,direction:new T,color:new I,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new T,color:new I,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new T,skyColor:new I,groundColor:new I};break;case`RectAreaLight`:n={color:new I,position:new T,halfWidth:new T,halfHeight:new T}}return e[t.id]=n,n}}}function nf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new b};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new b,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var rf=0;function af(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function of(e){let t=new tf,n=nf(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new T,a=new lr,o=new lr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(af);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=rf++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function sf(e){let t=new of(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function cf(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new sf(e),t.set(n,[a])):r>=i.length?(a=new sf(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var lf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uf=`uniform sampler2D shadow_pass;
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
}`,df=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],ff=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],pf=new lr,mf=new T,hf=new T;function gf(e,t,n){let r=new p,i=new b,o=new b,s=new se,c=new ln,l=new ct,d={},f=n.maxTextureSize,m={0:1,1:0,2:2},h=new B({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new b},radius:{value:4}},vertexShader:lf,fragmentShader:uf}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new dn;_.setAttribute(`position`,new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new z(_,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(O(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=x!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,d=t.length;l<d;l++){let d=t[l],p=d.shadow;if(p===void 0){O(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/g.x),i.x=o.x*g.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/g.y),i.y=o.y*g.y,p.mapSize.y=o.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){O(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new a(i.x,i.y,{format:R,type:ni,minFilter:er,magFilter:er,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new u(i.x,i.y,te),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=mr,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=F,p.map.depthTexture.magFilter=F}else d.isPointLight?(p.map=new oi(i.x),p.map.depthTexture=new fr(i.x,ee)):(p.map=new a(i.x,i.y),p.map.depthTexture=new u(i.x,i.y,ee)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=mr,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=er,p.map.depthTexture.magFilter=er):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=F,p.map.depthTexture.magFilter=F);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let v=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let y=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<v;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),mf.setFromMatrixPosition(d.matrixWorld),e.position.copy(mf),hf.copy(e.position),hf.add(df[t]),e.up.copy(ff[t]),e.lookAt(hf),e.updateMatrixWorld(),n.makeTranslation(-mf.x,-mf.y,-mf.z),pf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(pf,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),w(n,c,i,d,y,this.type)}p.isPointLightShadow!==!0&&this.type===3&&S(p,c),p.needsUpdate=!1}x=this.type,y.needsUpdate=!1,e.setRenderTarget(l,d,p)};function S(n,r){let o=t.update(v);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new a(i.x,i.y,{format:R,type:ni}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,o,h,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,o,g,v,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _f(e,t){let n=new function(){let t=!1,n=new se,r=null,i=new se(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?de(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=fn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?de(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,_=null,v=null,y=null,b=null,x=null,S=new I(0,0,0),C=0,w=!1,T=null,E=null,ee=null,te=null,ne=null,re=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,ae=0,oe=e.getParameter(e.VERSION);oe.indexOf(`WebGL`)===-1?oe.indexOf(`OpenGL ES`)!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ie=ae>=2):(ae=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ie=ae>=1);let D=null,O={},k=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),A=new se().fromArray(k),j=new se().fromArray(ce);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),de(e.DEPTH_TEST),r.setFunc(3),ge(!1),M(1),de(e.CULL_FACE),he(0);function de(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function fe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(fe(e.BLEND),p=!1);else if(p===!1&&(de(e.BLEND),p=!0),t!==5){if(t!==m||u!==w){if((h!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:g(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:g(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:g(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:g(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,m=t,w=u}}else a||=n,o||=r,s||=i,(n!==h||a!==y)&&(e.blendEquationSeparate(pe[n],pe[a]),h=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),m=t,w=!1}function ge(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function M(t){t===0?fe(e.CULL_FACE):(de(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function _e(t,n,i){t?(de(e.POLYGON_OFFSET_FILL),(te!==n||ne!==i)&&(te=n,ne=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):fe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:de,disable:fe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:he,setMaterial:function(t,a){t.side===2?fe(e.CULL_FACE):de(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ge(o),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ge,setCullFace:M,setLineWidth:function(t){t!==ee&&(ie&&e.lineWidth(t),ee=t)},setPolygonOffset:_e,setScissorTest:function(t){t?de(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+re-1),D!==t&&(e.activeTexture(t),D=t)},bindTexture:function(t,n,r){r===void 0&&(r=D===null?e.TEXTURE0+re-1:D);let i=O[r];i===void 0&&(i={type:void 0,texture:void 0},O[r]=i),(i.type!==t||i.texture!==n)&&(D!==r&&(e.activeTexture(r),D=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=O[D];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){g(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){g(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){g(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){g(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){g(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){g(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){g(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){g(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){g(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){g(`WebGLState:`,e)}},scissor:function(t){A.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),A.copy(t))},viewport:function(t){j.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),j.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},D=null,O={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,_=null,v=null,y=null,b=null,x=null,S=new I(0,0,0),C=0,w=!1,T=null,E=null,ee=null,te=null,ne=null,A.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ep(e,n,r,i,a,o,s){let c=n.has(`WEBGL_multisampled_render_to_texture`)?n.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new b,d=new WeakMap,f=new Set,p,m=new WeakMap,h=new Set,_=new FinalizationRegistry(e=>h.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):he(`canvas`)}function S(e,t,n){let r=1,i=ht(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=y(n,a));let o=t?y(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),O(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&O(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.type===1015&&(n.has(`OES_texture_float_linear`)===!1||n.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(t,r,i,a,o,s=!1){if(t!==null){if(e[t]!==void 0)return e[t];O(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let c;a&&((c=n.get(`EXT_texture_norm16`))||O(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tt:an.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&n.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,O(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function te(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);i.get(e).__ref=t,h.add(t),_.register(e,t,t)}function re(e){let t=i.get(e).__ref;t!==void 0&&(h.delete(t),_.unregister(t))}function ie(e){oe(e.target)}function ae(e){D(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),re(e),k(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function D(e){e.removeEventListener(`dispose`,ae),re(e),ce(e)}function k(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=m.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&m.delete(n)}i.remove(e)}function se(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=m.get(r);delete a[n.__cacheKey],s.memory.textures--}function ce(t){let n=i.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&oe(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=i.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),i.remove(a[t])}i.remove(t)}let A=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,n){let a=i.get(t);if(t.isVideoTexture&&function(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)O(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)O(`WebGLRenderer: Texture marked for update but image is incomplete`);else{rt(a,t,n);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+n)}function de(t,n){let a=i.get(t);t.version>0&&a.__version!==t.version?it(a,t,n):r.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+n)}let fe={[pt]:e.REPEAT,[gn]:e.CLAMP_TO_EDGE,[mt]:e.MIRRORED_REPEAT},pe={[F]:e.NEAREST,[gt]:e.NEAREST_MIPMAP_NEAREST,[dr]:e.NEAREST_MIPMAP_LINEAR,[er]:e.LINEAR,[_e]:e.LINEAR_MIPMAP_NEAREST,[x]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(r,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&n.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&t(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=F,c=c!==1003&&c!==1006&&o.mipmaps.length>0?gt:F),e.texParameteri(r,e.TEXTURE_WRAP_S,fe[o.wrapS]),e.texParameteri(r,e.TEXTURE_WRAP_T,fe[o.wrapT]),(r===e.TEXTURE_3D||r===e.TEXTURE_2D_ARRAY)&&e.texParameteri(r,e.TEXTURE_WRAP_R,fe[o.wrapR]),e.texParameteri(r,e.TEXTURE_MAG_FILTER,pe[s]),e.texParameteri(r,e.TEXTURE_MIN_FILTER,pe[c]),o.compareFunction&&(e.texParameteri(r,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(r,e.TEXTURE_COMPARE_FUNC,me[o.compareFunction])),n.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&n.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||i.get(o).__currentAnisotropy){let t=n.get(`EXT_texture_filter_anisotropic`);e.texParameterf(r,t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,a.getMaxAnisotropy())),i.get(o).__currentAnisotropy=o.anisotropy}}}function M(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),ne(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function et(e,t,n){return Math.floor(Math.floor(e/n)/t)}function nt(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=et(r.start,n.width,4),c=et(t.start,n.width,4);r.start<=i+1&&a===c&&et(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function rt(t,n,s){let c=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(c=e.TEXTURE_3D);let l=M(t,n),u=n.source;r.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=i.get(u);if(u.version!==d.__version||l===!0){if(r.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=an.getPrimaries(an.workingColorSpace),i=n.colorSpace===``?null:an.getPrimaries(n.colorSpace),a=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let i=S(n.image,!1,a.maxTextureSize);i=ft(n,i);let p=o.convert(n.format,n.colorSpace),m=o.convert(n.type),h=E(n.internalFormat,p,m,n.normalized,n.colorSpace,n.isVideoTexture);ge(c,n);let g,_=n.mipmaps,v=n.isVideoTexture!==!0,y=d.__version===void 0||l===!0,b=u.dataReady,x=te(n,i);if(n.isDepthTexture)h=ee(n.format===j,n.type),y&&(v?r.texStorage2D(e.TEXTURE_2D,1,h,i.width,i.height):r.texImage2D(e.TEXTURE_2D,0,h,i.width,i.height,0,p,m,null));else if(n.isDataTexture){if(_.length>0){v&&y&&r.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,n=_.length;t<n;t++)g=_[t],v?b&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):r.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);n.generateMipmaps=!1}else v?(y&&r.texStorage2D(e.TEXTURE_2D,x,h,i.width,i.height),b&&nt(n,i,p,m)):r.texImage2D(e.TEXTURE_2D,0,h,i.width,i.height,0,p,m,i.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){v&&y&&r.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,i.depth);for(let t=0,a=_.length;t<a;t++)if(g=_[t],n.format!==1023){if(p!==null){if(v){if(b){if(n.layerUpdates.size>0){let i=tr(g.width,g.height,n.format,n.type);for(let a of n.layerUpdates){let n=g.data.subarray(a*i/g.data.BYTES_PER_ELEMENT,(a+1)*i/g.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,g.width,g.height,1,p,n)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,i.depth,p,g.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,i.depth,0,g.data,0,0)}else O(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,i.depth,p,m,g.data):r.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,i.depth,0,p,m,g.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{v&&y&&r.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],n.format===1023?v?b&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):r.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?O(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):r.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(n.isDataArrayTexture){if(v){if(y&&r.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,i.width,i.height,i.depth),b){if(n.layerUpdates.size>0){let t=tr(i.width,i.height,n.format,n.type);for(let a of n.layerUpdates){let n=i.data.subarray(a*t/i.data.BYTES_PER_ELEMENT,(a+1)*t/i.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,i.width,i.height,1,p,m,n)}n.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,i.width,i.height,i.depth,p,m,i.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,h,i.width,i.height,i.depth,0,p,m,i.data)}else if(n.isData3DTexture)v?(y&&r.texStorage3D(e.TEXTURE_3D,x,h,i.width,i.height,i.depth),b&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,i.width,i.height,i.depth,p,m,i.data)):r.texImage3D(e.TEXTURE_3D,0,h,i.width,i.height,i.depth,0,p,m,i.data);else if(n.isFramebufferTexture){if(y){if(v)r.texStorage2D(e.TEXTURE_2D,x,h,i.width,i.height);else{let t=i.width,n=i.height;for(let i=0;i<x;i++)r.texImage2D(e.TEXTURE_2D,i,h,t,n,0,p,m,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),i.hasAttribute(`drawable`)||i.setAttribute(`drawable`,``),i.parentNode!==a){a.appendChild(i),f.add(n),a.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(i)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(r.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,i,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=ht(_[0]);r.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,n=_.length;t<n;t++)g=_[t],v?b&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):r.texImage2D(e.TEXTURE_2D,t,h,p,m,g);n.generateMipmaps=!1}else if(v){if(y){let t=ht(i);r.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}b&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,i)}else r.texImage2D(e.TEXTURE_2D,0,h,p,m,i);C(n)&&n.mipmapsAutoUpdate===!0&&w(c),d.__version=u.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function it(t,n,s){if(n.image.length!==6)return;let c=M(t,n),l=n.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=i.get(l);if(l.version!==u.__version||c===!0){r.activeTexture(e.TEXTURE0+s);let t=an.getPrimaries(an.workingColorSpace),i=n.colorSpace===``?null:an.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=S(n.image[e],!0,a.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=ft(n,m[e]);let h=m[0],g=o.convert(n.format,n.colorSpace),_=o.convert(n.type),v=E(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,T=te(n,h),ne;if(ge(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=ee(n.format===j,n.type),b){if(y)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&r.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,h.width,h.height);for(let t=0;t<6;t++){ne=m[t].mipmaps;for(let i=0;i<ne.length;i++){let a=ne[i];n.format===1023?y?x&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?O(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(ne=n.mipmaps,y&&b){ne.length>0&&T++;let t=ht(m[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,T,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let n=0;n<ne.length;n++){let i=ne[n].image[t].image;y?x&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,g,_,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let n=0;n<ne.length;n++){let i=ne[n];y?x&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,i.image[t])}}}C(n)&&n.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function at(t,n,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=E(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(n),h=i.get(a);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>u),i=Math.max(1,n.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?r.texImage3D(l,u,p,t,i,n.depth,0,d,f,null):r.texImage2D(l,u,p,t,i,0,d,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),dt(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,ut(n)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),r.bindFramebuffer(e.FRAMEBUFFER,null)}function ot(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;dt(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ut(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ut(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=E(a.internalFormat,s,l,a.normalized,a.colorSpace);dt(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ut(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ut(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function st(t,n,a){let o=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=i.get(n.depthTexture);s.__renderTarget=n;let l=o?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&l.width===n.width&&l.height===n.height||(l.width=n.width,l.height=n.height,n.depthTexture.needsUpdate=!0),o?de(n.depthTexture,0):ue(n.depthTexture,0);let u=s.__webglTexture,d=ut(n),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)dt(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(n.depthTexture.format===1027)dt(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ct(t){let n=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)st(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?st(n.__webglFramebuffer[0],t,0):st(n.__webglFramebuffer,t,0)}else if(a){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),ot(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ot(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}r.bindFramebuffer(e.FRAMEBUFFER,null)}let lt=[];function ut(e){return Math.min(a.maxSamples,e.samples)}function dt(e){let t=i.get(e);return e.samples>0&&n.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ft(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(an.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&O(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):g(`WebGLTextures: Unsupported texture color space:`,n)),t}function ht(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=A;return e>=a.maxTextures&&O(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),A+=1,e},this.resetTextureUnits=function(){A=0},this.getTextureUnits=function(){return A},this.setTextureUnits=function(e){A=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,n){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?rt(a,t,n):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?rt(a,t,n):r.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=de,this.rebindTextures=function(t,n,r){let a=i.get(t);n!==void 0&&at(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&ct(t)},this.setupRenderTarget=function(t){let n=t.texture,a=i.get(t),c=i.get(n);t.addEventListener(`dispose`,ae),ne(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=n.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)a.__webglFramebuffer[t][r]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=i.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&dt(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=E(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ut(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ot(a.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ge(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)at(a.__webglFramebuffer[r][i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else at(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);C(n)?w(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=i.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(c,s.__webglTexture),ge(c,o),at(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,c,0),C(o)&&w(c)}r.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(i,c.__webglTexture),ge(i,n),n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)at(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,i,r);else at(a.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,i,0);C(n)?w(i):n.mipmaps.length>0&&e.texParameteri(i,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}t.depthBuffer&&ct(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,a=t.length;n<a;n++){let a=t[n];if(C(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),n=i.get(a).__webglTexture;r.bindTexture(t,n),w(t),r.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(dt(t)===!1){let n=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=i.get(t),d=n.length>1;if(d)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[r]);let t=i.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(lt.length=0,lt.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&lt.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,lt))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=i.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=at,this.useMultisampledRTT=dt,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?D(t):oe(t))}h.clear(),f.clear()}}function tp(e,t){return{convert:function(n,r=``){let i,a=an.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var np=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rp=`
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

}`,ip=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new P(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new B({vertexShader:np,fragmentShader:rp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ap=class extends n{constructor(e,t){super();let n=this,i=null,o=1,s=null,c=`local-floor`,l=1,d=null,f=null,p=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,v=new ip,y={},x=t.getContextAttributes(),S=null,C=null,w=[],T=[],E=new b,te=null,ne=null,re=new _n;re.viewport=new se;let ae=new _n;ae.viewport=new se;let oe=[re,ae],D=new mn,k=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new me,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new me,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new me,w[e]=t),t.getHandSpace()};function A(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function le(){i.removeEventListener(`select`,A),i.removeEventListener(`selectstart`,A),i.removeEventListener(`selectend`,A),i.removeEventListener(`squeeze`,A),i.removeEventListener(`squeezestart`,A),i.removeEventListener(`squeezeend`,A),i.removeEventListener(`end`,le),i.removeEventListener(`inputsourceschange`,de);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}k=null,ce=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(S),h=null,m=null,p=null,i=null,C=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(E.width,E.height,!1),ne!==null){let e=ne.camera;e.fov=ne.fov,e.zoom=ne.zoom,e.updateProjectionMatrix(),ne=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,n.isPresenting===!0&&O(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,n.isPresenting===!0&&O(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||s},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(f){if((i=f)!==null){if(S=e.getRenderTarget(),i.addEventListener(`select`,A),i.addEventListener(`selectstart`,A),i.addEventListener(`selectend`,A),i.addEventListener(`squeeze`,A),i.addEventListener(`squeezestart`,A),i.addEventListener(`squeezeend`,A),i.addEventListener(`end`,le),i.addEventListener(`inputsourceschange`,de),x.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(E),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,s=null,c=null;x.depth&&(c=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=x.stencil?j:mr,s=x.stencil?r:ee);let l={colorFormat:t.RGBA8,depthFormat:c,scaleFactor:o};p=this.getBinding(),m=p.createProjectionLayer(l),i.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new a(m.textureWidth,m.textureHeight,{format:ue,type:ie,depthTexture:new u(m.textureWidth,m.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new a(h.framebufferWidth,h.framebufferHeight,{format:ue,type:ie,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),d=null,s=await i.requestReferenceSpace(c),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function de(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function fe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),D.near=ae.near=re.near=t,D.far=ae.far=re.far=n,(k!==D.near||ce!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,ce=D.far),D.layers.mask=e.layers.mask|6,re.layers.mask=D.layers.mask&-5,ae.layers.mask=D.layers.mask&-3;let r=e.parent,a=D.cameras;fe(D,r);for(let e=0;e<a.length;e++)fe(a[e],r);D.projectionMatrix.copy(re.projectionMatrix),D.projectionMatrixInverse.copy(re.projectionMatrixInverse),ne===null&&e.isPerspectiveCamera&&(ne={camera:e,fov:e.fov,zoom:e.zoom}),pe(e,D,r)};function pe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=dt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(m!==null||h!==null)return l},this.setFoveation=function(e){l=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(e){return y[e]};let he=null,ge=new ii;ge.setAnimationLoop(function(t,r){if(f=r.getViewerPose(d||s),g=r,f!==null){let t=f.views;h!==null&&(e.setRenderTargetFramebuffer(C,h.framebuffer),e.setRenderTarget(C));let r=!1;t.length!==D.cameras.length&&(D.cameras.length=0,r=!0);for(let n=0;n<t.length;n++){let i=t[n],a=null;if(h!==null)a=h.getViewport(i);else{let t=p.getViewSubImage(m,i);a=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let o=oe[n];o===void 0&&(o=new _n,o.layers.enable(n),o.viewport=new se,oe[n]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),r===!0&&D.cameras.push(o)}let a=i.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&_){p=n.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,i.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),p=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new P,y[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,r,d||s)}he&&he(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),g=null}),this.setAnimationLoop=function(e){he=e},this.dispose=function(){}}},op=new lr,sp=new N;sp.set(-1,0,0,0,1,0,0,0,1);function cp(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(op.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(sp),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,S(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function lp(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?O(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):O(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var up=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dp=null;function fp(){return dp===null&&(dp=new o(up,16,16,R,ni),dp.name=`DFG_LUT`,dp.minFilter=er,dp.magFilter=er,dp.wrapS=gn,dp.wrapT=gn,dp.generateMipmaps=!1,dp.needsUpdate=!0),dp}var pp=class{constructor(e={}){let{canvas:t=fe(),context:n=null,depth:i=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:_=!1,outputBufferType:v=ie}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);b=n.getContextAttributes().alpha}else b=s;let S=v,C=new Set([f,rr,or]),w=new Set([ie,ee,m,r,ne,oe]),E=new Uint32Array(4),te=new Int32Array(4),re={textures:[],min:[],max:[],resolution:[],intensity:[]},ae=null,D=null,k=[],ce=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,le=!1,ue=null,de=null,pe=null,me=null;this._outputColorSpace=on;let he=0,ge=0,M=null,_e=-1,tt=null,rt=new se,it=new se,at=null,ot=new I(0),st=0,ct=t.width,lt=t.height,ut=1,dt=null,ft=null,pt=new se(0,0,ct,lt),mt=new se(0,0,ct,lt),ht=!1,gt=new p,N=new y,_t=!1,en=!1,tn=new lr,nn=new T,rn=new se,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function ln(){return M===null?ut:1}let P=n;function un(e,n){return t.getContext(e,n)}let dn,fn,F,pn,L,R,z,mn,hn,gn,_n,er,tr,nr,ir,ar,sr,cr,ur,dr,fr,B,pr;try{let e={alpha:!0,depth:i,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gr,!1),t.addEventListener(`webglcontextrestored`,_r,!1),t.addEventListener(`webglcontextcreationerror`,ei,!1),P===null){let t=`webgl2`;if((P=un(t,e))===null)throw un(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mr()}catch(e){throw t.removeEventListener(`webglcontextlost`,gr,!1),t.removeEventListener(`webglcontextrestored`,_r,!1),t.removeEventListener(`webglcontextcreationerror`,ei,!1),g(`WebGLRenderer: `+e.message),e}function mr(){dn=new ro(P),dn.init(),fr=new tp(P,dn),fn=new oa(P,dn,e,fr),F=new _f(P,dn),fn.reversedDepthBuffer&&_&&F.buffers.depth.setReversed(!0),de=P.createFramebuffer(),pe=P.createFramebuffer(),me=P.createFramebuffer(),pn=new oo(P),L=new md,R=new ep(P,dn,F,L,fn,fr,pn),z=new no(j),mn=new ai(P),B=new ia(P,mn),hn=new io(P,mn,pn,B),gn=new co(P,hn,mn,B,pn),cr=new so(P,fn,R),ir=new sa(L),_n=new pd(j,z,dn,fn,B,ir),er=new cp(j,L),tr=new ef,nr=new cf(dn),sr=new ra(j,z,F,gn,b,l),ar=new gf(j,gn,fn),pr=new lp(P,pn,fn,F),ur=new aa(P,dn,pn),dr=new ao(P,dn,pn),pn.programs=_n.programs,j.capabilities=fn,j.extensions=dn,j.properties=L,j.renderLists=tr,j.shadowMap=ar,j.state=F,j.info=pn}S!==1009&&(A=new uo(S,t.width,t.height,c,i,o));let hr=new ap(j,P);this.xr=hr,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=dn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(e){e!==void 0&&e!==ut&&(ut=e,this.setSize(ct,lt,!1))},this.getSize=function(e){return e.set(ct,lt)},this.setSize=function(e,n,r=!0){hr.isPresenting?O(`WebGLRenderer: Can't change size while VR device is presenting.`):(ct=e,lt=n,t.width=Math.floor(e*ut),t.height=Math.floor(n*ut),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ct*ut,lt*ut).floor()},this.setDrawingBufferSize=function(e,n,r){ct=e,lt=n,ut=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)g(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){O(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(rt)},this.getViewport=function(e){return e.copy(pt)},this.setViewport=function(e,t,n,r){e.isVector4?pt.set(e.x,e.y,e.z,e.w):pt.set(e,t,n,r),F.viewport(rt.copy(pt).multiplyScalar(ln()).round())},this.getScissor=function(e){return e.copy(mt)},this.setScissor=function(e,t,n,r){e.isVector4?mt.set(e.x,e.y,e.z,e.w):mt.set(e,t,n,r),F.scissor(it.copy(mt).multiplyScalar(ln()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(e){F.setScissorTest(ht=e)},this.setOpaqueSort=function(e){dt=e},this.setTransparentSort=function(e){ft=e},this.getClearColor=function(e){return e.copy(sr.getClearColor())},this.setClearColor=function(){sr.setClearColor(...arguments)},this.getClearAlpha=function(){return sr.getClearAlpha()},this.setClearAlpha=function(){sr.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=C.has(t)}if(e){let e=M.texture.type,t=w.has(e),n=sr.getClearColor(),r=sr.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(te[0]=i,te[1]=a,te[2]=o,te[3]=r,P.clearBufferiv(P.COLOR,0,te))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ue=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gr,!1),t.removeEventListener(`webglcontextrestored`,_r,!1),t.removeEventListener(`webglcontextcreationerror`,ei,!1),A!==null&&A.dispose(),sr.dispose(),tr.dispose(),nr.dispose(),R.dispose(),L.dispose(),z.dispose(),gn.dispose(),hn.dispose(),B.dispose(),pr.dispose(),_n.dispose(),hr.dispose(),hr.removeEventListener(`sessionstart`,si),hr.removeEventListener(`sessionend`,ci),li.stop()};function gr(e){e.preventDefault(),et(`WebGLRenderer: Context Lost.`),le=!0}function _r(){et(`WebGLRenderer: Context Restored.`),le=!1;let e=pn.autoReset,t=ar.enabled,n=ar.autoUpdate,r=ar.needsUpdate,i=ar.type;mr(),pn.autoReset=e,ar.enabled=t,ar.autoUpdate=n,ar.needsUpdate=r,ar.type=i}function ei(e){g(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ti(e){let t=e.target;t.removeEventListener(`dispose`,ti),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){_n.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_n.releaseShaderCache(e)})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=sn);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ta(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=hn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;B.setup(i,r,s,n,c);let h,g=ur;if(c!==null&&(h=mn.get(c),(g=dr).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ln()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ln()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(dn.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mn.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function V(e,t,n,r){ue!==null&&e.isNodeMaterial&&ue.setObject(r,e),_t===!0&&ir.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,gi(e,t,r),e.side=0,e.needsUpdate=!0,gi(e,t,r),e.side=2):gi(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ue!==null&&ue.renderStart(e,t,n),D=nr.get(n),D.init(t),ce.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights(),ue!==null&&ue.updateLights(D.state.lightsArray),en=this.localClippingEnabled,(_t=ir.init(this.clippingPlanes,en))===!0&&ir.setGlobalState(this.clippingPlanes,t),ue!==null&&ar.render(D.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];V(o,n,t,e),r.add(o)}else V(i,n,t,e),r.add(i)}}),D=ce.pop(),ue!==null&&ue.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let oi=null;function si(){li.stop()}function ci(){li.start()}let li=new ii;li.setAnimationLoop(function(e){oi&&oi(e)}),typeof self<`u`&&li.setContext(self),this.setAnimationLoop=function(e){oi=e,hr.setAnimationLoop(e),e===null?li.stop():li.start()},hr.addEventListener(`sessionstart`,si),hr.addEventListener(`sessionend`,ci),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){g(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(le===!0)return;ue!==null&&ue.renderStart(e,t);let n=hr.enabled===!0&&hr.isPresenting===!0,r=A!==null&&(M===null||n)&&A.begin(j,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),hr.enabled===!0&&hr.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(hr.cameraAutoUpdate===!0&&hr.updateCamera(t),t=hr.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,M),D=nr.get(e,ce.length),D.init(t),D.state.textureUnits=R.getTextureUnits(),ce.push(D),tn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?N.setFromArrayCamera(t):gt.setFromProjectionMatrix(tn,ri,t.reversedDepth),en=this.localClippingEnabled,_t=ir.init(this.clippingPlanes,en),ae=tr.get(e,k.length),ae.init(),k.push(ae),this.info.render.frame++,hr.enabled===!0&&hr.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&ui(e,t,-1/0,j.sortObjects)}ui(e,t,0,j.sortObjects),ae.finish(),ue!==null&&ue.updateLights(D.state.lightsArray),j.sortObjects===!0&&ae.sort(dt,ft),(cn=hr.enabled===!1||hr.isPresenting===!1||hr.hasDepthSensing()===!1)&&sr.addToRenderList(ae,e),this.info.autoReset===!0&&this.info.reset(),_t===!0&&ir.beginShadows();let i=D.state.shadowsArray;if(ar.render(i,e,t),_t===!0&&ir.endShadows(),(r&&A.hasRenderPass())===!1){let n=ae.opaque,r=ae.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)fi(n,r,e,i[t]);cn&&sr.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];di(ae,e,n,n.viewport)}}else r.length>0&&fi(n,r,e,t),cn&&sr.render(e),di(ae,e,t)}M!==null&&ge===0&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),B.resetDefaultState(),_e=-1,tt=null,ce.pop(),ce.length>0?(D=ce[ce.length-1],R.setTextureUnits(D.state.textureUnits),_t===!0&&ir.setGlobalState(j.clippingPlanes,D.state.camera)):D=null,k.pop(),ae=k.length>0?k[k.length-1]:null,ue!==null&&ue.renderEnd()};function ui(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?N:gt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rn.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tn);let i=gn.update(e),a=e.material;a.visible&&ae.push(e,i,a,n,rn.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?N:gt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rn.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rn.copy(e.boundingSphere.center)),rn.applyMatrix4(e.matrixWorld).applyMatrix4(tn)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&ae.push(e,i,c,n,rn.z,s,t)}}else a.visible&&ae.push(e,i,a,n,rn.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ui(i[e],t,n,r)}function di(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),_t===!0&&ir.setGlobalState(j.clippingPlanes,n),r&&F.viewport(rt.copy(r)),i.length>0&&pi(i,t,n),a.length>0&&pi(a,t,n),o.length>0&&pi(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function fi(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=dn.has(`EXT_color_buffer_half_float`)||dn.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new a(1,1,{generateMipmaps:!0,type:e?ni:ie,minFilter:x,samples:Math.max(4,fn.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:an.workingColorSpace})}let i=D.state.transmissionRenderTarget[r.id],s=r.viewport||rt;i.setSize(s.z*j.transmissionResolutionScale,s.w*j.transmissionResolutionScale);let c=j.getRenderTarget(),l=j.getActiveCubeFace(),u=j.getActiveMipmapLevel();j.setRenderTarget(i),j.getClearColor(ot),(st=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),cn&&sr.render(n);let d=j.toneMapping;j.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),_t===!0&&ir.setGlobalState(j.clippingPlanes,r),pi(e,n,r),R.updateMultisampleRenderTarget(i),R.updateRenderTargetMipmap(i),dn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,mi(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(i),R.updateRenderTargetMipmap(i))}j.setRenderTarget(c,l,u),j.setClearColor(ot,st),f!==void 0&&(r.viewport=f),j.toneMapping=d}function pi(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&mi(o,t,n,s,l,c)}}function mi(e,t,n,r,i,a){ue!==null&&i.isNodeMaterial&&ue.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function hi(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function gi(e,t,n){t.isScene!==!0&&(t=sn);let r=L.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=_n.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=_n.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=z.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ti),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ea(e,s),d}else s.uniforms=_n.getUniforms(e),ue!==null&&e.isNodeMaterial&&ue.build(e,n,s),e.onBeforeCompile(s,j),d=_n.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ir.uniform),ea(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=hi(D.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function H(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=gi(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function _i(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=nu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ea(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ta(e,t,n,r,i){t.isScene!==!0&&(t=sn),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?j.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:an.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=z.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=D.state.lights;if(_t===!0&&(en===!0||e!==tt)){let t=e===tt&&r.id===_e;ir.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ir.numPlanes||v.numIntersection!==ir.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===hi(D.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?H(r,t,i,s,h):gi(r,t,i),ue&&r.isNodeMaterial&&ue.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),ee=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==_e&&(_e=r.id,w=!0),C||tt!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,nn.setFromMatrixPosition(e.matrixWorld)),fn.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),tt!==e&&(tt=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,R),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,R),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,R));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&cr.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=fp()),w){if(E.setValue(P,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&na(ee,T),a&&r.fog===!0&&er.refreshFogUniforms(ee,a),er.refreshMaterialUniforms(ee,r,ut,lt,D.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=re,t=0;for(let n of D.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution,ee.probesIntensity.value=e.intensity}nu.upload(P,_i(v),ee,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(nu.upload(P,_i(v),ee,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pr.update(n,S),pr.bind(n,S)}}return S}function na(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return he},this.getActiveMipmapLevel=function(){return ge},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,he=t,ge=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),rt.copy(e.viewport),it.copy(e.scissor),at=e.scissorTest,F.viewport(rt),F.scissor(it),F.setScissorTest(at),_e=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,rt.copy(e.viewport),it.copy(e.scissor),at=e.scissorTest}else rt.copy(pt).multiplyScalar(ut).round(),it.copy(mt).multiplyScalar(ut).round(),at=ht;if(n!==0&&(r=de),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(rt),F.scissor(it),F.setScissorTest(at),i){let r=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}_e=-1};function ca(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=fn.textureFormatReadable(e.format),t.__typeReadable=fn.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){g(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ca(o);if(u.__formatReadable===!1){g(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){g(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,fr.convert(c),fr.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=ca(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,fr.convert(u),fr.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await nt(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=fr.convert(t.format),_=fr.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,pe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,me);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){he=0,ge=0,M=null,F.reset(),B.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=an._getDrawingBufferColorSpace(e),t.unpackColorSpace=an._getUnpackColorSpace()}},mp={x0:-84,z0:-116,nx:169,nz:233,hill:"11138AILIC>:862.+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((()+/26:?FJJHC>6/*()*+*)((((((())**)(((((((((((((((((((((((((((((((((((*/475/+))(((((((((((((((((6679=CIJF@;86530,)(((((((((((((((((((((((((((((((((((((((((((((((((((((((()-16:@FMQROIB91+)*+*)(((((((()+,,*)((((((((((((((((((((((((((((((((((+05862.,,*)(((((((((((((((;<=?BGIHB<754320,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((*/5;AHPV[]XRH=3,**+*)((((((((*,..,)(((((((((((((((((((((((((((((((((),16996320.+)((((((((((((((=>@CGJJF?952110.+)((((((((((((((((((((((((((((((((((((((((((((((((((((((()+18@GOV]acaZNA5-+++)(((((((((),./,)(((((((((((((((((((((((((((((((((),158998752-*((((((((((((((9:=BHKJD=7421/-+*((((((((((((((((((((((((((((((((((((((((((((((((((((((((),2:BIPU[aff_RC7/,++)((((((((()+--+)(((((((((((((((((((((((((((((((((),/368:;;950*((((((((((((((248>EJIC=97530-*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((),18?EJNT[bd_SE:1-,*)((((((((()*,,+)((((((((((((((((((((((((((((((((()*-0369<<:71+((((((((((((((,-18@EFD@=;962.*)((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,049<@DJRY]ZRH>60-+)((((((((((*+,+*)((((((((((((((((((((((((((((((((()+-048::950+(((((((((((((()*,28?CDCB?=950,)(((((((((((((((((((((((((((((((((((((((((((((((((((((()**+-/136:@GNRROKC:3.,*(((((((((()+,,+*)(((((((((((((((((((((((((((((((((),/366641-*(((((((((((((((()-28?DFFDA>94.*((((((((((((((((((((((((((((((((((((((((((((((((((()))++***++,.27<BFIKKG?60-*)((((((((((*+,-,*)(((((((((((((((((((((((((((((((()*.1210.-*)(((((((((((((((()+/4;BHIIGD?80+((((((((((((((((((((((((((((((((((((((((((((((((()*+*+,,*)))))*,/48=BHLJC:3/+)(((((((((()*,--,*((((((((((((((((((((((((((((((((()+,-,+*))(((((((((((((((((*,04:BIMNMJD<2+)((((((((((((((((((((((((((((((((((((((((((((((((*,-,,--,*(((()*+.27>FKLG?60,*((((((((((()+,-,*)((((((((((((((((((((((((((((((((()))))(((((((((((((((((((),048=CJPSRNF=2+)(((((((((((((((((((((((((((((((((((((((((((((((),/0.-.0/,*)(()*+,/4;CILJC:2-*)(((((((((()*+,+*)))((((((((((((((()(((((((((((((((((((((((((((((((((((((()*.49>BFLQSQME;1+((((((((((((((((((((((((((((((((((((((((((((((((*.22/.0342/+)))+,-/39?EIID<3.+)((((((((((()*+*))))((((((((((((()*++*)(((((((((((((((((((((((((((((((((((,-17>CFILNNLHA8/*(((((((((((((((((((((((((((((((((((((((((((((((),143//279850-**+,.048<@CC@92.+*)(((((((((()***)))((((((((((((()+.0/.+)((((((((((((((((((((((((((((((((((/15<BFHIJIGD@;5-)((((((((((((((((((((((((((((((((((((((((((((((()-3530048;<:73/,+,.148;==<94/,,+)((((((((((()**))((((((((((((((*-3663/+))))((((((((((((((((((((((((((((((14:AEGGFED@<950+)(((((((((((((((((((((((((((((((((((((((((((((()+/4630159<?@>;61-+-048;;:63/,+++*)(((((((((()**))((((((()))((()+18<<82-++,,*))(())))(((((((((((((((((((((48?FHGDBA?<730,)(((((((((((((((((((((((((((((((((((((((((((((()+.37731259=ADEC>71,,/49;;840,*)*+*)((((((((((())))((())****)(()+/6=A@;5/-/11/,*))*+++*))((((((((((((((((((9=DIIFA>==:61-*)((((((((((((((((((((((((((((((((((((((((((((()+-28<941259>CFGGD>6/-05:<<:50+)()**)(((((((((((())((()+---,+)))+/5<BEC=72147840-,,--..-,**))(((((((((((((((@DIKJE@<;;:72.*((((((((((((((((((((((((((((((((((((((((((((((*,17?A<6247;@DFGGFB<4016:<=<82-)(()))(((((((((((((((()*-//.,*)),05;@DEB=967;>>940//01221/-,+*(((((((((((((((JLNNKE?9778740,)(((((((((((((((((((((((((((((((((((((((((((((*.4=DE?857;?BDDDEGFA93258:<=:5/*((()))((((((((((((((()+-..,*)),06;?BBA?<::=BED>85444566530.,*)((((((((((((((STTRLD=7434431,)(((((((((((((((((((((((((((((((((((((((((((()+07AHHA;9;>ABBBBEHIE=522369;:5/+)((())((((((((((((((((*++*)))+/49=??=;:::<AFJHC?<;:99;;961-+*)((((((((((((((XZYUME=720/00/+)((((((((((((((((((((((((((((((((((((((((((((),2:DJHA<;>@ABA@AEJLH?50./14763.*)(())*)(((((((((((((((())(()+-159;;975457:?EIIHECA><<==<71,*)(((((((((((((((Z]]YPG?940-,,+*(((((((((((((((((((((((((((((((((((((((((((((),3<FJHB==>@AA?>@EJMH?5.++-022/,)((()*+*)(((((((((((((((((()*-/1466530//0148>CGIIIFB>===;70+)((((((((((((((((Y]_]TJB<61-+*)((((((((((((((((((((((((((((((((((((((((((((((),3=FJGC@???@@=;=BHJG=3,))*-..,*(((()*++)(((((((((((((((((()+-/01210.,+,,-/37<AFIJHD@=<<961,*(((((((((((((()*Y]a_XOF@:50-+)(((((((((((((((((((((((((((((((((((((((((((((()+3=EHGDB@>>>=:89=CFD<3,)()*++)((((((*+*)(((((((((((((((((()*+,-...,+*))*+-037;AFIJHDA?<9751-*(((((((((((()*,W]bb]SJD>951.+)((((((((((((((((((((((((((((((((((((((((((((((+2<BEDCB?=<;:6459?CA;3-)(()))((((((()))(((((((((((((((((((())**+++*))(()+-0246;AFJJIGD@<;;94.*((((((((((((*+V[bd_WOID?:62-*((((((((((((((((((((((((((((((((((((((((((((((+2:?@@@?>;:963138=@>93.+)(((((((((((((((((((((((((((((((((((((()))))((()+-01236;AFIKKHC?>@@<4-)((((((((((())TZbfc^WQKE?:5/*(((((((((((((((((((((((((((((((((((((((((((((),29=>==<;98740027;=;730-+*)((((((((((((((((((((((((((((((((((((((((((((()+-/0026:?CGIHDA@BDA90+)(())****))((TZciie_YQIB<6/*(((((((((((((((((((((((((((((((((((((((((((((*.4:===;:87651./269974210.,*)(((((((((((((((((((((((((((((((((((((((((((())+,--.048<@CDB@@BCB<5.+**+-./.-,*)(TZckmje]TKC<5.*(((((((((((((((((((((((((((((((((((((((((((()+18<>?>;86542/-.0354201222/,)(((((((((((((((((((((((((((((((((((((((((((((()**++-048=@@?>>@A@>93/..024431.+)(RXbilje^ULD=6.*(((((((((((((((((((((((((((((((((((((((((((()-4:>??>:6321/-,-/11/..03442.*(((((())((((((((((((((((((((((((((((((((((((((()))*+.49>AA><<=>>>=:754456652.+)(OT]eigb]VOIB90*((((((((((((((((((((((((((((((((((((((((((((*/6;=>><841//-,,,-.-,+,03664/+)((()***)((((((((((((((((((((((((((((((((((((((((()*-4<CGGC>;;;<=??=;976542/,**+IOW_cb]YVSOH=2+((((((((((((((((((((((((((((((((((((((((((()+16:;;;951/-,,+,,,+*)*-147750,)(()*,-+)((((((((((((((((((((((((((((((((((((((((((),2;DLNKE?;99;=?@?>:741/,*+.1DJRZ^]XUUVTMA4+(((((((((((((((((((((((((((((((((((((((((((*-36788862/-,**+,,+*))*-147862-)((*-/.+)(((((((((((((((((((((((((((((((((((((((((((*.6@JQRME>9679<>@A@<61,**-4:AGOWZWRPRVWQD6,)((((((((((((((((((((((((((((((((((((((((()+056556630.-+))*++*)((*,025651,)(),/0-*(((((((((((((((((((((((((((((((((((((((((((()+08BKQQKC<6457:>CEC<3,)*09@@FNTUQLKNTWRE7-)((((((((((((((((((((((((((((((((((((((((()-26532332/-,*)()**)((()+.0243/+))*.10,)((((((((((((((((((((((((((((((((((((((((((((()+07@IMLG?83126;BHH@6-)+1:A@FMQPKFFKRVQF8.)(((((((((((((((((((((((((((((((((((((((((*.3530/0210-+)((())((()*+-011/,)(*-12/+)(((((((((((((((((((())*****))((((((((((((((((()+/5=DFD?82//16>DF@5-*,2:?BHOQMGBCHOSQG:/*(((((((((((((((((((((((((((((((((((((((()+/330-,.121/,)(((((()*+-.022/,*(),153.*(((((((((((((((((()*+,-./00/-,*))((((((((((((((()*-39<<950-,-16<>:2+*.4:>EKQRME@@ELQPH;0*((((((((((((((((((((((((((((((((((((((((),/1/,*+.1331-)(((()*,/2346750+)(*0783-)(((((((((((((((()*,.0124699742/-+)((((((((((((((((*,03320-+**,/342.**.5;?GMRSNE>=AHOPJ=1*((((((((((((((((((((((((((((((((((((((((),..,*)*.2442-*(()+-059;<<=<81+(),4;:3,)((((((((((((((()*-03578:=@A?<962/,*)((((((((((((((()+---+*))))+,--*))-29=FKQRMD=:=ENRL@3+((((((((((((((((((((((((((((((((((((((((*,-,*))*.2441,)(*,04:@EGFEEA:1+().7=:2+)(((((((((((((((*,058:<>@ACDCA?<952.+)((((((((((((((()**))((((()))))((*.38BGMOJB;8;DMRNB5,((((((((((((((((((((((((((((((((((((((()*,-+)()*-133/+))+/5;BIMONMJD:0*(*/7<70*((((((((((((((()+/49<>@ABCDEDDCA>;73/+)((((((((((((((((((((((((((((((((*-1=BHJG@96:BKQNB5,)(((((((((((((((((((((((((((((((((((((()*,,*)()*-021.*(),17>FLOPPPLD8.)(*/683-)(((((((((((((((),06;>??@@ABCCCCCA?<83/,*((((((((((((((((((((((((((((((((*,8<BED?968?GMKA4,)(((((((((((((((((((((((((((((((((((((()*++*)()*,.0/,)(),17=CFHJLMI@4+)(*/440+)(((((((((((((((),059::::;<=>>?@@A@?<840,)(((((((((((((((((((((((((((((((()47<AB?:66;BGF>3+((((((((((((((((((((((((((((((((((((((()**))(()*,..-*)()+/38;=>@CEB:0*((*.11-*(((((((((((((((()+.134444456789:;<=>=;74/+)((((((((((((((((((((((((((((((((/38<?>:657<A@91*(((((((((((((((((((((((((((((((((((((()**)(((()*,-,+)(((),.13446:<:3,)()*-/.+)(((((((((((((((()*,-......./01234689;:962-*)(((((((((((((((((((((((((((((((,/37;<:6347::5.*((((((((((((((((((((((((((((((((((((()***)((()**+,+)((((()*,../0342.*(()*,-,*(((((((((((((((((()**********++,-/024678630,*((((((((((((((((((((((((())))))*+.16996212551,)((((((((((((((((((((((((((((((((((((()**)(((()**+,+)((((()*+,,,-//-+)()*+++*)((((((((((((((((((((((((((((()))**,-/135542/+)(((((((((((((((((((((((()*,--,()*-16862/011/+)(((((((((((((((((((((((((((((((((((()***)(((())+,,,*)((()+,,,,---,*)))++++*)(((((((((((((((((((((((((((((((((())*+-/12321.*(((((((((((((((((((((((()+.133(((*.3762//00-*((((((((((((((((((((((((((((((((((((()****)(((()+-..,+*))*./.--./-+)(),..-+*)((((((((((((((((((((((((((((((((((((()*+-/111/,)((((((((((((((((((((((()+0589((()+04520/1/,)(((((((((((((((((((((((((((((((((((((()***)(((()+-/00/-*)+/20..//-*()+/21.+*)((((((((((((((((((((((((((((((((((((((()+,.000-*((((((((((((((((((((((((*07:;((((),021//10,)(((((((((((((((((((((((((((((((((((((()*++*)((()+-/132/+)+/1/-,-,+)()-353/+)((((((((((((((((((((((((((((((((((((((((()*,.//-*)(((((((((((((((((((((((*/599(((((*,..-.0/+)(((((((((((((((((((((((((((((((((((((()*,+*)((()*+-/11.*)*,-,****)((*/474/+)(((((((((((((((((((((((((((((((((((((((((()*,-.-+)((((((((((((((((((((((()-244)(((((*+++-/.+)(((((((((((((((((((((((((((((((((())(()+-,*)(((())*,..,)(()*))((((((*.452.*)(((((())((((((((((((((((((((((((((((((((((()*,--,*((((((((((((((((((((((((*./.*))((())))+,,*(((((((((((((((((((((((((((((((((()*))(*,-,*)((((((()++)(((((()))((((*.230,*(((((())((((((((((((((((((((((((((((((((((((()+,,,*)((((((((((((((((((((((()+++,+*)(((((()*))((((((((((((((((((((((((((((((((()*+*)(*+,+)((((((((())((((())*+*)(()+.00-*)(((((())((((((((((((((((((((((((((((((((((((()*+,,+)(((((((((((((((((((((((()))/.+)(((((((((((((((((((((((((((((((((((((((((()*,,+)()++*)(((((((((((((())*,./-*))+-01.+)((((((((((((((((((((((((((((((((((((((((((((((()*+,+)(((((((((((((((((((((((((((20-)((((((((((((((((((((((((((((((((((((((((()*-0/,)()**)(((((((((((())*+-/1330-+,.243/+)((((((((((((((((((((((((((((((((((((((((((((((()*+,+*(((((((((((((((((((((((((((41-)(((((((((((((((((((((((((((((((((((((((((*-130,)(())(((((((((((()+,.03677740/036850+)((((((((((((((((((((((((((((((((((((((((((((((((*+,+*)((((((((((((((((((((((((((30,*))(((((((((((((((((((((((((((((((((((((()+/330,)((((((((((((((()+/257:<;:7522357861,)(((((((((((((((((((((((((((((((((((((((((((((((()+,,+)((((((((((((((((((((((((((0.,+++*)()))((((((((((((((((((((((((((((((((*-020-*((((((((((((((()*.37;>AA=85222346640,*(((((((((((((((((((((((((((((((((((((((((((((((()+--,*((((((((((((((((((((((((((...00/-+*+++)(((((((((((((((((((((((((((((()+.//-+)(((((((((((((()*,05:>BDC<40//011121/,*((((((((((((((((((((((((((((((((((((((((((((((((),./-+)(((((((((((((((((((((((((01467530000.+)(((((((((((((((((((((((((((()*-..,*)((((((((((((((()+/37;?CD@8/++,------,+)((((((((((((((((((((((((((((((((((((((((((((((((),/0/,)(((((((((((((((((((((((((79;<<;977763-*((((((((((((((((((((((((((((*,..,*)((((((((((((((((*-16:=?A@:2+))***)))))))((((((((((((((((((((((((((((((((((((((((((((((((*-010-*(((((((((((((((((((((((((?ABB@><<<=:5/*))((((((((((((((((((((((((()*--,*)(((((((((((((((()*.38<==<93-)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+.232/+)((((((((((((((((((((((((GHHEB>=>??<6/+**)(((((((((((((((((((((((()*,+*)((((((((((((((((()+.49<<:72.*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((),04652-)((((((((((((((((((((((((KLLID?=>?@=71-++*)))(((((((((((((((((((((()*)(((((((((((((((((()*,059:951-*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*-27:95/*((((((((((((((((((((((((JLMKGA=<>?>:40.-,++*)((((((((((((((((((((((((((((((((((((((((()*,0489840-*)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+/4:>>92,)((((((((((((((((((((()*DFIJGB<:<?@>:6320/-,+)((((((((((((((((((((((((((((((((((((((()+-05:<:50,*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*.27=BB<4.*((((((((((((((((((()*-0;=@CC?979>BC@<9862/.,*)((((((((((((((((((((((((((((()))((((()+.25:==81,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((*,05;AFE?7/*((((((((((((())**+,.17<668::8424;ADC@?>;50-+)((((((((((((((((((((((((((((()*+*)(((()-28<?>;5.*((((((((((((((((((((((((((()(((((((((((((((((((((((((((((((((()+/38>DHFA81+)((((((((((((),/136;AIO543210.-06<@@@AB?70+))((((((((((((((((((((((((((((()+,+)((((*.5=BB>70+)((((((((((((((((((((((((((())(((((((((((((((((((((((((((((((()+.26;AGHFA91+)((((((((((()+06=CJPW_f641.,+**,069:<@C@8/*)((((((((((((((((((((((((((((()+--,)(((().6?EC<3-)(((((((((((((((((((((((((((()))(((((((((((((((((((((((((((((()+.159>DGGD?81+)((((((((((().6BMXaglsy530-*)((),/136<@>70+)(((((((((((((((((((((((((((()*-00-*(((()-5?DB:1+)(((((((((((((((((((((((((((()))))(((((((((((((((((((((((((()*+.148<@DFDA<6/*((((((((((((+3@P`mty}431.+)((()*,-18<<61-+)(()))((((((((((((((((((((((),0440+)((((+2;A?8/*(((((((((((((((((((((((((((((()**))(((((((((((((((((((((((()*,.148;>ACCA=93-)((((((((((()-8I[lw|~542/,)((((()*.5::741/,***+*)(((())(((((((((((((()+/4773-)((((*/7<;6.*(((((((((((((((((((((((((((((()*+*))((((((((((((((((((((()*+,/147:>AAA@=950+)(((((((((((*0=O`muvwz763/,))((((()-3:<:8640.-..,*(()***)(((((((((((((*.37873.*((((),1672,)((((((((((((((((((((((((((((((()**))(((((((((((((((((((()*+-/1468<@BA?<951,)((((((((((((+3@P_hlmnt~851.+++*)(((),3:==<;963221.+))*++*)((((((((((((),279863.*(((((*-11.*(((((((((((((((((((((((((((((((())*))(((((((((((((((((((()+,.13579<@A>;841-*(((((((((((((,4BP[behls}630-,...+)(((+18<<=>=;8763/,*+,,+*)(((((((((((()-49:841-*)(((()*,-+)((((((((((((((((((())))(((((((((()))(((((((((((((((((((()*,.02468;=>=:730-*)(((((((((((()-6COY_diow42/./131.+)((*.489:=?><;850-,--,*)((((((((((((()-48851.,*(((((()**)(((((((((((((((((((*,..,*(((((((((((((((((((((((((((((((()*,.0257:<=<962.,*)((((((((((((().7CNW_gou{421125641-*(()+03459=?><9510010-*((((((((((((()*.3640-+))(((((((((((((((((((((((((((()-2783-)((((((((((((((((((((((((((((((()*,.0369;<;951-+)(((((((((()***)+09DNWaluz~443469:840,)(()+-.049<=;9744553.*(((((((((((((*-132/,*)((((((((((((()((((((((((((((((*/8AC;2+)((((((((((((((((((((((((((((((()+-0479:9741-*)((((((((()*-/0.,-2:DMWbnvz{|}4336:=><83.+)(()*+,048999889:95/*((((((((((((),143/+)(((((((((((((()*))((((((((((((((*/:FIA5-)((((((((((((((((((((((((((((((()*-0467752/,*)((((((((()+/4652/04<DLUakqsrrs0026<ACA<72-)(((()*,03678:<>><60+)(((((((((((*.352,)(((((((((((((()*++*)((((((((((((().8DHA6-)((((((((((((((((((((((((((((((()*,/2442/-+)(((((((((((+07<=94238?FLS[bfggfg,-/5=DGE@:4.*)(((((*-0368:=@@<5/+)(((((((((((*/440+((((((((((((((((*+,+*(((((((((((((),4>B=4,)(((((((((((((((((((((((((((((((()*,.//,+))(((((((((((*/7@B?:658=DJMPSWZ]][[)*-4<CGFB<60,*))((()+/3568;?>:3.+*)((((((((((*.22-)(((((((((((((((()+-,+)(((((((((((()+18;81+(((((((((((((((((((((((((((((((((()*++*)(((((((((((((),4>DD?978<BINOMLMPRRRQ(),29@DDA=940-,+)(()+/24569<;71-+*)(((())(((()-0/+)(((((((((((((((()*,,+)(((((((((((()+0684/*(((((((((((((((((((((((((((((((((((())(((((((((((((((*09BEA<88:>ELQQMIGHJJIH()+06;?AA@=8410.+)()+.133589851.+*)((()))(((()+--*(((((((((((((((((()**)((((((((((((()+1673.*((((((((((((((((((((((((((((((((((((((((((((((((((((),3<AA=9779>EMQROICAAA@?((*-16:=ABA<742/,)((*-/01367641.+)(((()*)(((((*++)((((((((((((((((((())((((((((((((((),3884.*((((((((((((((((((((((((((((((((((((((((((((((((((((*.4;>=:7557<DKPRPIB<:988(()+-04:@DC=742/,)(()+-.0245430-+)(((()))((((()**)(((((((((((((((((((((((((((((((((((*.4995/*(((((((((((((((((((((((((((((((((((((((((((((((((((*-15898631039@GKMLG?84321((()*,07>CB<62/-*)(()*+,.13431.+)((((())((((((())((((((((((((((((((((((((((((((((((()*.37850+)((((((((((((((((((((((((((((((((((((((((((((((((()-1454321.,,/5<ADED@:3/--,(((()*/5=A@:4/,*)(((()*+.1442/,*(((((((((((((((((((((((((((((((((((((((((((((((((((((*,03542-*(((((((((((((((((((((((((((((((((((((((((((((((((*.231/.-,*))+17<=<:73.+**)(((((*/6=?>82.+)(((((()+.3552/,)(((((((((((()))))(((((((((((((((((((((((((((((((((((()*,.1341-*)(((((((((((((((((((((((((((((((((((((((((((((((*,..,+**)((()-26642/-*)((((((()+18=>;72.,*)((((()*.3652.+)((((((((((()+,,+))((((((((((((((((((((((((((((((((((((()+.3673.+)(((((((((((((((((((((((((((((((((((((((((((((()***))(((((((*.00-,*)(((((((((),29==9520.+)((((((*.2430-*)(((((((((()+-/.+)((((((((((((((((((((((((((((((((((((((()-3:=<70*((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,+*)(((((((((((),27;:7421/-*((((((*-010-*)(((((((((((),./.+)((((((((((((((((((((((((((((((((((((((()-4=DE?5,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()))(((((((((((((),058852100.+)(((((),..,*)(((((((((((()+-.,*(((((((((((((((((((((((((((((((((((((((()-5?HJD7-)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())(((()+.25530/00.,)((((()+,+)((((((((((((((()++*)(((((((((((((((((((((((((((((((((((((((()-5@IKD7,)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*++,,(((((),0221/.///,*((((()*+*)(((())))(((((((()))(((((((((((((((((((((((((((((((((((((((((*.6AJKC6,((((((((((((((()))(((((((((((((((((((((())(((((((((((((((((())*))*,.1357((((()+.00/.-.//-+)(((()++*))))*+,+*)((((((((((((((((((((((((((((((((((((((((((((((((((),19DLLC6,)((((((((((((()***)(((((((((((((((((((()**)((((((((((((((()*+-.-,,/37<@C((((()*-./.---./.,*(((()+,,,,+,-./-+)((((((((((((((((((((((((((((((((((((((((((((((((((*.4>IQOE7-)((((((((((((()*++)((()))))((((((((((()+,,)((((((((((()***+.26630025:@FJ((((((*+---,,,-./.+)((()+.0000000/-+)((((((((((((((((((((((((((((((((((((((((((((((((((*/8DPXUI;0*((((((((((((()*++)(()+--,+))(((((((()+./-*((((((((()*,...17>A?:6557:?DH(((((()*+,,,++,-..-+)(()+.2444421/,*(((((((((((((((((((((((((((((((((((((((((((((((((((*1;IV][OA4-)((((((((((((()))((),0331.+*))(((()),/22.*(((((((()+.25548@HLHA<:::;>AC((((((())*+++*+,-.-,*(((*.1445431/,)(((((((((((((((((((((((((((((((((((((((((((((((((((+2>LX__UH;1,)(((((((((((((((()+06:;72.,+**)))*,0474.*(((((((),06<?>;=DLPMGA>=>@BBB((((((((()*****+,--,*(((),.012221/,)((((((((((((((((((((((((((((((((((((((((((((((((((),4@MV]^YOC91,*)((((((((((((()*-3:@@<620/.,+++-05:<70*((((((),19AIMJD?BHMOLGBACGJJH******)((())))*++++*)((((*+,-//0/-+)(((((((((((((((((((((((((((((((((((((((((((((((((()-5AMTX[ZUMC:4/,*)))(((((((()*-17>CD@;7531/.--/39@B<3,)((()*-2;EOX]WMC?AGNQNIEGNTTR,,,-.-,*((())))***))(((((()*+--,+*)((((((((((((((((((((((((((((((((((((((((((((((((((()-7CLQTUWWSLE>72.,+*)(((((()+.38>CEEB?<97541/-/4<CFA7.)(()+.3<GS_hkdWJA>BLTVQLLRX[Z--./00.+)((((()**))((((((((*+,+*)((((((((((((((((((((((((((((((((((((((((((((((((((((().8DLOOPRTTRMG@93/-+)((((()*.4;AEGGECA><::961./3:AEC:0*(),05<GTbowxqcUH@@IU]ZSPQVYZ--../0.+)((((()**))((((((((*++)(((((((((((((((((((((((((((((((((((((((((((((((((((((((*/9DLNLLMOPQOLF@83/,*(((((),18@GJJGCA@?>?@?:3/.16<BB;1+)*/6=EP_n{{oaRE@FS^a]TPPRT.-,,,-,+)(((()*+++*)((((((()*))(((((((((((((((((((((((((((((((((((((((((((((((((((()))+0:ELMKIIJKLLKHC<50,*((((()-3:AGJIEA??@BDFD>50/04:@A;1+),3=FNYgvzlZI?CP^fcZQLJK0.,+****)(((()+---,+*((((((()((((((((((((((((((((((((((((((((((((((((((((((((((((()*+,.2;ELNKGEEFFGGFB;4/+)(((((*-39>CFEB>=>BFKLH@72014:?@:1*).8EQZbmzt`K>?K]gh`ULHF31.+)))))((((*,.//.-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*-/25<DKMJFCBAABBA?:3.*)(((((*-269<?@?<;=CJPPI@720039?@;1+*0>O]gnu~xcL=;FWdgcZQKH530-*)(((((()+.111/-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,/36;BHJIEB?=;;;;;83-*((((((*-13468:;:9<DMROF=50-.29?A<3++2BUgsz~ycL<7?MZab]WRO530-+)((((((),02320-+)((((((((((((((((((((((((((((((((((((((((((((((()))))((((((((()+-038=CGHFB>:7555762-*((((((*-011125788;CKNJ@81-*+08@C?6-+2BWkyt_J:47BNX^_]ZY20.,*)((((((),/3430.+)((((((((((((((((((((((((((((((((((((((((((((()*++,,+*)(((((((()*+.28>DIIFA;51/0231-*((((((*-/0.-.0368:?EGB:3.*)*0:CFB8/+1@Tgv|mYF9129DQZ`cde.-+*)((((((()+.1220.+)((((((((((((((((((((((((((((((((((((((((((()*+-/1220-*)((((((((()*-29AJOMG>6/,,-/.,*((((((*-00.,,-04789<=940,)(*1=GJD9/+/:J[ju|}{z{zseUF:2/4>KV`glo+*)((((((((()*-/010/-*((((((((((((((((((((((((((((((((((((((((()*,.148:;:71-*(((((((((((*-3=IRSMC80,*+++*)((((()+.121/--/24333320.+)(+3?JKC7-*,3>KXckljjlnkbVJ>4/1:FR]gnq))(((((((((()*,./010.+)((((((((((((((((((((((((((((((((((((((()+.248=ADDB=6/+)(((((((((((*.7DPUOE:3.+*)))(((((()+/467520/00.-,,,,+*((+2?HH>2,*+.3;FPWXWW]`b`ZQE8008CNYbhj(((((((((((()*,-./00/+)((((((((((((((((((((((((((((((((((((((),169;?DIKLIC91+)((((((((((()+2>JQND;51.+)((((((((),17<=;852/,*))))))(((*/9A@7/,-../28?EGGINTY]]WJ<1/5@JRY]](((((((((((()*,-....-*)((((((((((((((((((((((((((((((((((((((+07;<=?DIMOMF;2+)(((((((((((().8DLKD=840+)((((((((*-3:??=:73.*)(((((((((),2771-/34200148;>AFLSZ^ZN?3.2:BHLMM(((((((((((()+-.-,++*)((((((((((((((((((((((((((((((((((((((),389889<BGKJC:1+(((((((((((((),3>HJF@;60,)((((((((*.4;>=:752.*((((((((((()+./--39:8532137=CHNU]`]QA4--28<?@@((((((((((((),..-*)))((((((((((((((((((((((((((((((((((((((()+/2100136:?@<60*((((((((((((((*0;FLIC=70+)((((((((*/5;<:75430,)((((((((((()***.6=?=;:7449BIPW^dgaTC5.,/2579:((((((((()))*-..,)((((((((((((((((((((((((((((((((((((((((((()*++*+++-/2330-*((((((((((((((*0:FNLF?6/+)((((((()+06;<:768861,*(((((((((((((+1:ACBA@=87<EOW`ioofVE810355579((((((()****+-.-+)(((((((((((((((((((((((((((((((((((((((((((((((((())*++,,+)((((((((((((()+0:GPPI?6/*(((((((()+17<=<:<?A>81,)((((((((((((+3>EGGGFC=9=FP[fryvjYH:45:<;::;((((((()+,,,,,,+)((((((((((((((((((((((((((((((((((((((((((((((((((((((())))((((((((((((((),2;GPQJ?6.*(((((((()+17<?@@CHKG?6/+)(((((((((((,4?GKLLLHA<=EO]iw~zl[J=7:@DC@>=((((((()+-.-,+*)((((((((((((((((((((((((((((((((((((())(((((((((((((((((((((((((((((((((((*.4=HOOI?5.*(((((((((+06;?CGMRSNE:1,)(((((((((((+3>GMPQQMGA@FP]lz{m]L@:=DJKHCA((((((()+-.-+))(((((((((((((((((((((((((((((((((((())))(((((((((((((((((((((((((((((((((()+/6?HLLF<4.*(((((((((*/5:?ENVZYQF;2,)(((((((((()+1:EMRTUSNHGKS`o||n^OD>@GORPKH(((((()*,..-*)((((((((((((((((((((((((((((((((((((()**)((((((((((((((((((((((((((((((((()*,07@FIGA92-*(((((((((*/49>GR]`[PD:2.+)(((((()*+,-17@IOSUVTQOQXcp||o`SICDJRWWTP((((()*,-..,)((((((((((((((((((((((((((((((((((((())))((((((((((((((((((((((((((((((()))*+-07?DEB=50,*(((((((((+/48>HU_aZNC;740,*)((()+-01247=DJNQTWXXZ^fq{{pcWNIHLSY[[Y(((()+.///-*)((((((((((((((((((((((((((((((((((((()))((((((((((((((((((((((((((((((()*+++,-/4;@@>82-+)(((((((()+047>IV__XMD@>=83.+*)(),/36789;?DFJOU[^`djry|xod[TOLMRX]``((((*.121.,)((((((((((((((((((((((((((((())((((((()(((((((((((((((((((((((((((((((()*+----,.17;<:4/+*(((((((((),037>JU[YSKEDED@:51-*()*-158999;>?BGOW^bgkpttqkd^YUPORX^ce((()+/330-*)((((((((((((((((((((((((((((()((((((((((((((((((((((((((((((((((((((((((*,.0/.--.37972-*)(((((((((),/26>IQTQKFDEGFC>;72,)()*-15776789;?FOX_dhjjifb_^]YTQQV]cg(()*,022/+)((((((((((((((((((((((((((((())(((((((((((((((((((((((((((((((((((((((((()+/110.,-04751,*)((((((((()+-/4=FKKHC@@CEC@=;83,))*,.035533468;@HQX]`_^]ZXY[]YTPORX_d()*+.010-*((((((((((((((((((((((((((((()))(((((((((((((((((((((((((((((((((((((((((()+.1210.-.2540,)((((((((((()+.3:@CB?<;=@@=9653/+)+/35789853479;?FNTWWURPNMPTUTOJHJPX])*,-/00/,)((((((((((((((((((((((((((((()*)(((((((((((((((((((((((((((((((((((((((((((*-02320..143/+)((((((((((((*,17;<;977:=<72/.-*)*/7>ABCB?;78<>?BHOTURMHEBBDHJHEA?AGNS,-..///.+)(((((((((((((((((((((((((((()**)((((((((((((((((((((((((((((((((((((((((((()+.134310132.+)(((((((((((()+/47875348;93.+*)((+2=GLOPOJD>>BEFGKQUTOGA<878:<;9767=CH//.....-*((((((((((((((((((((((((((((()*+)((((((((((((((((((((((((((((((((((((((((((()*-147741231-*)(((((()))(())*.26642015861,)((((+3>IPVYZUMFEHKLKMQUSMD<61//0000/./38<10.-,--+)(((((((((((((((((((((((((((()*++)((((((((((((((((((((((((((((((((((((((((((((*-169:73110-*)(((((()***++++-1552/-/2430,)((((+1;EMU]`^VNKLONLLOSRKA93.+*++,,+++-021/-++,+*)(((((((((((((((((((((((((((()+,,)((((((((((((((((((((((((((((((((((((((((((((*-27;=9410.,*(((((((*+,.021.-/120-+-/0/-+)(((),2:AHPZab]TNMNLIHKONH>61.,,,-...-,++,.,*)**))(((((((((((((((((((((((((((((),.,*(((((((((((((((((((((((((((((((((((((((((((()-27=?<50.-+*(((((()*,/48:71,,--,*)*+,++*)((().5=BGMU]a^WPKHEBBEIIC:411111356641/-+**)(()(((((((((((((((((((((((((((((((*-/-*(((((((((((((((((((((((((((((((((((((((((((()-28>A>70-,+*)((((()+/4<AA<3,)**))()))))))(((*/8@EGJPV[[VOHB=:;=@@<6226899;>@?=9620))))(((((((((((((((((((((((((((((((()+.0-*(((((((((((((((((((((((((((((((((((((((((((()-29?B?92.,+*)(((((),1:DJH?4,)((((((((((((((()-5=BDFINSURLE=6345774104;?ABDGIIFB>;9()**)(((((((((((((((((((((((((((((((),01.*((((((((((((((((((((((((((((((((((((((((((((*.3:@CA;4/,+*)(((((),4?LQMB6-)((((((((((((((()+05:<>AFJMMIC:2...//.-/5<CGIKOQQNJHFD()**)((((((((((((((((((((((((((((((()-12/*((((((((((((((((((((((((((((((((((((((((((((*/5<ACA<60-+*)((((()-5BOUOD7.)((((((((((((((((),/259<ADGGF@80+******-2:AGKPUXXVSRRR()))(((((((((((((((((((((((((((((((()-240+((((((((((((((((((((((((((((((((((((((((((()+07>BC@;60-+*)((((()-5ANSOD9/*((((((((()**)(()*,/258=@BBBA=6.*((((()+.5<CJQX]^]]]^`((((((((((((((((((((((((((((((((((((*.351+)(((((((((((((((((((((((((((((((((((((((((()-3:@BA=94/,+*)(((((),3>HMJB90*(((((((()+-.,)(),047:>BDC?=:72,)((((((),17>GPW^bddgjm((((((((((((((((((((((((((((((((((((*.573-)((((((((((((((((((((((((((((((((((((((((((*/6=AA>:51-*))((((((),29@CB>6/*((((((((),01.*))-16;?DGHD>841-*((((((()+/5;CLT]djmqvy((((((((((((((((((((((((((((((((((((*.6:6.*(((((((((((((((((((((((((((((((((((((((((),19?A?;62.+))((((((()+058::83-)((((((((),131,))+/4:@EIID;3.+*)((((((()+.38?GP[fov{((((((((((((((((((((((((((((((((((((*/7<91+(((((((((((((((((((((((((((((((((((((((((*.5=AA=73/,*)(((((((()*-01232/,)(((((((()+1651,))+/5:?CD?7/+))(((((((()*,05;CMZgr{(((((((((((((((((((((((((((((((((((().8?=4,)(((()))(((((((((((((((((((((((((((((((()-2:@B@:40-+)(((((((((()+,,-./-+)(((((((((+29<82,**+.158961,))**)((((((()*-18@KWepx(((((((((((((((((((((((((((((((((((().8AA9/*(((())))(((((((((((((((((((((((((((((()+07>BB=61.+*)(((((((())))))*+,-,*(((((((((+3=CA:3/,**+-./.,+++,,*)((((((()*.4<FR]gov~(((((((((((((((((((((((((((((((((((().9DG?3,)(((()**)(((((((((((((((((((((((((((()+.4;AC?93.+*)((((((()***)(((()*,+)(((())(((+3?HIB;61.+***++,./00.+)(((((((()+/6?HRZbktz(((((((((((((((((((((((((((((((((((().9FLE9/*(((()***))((((((((((((((((((((((((()*.38>A@;5/,*)((((((()+-.-+)(((()**)((()**)((+4BLOJC>940.---.157741-*)(((((((()+07?GPXbls(((((((((((((((((((((((((((((((((((()-9GOK?3,)(((()*+**))(((((((((((((((((((((()+.27<?@<60,*)((((((((*-121.+)(((())(((()++*)),5CMQNJGB=854456:>@?:4/-,+)(((()))+.29AJT_jq(((((((((((((((((((((((((((((((((((()-8GQPE9/*((((()*++**))(((((((((((((((((()*,/27;>?=82-*)(((((((()+.3552.+)((((((((()+,+)*-6AJOPONLHC>=>>@DHIF?72110,)(()+-..037>HS`lt(((((((((((((((((((((((((((((((((((()-8GSUL?4-)((((()*+++*))((((((((((((((())+.148<>><82-*)((((((((((*-15640,)((((((((()*,,,,/6?EJMPRSQLGFFGHLPPKB835871+))+035667:?GS`mu(((((((((((((((((((((((((((((((((((()-7FSYRF;2,)((((()**++**)(((((((((((())+-158:=??<82-*)((((((((((()*.232/+)((((((((((*-02237>DHKOSVWTOMMNPSUSKA858>>8/**-4:>??>?BHQ]iq(((((((((((((((((((((((((((((((((((()-7ES[XNC80+)((((())****)((((((((())*+-/38<>>>><72-*)((((((((((((()+-/.,*)))((((((((+06:99<BHLNQTXZYUSTUVXWQH>76<CE>4,*.6=BDDDDFIOYbh(((((((((((((((((((((((((((((((((((()-6DR[[TK@7/+)(((((()))))((((((())*,.036:>@@?=;71-*)((((((((((((((()*++*)))))((((((),4;??>BJRVVWY[^][Z[]][VND;79@GJC8-*-4;?ABCDEHMT[`(((((((((((((((((((((((((((((((((((()-5AOY[YRI?5.*)((((((((((((((((()+-047:=@AA?<961-*(((((((((((((((((()))((())(((((((*.6=??@GQZ^^^_abcbbcdc^UKA:8:AIKE:/*+0578:<>ADIPVZ(((((((((((((((((((((((((((((((((((()-3>KUZZWQG=4.*)((((((((((((((((),/39>ACB@>:841-*)(((((((((((((((((((((((((((((((((+06:;;?FPY^__adfghikliaUJB<:;AHID9/*)+./0148<AGNTX((((((((((((((((((((((((((((((((((((),2<HRWYXUOE<4.+)((((((((((((((()+.4:ADC@<8530-*)((((((((((((((((((((((((((((((((((*.2446;BJPTVY]adgiloplcWME@==@DE@6.)()***,05<CJQW[(((((((((())))((((((((((((((((((((((),1:FOUXXVSMD<5/,*)((((((((((((((),17>A@;730.,*)((((((((((((((((((((((((((((((((((()+--.05:?CFIMSX]`dgklibYQKFB???>92,)((())+/7@JSZ`c((((((((()*,-+)(((((((((((((((((((((),1:EOUWWVTQKD<50-+))(((((((((((((*.39<;62.-+*)((((((((((((((((((((((((((((((((((((()))*+.1358<AGKOSW]_aa]YUQLF@=:73.*(((()*,19DP[chk(((((((((*-00-)((((((((((((((((((((()+1:DNUXXVTROJD=62.,*))((((((((((()+05862.,*))((((((((((((((((((((((((((((((((((((((((())*++-/38<?ADHMQSUVVVSNHA<730-+)((()*-19ER]ekm(((((((()+/21-)((((((((((((((((((((((*/7AKSXZXUSPMIC=730.,+)(((((((((((*.353.+*)(((((((())((((((()((((((((((((((((((((((()***))))+.24568<@DGJNRTSNHB=7420.+)(((*,08CNX`fi((((((((*,01/+)((((((((((((((((((((((),3;DNV[[XTPMKGB=9520-+)((((((((((*-12/,*)((((((()**)(((()***)((((((((((((((((((((()+.00-*)(),-../259<?CIOSROJE@;8763.*((()*.5>GPW^b((((((((*,..,*((((((((((((((((((((((()*.5=FPX]ZVPMJHFC?;840-*((((((((((*-//,*)((((((()*++*)(()+-.-*)((((((((((((((((((((*.4895/*))***+.1468;@HOUVSOJE@===92+)(((),18@GOX^(((((((()+++*)(((((((((((((((((((((((()+/5=HRYZVPLIIHGEB?:4/+)(((((((((*-.,*)((((((()*,,+)(()+.00.+)((((((((((((((((((()+1:AC>6.*)))),15778;AJT[][WRLFDDB=5-)(()*,/4;BKU]((((((((())))(((((((((((((((((((((((((()+.5>ISWVPJHHJJIFC>70+)(((((((((*++*)(((((((()*++*)((),/10-*(((((((((((((((((((()-5@JMI@5.+*)+/6:978<EP]ehfa[SMKJG@7.)()+./15;CMX`(((((((((((((((((((((((((((((((((((((((()*.5?IQRNHFHKKIEA<60+)((((((((()*))((((((((()***)(((*,./.+)((((((((((((((((((((*0:GRXUK@72/--28:968?IVcnrqle]VSPKC90*)+0577:AKWag((((((((((((((((((((((((((((((((((((((((()*/6>FJHECFIIE@;61-*)(((((((((((((((((((((())))(((()+,,+*((((((((((((((((((((),3?MZbaXMC>941378658@LZgrwxtnf`]XRI>3,*-5=@@BJWcmq(((((((((((((((((((((((((((((((((((((((((()+.4:>@?>@CB>940-+)(((((((((((((((((((((((((((((((())))(((((((((((((((((((((*/7DSbkldYQKF>7456559ALXenuxyvpkfaZQE8.+/9CIJLTbox{((((((((((((((((((((((((((((((((((((((((((()*-047879:950-+))((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+2=JYhrsmd]YSH=545679?HR]emty{yuqkdZM>1,/:HQUX_kw((((((((((((((((((((((((((((((((((((((((((((()+-/11110-+)(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((().8ER`ltvrlgd]PA623578;BJSZblu{}{wrlcTC5-/:IX`ejs}((((((((((((((((((((((((((((((((((((((((((((((()+,,,+*)((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((+3@N[fmrrqpni`QA5//1347<CIPXbmtxxwuqiZI9//8I[iqv|(((((((((((((((((((((((((((((((((((((((((((((((()))))((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((().9HVagjjjmooi]M>2,*+-.15;AGOYbjnoopoj_N>2/7G[ly((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))(()+3@O[acb``ekleXH:0*)))*+/49>FOX^acdfhg_QA505CViy(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))**))((((((((()))(())*+,,*)().7ERY[YWUW]df`SD7.*(((()+-16=FMRUWX[_`[PB603>Nas(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()***)))))))()))***++,---,*)(((((()*+++***+-/0/,)(*/9ENSROLLNU]_ZM?4-)((((()*,/6=CHKLNQUXUMB7118EWj{((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()*,..--,,+***+,-.././0122/+)((((()+-.//.--.1452-)(*09AHJIFEEHNUVQE90+)((((((()+/5;?ACEHNRQKB9204?Nas}~((((((((((((((((((((((()))(((((((((((((((((((((((((((((((((((((((),/232110.,,-/245532235651,)(((()+.133210025883-))+18>CDCA?@CHLLF<2,)((((((((()+/379;>BIOPLE<513;HYhqspn(((((((((((((((((((((()*+*)((((((((((((((((((((((((((((((((((((((),1576431/./38<==;84335772,)((()*.2665322247:94-)*.4;@CCB?=<>BDC=5-*((((((((((()+.1469>FNRPIA8217BO[aa]Z(((((((((((((((((((((()+,+)((((((((((((((((((((((((((((((((((((((),1687420/05<CHHEA;6224761+)(((*-15764234457994-+-3;BEFFD@;9:=@?:3-)((()))******+.0358=ENTTNE;302:DLONJG(((((((((((((((((((((()*+*)(((((((((((((((((((((((((((((((((((((()+.3541/./4<FNRPKE=610353.*((()+.35531135655652.-08AHJIGE@:67;?A>70,**++,-....../1468:=DLSTOF;2-.3:?A?<9((((((((((((((((((((((())))(((((((((((((((((((((((((((((((((((((((),/10-,-19DNVWTME<4/.01/,)((((*-010..04664210.--2;DIJHEB=746;AED>7200122456655678:<>>@CINOJB8/**.389742((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+,,+,.4>JTXWRJA91-+,-,)((((()*+++,.25641.,++*-2:AFGEA<84249@FHE?;::;;;<=>>>?@@ABCDDDEHJID<4,))+/46520(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())*+-07BMUVRLD<4.*))*)((()))(())*,03441.+))))+07=BCA;620015;BHIGEFGGEEEGGGGHJKKJKLKJIIHE?81+)(),1331/(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((()+-19BLQPKC<60+)(((((()*,+)(()+.1220.+)(())*-39>?;50--./16=DILORUTRPPQQPQSUVUTTTTSPMJE?92,)()*-0/-,(((((((((((((((((((((((((((((((((((((((((((((((()((((((((((((((((((((((),07?GJHC<60,)(((((()*-.,)()*-/11/.+)(()**)+05985/,*+-/038?FMT]ab`^]][Z[^aa`^^^^]XSMGA;5/*(()+-,*))((((((((((((((((((((((((((((((((((((((((((((())**))((((((((((((((((((((),29@CB=72-*(((((((),00,)()+.//..-+)))+,,**-121.+))+.2456;BJT`jnmkjigefjmnljijie^VME?;61+)(),-,*())((((((((((((((((((((((((((((((((((((((((((()*+,,+*)((((((((((((((((((((*.4:==:50,)(((((()+.0.+)()+,,,-.-+)*,./.+*+,,+*)(),16::9:>FQ_ltwwvtrpquy{ywvuslbVKA;63/+)(*-/.*(*)(((((((((((()))(((((((((((((((((((((((((((()*,...,*)((((((((((((((((((()+/6:;840,*(((((()+..+)((()**+-.-,+-0331-*))))(()+/4;@A?=>DM[ju}~|yy{|rdUG=51.,)((*-0.*()(((((((((((()**))((((((((((((((((((((((((((()*,.//-+)(((((((((((((((((((()-39:83/-*)((((()+,+)(((((()+---,-16984.*((((((*-28?EHGDCEKWes}|{|~wgUF;3.+)(((),-,)(((((((((((((()*+*)(((((((((((((())))(((((((((()*-..-*)(((((((((((((((((((()+17962/-+*))()))**))(((((()*++++/5;?=6/*)((())+05;BINNLIHLUbox{yvvx{~|lYJ>61-*)((()**)((((((((((((((*+,+)((((((((()))***++*)(((((((((()+,,+)((((((((((((((((((((((*/4641/.,+*)***)****)(((((()))*,07?B?80+)))**+-17=ELQRPLKNVakqqnkknrvzr`PE=73/,)((((()*(((((((((((()*--+)((((((()**+,-.///-+)((((((((())**)(((((((((((((((((((((((),022100/-,+,,,,,./.,*)((())**+-28?B?70,++,-/..05<CJOPNKJNW`hjfa^^bgkpzxiZNF@<71,)((((*-((((((((((((*,//,)((((())*,-/0234430-*((((((((((()((((((((((((((((((((((((((),./13430.-./0124541.+)))*,-./149=>;50...02430/17>DIJHEEKT]ca]VRSV[`htrdYQJE?81+)((),1((((((((((()+/21.*((()**+,.024566652.*)(((((((((((((((((((((((((((((((((((((()+-158630/02479::962.,*+.13567789962001237973/.17=BCA=>DNW[XRMJIKPWamyznd]UNG?6/+)()-3(((((((((()+.2540+((),//../145543320-*)(((((((((((((((((((((((((((((((((((((()*,16:8410259;<<;:8520./26:<=:75320/02346:><71--28<=;78>GOSPJECBCIQ[fqyvng_VNF>6/*))-3((((((((()*-26971+))+15630013320/..-+)(((((((((((((((((((((()*))((((((((((((((),069730137:<;:::9753247<?A?:4/-,,-03579>BA:2-,0589633:CKMHB?==>DMV^fox|uph`XPH@7.*),1(((((((((),06:;71,))-5;<831111.,++**)((((((((((((((((((((((*+--,++++)((((((((()+/4640/0379:8779974358;>@@<6/+)))+/258<BGE<3,+.2552/18AHHB<988;AJPV]fs|xtoibZSJ?4,)+.((((((())+/49<;71+)*/6=?;6210/,*)))(((((((((((((((((((((()*,/3443221,)(((((((()+.01/--03666534664235:=><950+)(((*-147>FLI?4-+-/10.-08AFC<75458?FKOVbr~wsrpnibYPE8-)*-(()****+,/38<=:50+)*/6<><731/-+)(((((((((((((((((()))((()*,05;?@@?=80*(((((((()*,--++,/2443100232126:=;62.+)((((),/27?IOLA6.++-.-,-19@C?842237>CFJSaszpjijkibYOE8.)*-)*+-.../159<=;73.*(*.5;=<840.,*)((((((((((((((((()**)(()*-15;CKOONH>2+((((((((()***))*-0220.,,-//0269:60,*)((((()+.28AKOMD91,+,.../3:?@;532126;?BHSdvwi_]_cb]RH>4,)*-,-0244458<?@=951,)(*.4:==950-,*)))((((((((((((((()**)((*-159?JT[]XN@3+((((((((((((((()*-01/,*)*,-/14650+)((((()*,-05<ELOLD;2-,-02236;>=84320148;?HVhytcVQSWWRH>6.*)*-0258:;;;>BDC>:50,)(*.4:==:50-,+++*)((((((((((((((())(()+/48<BMX_`[O@3+(((((((((((((((()*,-,*)()*,.022/,)(((()*,.135:BINNJB:2..14689;=>;6321//148>IYk{p^OHHJKF?6/*)(*-147;=>>>@CFEA=82-)()-49<<950-,-//.,*)((((((((((((((((()-28=@ENX^^WL?4,)((((((((((((((((()**)))))*,-..+)((()*,-0479<@GLONHA92/159<?ABA>9521/../27>JZjyykZLC@?>;60,)()+./158:;;<=ADEB>82,)(*.379:850--0342/,*(((((((((((((((((*/6>BEIQY]ZRH>4,)((((((((((((((((((())***))**+*)((()+.147;>@ACGKNNIB:3149>AEIJG@930//0135:AKWdpvxwqfXLC=9641.,*)),0+-/245668;?@>:5/+))+/3677640..16873/+)((((((((((((((()+1:CHJMSY]XPE;3-)((((((((((((((((()*+,.-+)(()))(((()-26:>ADDBACFKMKE<526<AEINPLD:2..159<>BFKR[bgiif`XOG@:6310.+)+/4))+,-./0258984/+)(),15544530-.28<;71,)((((((((((((((()-4>HMOPSX[XOC92-*(((((((((((((((()+-0220,)((((((((()-28=BFGE@<<@GMNH?636<AFKQSOF:1--29@DHJKKLOSVY[ZXURMHA<9641,*,28((())*++-/231.+)(()-3542232/--29>>93-)(((((((((((((((*.6AKQRQQTXVNB70,)((((((((((((((()*-15773.*))))))*)()*.4;AFFB<76:CLOJA8349>CIORNE90,.4<CHMOMIEDEHLOONOPPNJEA<82,*-4;(((((())*,./.,+*)))-1320121.,-3:?@;3-)((((((((((((((),19CMSTQNNPPJ@5.+)((((((((((((((()+.38;:60-,--,,--+)()+/6<@@<7216@JOLC:435:?EKMJA70.06<CHMOLE>::>DGFEGKNONJF@:2,*-5<(((((())*,..-,,,+))+.//./10-+.4<BB=4-)((((((((((((()*.5<ELRTQKHHGD<3,)((()))(((((((((((*-27;;71/012000/,)((),168851./4>HONG>7336;AGIF=50038=CHLNKB8238?BA??CHKKJGA:2,*.5<(((()*+-/000.--.,)))+,-./0/,+.5?EE>4-)(((((((((((((),18>DJOSQJD@><60+)(()*+*)(((((((((()*.389610355310/+)(((*.121.,+-3=GPQLC;6348>DGC;40159>CHLMI?4./5=A@<:=ADFGE@:3-+/7=((()+.145531.,,-+)()*-/110.+*-5?FF?5-)((((((((((((()-29>BFLRRLC<740,)((()*+*)((((((((((()+/3530047630.,)((((*,..,*)*-3=GPTPIA:535:AEB;40258=BGKKE:0,-4<BA=99<>BED@93.-2:@(((*-27:;951-+**)((),04652.*)+2<CE?6.)((((((((((((()-38<>CJQTPG=5/,*)((((***((((((((((((()+/10./2551-+)(((((),-,*)(),3<GPUTOHA9537<A@:41147;@DGE>4-*,3;BC>967;@EFB;5106?F())*.39==:51,)))(((*/6;<:5/+)*/7?C?8/*((((((((((((()-269;?GOUSLA6.*)(((((***(((((((((((((()+-.,-022.+)(((((()+,,)((),2;FPVXUOG>7347;;732247:>AB?80+*-3;CE@9449AHJF@;76;DL)***,16::73/+)(((((+19@A>70+)),3<A@:1+(((((((((((((*-2568=DMTUNC7.*(()(()*+*)(((((((((((((()++**,//,*((((((()*,+)(()+1:EOWZXRJA:64566544569;=??<5.+-17?EGB934;ENQNID?=AIP+,+**-15640-*((((((+2:BDA:2,))+1:@@:2+)((((((((((()+04679<CKRTNC8/*)((()*--,)(((((((((((((())*))*,-,*((((((((*++)(((+1:EPWZWRKD>:7544579::<>@A@<5/04:?DIHB836@MW[YTOIDEKR..-*)*-131.+)((((((*09BEC<4-)(*/7>>91+((((((((((((*/48:;<>CJPRMC91-*)(()-01.+)(((((((((((((())(()*++*)((((((()**)(((*0;GRXYVQKGD@<8668<@@@@BDED>625<BEHIF>639FT_dd_YPIGKQ01/,))+020,*(((((((*/7@EC=5.*()-49:6/*((((((((((()-28<>@ABFKPQLC:3/,*((+0563/+)(((((((((((((((((()*++*)(((((()*)((((*/;ITZZVROMKHC=99<BFHGFGIIF>638AFFFE@922:HWbjkg_TJFIN110,))+/1/+)((((((()-4<BB=6/*()+/341,)((((((((())+06;>@BDGJNQOIA82/-*)),39;840-+**)((((((((((((((()*++)(((((()))(((().9GRXYWUTTROIC>=@EKNNMKJIE<318@DC@=9302;GUajmj`TIDFJ//.+)(*,.,*(((((((()+18?A=70+)()+--,*((((((((()*,/48;=?BFINQRME<50.-*))-5;>=:7410.,)((((((((((((((()**)(((((())))(((),5BLRTUWYYXTNFA?BFMSTRNJF@70.4;><953125<EP]eif^RG@AE+++)(()***)(((((((((*.5<?>93.+)())))(((((((())+-0479:<?CHLPSRJ@70,+*)()-4:=>>=<;84/*(((((((((((((((()*)((((((())(((((+1;DHKOTXZYUOGB@BFMSVUPHA92,+.3642/026:?FMV]a_YPE=<?)))(((((((((((((((((),29=>;72.+))(((((((((()*+.157888:?EJNRTQH<2,*))((),269;>ACC@90*((((((((((((((((())((((((((((((((*.5;?AFMSWVRLFBABEJOSSNF<4-*)*,.-,,.39>CGKPSVWUND;89(((((((((((((((((((()+/59<<;72/,*)(((((((()*+-15897658>EKOSTPG;1+)(((()+/246;AFGB90*(((((((((((((((((((((((((((((((((),1579>FMRSPKFCBBDGJNNJB81+)(()))*+.49?CFHHIKOQMD944(((((((((((((((((((((),/48<=:741.+)((()****+-/38:96446;BIMOQNF;1+)(((((*-0027=CE@80*((((((((((((((((((((((((((((((((((*-024:BKRSPKGDDDEFHIHD<4.*(((((()+059=@A@?>BHLJA60.(((((((((((((((((((((()+/4:=<:974/*((),/.,,,.159:85446:?DGJLLF=3-*)(((()+-./27=?=7/*(((((((((((((((((((((((((((((((((()*,.29BLSUQLGDDDFGGFC=60+)((((((),159;;9756:AED<3,*(((((((((((((((((((((((),17;<<==;4-)(*/31.,,-058853368;>ACFHIF>6/,)(((((*+,,.269:60+)(((((((()((((((((((((((((()))((((()*,18CMUUQJC?>@DFFD@:3-*)(((((()+/36652//15:=<7/*(((((((((((((((((((((((((*/48;=@B?7/*)+153.+*,.3541027;@BCDEGGD=71.*)(((()***+.15862,)(((((()**)((((((((((((((()*+*)((((()+08CMTTNE<658=AB@>93-+**))((()*,.00/-,-/25663-)(((()))((((((((((((((((((*-26:>BDA9/*)+142-*)*,021-,07?EIJIHGFB;630-*(((((())*,.2685/+)(((()*++)((((((((((((((()+,+)((((()+08CMROH>4.,/49;::94/.//-*))*+,,+++,-.0122220,)()((*+*)(((((((((((((((((*-15:>CEB9/*)+031,)((*.0.+*.7AJOPNLIE@9543/+)((((((()+,16972-*((((*,-,*((((((((((((((()+-,*((((()+08CLPKB8/*)*-25567412441-+*+./.+)*,/1343100.+)(",rivers:[{name:`남한강`,half:4.4,line:[[79.5,-51.9],[78.7,-53.3],[78,-55],[77.3,-56.7],[76.7,-58.6],[76.2,-60.4],[75.6,-62.3],[75.1,-64.2],[74.6,-66],[74,-67.8],[73.3,-69.4],[72.5,-70.7],[71.6,-71.6],[70.7,-71.9],[69.9,-71.6],[69.4,-70.7],[69.1,-69.4],[68.9,-67.8],[68.8,-66.1],[68.7,-64.3],[68.7,-62.4],[68.7,-60.5],[68.6,-58.6],[68.6,-56.7],[68.5,-54.8],[68.3,-53.1],[68,-51.7],[67.6,-50.7],[67.1,-50.1],[66.5,-50],[65.8,-50.4],[65.2,-51.2],[64.7,-52.4],[64.2,-53.9],[63.7,-55.5],[63.3,-57.3],[62.8,-59.1],[62.3,-61],[61.8,-62.9],[61.2,-64.8],[60.5,-66.6],[59.8,-68.5],[58.9,-70.3],[58,-72],[56.9,-73.7],[55.7,-75.3],[54.5,-76.8],[53.1,-78.2],[51.6,-79.4],[50,-80.6],[48.4,-81.7],[46.7,-82.7],[44.9,-83.5],[43.1,-84.2],[41.2,-84.7],[39.3,-85],[37.4,-85.1],[35.4,-85.1],[33.5,-84.9],[31.6,-84.5],[29.8,-83.9],[28,-83.2],[26.3,-82.2],[24.6,-81.2],[23,-80.1],[21.3,-79.1],[19.8,-78],[18.4,-77.2],[17.2,-76.6],[16.4,-76.4],[16,-76.7],[16,-77.5],[16.4,-78.8],[17.1,-80.3],[17.9,-81.8],[19,-83.4],[20.2,-84.9],[21.5,-86.2],[22.8,-87.5],[24,-88.7],[24.9,-89.8],[25.3,-90.8],[25.2,-91.7],[24.5,-92.4],[23.6,-93.2],[22.5,-94],[21.5,-95],[20.7,-96.2],[19.9,-97.5],[19.2,-99.1],[18.5,-100.7],[17.7,-102.4],[16.8,-104.1],[16,-105.8],[15.2,-107.6],[14.5,-109.4],[13.9,-111.2]]},{name:`금강`,half:3.8,line:[[3.5,111.6],[3.5,110.7],[3.5,109.9],[3.7,109.1],[3.8,108.2],[3.7,107.2],[3.5,106],[3,104.8],[2.6,103.7],[2,102.8],[1.5,102],[1,101.5],[.5,101],[-0,100.7],[-.5,100.5],[-1.1,100.6],[-1.8,100.9],[-2.5,101.3],[-3.1,101.6],[-3.7,101.7],[-4,101.3],[-4.1,100.6],[-3.9,99.7],[-3.5,98.5],[-3.1,97.2],[-2.8,95.9],[-2.8,94.7],[-3,93.9],[-3.4,93.3],[-4.1,93],[-4.9,92.8],[-5.8,92.7],[-6.6,92.6],[-7.3,92.5],[-7.9,92.4],[-8.6,92.3],[-9.1,92.1],[-9.7,91.7],[-10.1,91],[-10.4,90],[-10.6,88.8],[-10.7,87.6],[-10.7,86.4],[-10.7,85.4],[-10.8,84.6],[-11.1,84],[-11.5,83.6],[-12,83.2],[-12.4,82.6],[-12.8,81.7],[-13.1,80.6],[-13.4,79.4],[-13.8,78.3],[-14.2,77.6],[-14.8,77.4],[-15.6,77.7],[-16.4,78.4],[-17.1,79.2],[-17.8,80.1],[-18.5,80.6],[-19,80.6],[-19.5,80.1],[-19.8,79.1],[-20.1,77.7],[-20.4,76.2],[-20.7,74.8],[-21.1,73.4],[-21.6,72.3],[-22.2,71.5],[-22.9,71],[-23.7,70.9],[-24.7,71],[-25.7,71.3],[-26.9,71.5],[-28.1,71.6],[-29.3,71.3],[-30.5,70.8],[-31.6,69.9],[-32.6,68.9],[-33.6,67.8],[-34.6,66.7],[-35.7,65.7],[-36.8,64.7],[-37.9,63.9],[-39,63.1],[-40.1,62.3],[-41.2,61.7],[-42.3,61.4],[-43.5,61.4],[-44.8,61.7],[-46,62.5],[-47.2,63.5],[-48.3,64.7],[-49.5,66],[-50.6,67.4],[-51.7,68.8],[-52.8,70.2],[-53.9,71.6],[-55,72.8],[-56.1,73.8],[-57.3,74.4],[-58.6,74.7],[-60,74.5],[-61.4,74],[-63,73.3],[-64.5,72.4],[-66.1,71.5],[-67.6,70.8],[-69,70.3],[-70.3,70.2],[-71.5,70.5],[-72.7,71.2],[-73.8,72.3],[-74.9,73.6],[-75.9,75.1],[-76.9,76.7],[-77.8,78.3],[-78.7,80],[-79.6,81.8]]},{name:`달천`,half:2.1,line:[[24.2,51.1],[23.6,51.8],[22.9,52.9],[22.2,54.1],[21.4,55.2],[20.6,55.8],[19.7,55.6],[18.9,54.6],[18.1,53.3],[17.7,51.8],[17.5,50.3],[17.4,48.9],[17.4,47.6],[17.3,46.4],[17.2,45.3],[17,44.1],[16.7,43.1],[16.3,42.3],[15.8,42],[15.1,42.5],[14.4,43.6],[13.5,44.9],[12.6,46],[11.9,46.8],[11.4,47],[11.2,46.5],[11.3,45.5],[11.6,44.2],[11.9,42.8],[12.1,41.6],[12.2,40.5],[12.5,39.3],[13,37.9],[13.6,36.4],[14.3,34.9],[14.8,33.7],[15.2,33],[15.4,32.7],[15.6,32.5],[15.9,32.1],[16.3,31.8],[16.7,31.8],[17.2,31.9],[17.6,31.9],[17.8,31.3],[18,30.1],[18,28.6],[18.1,26.8],[18.1,24.9],[18.2,23.1],[18.2,21.6],[18.3,20.5],[18.5,19.6],[18.7,18.8],[18.9,18.1],[19.1,17.4],[19.2,16.6],[19.3,15.7],[19.5,14.7],[19.8,13.9],[20.1,12.9],[20.4,11.7],[20.6,10.3],[20.6,8.8],[20.6,7.3],[20.6,6],[21,4.8],[21.7,3.8],[22.6,3.1],[23.4,2.2],[24.1,1.1],[24.5,-.3],[24.8,-1.8],[25,-3.3],[25.1,-4.9],[25.2,-6.6],[25.3,-8.3],[25.2,-10.1],[24.8,-11.7],[24.2,-13.2],[23.6,-14.7],[23.3,-16.1],[23.4,-17.4],[23.7,-18.4],[24,-19.4],[23.9,-20.3],[23.7,-21.3],[23.4,-22.2],[23.6,-22.9],[24.2,-23.1],[25,-23],[25.8,-23],[26.2,-23.1],[26.4,-23.5],[26.8,-24],[27.9,-24.3],[29.2,-24.4],[30.6,-24.5],[31.5,-24.6],[31.7,-24.8],[31.6,-25.2],[31.6,-25.7],[31.8,-26.2],[32.1,-26.7],[31.8,-27.2],[30.7,-27.7],[29.2,-28.1],[27.3,-28.7],[25.5,-29.3],[23.6,-29.9],[21.7,-30.7],[20,-31.6],[18.3,-32.6],[16.8,-33.9],[15.5,-35.3],[14.2,-36.9],[13.1,-38.5],[12.1,-40.2],[11.1,-41.9],[10.3,-43.8],[9.6,-45.6],[9,-47.5],[8.6,-49.5],[8.2,-51.4],[8,-53.4],[8,-55.4],[8,-57.4],[8.2,-59.4],[8.5,-61.3],[9,-63.2],[9.6,-65.1],[10.3,-67],[11.1,-68.8],[12,-70.4],[12.8,-71.9],[13.4,-72.9]]},{name:`미호강`,half:2,line:[[-20.1,-60.2],[-20.6,-59.1],[-21.2,-57.6],[-21.9,-55.8],[-22.7,-54.1],[-23.5,-52.3],[-24.3,-50.7],[-25.3,-49.3],[-26,-47.8],[-26.4,-46.3],[-26.5,-44.6],[-26.2,-42.9],[-25.5,-41.1],[-24.8,-39.3],[-24,-37.5],[-23.2,-35.8],[-22.3,-34.1],[-21.3,-32.5],[-20.4,-31],[-19.8,-29.4],[-19.6,-27.6],[-19.8,-25.7],[-20.1,-23.8],[-20.4,-22],[-20.7,-20.1],[-20.9,-18.5],[-21.2,-17.1],[-21.4,-16],[-21.2,-15.1],[-20.6,-14.4],[-19.8,-13.6],[-19.4,-12.7],[-19.7,-11.6],[-20.5,-10.3],[-21.5,-9.1],[-22.6,-7.9],[-23.9,-6.7],[-25.3,-5.6],[-26.9,-4.5],[-28.5,-3.5],[-30.2,-2.5],[-32,-1.6],[-33.7,-.7],[-35.4,.2],[-37.1,1.2],[-38.7,2.3],[-40.2,3.4],[-41.6,4.8],[-42.9,6.3],[-44,7.9],[-45,9.6],[-45.9,11.4],[-46.7,13.2],[-47.5,15],[-48.2,16.9],[-48.9,18.8],[-49.5,20.7],[-49.9,22.6],[-50.3,24.5],[-50.5,26.5],[-50.5,28.5],[-50.5,30.5],[-50.4,32.5],[-50.2,34.4],[-50,36.3],[-49.9,38.1],[-50,39.8],[-50.3,41.3],[-50.7,42.6],[-51.1,43.8],[-51.2,45.2],[-51,46.8],[-50.6,48.6],[-50.3,50.2],[-50.1,51.4]]},{name:`무심천`,half:1.6,line:[[4.8,44.7],[4,45.4],[2.8,46.4],[1.5,47.5],[0,48.7],[-1.5,49.9],[-2.9,51.2],[-4.4,52.5],[-5.8,53.6],[-7.4,54.7],[-9,55.7],[-10.6,56.6],[-12.3,57.4],[-13.8,57.8],[-15,57.6],[-15.6,56.8],[-15.8,55.5],[-15.8,54],[-15.7,52.4],[-15.6,50.9],[-15.5,49.6],[-15.8,48.5],[-16.5,47.8],[-17.7,47.3],[-19.4,47.1],[-21.3,46.8],[-23.2,46.5],[-25.2,45.9],[-27,45.3],[-28.8,44.4],[-30.6,43.5],[-32.2,42.3],[-33.7,41.1],[-35.1,39.7],[-36.4,38.1],[-37.5,36.5],[-38.5,34.8],[-39.3,33],[-39.9,31.1],[-40.2,29.2],[-40.4,27.2],[-40.4,25.3],[-40.4,23.3],[-40.3,21.3],[-40.1,19.3],[-39.8,17.4],[-39.2,15.5],[-38.4,13.8],[-37.4,12],[-36.3,10.4],[-35.1,8.9],[-33.7,7.5],[-32.2,6.1],[-30.7,4.9],[-29.4,3.7],[-28.4,2.6],[-28.1,1.5],[-28.6,.6],[-29.6,-.1],[-30.6,-.6],[-31.4,-.9]]}],roads:[[[-26,64],[-23,60.9],[-20.9,58],[-20.1,55],[-20,52],[-20,49],[-20,46],[-19.9,43.1],[-19,40]],[[-19,40],[-15.9,38.9],[-13,37.9],[-10,36.7],[-7.1,35.1],[-4.5,32.8],[-2.5,30],[-1.4,27],[-1.1,24],[-1.3,21],[-2.4,18],[-4.3,15.3],[-7,13.1],[-10,11.3],[-13,10.1],[-16,9.3],[-19,9.1],[-22,9.2],[-24.8,9.2],[-26.5,7.7],[-26.7,5],[-25.8,2],[-23.8,-.7],[-21,-3.2],[-18,-5.1],[-15,-6.3],[-12.2,-7.8],[-10.1,-10.1],[-8,-13]],[[-8,-13],[-7.1,-16.1],[-6.3,-19],[-5.4,-22],[-4.8,-25],[-4,-28],[-3.2,-31],[-3,-34],[-2.5,-37],[-.8,-39.5],[2,-40.8],[5,-40.9],[7.8,-40.1],[10.3,-37.9],[12.5,-35],[15,-32],[17.6,-29],[19.1,-26],[19.2,-23],[19,-20.2],[19,-18]],[[19,-18],[19.1,-21.1],[19.2,-24],[18.8,-26.8],[17.1,-28.7],[15,-29]],[[15,-29],[18,-29.2],[20.3,-30.3],[22.4,-32.2],[25,-33.6],[28,-34.9],[30.9,-37],[34,-40]],[[-19,40],[-19.9,43.1],[-20,46],[-20,49],[-20,52],[-19.9,55],[-19.1,57.8],[-16.9,59.5],[-14,60.1],[-11,60.3],[-8,60.2],[-5,60],[-2,59.9],[1,59.4],[4,59.1],[7,59],[10,59],[13,59],[16,59.3],[19,59.7],[22,59.5],[24.7,57.8],[26.9,55],[28.1,52.1],[27.4,50],[25.5,49.5],[24,50]],[[-8,-13],[-9.6,-9.9],[-9.2,-7],[-6.9,-4],[-4.1,-1],[-1.9,1.9],[-1,5]],[[-8,-13],[-9.8,-16.1],[-12.1,-19],[-15,-21.8],[-18,-23.6],[-21,-24.5],[-24,-25.7],[-26.5,-27.6],[-28,-29]],[[15,-29],[15.1,-31.2],[13.2,-34],[11,-37],[8.7,-39.5],[6,-40.8],[3,-41.1],[.4,-41.9],[-1.2,-43.9],[-1,-46]],[[34,-40],[30.9,-40.2],[28,-41.1],[25,-42.3],[22.1,-43.9],[19.5,-46.2],[17.5,-49],[16.4,-52],[16.1,-55],[16.3,-58],[17.4,-61],[19.1,-64],[20,-67],[19.2,-69.8],[18,-72]],[[19,-18],[19.1,-21.1],[19.3,-24],[19.7,-27],[20.6,-29.9],[22.4,-32.2],[25,-33.6],[28,-34.5],[31,-34.9],[34,-34.1],[37,-31.9],[39.9,-29],[42.2,-26],[43.7,-23.1],[46,-20]]],bridges:[{x:-20,z:47.01,a:3.003,half:1.6,river:`무심천`},{x:21.08,z:-31.03,a:2.675,half:2.1,river:`달천`},{x:-20.03,z:-24.18,a:-1.744,half:2,river:`미호강`}],place:{naru:[-26.1,64.4],beopjusa:[24.1,50.1],sangdang:[-.6,5.3],jeungpyeong:[-8.3,-13.4],goesan:[19.1,-18.4],bulsan:[15,-28.8],jincheon:[-27.5,-29.1],eumseong:[-.7,-46],dalcheon:[27,-35],tangeum:[18.5,-72],suanbo:[45.8,-20.4],cheongju:[-19,24],chungju:[34,-55]}},hp=Math.PI*2,gp=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},_p=(e,t,n)=>{let r=1e9;for(let i=1;i<n.length;i++){let a=n[i-1],o=n[i],s=o[0]-a[0],c=o[1]-a[1],l=e-a[0],u=t-a[1];if(r<1e8){let e=Math.sqrt(r)+Math.abs(s)+Math.abs(c);if(l>e||l<-e||u>e||u<-e)continue}let d=(l*s+u*c)/(s*s+c*c||1);d=d<0?0:d>1?1:d;let f=l-s*d,p=u-c*d,m=f*f+p*p;m<r&&(r=m)}return Math.sqrt(r)},em={pine1:[.35],pine2:[.4],oak:[.4],stump:[.6,!1],rock1:[.85],rock2:[2],jangseung:[.3],haystack:[.95],cart:[1],tent:[1.55],crates:[.95],tower:[1.45],grave:[1.25,!1],pagoda:[.9],jars:[.75,!1],turret:[2.5],turretB:[2.5],rubble:[1.1,!1],snag:[.35],arbor:[3.4],boat:[1.3,!1],beacon:[1.7],brazier:[.35,!1],fire:[.5,!1],lantern:[.4,!1]},tm={choga:[5.2,3.6],ruin:[5,3.4],wall:[2.4,.7],curtain:[8.5,.5],spikes:[2.4,.6,!1],gatehouse:[12,2.6],rampart:[6,2.4],hanok:[9.6,4.4],hall:[13.2,5.6],rail:[3,.3,!1],chogaB:[5.2,3.6],chogaC:[5.2,3.6],gatehouseB:[12,2.6],rampartB:[6,2.4],rampartC:[6,2.4],hanokB:[9.6,4.4],hallB:[13.2,5.6]};function nm(e,t){let n=gp(501),r=[];for(let i of e)if(!t(i)){if(i.k===`choga`){let e=n();i.k=e<.3?`choga`:e<.58?`chogaB`:e<.84?`chogaC`:`ruin`}/^(choga[BC]|hanokB|hallB|ruin)$/.test(i.k)&&r.push({x:i.x,z:i.z,r:{hallB:6.4,hanokB:4.8}[i.k]||3.6,hot:n()<(i.k===`hallB`?1:.5)})}return r}var rm=e=>e.filter(e=>e.hot).map(e=>({x:e.x+e.r*.22,z:e.z+.3,y:e.r>5?1.35:.7}));function im(e){let t=Math.cos(e.a||0),n=Math.sin(e.a||0),r=e.s||1;if(em[e.k]){let[t,n=!0]=em[e.k];return[{x:e.x,z:e.z,r:t*r,tall:n}]}if(!tm[e.k])return[];let[i,a,o=!0]=tm[e.k],s=a/2+.15,c=Math.max(1,Math.ceil((i-a)/1.1));return Array.from({length:c+1},(r,l)=>{let u=-(i-a)/2+(i-a)*l/c;return{x:e.x+u*t,z:e.z-u*n,r:s,tall:o}})}var am={jeolla:function(){let e=gp(77),t=[42,72],n=[],r=(e,t,r,i=0,a=1)=>n.push({k:e,x:t,z:r,a:i,s:a}),i=e=>15+2.5*Math.sin(e*.13),a=e=>-28+2*Math.sin(e*.2),o=[[[0,71],[0,60],[-1,52],[5,44],[13,37],[14,29],[6,22],[0,18],[0,12],[-4,7],[-11,3],[-15,-6],[-8,-14],[4,-19],[8,-27],[8,-34],[2,-42],[-4,-50],[0,-58],[0,-68]],[[13,37],[24,38],[32,33],[33,24],[31,17],[31,9],[28,2],[31,-8],[22,-16],[4,-19]],[[-11,3],[-24,6],[-33,0],[-35,-13]],[[2,-42],[-16,-44],[-30,-38]],[[2,-42],[20,-45],[30.5,-46.5],[32,-52]]],s=[0,31].map(e=>({x:e,z:i(e)})),c=[{x:13,z:34,r:5,foes:{yari:6,sam:1}},{x:31,z:32,r:6,foes:{yari:4,sam:3,shield:2},more:{yari:5,sam:2}},{x:-2,z:6.5,r:5,foes:{yari:7,gun:2},more:{yari:3,sam:3}},{x:-13.5,z:-5,r:5,foes:{yari:6,sam:4},ambush:!0},{x:-33,z:0,r:7,foes:{yari:4,gun:2,bomb:2},more:{sam:4}},{x:-35,z:-14,r:5,foes:{sam:5},ambush:!0},{x:31,z:-9,r:7.5,foes:{yari:5,sam:3,gun:2,shield:2},more:{yari:6,sam:4},must:!0},{x:8,z:-29,r:6,foes:{yari:6,sam:4,gun:2,bomb:1,captain:1},more:{yari:7,sam:4},must:!0},{x:-30,z:-38,r:7,foes:{yari:6,sam:4},more:{yari:4,gun:2},captive:!0},{x:32,z:-52,r:6.5,foes:{yari:4,gun:2,shield:2,bomb:1},more:{sam:4}},{x:-4,z:-49,r:5,foes:{yari:4,sam:4,captain:1},more:{yari:6,gun:1}},{x:5.5,z:24,r:4,foes:{yari:5,sam:2}},{x:31.5,z:11,r:4,foes:{yari:5,sam:3}},{x:19,z:-17,r:4.5,foes:{yari:4,sam:4},ambush:!0},{x:-15,z:-44,r:4.5,foes:{yari:5,sam:3},ambush:!0},{x:19,z:-46,r:4.5,foes:{yari:6,sam:2,gun:1}}].map((e,t)=>({...e,n:t})),l=[{x:34.5,z:30.2},{x:-36,z:-2.2},{x:-37.6,z:-17.4,point:1},{x:34.6,z:-54.4},{x:-9.5,z:56.5},{x:17,z:10.5}].map((e,t)=>({...e,n:t})),u=[{x:3.4,z:61,name:`마지막 고을`},{x:8.8,z:19.4,name:`개울가`},{x:.5,z:-15.6,name:`고개 아래`},{x:5.6,z:-40.5,name:`금산 길목`}].map((e,t)=>({...e,n:t})),d=[[27.4,31.2],[34.4,36],[27,-5.4],[35.4,-6],[11.6,-23.4],[4.8,-28],[5.4,-21.4],[-26.4,-34.6],[29,-49],[35.4,-51.6],[31.2,-56.2],[-7.4,-47],[3.4,-61],[-3.6,-60]],f=[{x:0,z:60,r:13,name:`마지막 고을`},{x:13,z:36,r:8,name:`묵은 논길`},{x:31,z:32,r:8,name:`불탄 마을`},{x:0,z:13,r:6,name:`돌다리 개울`},{x:-14,z:-4,r:8,name:`솔숲`},{x:-33,z:-1,r:8,name:`무너진 절터`},{x:-36,z:-15,r:6,name:`옛 무덤`},{x:31,z:-9,r:9,name:`골짜기 진지`},{x:8,z:-28,r:6,name:`웅치 고개`},{x:-30,z:-38,r:9,name:`포로 우리`},{x:32,z:-52,r:9,name:`군량 터`},{x:0,z:-62,r:9,name:`금산성 앞`}];r(`choga`,-8,63,.25),r(`choga`,9.5,58,-.35),r(`choga`,-9.5,52.5,.1),r(`choga`,16.5,64,-.1),r(`choga`,-18.5,60,.5),r(`jars`,-4.6,60.4),r(`jars`,5.8,55.6),r(`haystack`,13.6,53.6),r(`haystack`,-15.4,55.2,1,.85),r(`cart`,-4.4,49.4,2.2),r(`jangseung`,-2.6,46.6),r(`jangseung`,1.2,45.2,.2);for(let[e,t,n]of[[-12.2,66.6,0],[-14.6,66.4,.05],[5.4,62.6,1.5],[12.4,60.8,0],[-5.4,54.2,1.5],[-13.4,57.2,.1],[-15.6,48.6,.3]])r(`wall`,e,t,n);let p=[[21,47,6.5,5],[22,28.5,5,4.2],[-9,36,6.5,5],[-23.5,38,6,5.5],[-11,25.5,6.5,3.6],[-26,25.5,6,4]];for(let[t,n,i,a]of p)for(let o=-i+.7;o<i-.3;o+=.95)for(let i=-a+.7;i<a-.3;i+=.95)e()<.93&&r(`rice`,t+o+e()*.16,n+i+e()*.16,e()*6,.8+e()*.35);r(`ruin`,28,27.4,.3),r(`ruin`,37,27,-.5),r(`ruin`,36.8,38.6,1.3),r(`ruin`,27.4,43.4,-.2),r(`jars`,36,29),r(`cart`,26.4,34.4,.8),r(`wall`,32.4,41.6,.1),r(`crates`,36.8,32.4,.4),r(`pagoda`,-29.6,-5.8),r(`pagoda`,-38.4,-5.4,0,.7),r(`lantern`,-30.4,3.4),r(`lantern`,-36,3.6),r(`wall`,-38.4,1.6,1.4),r(`wall`,-38.6,-1.2,1.6),r(`ruin`,-36.6,7.8,.15);for(let[t,n,i]of[[-32.8,-17.4,1],[-37.8,-13.6,.85],[-34.8,-20.6,1.1],[-39,-20,.9]])r(`grave`,t,n,e()*6,i);let m=(e,t,n)=>{r(`curtain`,e-n,t-4.8),r(`tent`,e-n*5,t-1.4,n*1.5),r(`banner`,e+n*3.8,t-4.3),r(`banner`,e-n*6.2,t-4.6),r(`brazier`,e+n*3.2,t+2)};m(31,-9,-1),m(-30,-38,1),m(32,-52,-1),r(`crates`,37,-49.4,.5),r(`crates`,28.4,-55.6,-.3),r(`tower`,14.6,-21.6),r(`banner`,4.4,-30.2),r(`banner`,11.8,-30.2),r(`brazier`,4.6,-24.8),r(`brazier`,11.4,-25.2),r(`spikes`,2.6,-24.2,.3),r(`spikes`,13.6,-31.2,-.4),r(`spikes`,-4.6,9.8,.1),r(`spikes`,4.6,9.4,-.15);for(let[e,t,n]of[[-6,-62.6,.1],[8.4,-63.4,-.2],[-12.6,-62,.05],[13.6,-62.4,.1]])r(`spikes`,e,t,n);r(`brazier`,-4.2,-67.6),r(`brazier`,4.2,-67.6),r(`banner`,-8,-56),r(`banner`,7.4,-55);for(let e of s)r(`bridge`,e.x,e.z);for(let e of u)r(`fire`,e.x,e.z);for(let t=-45;t<46;t+=2.7)(t<3||t>13.2)&&(r(`rock2`,t,a(t)+e()-.5,e()*6,.95+e()*.3),r(`rock2`,t+1.3,a(t)-3.1+e(),e()*6,.8+e()*.45),e()<.5&&r(`pine1`,t+1,a(t)+3+e(),e()*6,.8+e()*.3));for(let t=-68;t<74;t+=3.2)for(let n of[-1,1])r(`rock2`,n*(43+e()),t,e()*6,.7+e()*.5),r(e()<.6?`pine2`:`oak`,n*(46+e()*2),t+e()*2,e()*6,.9+e()*.3),r(`pine2`,n*(50+e()*3),t+e()*2,e()*6,1+e()*.3);for(let t of[-1,1])for(let n=23.5;n<44;n+=2.8)r(`rock2`,t*n,-69.4+e(),e()*6,.95+e()*.4);let h=nm(n,e=>e.z>46),g=n.flatMap(im),_=(e,t)=>Math.min(...o.map(n=>_p(e,t,n))),v=[[0,60,9],[0,-60,15],...c.map(e=>[e.x,e.z,e.r]),...l.map(e=>[e.x,e.z,1.8]),...u.map(e=>[e.x,e.z,2.6]),...d.map(([e,t])=>[e,t,1.3])],y=(e,t,n)=>_(e,t)>2+n&&Math.abs(t-i(e))>3+n*.4&&v.every(([r,i,a])=>Math.hypot(e-r,t-i)>a+n*.5)&&p.every(([n,r,i,a])=>Math.abs(e-n)>i+.4||Math.abs(t-r)>a+.4)&&g.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+n),b=(t,r,i,a,o=.8,s=1.25)=>{for(let c=0;c<t;c++){let t=(e()*2-1)*41,c=(e()*2-1)*70;if(!a(t,c)||!y(t,c,i))continue;let l={k:r[Math.floor(e()*r.length)],x:t,z:c,a:e()*hp,s:o+e()*(s-o)};n.push(l),g.push(...im(l))}};b(900,[`pine1`,`pine2`,`pine1`,`oak`],1.5,(e,t)=>t<9&&t>-26&&e<24),b(420,[`pine1`,`oak`,`oak`],1.9,(e,t)=>t<-31),b(260,[`oak`,`oak`,`pine1`],2.6,(e,t)=>t>18||e>20),b(160,[`rock1`],1.3,()=>!0,.6,1.3),b(60,[`stump`],1.2,(e,t)=>t<9,.8,1.15);let x=n.length;for(let t=0;t<1500;t++){let t=(e()*2-1)*42,n=(e()*2-1)*71;_(t,n)>1.9&&Math.abs(n-i(t))>2.3&&p.every(([e,r,i,a])=>Math.abs(t-e)>i||Math.abs(n-r)>a)&&v.slice(2,18).every(([e,r,i])=>Math.hypot(t-e,n-r)>i*.75)&&d.every(([e,r])=>Math.hypot(t-e,n-r)>1.2)&&g.every(e=>Math.hypot(e.x-t,e.z-n)>e.r+.2)&&r(e()<.16?`bush`:`tuft`,t,n,e()*6,.7+e()*.7)}for(let[e,t]of[[-43,-3.2],[3.2,27.8],[34.2,43]])for(let n=e,r=Math.ceil((t-e)/1.3),a=0;a<=r;a++)n=e+(t-e)*a/r,g.push({x:n,z:i(n),r:1.5,tall:!1});for(let e of c)(e.must||e.captive)&&g.push({x:e.x,z:e.z,r:1.05,tall:!0});for(let e of l)g.push({x:e.x,z:e.z,r:.55,tall:!1});let S=Array.from({length:63},(e,t)=>[-56+t*1.8,i(-56+t*1.8)]),C=[...v.slice(0,-d.length).map(([e,t,n],r)=>r?[e,t,n*.8]:[e,t,7])];return{ridge:{at:a,gap:[3,13.2]},burn:h,size:t,roads:o,packs:c,chests:l,rests:u,areas:f,put:n,soft:x,solids:g,water:S,paddies:p,clear:C,wall:-70,bridges:s,fires:[...n.filter(e=>e.k===`brazier`||e.k===`fire`).map(e=>({x:e.x,z:e.z,y:e.k===`fire`?.35:1.3})),...rm(h)],kegs:d}},chungcheong:function(){let e=mp,t=gp(131),n=[54,86],r=[],i=(e,t,n,i=0,a=1)=>r.push({k:e,x:t,z:n,a:i,s:a}),a=e.place,o=e.roads,s=e.rivers.map(t=>t.name===`달천`?{...t,line:t.line.filter(t=>Math.hypot(t[0]-e.place.beopjusa[0],t[1]-e.place.beopjusa[1])>17)}:t),c=e.bridges,l=(t,n)=>{let r=Math.max(0,Math.min(e.nx-1.001,t-e.x0)),i=Math.max(0,Math.min(e.nz-1.001,n-e.z0)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=(t,n)=>(e.hill.charCodeAt(n*e.nx+t)-40)/60;return(l(a,o)*(1-s)+l(a+1,o)*s)*(1-c)+(l(a,o+1)*(1-s)+l(a+1,o+1)*s)*c},u=[{id:`cheongju`,name:`청주성`,x:a.cheongju[0],z:a.cheongju[1]+11.5,w:28,d:23},{id:`chungju`,name:`충주성`,x:a.chungju[0],z:a.chungju[1]+11.5,w:28,d:23}],d=(e,t)=>Math.min(...s.map(n=>_p(e,t,n.line)-n.half)),f=(e,t)=>Math.min(...o.map(n=>_p(e,t,n))),p=(e,t,n)=>u.some(r=>Math.hypot((e-r.x)/(r.w/2+n),(t-r.z+r.d/2)/(r.d/2+n))<1.06),m=(e,t,n)=>{let r=null,i=1e9;for(let a of s)if(!n||a.name===n)for(let n of a.line){let o=Math.hypot(n[0]-e,n[1]-t);o<i&&(i=o,r={x:e+(n[0]-e)*(o-a.half)/o,z:t+(n[1]-t)*(o-a.half)/o,a:Math.atan2(n[0]-e,n[1]-t)})}return r},[h,g]=a.naru,_=a.tangeum,v=a.beopjusa,y=a.sangdang,b=a.jeungpyeong,x=a.bulsan,S=a.dalcheon,C=a.goesan,w=a.suanbo,T=a.eumseong,E=a.jincheon,ee=[{x:-20,z:50,r:4.5,foes:{yari:6,sam:1}},{x:u[0].x+7,z:u[0].z+5.5,r:4.5,foes:{yari:6,gun:2,sam:1,shield:1},more:{yari:5,sam:4},must:!0},{x:2,z:58,r:5,foes:{yari:6,sam:2},ambush:!0},{x:y[0],z:y[1]-1,r:6,foes:{yari:6,sam:4,bomb:1,captain:1},more:{yari:4,gun:3,sam:3},must:!0},{x:b[0]+3,z:b[1]-3,r:6,foes:{yari:5,sam:3,bomb:2,shield:2},more:{yari:6,sam:3}},{x:E[0]+1,z:E[1]+1,r:6,foes:{yari:7,gun:3},more:{yari:5,sam:4},must:!0,captive:!0},{x:0,z:-30,r:5,foes:{yari:6,sam:4},ambush:!0},{x:T[0],z:T[1]+1,r:5,foes:{yari:6,sam:3,gun:2},more:{yari:5,sam:3}},{x:x[0]-1,z:x[1],r:5,foes:{yari:5,sam:3,gun:2,shield:1,captain:1},more:{yari:6,sam:4},must:!0,captive:!0},{x:C[0],z:C[1],r:5,foes:{yari:6,sam:4},more:{yari:5,gun:2}},{x:S[0]+4,z:S[1]-1,r:6,foes:{yari:8,sam:5},more:{yari:6,sam:4}},{x:w[0]-2,z:w[1],r:6,foes:{yari:6,sam:4,gun:2},more:{yari:5,sam:3},must:!0,captive:!0},{x:_[0]+1,z:_[1]+3,r:5,foes:{sam:6,gun:3},more:{yari:6}}].map((e,t)=>({...e,n:t})),te=[{x:v[0]+6,z:v[1]-5},{x:y[0]+4,z:y[1]-4,point:1},{x:_[0]-2.5,z:_[1]+5,point:1},{x:w[0]+3,z:w[1]-4},{x:E[0]-5,z:E[1]-4},{x:C[0]-3.4,z:C[1]+3.6}].map((e,t)=>({...e,n:t})),ne=[{x:h+4,z:g-1.5,name:`금강 나루`},{x:v[0]-4,z:v[1]+4.5,name:`법주사`},{x:b[0]-4.4,z:b[1]+2,name:`증평 주막`},{x:x[0]-5,z:x[1]-3.6,name:`달천 들머리`},{x:-25,z:41,name:`청주성 앞`}].map((e,t)=>({...e,n:t})),re=[{x:h,z:g,r:9,name:`금강 나루`},{x:v[0],z:v[1],r:10,name:`속리산 법주사`},{x:-19,z:45,r:5,name:`남석교`},{x:u[0].x,z:u[0].z+4,r:8,name:`청주성 앞`},{x:y[0],z:y[1],r:8,name:`상당산성`},{x:b[0],z:b[1],r:8,name:`증평 장터`},{x:E[0],z:E[1],r:8,name:`진천 들`},{x:0,z:-30,r:6,name:`모래재`},{x:T[0],z:T[1],r:7,name:`음성 골짜기`},{x:C[0],z:C[1],r:7,name:`괴산 고을`},{x:S[0]+3,z:S[1],r:7,name:`달천 들판`},{x:w[0],z:w[1],r:8,name:`수안보 말 우리`},{x:_[0],z:_[1],r:8,name:`탄금대`},{x:u[1].x,z:u[1].z+4,r:7,name:`충주성 앞`}];for(let e of u){i(`gatehouseB`,e.x,e.z);let t=e.w/2,n=e.d/2,r=e.z-n,a=[];for(let i=0;i<=720;i++){let o=Math.PI/2+i/720*hp,s=Math.cos(o),c=Math.sin(o),l=e=>Math.sign(e)*Math.abs(e)**.78;a.push([e.x+t*l(s),r+n*l(c)-(c>.9?0:.5*Math.sin(o*5))])}let o=a.filter(([t,n])=>!(n>r&&Math.abs(t-e.x)<5.9));o.unshift([e.x-5.9,e.z]),o.push([e.x+5.9,e.z]);let s=0,c=o.map((e,t)=>t?s+=Math.hypot(e[0]-o[t-1][0],e[1]-o[t-1][1]):0),l=Math.round(s/5.6),u=e=>{let t=Math.max(1,c.findIndex(t=>t>=e-1e-6)),n=(e-c[t-1])/(c[t]-c[t-1]||1);return[o[t-1][0]+(o[t][0]-o[t-1][0])*n,o[t-1][1]+(o[t][1]-o[t-1][1])*n]};for(let e=0;e<l;e++){let[t,n]=u(s*e/l),[r,a]=u(s*(e+1)/l),o=-Math.atan2(a-n,r-t);i(e%5==3?`rampartB`:e%2?`rampartC`:`rampart`,(t+r)/2,(n+a)/2,o),e&&e%4==2&&i(e%8==2?`turretB`:`turret`,t,n,o)}for(let t of[-1,1])i(`gateflag`,e.x+t*6.6,e.z+2),i(`brazier`,e.x+t*3.6,e.z+2.6)}{let[e,t]=a.cheongju;i(`hallB`,e,t-5.6),i(`hanokB`,e-8.6,t+.6,Math.PI/2-.25,.82),i(`hanok`,e+8.6,t+.6,-Math.PI/2+.25,.82),i(`lantern`,e-3,t),i(`lantern`,e+3,t),i(`jars`,e-6.6,t+6.4),i(`snag`,e+6,t+6.4,1,1.1),i(`crates`,e+3.4,t+7,.4),i(`rubble`,e-2.6,t+4.4,1,.8),i(`rubble`,e+9.6,t+6,3)}{let[e,t]=a.chungju;i(`hallB`,e,t-5.6),i(`hanokB`,e-8.6,t+.4,Math.PI/2-.25,.82),i(`tent`,e+7.6,t-.6,-1.3),i(`tent`,e+6.4,t+4.4,-1.1),i(`tower`,e-6.8,t+6.6);for(let n of[-4,-2,2,4])i(`banner`,e+n,t-.8);i(`cart`,e+1,t+5.6,1.1),i(`rubble`,e-3.4,t+4.4,2,.9),i(`rubble`,e+9.8,t+7.6,4,.9)}{let e=m(h,g,`금강`),t=Math.sin(e.a),n=Math.cos(e.a);i(`jetty`,e.x-t*.6,e.z-n*.6,e.a),i(`boat`,e.x+t*1.2+n*3,e.z+n*1.2-t*3,e.a+1.3),i(`boat`,e.x+t*1.8-n*4,e.z+n*1.8+t*4,e.a+1.9),i(`choga`,h-7.6,g-2.4,.5),i(`choga`,h+14,g-2,-.5,.9),i(`jars`,h-3.6,g-4.4),i(`cart`,h+6.4,g+1,2),i(`jangseung`,h+2,g-7),i(`jangseung`,h+11.4,g-7,.3),i(`haystack`,h-9.4,g+2.6)}{let[e,t]=v;i(`hall`,e+1,t-7.4,0,.95),i(`hanok`,e+9.4,t+1,-Math.PI/2,.9),i(`hanokB`,e-9.6,t-3,Math.PI/2,.8),i(`pagoda`,e+1,t+.6,0,1.35),i(`lantern`,e-2.4,t-3),i(`lantern`,e+4.4,t-3),i(`oak`,e-6.6,t+3,0,1.2)}{let[e,t]=y;for(let n=0;n<6;n++){let r=-.5+n*.62;i([`rampartC`,`rampart`,`rampartB`,`rampartC`,`rampartB`,`rampartC`][n],e+Math.cos(r)*8.6,t-1-Math.sin(r)*8.6,Math.PI/2+r)}i(`beacon`,e+1.4,t-4.6),i(`banner`,e-3.6,t-3),i(`crates`,e+4,t+.4,.5),i(`brazier`,e-3.4,t+3.4)}let ie=([e,t],n)=>{for(let[r,a,o,s,c]of n){let n=e+a,l=t+o;f(n,l)>(r===`choga`?4.7:2.1)*(c||1)&&d(n,l)>2.4&&i(r,n,l,s,c||1)}};ie(b,[[`choga`,-6.6,-3.4,.4],[`choga`,6.6,2.4,-.5,.9],[`choga`,-3,7.4,.1,.85],[`choga`,9.6,-5,.9,.9],[`jars`,-4,-.6,0],[`cart`,4,4.6,.7],[`haystack`,8.4,-1.4,0,.8],[`wall`,-8,1.4,1.2],[`crates`,1.6,-6.4,.3],[`jangseung`,-2.6,3.6,0]]),ie(C,[[`choga`,-6.4,-2,.5],[`choga`,-3.6,6.8,-.2,.9],[`ruin`,4.6,5.4,.4],[`choga`,5.4,-4.4,-.6,.9],[`jars`,-3.2,2.4,0],[`haystack`,-7,2.6,0,.8],[`wall`,1.4,7.6,.1]]),ie(T,[[`choga`,-5.6,-1.6,1.1,.9],[`choga`,2,-6,.1,.9],[`haystack`,5,-3.6,0,.8],[`spikes`,3.4,3.2,.4]]),ie(E,[[`tent`,-5,-2,1.5],[`banner`,3.8,-3.8,0],[`brazier`,3.4,2.6,0],[`curtain`,0,-5.4,0],[`crates`,-4.4,3.4,.4]]),ie(x,[[`tent`,-5.6,2.2,1.3],[`banner`,2.6,-4.2,0],[`brazier`,-3.6,3.4,0],[`spikes`,-2.4,-4.6,.3]]);for(let e=0;e<26;e++){let e=S[0]+4+(t()*2-1)*9,n=S[1]-1+(t()*2-1)*6;f(e,n)>2&&d(e,n)>1.4&&i(`spears`,e,n,t()*6,.8+t()*.4)}{let[e,t]=w;for(let[n,r,a,o]of[[e+1.4,t-6.6,9,5]]){for(let e=-a/2+1.5;e<a/2;e+=3)i(`rail`,n+e,r-o/2),Math.abs(e)>1&&i(`rail`,n+e,r+o/2);for(let e=-o/2+1.25;e<o/2;e+=2.5)i(`rail`,n-a/2,r+e,Math.PI/2,.83),i(`rail`,n+a/2,r+e,Math.PI/2,.83);i(`haystack`,n-2.6,r-.8,1,.7)}i(`tent`,e+4.6,t+2.4,-1.4),i(`brazier`,e-4.4,t+3)}for(let[e,t,n]of[[-7.4,-23,.1],[-1,-23.6,-.1],[-18.6,-24.8,.5],[-13.4,-22.6,.4]])i(`spikes`,e,t,n);{let[e,t]=_,n=m(e,t);i(`arbor`,e,t-1.6,.35),i(`rock2`,e-5.6,t-2.4,1,1),i(`rock2`,e+5.6,t-3.4,3,.9),i(`rock2`,e-3,t-5.4,5,1.1),i(`pine2`,e+6.4,t-.4,0,1.1),i(`pine2`,e-6.4,t+1,2,1),i(`boat`,n.x+Math.sin(n.a)*2.4,n.z+Math.cos(n.a)*2.4,n.a+1.4)}for(let e=r.length;e--;){let t=r[e];!/^(jetty|boat|arbor|rock|pine|gate|ramp|turret)/.test(t.k)&&d(t.x,t.z)<({choga:2.6,hall:4,hanok:3}[t.k]||.7)*t.s&&r.splice(e,1)}let ae=Object.values(a),oe=[],D=Array.from({length:6e3},()=>[(t()*2-1)*47,(t()*2-1)*78,2.6+t()*3,2.4+t()*2.2]);for(let[e,t,n,r]of[[-40,53,6,4],[-33,52,5,3.4],[-8.6,51.6,5.4,3],[8,53,5,3],[-41,4,4.6,6],[-38,-12,5.6,4.6],[-18,-18,5,3.4],[-34,-42,5.6,5],[-11,-46,5,4],[-44,-30,5,4.4],[8,-40,4.6,3],[12,-9,4,4.4],[-6,-58,6,4],[-3,21,3,4.6],...D])oe.length<17&&oe.every(i=>Math.abs(i[0]-e)>i[2]+n+.5||Math.abs(i[1]-t)>i[3]+r+.5)&&f(e,t)<17&&[[0,0],[n,r],[-n,r],[n,-r],[-n,-r],[n,0],[-n,0],[0,r],[0,-r]].every(([n,r])=>l(e+n,t+r)<.07&&Math.abs(t)<74&&d(e+n,t+r)>1.4&&f(e+n,t+r)>2.2&&!p(e+n,t+r,2.4)&&ae.every(i=>Math.hypot(i[0]-e-n,i[1]-t-r)>7))&&oe.push([e,t,n,r]);for(let[e,n,r,a]of oe)t()<.28&&oe.every(t=>Math.abs(t[0]-e-r-3.4)>t[2]+3||Math.abs(t[1]-n)>t[3]+2.4)&&f(e+r+3.4,n)>4.6&&l(e+r+3.4,n)<.1&&d(e+r+3.4,n)>3&&i(`choga`,e+r+3.4,n,1.4+t()*.5,.85),i(`rice`,e,n);for(let e of c)i(`bridge`,e.x,e.z,e.a,1.06);for(let e of ne)i(`fire`,e.x,e.z);let O=nm(r,()=>!1),k=r.flatMap(im);for(let e=-56;e<57;e+=1.9)for(let t=-88;t<89;t+=1.9)l(e,t)>.24&&f(e,t)>3&&k.push({x:e,z:t,r:1.35,tall:!0});for(let e of s)for(let t=1;t<e.line.length;t++){let[n,r]=e.line[t-1],[i,a]=e.line[t],o=Math.hypot(i-n,a-r)||1,s=Math.ceil(o/1.1),l=e.half>3?[-e.half+1.3,0,e.half-1.3]:[0];for(let t=0;t<s;t++)for(let u of l){let l=n+(i-n)*t/s-(a-r)/o*u,d=r+(a-r)*t/s+(i-n)/o*u;Math.abs(l)<57&&Math.abs(d)<89&&c.every(t=>Math.hypot(t.x-l,t.z-d)>e.half+1.5)&&k.push({x:l,z:d,r:e.half>3?2:e.half-.2,tall:!1})}}let se=[[h,g,7],[v[0],v[1],8],[y[0],y[1],7],[7.5,-25,3.4],...ee.map(e=>[e.x,e.z,e.r]),...te.map(e=>[e.x,e.z,1.8]),...ne.map(e=>[e.x,e.z,2.6])],ce=(e,t,n)=>f(e,t)>2.3+n&&d(e,t)>.8+n*.4&&!p(e,t,2.2)&&l(e,t)<.3&&se.every(([r,i,a])=>Math.hypot(e-r,t-i)>a+n*.5)&&oe.every(([n,r,i,a])=>Math.abs(e-n)>i+.8||Math.abs(t-r)>a+.8)&&k.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+n*.8),A=(e,n,i,a,o=.8,s=1.3)=>{for(let c=0;c<e;c++){let e=(t()*2-1)*53,c=(t()*2-1)*84;if(!a(e,c)||!ce(e,c,i))continue;let l={k:n[Math.floor(t()*n.length)],x:e,z:c,a:t()*hp,s:o+t()*(s-o)};r.push(l),k.push(...im(l))}};A(2600,[`pine1`,`oak`,`pine2`],1.3,(e,t)=>l(e,t)>.04||um(e*.09,t*.09)>.66),A(300,[`oak`],2.6,()=>!0,1,1.45),A(150,[`rock1`],1.3,()=>!0,.5,1.2),A(60,[`stump`],1.2,(e,t)=>l(e,t)>.03,.8,1.1),A(420,[`bush`],.7,(e,t)=>um(e*.14+5,t*.14)>.5,.8,1.3);for(let e of ee)(e.must||e.captive)&&k.push({x:e.x,z:e.z,r:1.05,tall:!0});for(let e of te)k.push({x:e.x,z:e.z,r:.55,tall:!1});let j=[...se.map(([e,t,n])=>[e,t,n*.7]),...u.flatMap(e=>[[e.x,e.z+4,4.5],[e.x,e.z-e.d/2,e.d*.34],[e.x-5,e.z-e.d/2,e.d*.28],[e.x+5,e.z-e.d/2,e.d*.28]])];return{hill:l,burn:O,size:n,roads:o,packs:ee,chests:te,rests:ne,areas:re,put:r,soft:r.length,solids:k,water:s[0].line,waters:s,castles:u,paddies:oe,clear:j,bridges:c,gates:u.map(e=>({x:e.x,z:e.z})),fires:[...r.filter(e=>e.k===`brazier`||e.k===`fire`).map(e=>({x:e.x,z:e.z,y:e.k===`fire`?.35:1.3})),...rm(O)],kegs:[]}}},om={},sm=e=>om[e]||=pm(am[e]()),cm=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e),lm=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},um=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=cm(e-n),a=cm(t-r);return(lm(n,r)*(1-i)+lm(n+1,r)*i)*(1-a)+(lm(n,r+1)*(1-i)+lm(n+1,r+1)*i)*a},dm=e=>e.waters||[{line:e.water,half:1.95}],fm=(e,t,[n,r,i,a])=>{let o=Math.abs(e-n)-i+1.3,s=Math.abs(t-r)-a+1.3;return Math.hypot(Math.max(0,o),Math.max(0,s))+Math.min(0,Math.max(o,s))-1.3+(um(e*.5+9,t*.5)-.5)*.7};function pm(e){let[t,n]=e.size,r=dm(e),i=(e,t)=>{let n=99;for(let i of r)n=Math.min(n,_p(e,t,i.line)-i.half);return n};e.height=(r,a)=>{if(e.hill){let o=e.hill(r,a),s=Math.max(Math.abs(r)-t,Math.abs(a)-n),c=i(r,a),l=um(r*.17,a*.17)-.5,u=cm((o-.05)/.22)*(.7+o*7.5)*(1+l*.7);return s>0&&(u=(u*1.5+cm(s/10)*3+s*.1)*(a>n?.35:1)),u*=cm((c-.6)/5),c<.5?u-.6*cm((.5-c)/1.6):u}let o=Math.abs(r)-t+.6,s=-a-n-(e.wall===void 0?0:Math.abs(r)<26?9:2),c=a-n-1,l=i(r,a),u=0,d=Math.max(o,s),f=um(r*.07,a*.07)*.65+um(r*.19,a*.19)*.35;d>0&&(u+=(1-Math.exp(-((d/9)**1.5)))*(3.5+9*f)+d*.16*(1+f)),c>0&&(u+=cm(c/12)*1.6*f);let p=a-e.ridge.at(r)+1.5,[m,h]=e.ridge.gap,g=Math.max(m-r,r-h);return g>-1&&(u=Math.max(u,cm(1-Math.abs(p)/5.2)*cm((g+1)/5)*(2.6+2.4*f))),u*=cm((l-1)/9),l<.5&&(u-=.6*cm((.5-l)/1.6)),u};let a=gp(909),o=[],s=e=>Math.abs(e.x)>t-.5||e.z<-n+.5||e.z>n+2;for(let t of e.put){if(t.k===`tuft`||t.k===`rice`||s(t)&&/^(rock2|pine|oak)/.test(t.k))continue;let n=e.height(t.x,t.z);if(t.k===`rock2`&&n>.6){if(a()<.45)continue;o.push({...t,y:n-.5-a()*.5,s:t.s*(.65+a()*.55)})}else o.push(n>.12&&/^(pine|oak|bush|rock)/.test(t.k)?{...t,y:n-.1}:t)}for(let r=0;r<5200;r++){let r=(a()*2-1)*(t+30),s=(a()*2-1)*(n+26),c=e.height(r,s),l=Math.max(Math.abs(r)-t,-s-n,s-n);if(c<.5&&(l<3||e.hill)||i(r,s)<1.5||a()>(l>14?.34:.62)*(.35+um(r*.11+40,s*.11))||l<2.5&&l>-1&&a()<.5)continue;let u=a(),d=um(r*.06,s*.06+7)>.5?u<.75?`pine2`:`pine1`:u<.7?`oak`:`pine1`;o.push(a()<.09?{k:`rock2`,x:r,z:s,y:c-.7,a:a()*hp,s:(l>4?.6:.3)+a()*(l>4?.8:.35)}:a()<.16?{k:`bush`,x:r,z:s,y:c-.05,a:a()*hp,s:.9+a()*.8}:{k:d,x:r,z:s,y:c-.15,a:a()*hp,s:.85+a()*.65})}for(let t of e.paddies){let[e,n,r,i]=t;for(let s=-r;s<r;s+=.56)for(let r=-i;r<i;r+=.5){let i=e+s+a()*.1,c=n+r+a()*.1;fm(i,c,t)<-.55&&a()<.96&&o.push({k:`rice`,x:i,z:c,a:a()*6,s:.72+a()*.3})}}let c=(t,n)=>e.roads.every(e=>_p(t,n,e)>2.2);for(let e of r)for(let n=1;n<e.line.length;n++){let[r,s]=e.line[n-1],[l,u]=e.line[n],d=Math.hypot(l-r,u-s)||1;for(let n=0;n<d*1.6;n++){let n=a(),f=(a()<.5?-1:1)*(e.half+.25+a()*a()*1.5),p=r+(l-r)*n-(u-s)/d*f,m=s+(u-s)*n+(l-r)/d*f;Math.abs(p)>t+20||!c(p,m)||i(p,m)<.1||o.push(a()<.2?{k:`rock1`,x:p,z:m,y:-.12,a:a()*6,s:.16+a()*.3}:{k:`reed`,x:p,z:m,y:-.12,a:a()*6,s:.8+a()*.7})}}{let t=gp(77);for(let r of o)if(/^(pine|oak)/.test(r.k)){let i=99;for(let t of e.burn)i=Math.min(i,Math.hypot(t.x-r.x,t.z-r.z));let a=(e.castles||[]).some(e=>Math.hypot((r.x-e.x)/(e.w/2+8),(r.z-e.z+e.d/2)/(e.d/2+9))<1);t()<(a?.8:i<13?.5:.1)*(r.z>n-24&&e.ridge?.3:1)&&(r.k=`snag`,r.s=Math.min(1.35,r.s*1.05))}}return e.show=o,e}var mm={hp:100,speed:5.4,radius:.38,arrows:12,maxArrows:12,slash:[{clip:`slash1`,dur:.42,hit:.15,chain:.24,range:2.15,arc:1.25,dmg:16,push:1.6,step:1.1,stop:.045},{clip:`slash2`,dur:.42,hit:.15,chain:.24,range:2.15,arc:1.25,dmg:16,push:1.6,step:1.1,stop:.045},{clip:`slash3`,dur:.62,hit:.27,chain:.46,range:2.75,arc:1.75,dmg:34,push:5,step:1.6,stop:.09,heavy:!0},{clip:`spin`,dur:.74,hit:.22,chain:.6,range:3.1,arc:3.2,dmg:38,push:6.5,step:.8,stop:.1,heavy:!0,spin:!0,name:`회오리 베기`}],kick:{clip:`kick`,dur:.5,hit:.16,chain:.34,range:2.1,arc:.95,dmg:14,push:24,step:.9,stop:.08,heavy:!0,launch:!0,name:`밀어차기`},leap:{dur:.56,at:.2,dist:3.6,safe:.3,arrows:3,fan:.17,dmg:26,name:`물러나 쏘기`},pierce:{clip:`pierce`,dur:.56,hit:.15,chain:.4,range:3.4,arc:.42,dmg:52,push:7,step:3,stop:.1,heavy:!0,through:!0,name:`꿰뚫기`},guard:{dur:.42,window:.22,daze:1.3,spirit:12,boss:2},counter:{clip:`rise`,dur:.56,hit:.13,chain:.36,range:3.2,arc:.9,dmg:92,push:7,step:2.8,stop:.13,heavy:!0,through:!0,name:`되받아 베기`},brink:{window:.22,slow:.75,keep:1.4},crash:{speed:4.5,dmg:16,wall:22},dash:{clip:`dash`,dur:.46,hit:.13,chain:.28,range:2.6,arc:1.2,dmg:26,push:3.2,step:3.2,stop:.06,heavy:!0},bow:{full:.8,min:.22,dmgMin:10,dmgMax:42,speedMin:17,speedMax:34,turn:.45,release:.34},roll:{dur:.46,safe:.35,dist:4.2,dashWindow:.25},hurt:{dur:.3,safe:.7},spirit:{max:100,hit:3,kill:7,arrow:4},call:{dur:1,go:.4,kind:`rain`,radius:6.5,waves:5,gap:.16,dmg:22},arrowPerKill:2,mend:{wave:.35,counter:.07}},hm=(e,t)=>mm.slash.map(n=>({...n,dmg:Math.round(n.dmg*e),range:n.range+t})),gm={sword:{...mm,id:`sword`,name:`검사`,title:`환도를 든 의병`,note:`단단하고 칼이 길다. 적진 한가운데로 뛰어든다`,bars:{체력:5,칼:5,활:0,빠르기:3},hp:120,speed:5.3,arrows:0,maxArrows:0,arrowPerKill:0,slash:hm(1.15,.2),guard:{...mm.guard,window:.25},leap:null,quake:{clip:`slash3`,dur:.64,hit:.27,chain:.48,range:3.3,arc:3.2,dmg:44,push:9,step:.3,stop:.1,heavy:!0,slam:!0,name:`땅 가르기`},bow:{...mm.bow,gale:!0,full:.7,min:.22,dmgMin:20,dmgMax:72,far:[3,9],wide:.95,speed:22,turn:.35,release:.46},words:{skill:[`환도`,`칼바람`],hold:`칼바람`,two:`땅 가르기`,twoNote:`둘레의 적을 한꺼번에 날립니다`,lesson:`<kbd>오른쪽 버튼</kbd> 을 누르고 있다가 칼이 반짝이면 놓으세요. 칼바람이 나갑니다`,wall:`성벽 위의 조총병은 화살비로 쓰러뜨릴 수 있습니다`}},bow:{...mm,id:`bow`,name:`궁수`,title:`활을 든 의병`,note:`빠르고 멀리 쏜다. 적을 누르면 그 자리에서 활을 쏜다`,bars:{체력:3,칼:2,활:5,빠르기:5},hp:112,speed:5.9,arrows:24,maxArrows:24,refill:.85,slash:hm(.9,0),shoots:10.5,quick:.5,leap:{...mm.leap,arrows:5,fan:.15,dmg:36},bow:{...mm.bow,full:.58,min:.16,dmgMin:24,dmgMax:78,speedMin:24,speedMax:38,turn:.7,release:.22},words:{skill:[`환도`,`활`],hold:`활`,two:`물러나 쏘기`,twoNote:`화살 다섯 발`,lesson:`먼 적을 <kbd>왼쪽 클릭</kbd> 하면 바로 쏩니다. <kbd>오른쪽 버튼</kbd> 을 누르고 있다가 활이 반짝이면 놓으세요. 꿰뚫는 화살이 나갑니다`,wall:`성벽 위의 조총병은 활로 쏠 수 있습니다`}}};mm.words=gm.bow.words;var _m={yari:{model:`yari`,name:`창병`,hp:56,speed:2.9,radius:.36,keep:2.1,front:.45,atk:[{clip:`thrust`,hitClip:.62,dur:1.15,windup:.72,range:2.9,arc:.32,dmg:13,lunge:.9,pick:1.2},{clip:`thrust`,hitClip:.62,dur:.92,windup:.66,range:2.9,arc:.3,dmg:10,lunge:.6,next:2,pick:.8},{clip:`thrust`,hitClip:.62,dur:1.1,windup:.44,range:3,arc:.3,dmg:11,lunge:1.1},{clip:`sweep`,hitClip:.5,dur:1.45,windup:.85,range:2.7,arc:1.25,dmg:14,lunge:.3,firm:!0,pick:.6}],rest:[.8,1.6],weight:1},sam:{model:`sam`,name:`사무라이`,hp:78,speed:3.6,radius:.38,keep:1.7,guard:.55,atk:[{clip:`slash1`,hitClip:.15,dur:.95,windup:.55,range:2,arc:1,dmg:12,lunge:.8},{clip:`slash3`,hitClip:.27,dur:1.35,windup:.85,range:2.4,arc:.9,dmg:20,lunge:1.4,firm:!0},{clip:`slash1`,hitClip:.15,dur:1.55,windup:.7,range:1.5,arc:.8,dmg:16,lunge:4.4,rush:!0,pick:.7}],rest:[.6,1.3],weight:1.2},gun:{model:`gun`,name:`조총병`,hp:30,speed:2.6,radius:.36,keep:9,flee:4.2,shoot:{aim:.9,lock:.22,dmg:18,range:16,after:2.6},rest:[.6,1.4],weight:.9},shield:{model:`yari`,name:`방패병`,scale:1.04,hp:64,speed:2.5,radius:.42,keep:1.9,board:3,wide:1.05,turn:2,atk:[{clip:`bash`,hitClip:.42,dur:1.25,windup:.7,range:1.7,arc:.8,dmg:12,lunge:1.6},{clip:`thrust`,hitClip:.62,dur:1.25,windup:.8,range:2.8,arc:.3,dmg:13,lunge:.4}],rest:[.9,1.7],weight:1.8},bomb:{model:`yari`,name:`화약병`,hp:34,speed:2.8,radius:.36,keep:7.5,flee:4.5,rest:[1.4,2.8],weight:.9,toss:{windup:.85,dur:1.5,range:11,fly:.95,r:1.9,dmg:14,burn:2.8,tick:3}},captain:{model:`sam`,name:`깃발 대장`,scale:1.08,hp:150,speed:3.2,radius:.42,keep:4.8,guard:.4,atk:[{clip:`slash1`,hitClip:.15,dur:.95,windup:.52,range:2.2,arc:1,dmg:14,lunge:.9,next:1},{clip:`slash2`,hitClip:.15,dur:1.2,windup:.42,range:2.3,arc:1,dmg:14,lunge:1.1}],rest:[.7,1.4],weight:1.7,order:{every:6.5,windup:1.1,r:8,fire:4.5,speed:1.25},fall:{r:9,daze:1.3}},vanguard:{model:`boss`,name:`다치바나 무네시게`,title:`선봉장`,boss:!0,scale:1.22,hp:1250,speed:3.9,radius:.5,keep:2.2,weight:6,rest:[.55,1.1],atk:[{clip:`slash1`,hitClip:.15,dur:.9,windup:.5,range:2.7,arc:1.1,dmg:14,lunge:1.6,next:1},{clip:`slash2`,hitClip:.15,dur:1.05,windup:.42,range:2.7,arc:1.1,dmg:14,lunge:1.6},{clip:`slash3`,hitClip:.27,dur:2.3,windup:1.05,range:4.6,arc:.55,dmg:30,lunge:.4,wave:!0,open:1.1,pick:2},{clip:`slash3`,hitClip:.27,dur:1.9,windup:.95,range:3.1,arc:3.2,dmg:24,lunge:0,spin:!0,open:.8,pick:1.4}]}};Object.assign(_m,{spearlord:{model:`yari`,name:`고바야카와 다카카게`,title:`쌍창 장수`,boss:!0,scale:1.22,hp:1100,speed:3.5,radius:.5,keep:2.6,weight:6,front:.7,turn:3.2,rest:[.5,1],hint:`앞은 막힙니다. 옆과 뒤를 노리세요`,atk:[{clip:`thrust`,hitClip:.62,dur:1,windup:.6,range:3.7,arc:.3,dmg:13,lunge:.8,next:1},{clip:`thrust`,hitClip:.62,dur:1.2,windup:.48,range:3.7,arc:.3,dmg:13,lunge:1},{clip:`thrust`,hitClip:.62,dur:2.6,windup:1,range:2.2,arc:.8,dmg:23,lunge:7.5,rush:!0,open:1.5,pick:1.8},{clip:`sweep`,hitClip:.5,dur:1.9,windup:.9,range:3.6,arc:3.2,dmg:20,lunge:0,spin:!0,open:.7,pick:1.1}]},gunlord:{model:`gun`,name:`하치스카 이에마사`,title:`철포 대장`,boss:!0,scale:1.22,hp:1200,speed:3.2,radius:.5,keep:8.5,flee:5,weight:5,rest:[.4,.9],hint:`나무 상자 뒤에 숨으면 총알이 막힙니다`,shoot:{aim:1.15,lock:.3,dmg:14,range:20,after:2,fan:[-.17,0,.17]}}}),Object.assign(_m,{rider:{model:`yari`,name:`고니시 유키나가`,title:`기마 장수`,boss:!0,scale:1.2,hp:1450,speed:5.2,radius:.7,keep:6.5,weight:8,turn:3.4,rest:[.5,1],hint:`돌기둥이나 벽을 등지고 돌진을 꾀어내세요`,ride:{windup:.95,lock:.24,speed:15,max:15,width:1.15,dmg:22,brake:.7,thrown:2.8,foot:13,mount:.9,armour:.55,wall:90},stomp:{clip:`ride`,hitClip:.4,dur:1.5,windup:.85,range:3.4,arc:3.2,dmg:20,lunge:0,spin:!0,stomp:!0,open:.4},atk:[{clip:`thrust`,hitClip:.62,dur:1,windup:.52,range:3.6,arc:.32,dmg:15,lunge:1.4,next:1},{clip:`thrust`,hitClip:.62,dur:1.2,windup:.42,range:3.6,arc:.32,dmg:15,lunge:1.2},{clip:`sweep`,hitClip:.5,dur:1.8,windup:.85,range:3.5,arc:3.2,dmg:20,lunge:0,spin:!0,open:.8}]}});var eh=(e,t)=>[..._m[e].atk,...t];_m.vanguard.rage={speed:4.4,rest:[.35,.8],call:{yari:3,sam:1},text:`칼바람이 세 갈래로 갈라집니다`,atk:eh(`vanguard`,[{clip:`slash1`,hitClip:.15,dur:.75,windup:.5,range:2.7,arc:1.1,dmg:13,lunge:1.8,next:5,pick:1.4},{clip:`slash2`,hitClip:.15,dur:.75,windup:.42,range:2.7,arc:1.1,dmg:13,lunge:1.8,next:6},{clip:`slash3`,hitClip:.27,dur:1.9,windup:.62,range:3.1,arc:3.2,dmg:22,lunge:0,spin:!0,open:1},{clip:`slash3`,hitClip:.27,dur:2.4,windup:1.1,range:4.6,arc:.75,dmg:28,lunge:.4,wave:!0,fan:[-.42,0,.42],open:1.3,pick:2.2}])},_m.spearlord.rage={speed:3.9,rest:[.3,.7],call:{yari:2,shield:1},text:`돌진이 두 번 이어집니다`,atk:eh(`spearlord`,[{clip:`thrust`,hitClip:.62,dur:1.5,windup:.95,range:2.2,arc:.8,dmg:22,lunge:7,rush:!0,next:5,pick:2.4},{clip:`thrust`,hitClip:.62,dur:2.5,windup:.8,range:2.2,arc:.8,dmg:20,lunge:7,rush:!0,open:1.7}])},_m.gunlord.rage={rest:[.3,.7],call:{gun:2,shield:1},text:`총구가 다섯으로 늘고 화약 항아리를 던집니다`,shoot:{..._m.gunlord.shoot,aim:1.05,after:1.7,fan:[-.34,-.17,0,.17,.34]},toss:{windup:.8,dur:1.3,range:13,fly:.95,r:2.1,dmg:18,burn:3.2,tick:4}},_m.rider.rage={speed:5.6,rest:[.35,.8],call:{yari:3,sam:1},text:`돌진이 두 번 이어집니다`,ride:{..._m.rider.ride,windup:.9,speed:16.5,twice:!0}};var th={yari:[.05],gun:[.05],sam:[.08],shield:[.09],bomb:[.08],captain:[.6,2,1],boss:[1,5,2],chest:[1,2,1],reach:1.25},nh={at:.5,dur:1.5,armour:.35};Object.assign(_m,{banner:{prop:!0,name:`왜군 깃대`,hp:170,radius:.36,speed:0,weight:99,rest:[9,9],aura:6.5},store:{prop:!0,name:`화약 더미`,hp:130,radius:.8,speed:0,weight:99,rest:[9,9],blast:{r:3.8,dmg:95,hurt:24,fuse:1}},horseman:{model:`yari`,name:`기마병`,hp:90,speed:5,radius:.55,keep:6,weight:3,turn:3.4,rest:[.9,1.9],ride:{windup:1.05,lock:.3,speed:14,max:15,width:1,dmg:17,brake:.8,thrown:2,foot:1e9,mount:1,armour:.35,wall:40},stomp:{..._m.rider.stomp,dmg:12,range:2.8},atk:_m.yari.atk}});var rh={banners:{prop:`banner`,say:`적의 깃대 셋을 베어 넘겨라`,sub:`깃대 둘레의 적은 더 거셉니다. 깃대가 서 있는 동안 적이 더 몰려옵니다`,line:`깃대를 베어 넘기세요`,done:`깃대가 모두 쓰러졌다`},stores:{prop:`store`,say:`화약 더미 셋을 터뜨려라`,sub:`성벽 뒤 조총대가 줄지어 쏩니다. 붉은 줄에서 비키거나 상자 뒤로 숨으세요`,line:`화약 더미를 터뜨리세요`,done:`화약이 모두 날아갔다`,salvo:{every:6.2,wait:1.4,gap:3.2,wide:.5,dmg:13}},horsemen:{say:`기마병을 말에서 떨어뜨려라`,sub:`돌기둥을 등지고 돌진을 꾀거나, 세게 치거나, 끝까지 당긴 활로 쏘세요`,line:`기마병을 떨어뜨리세요`,done:`기마대가 무너졌다`,ride:`horseman`,most:2,every:3.4}},ih={militia:{name:`의병`,model:`militia`,speed:4.9,radius:.36,near:3,see:9,atk:{clip:`thrust`,hitClip:.62,dur:1,hit:.42,range:2.7,arc:.4,dmg:9,push:1.4},gap:1.1},monk:{name:`승병`,model:`monk`,speed:5,radius:.4,near:2.4,see:8,atk:{clip:`slash1`,dur:.75,hit:.32,range:2.5,arc:1.3,dmg:15,push:2.4},gap:.7,skill:{clip:`slash3`,dur:1,hit:.5,radius:4.2,dmg:34,push:7,cool:14}}},ah={near:2,set:2.4,fuse:3.4,radius:6.2,hurt:40,dmg:400},oh={r:.34,radius:3.4,dmg:75,hurt:22,fuse:.28,roll:10},sh={see:7.5,ambush:2},ch={attackers:3,shooters:2,throwers:2},lh={wake:30,leave:24,back:13,ambush:6,chest:{hp:.35,spirit:35},rest:2.6,calm:14},U={"last-fortress":{kegs:[[-5.5,-5],[5.8,-4.2],[-10.5,2.5],[9.8,4.6]],name:`마지막 산성`,scene:`fortress`,mood:`dusk`,note:`성문과 사다리로 밀려드는 적을 막아 내세요. 공세를 네 번 버티면 이깁니다.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},solids:[],ladders:[{x:-9.4,z:-9.3},{x:9.4,z:-9.3}],waves:[{yari:10,sam:2,most:7,every:.7},{yari:11,sam:4,gun:3,most:9,every:.6,ladders:!0},{yari:12,sam:6,gun:3,most:10,every:.6,ladders:!0},{vanguard:1,yari:6,sam:1,gun:1,most:4,every:3.6}]},jeolla:{name:`전라도`,land:`jeolla`,mood:`morning`,next:`geumsan`,note:``,size:[42,72],front:-68.3,start:64,edge:16.4,tip:`길은 여러 갈래입니다. 먼저 화약을 빼앗으세요`,gate:{x:0,z:-70,w:1.6},plant:{x:0,z:-66.9},wall:[-7.5,7.5],help:{yari:12,sam:5,most:9,every:.7}},"cheongju-out":{name:`충청도 서쪽`,land:`chungcheong`,mood:`morning`,next:`cheongju`,note:``,tip:`법주사의 승병이 도우려 기다립니다. 화약은 두 곳에 있습니다`,packs:[0,1,2,3,4],rest:0,meet:{rest:1,kind:`monk`},stop:[`적이 길을 막고 있다`,`청주성을 되찾아야 북쪽으로 갈 수 있습니다`],quiet:[4],size:[54,86],front:-21,door:37.2,walk:34.5,start:64,startX:-25,edge:15,gate:{x:-19,z:35.5,w:1.6},plant:{x:-19,z:38.6},wall:[-7.5,7.5],help:{yari:9,sam:5,gun:2,most:9,every:.8}},geumsan:{kegs:[[-4.6,-5.6],[4.8,-5],[9.8,-1],[-9,4.4]],name:`금산성`,before:`jeolla`,start:10,scene:`in-mountain`,mood:`morning`,note:`마을을 나서 개울과 웅치 고개를 지나 금산성까지 걸어갑니다. 성 안에서는 적의 깃대 셋을 베어야 합니다.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-6.2,z:-9.9},{x:6.2,z:-9.9},{x:-11,z:-4.4},{x:11,z:-1.6}],waves:[{yari:11,shield:2,most:8,every:.6},{yari:7,sam:2,gun:1,shield:1,most:7,every:.8,ladders:!0,task:`banners`,at:[[-10,8.5],[9,-6],[8,8.5]],more:[`yari`,`yari`,`sam`]},{spearlord:1,yari:5,most:3,every:3.6}]},cheongju:{kegs:[[-6.4,-5.4],[6.2,-5.8],[9.2,2.6],[-9.4,1.6]],name:`청주성`,before:`cheongju-out`,start:10.5,scene:`in-town`,mood:`night`,ally:`monk`,note:`금강 나루에서 청주성까지 걸어갑니다. 성 안에서는 승병이 함께 싸웁니다. 성벽 뒤 조총대의 일제사격을 피하며 화약 더미 셋을 터뜨리세요.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-7.4,z:-9.9},{x:7.4,z:-9.9},{x:-11.8,z:-4},{x:11.8,z:-2}],waves:[{gun:4,yari:8,bomb:2,shield:2,most:11,every:.5},{sam:6,yari:7,bomb:2,shield:3,captain:1,most:9,every:.65,ladders:!0,task:`stores`,at:[[-11,-7],[10.5,-6.5],[.5,9]],more:[`yari`,`shield`,`sam`]},{gunlord:1,gun:2,sam:5,shield:3,bomb:1,most:5,every:2.8}]},"chungju-out":{name:`충청도 북쪽`,land:`chungcheong`,mood:`dusk`,mission:`rescue`,next:`chungju`,ally:[`monk`],note:``,tip:`세 우리에 갇힌 의병을 풀어 주세요`,packs:[4,5,6,7,8,9,10,11,12],rest:4,size:[54,86],front:-85,door:-41.8,walk:-44.5,start:43,startX:-22.5,edge:15,gate:{x:34,z:-43.5,w:1.6},plant:{x:34,z:-40.4},wall:[-7.5,7.5],help:{yari:10,sam:6,gun:2,most:10,every:.7}},chungju:{kegs:[[-9.8,-1.5],[9.6,-1],[-3.2,8.4],[3.6,8]],name:`충주성`,before:`chungju-out`,start:10,scene:`in-drill`,mood:`morning`,ally:[`monk`],note:`청주에서 증평과 달천을 지나 충주까지 걸어갑니다. 세 우리에 갇힌 의병을 풀어 주면 함께 싸웁니다. 성 안에서는 기마대가 달려듭니다. 돌기둥으로 꾀어 떨어뜨리세요.`,size:[17,12],front:-10.3,gate:{x:0,z:-12,w:1.6},ladders:[{x:-12.8,z:1},{x:-8.4,z:-9.9},{x:8.4,z:-9.9}],waves:[{yari:10,gun:3,sam:2,bomb:2,shield:3,captain:1,most:12,every:.48},{yari:10,sam:10,gun:4,bomb:4,shield:4,captain:1,most:7,every:.9,ladders:!0,task:`horsemen`,count:8,more:[`yari`,`yari`,`gun`]},{rider:1,yari:6,sam:5,gun:1,bomb:2,most:6,every:2.5}]},yard:{name:`빈 마당`,size:[15,11],waves:[{yari:5,sam:2,gun:1},{yari:7,sam:3,gun:3},{yari:4,sam:2,gun:2,vanguard:1}]}},uh=[{yari:9,sam:4,gun:3,shield:3,most:11,every:.5,ladders:!0},{yari:9,sam:8,gun:4,bomb:2,shield:2,captain:1,most:14,every:.42,ladders:!0}];for(let e of[`last-fortress`,`geumsan`,`cheongju`,`chungju`])U[e+`-raid`]={...U[e],before:void 0,raid:!0,mood:`dusk`,start:3,waves:uh,note:`되찾은 성에 적이 다시 쳐들어왔습니다. 공세를 두 번 막아 내세요.`};for(let e of Object.values(U))if(e.land){let t=sm(e.land);Object.assign(e,{door:e.front,walk:e.front-1.1,...e,camps:t.packs,solids:t.solids,kegs:t.kegs})}var dh=[{name:`평범한`,color:`#d8d2c4`,iron:1},{name:`좋은`,color:`#74abff`,iron:3},{name:`귀한`,color:`#ffd24a`,iron:8},{name:`이름난`,color:`#ff8a3c`,iron:20}],fh={weapon:`무기`,armor:`갑옷`,hat:`모자`,charm:`장신구`},ph={sword:[{n:`환도`},{n:`예도`},{n:`쌍수도`},{n:`운검`}],bow:[{n:`목궁`},{n:`각궁`},{n:`예궁`},{n:`정량궁`}],armor:[{n:`지갑`,look:{arm:`#8a7a5c`,cloth:`#6a5f4c`}},{n:`찰갑`,look:{arm:`#33363d`,cloth:`#26304a`}},{n:`쇄자갑`,look:{arm:`#6f7680`,cloth:`#3a3f33`}},{n:`두정갑`,look:{arm:`#6e2a20`,cloth:`#7a2f26`,trim:`#c09a48`}}],hat:[{n:`전립`,look:{hat:`own`}},{n:`패랭이`,look:{hat:`paeraengi`}},{n:`삿갓`,look:{hat:`satgat`}},{n:`벙거지`,look:{hat:`beonggeoji`}}],charm:[{n:`호패`},{n:`노리개`},{n:`부적`},{n:`마패`}]},mh={sword:{n:`사인검`,fx:`tide`,says:`세 번째 베기에 칼바람이 따라 나갑니다`},bow:{n:`백호 각궁`,fx:`split`,says:`화살이 맞으면 두 갈래로 나뉘어 옆의 적을 칩니다`},armor:{n:`두석린 갑옷`,fx:`rise`,says:`싸움마다 한 번, 쓰러질 상처를 입어도 체력 40%로 버팁니다`,look:{arm:`#b98a34`,cloth:`#5a1d1a`,trim:`#e0c070`}},hat:{n:`봉황 전립`,fx:`echo`,says:`쳐내면 둘레의 적이 모두 비틀거립니다`,look:{hat:`own`}},charm:{n:`산군의 발톱`,fx:`hunt`,says:`다치지 않은 적을 처음 칠 때 60% 더 아픕니다`}},hh={power:{text:e=>`공격 +${e}%`,at:e=>[3+e*.7,6+e*1.1]},hp:{text:e=>`체력 +${e}`,at:e=>[3+e*.9,5+e*1.4]},guard:{text:e=>`받는 피해 -${e}%`,at:e=>[1.5+e*.25,3+e*.4]},crit:{text:e=>`급소 확률 +${e}%`,at:e=>[3+e*.25,6+e*.4]},speed:{text:e=>`빠르기 +${e}%`,at:()=>[2,5]},leech:{text:e=>`쓰러뜨리면 체력 +${e}`,at:e=>[1,2+e*.15]},spirit:{text:e=>`기세 +${e}%`,at:e=>[5+e*.6,10+e]},call:{text:e=>`화살비 피해 +${e}%`,at:e=>[8+e,16+e*2]}},gh={weapon:[`power`,1.7],armor:[`hp`,1.8],hat:[`guard`,1.7],charm:[`spirit`,1.4]},_h={weapon:[`crit`,`leech`,`hp`,`spirit`,`call`],armor:[`guard`,`speed`,`leech`,`hp`],hat:[`crit`,`hp`,`spirit`,`speed`],charm:[`power`,`crit`,`speed`,`leech`,`call`]},eg=(e,t)=>e===`weapon`?t===`bow`?`bow`:`sword`:e,tg=e=>e.r===3?mh[eg(e.slot,e.hero)]:ph[eg(e.slot,e.hero)][e.b],ng=e=>e.r===3?tg(e).n:`${dh[e.r].name} ${tg(e).n}`,rg=e=>e.a.map(([e,t])=>hh[e].text(t));function ig(e,t,n,r=0,i=1){let a=0,o=e()/i;a=o<.018?3:o<.1?2:+(o<.38),a=Math.max(a,r);let s=Object.keys(fh)[e()*4|0],c=(n,r=1)=>{let[i,a]=hh[n].at(t);return[n,Math.max(1,Math.round((i+(a-i)*e())*r))]},l=[c(gh[s][0],gh[s][1]*(1+a*.18))],u=[..._h[s]];for(let t=[0,1,2,3][a];t>0;t--){let t=u.splice(e()*u.length|0,1)[0],n=l.find(e=>e[0]===t),r=c(t);n?n[1]+=r[1]:l.push(r)}return{slot:s,hero:n===`bow`?`bow`:`sword`,b:e()*4|0,r:a,lv:t,a:l}}var ag={power:1,hp:.55,guard:1.7,crit:.75,speed:1.1,leech:3,spirit:.35,call:.22},og=e=>e?Math.round(e.a.reduce((e,[t,n])=>e+ag[t]*n,0)+(e.r===3?12:0)):0;function sg(e){let t=Object.fromEntries(Object.keys(hh).map(e=>[e,0])),n={};for(let r of Object.values(e||{}))if(r){for(let[e,n]of r.a)t[e]+=n;r.r===3&&(n[tg(r).fx]=!0)}return{power:1+t.power/100,hp:t.hp,take:1-Math.min(.5,t.guard/100),crit:Math.min(.6,t.crit/100),speed:1+Math.min(.25,t.speed/100),leech:t.leech,spirit:1+t.spirit/100,call:1+t.call/100,fx:n}}var cg=e=>Object.assign({},...[`armor`,`hat`].map(t=>e?.[t]&&tg(e[t]).look||{})),lg=e=>!!e&&typeof e==`object`&&e.slot in fh&&[`sword`,`bow`].includes(e.hero)&&[0,1,2,3].includes(e.r)&&[0,1,2,3].includes(e.b)&&Array.isArray(e.a)&&e.a.length>0&&e.a.length<6&&e.a.every(e=>Array.isArray(e)&&e[0]in hh&&Number.isFinite(e[1])&&e[1]>0&&e[1]<200),ug=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],dg=4,fg=1.7,pg=[],mg=class{constructor(e){this.m=new Map;for(let t of e){let e=t.r+fg,n=e=>Math.floor(e/dg);for(let r=n(t.x-e);r<=n(t.x+e);r++)for(let i=n(t.z-e);i<=n(t.z+e);i++){let e=r*4096+i,n=this.m.get(e);n||this.m.set(e,n=[]),n.push(t)}}}at(e,t){return this.m.get(Math.floor(e/dg)*4096+Math.floor(t/dg))||pg}},hg=class{constructor(e,[t,n],r=-n){this.solids=e,this.near=new mg(e),this.sx=t,this.sz=n,this.w=t*2+1,this.h=n*2+1,this.shut=new Uint8Array(this.w*this.h),this.made=new Map;for(let e=0;e<this.h;e++)for(let i=0;i<this.w;i++)(e-n<r+.35||Math.abs(i-t)>t-.35||this.near.at(i-t,e-n).some(r=>Math.hypot(r.x-i+t,r.z-e+n)<r.r+.42))&&(this.shut[e*this.w+i]=1)}cell(e){return Math.max(0,Math.min(this.h-1,Math.round(e.z+this.sz)))*this.w+Math.max(0,Math.min(this.w-1,Math.round(e.x+this.sx)))}clear(e,t,n=.4){let r=t.x-e.x,i=t.z-e.z,a=r*r+i*i||1e-6,o=Math.ceil(Math.sqrt(a)/2),s=t=>{let o=Math.max(0,Math.min(1,((t.x-e.x)*r+(t.z-e.z)*i)/a));return o!==0&&Math.hypot(e.x+r*o-t.x,e.z+i*o-t.z)<t.r+n},c=null;for(let t=0;t<=o;t++){let n=this.near.at(e.x+r*t/(o||1),e.z+i*t/(o||1));if(n!==c&&n.some(s))return!1;c=n}return!0}open(e,t){let n={x:Math.max(.5-this.sx,Math.min(this.sx-.5,e.x)),z:Math.max(.5-this.sz,Math.min(this.sz-.5,e.z))};if(!this.shut[this.cell(n)])return n;let r=Math.round(n.x+this.sx),i=Math.round(n.z+this.sz),a=t&&this.field(t),o=n,s=1e9;for(let e=-5;e<=5;e++)for(let c=-5;c<=5;c++){let l=r+c,u=i+e;if(l<0||u<0||l>=this.w||u>=this.h||this.shut[u*this.w+l])continue;let d={x:l-this.sx,z:u-this.sz},f=Math.hypot(d.x-n.x,d.z-n.z)+(a?Math.max(0,a[u*this.w+l]-1.3*Math.hypot(d.x-t.x,d.z-t.z))*.5:0);f<s&&(s=f,o=d)}return o}field(e){let t=this.cell(e),n=this.made.get(t);if(n)return n;let r=this.shut[t]?this.cell(this.open(e)):t;n=new Float32Array(this.w*this.h).fill(1e9),n[t]=n[r]=0;let i=[r];for(let e=0;e<i.length;e++){let t=i[e],r=t%this.w,a=t/this.w|0;for(let[e,o]of ug){let s=r+e,c=a+o;if(s<0||c<0||s>=this.w||c>=this.h)continue;let l=c*this.w+s,u=n[t]+(e&&o?1.41:1);this.shut[l]||e&&o&&(this.shut[a*this.w+s]||this.shut[c*this.w+r])||u>=n[l]-.001||(n[l]=u,i.push(l))}}return this.made.size>40&&this.made.delete(this.made.keys().next().value),this.made.set(t,n),n}turn(e,t){let n=Math.atan2(t.x-e.x,t.z-e.z);if(this.clear(e,t))return n;let r=this.field(t),i=Math.round(e.x+this.sx),a=Math.round(e.z+this.sz),o=1e9,s=null,c=r.via||=new WeakMap,l=c.get(e);for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++){let c=i+n,u=a+t;if(c<0||u<0||c>=this.w||u>=this.h)continue;let d=u*this.w+c,f={x:c-this.sx,z:u-this.sz},p=Math.hypot(f.x-e.x,f.z-e.z),m=r[d]+p-(p>.9&&d===l?.3:0);p<=.3||m>=o||(this.clear(e,f,.4)?(o=m,s=f):m+1.5<o&&this.clear(e,f,.3)&&(o=m+1.5,s=f))}if(!s)return n;c.set(e,this.cell(s));let u=Math.atan2(s.x-e.x,s.z-e.z);for(let t of this.near.at(e.x,e.z)){let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r);if(i<t.r+.45&&Math.sin(u)*n+Math.cos(u)*r>.05*i){let e=Math.atan2(n,r);u=e+(Math.atan2(Math.sin(u-e),Math.cos(u-e))<0?-1:1)*Math.PI/2}}return u}},gg=Math.PI*2,_g=(e,t,n)=>Math.max(t,Math.min(n,e)),e_=(e,t,n)=>e+(t-e)*n,t_=e=>((e=(e+Math.PI)%gg)<0?e+gg:e)-Math.PI,n_=(e,t,n)=>e+_g(t_(t-e),-n,n),W=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),G=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z);function r_(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var i_=()=>({skill:!1,mx:0,mz:0,aim:0,slash:!1,bow:!1,roll:!1,call:!1,guard:!1,trick:!1});function a_(e,t,n,r,i){let a=Math.sin(r),o=Math.cos(r),s=i;for(let r of e){if(!r.tall)continue;let e=r.x-t,i=r.z-n,c=e*a+i*o;if(c<0)continue;let l=e*e+i*i-c*c;l<r.r*r.r&&(s=Math.min(s,Math.max(0,c-Math.sqrt(r.r*r.r-l))))}return s}var o_=class{constructor(e=`yard`,t=1,n={},r=null,i=null){this.P=gm[n.hero]||mm,this.mods={melee:1,bow:1,arrows:0,call:1,spirit:1,hp:0,foe:1,hurt:1,attackers:ch.attackers,speed:1,crit:0,leech:0,fx:{},lv:0,...n},this.loot=[],this.luck=r_(t*31+7);let a=this.mods;this.maxHp=this.P.hp+a.hp,this.maxArrows=this.P.maxArrows+a.arrows,this.stage=U[e],this.rnd=r_(t),this.events=[],this.time=0,this.freeze=0,this.wave=-1,this.pause=1.2,this.over=null,this.id=0,this.slow=0,this.kegs=(this.stage.kegs||[]).map(([e,t],n)=>({n,x:e,z:t,vx:0,vz:0,fuse:0,gone:!1})),this.enemies=[],this.arrows=[],this.zones=[];let o=[...this.stage.solids||[],...(this.stage.cover||[]).map(([e,t])=>({x:e,z:t,r:.85,tall:!0}))];this.solids=o,this.queue=[],this.allies=[];for(let e of[this.stage.ally||[],r?.friends||[]].flat())this.join(e,(this.stage.startX||0)+(this.allies.length%2?-1:1)*(1.6+this.allies.length*.5),(this.stage.start??3)+1);this.p={x:this.stage.startX||0,z:this.stage.start??3,dir:Math.PI,hp:this.maxHp,arrows:this.maxArrows,spirit:0,state:`move`,t:0,safe:0,combo:0,buffer:null,moving:0,pull:0,kx:0,kz:0,dash:0,kills:0,counter:0,chain:0,chainT:0},r?(this.p.hp=Math.min(this.maxHp,Math.max(r.hp,0)+Math.round(this.maxHp*.4)),this.p.spirit=r.spirit,this.p.kills=r.kills,this.before=r.time):this.before=0,this.stage.camps&&this.settle(i)}set solids(e){this.blocks=e,this.routes=new hg(e,this.stage.size,this.stage.front),this.near=this.routes.near}get solids(){return this.blocks}join(e,t,n){let r=this.allies.length,i={kind:e,n:r,d:ih[e],x:t,z:n,dir:Math.PI,state:`move`,t:0,gap:1+r*.3,cool:3,moving:0};return this.allies.push(i),i}emit(e,t={}){this.events.push({type:e,...t})}range(e,t){return e+(t-e)*this.rnd()}spawn(e,t,n){let r=_m[e],i={id:++this.id,kind:e,d:r,x:t,z:n,dir:G({x:t,z:n},this.p),hp:Math.round(r.hp*this.mods.foe),maxHp:Math.round(r.hp*this.mods.foe),state:`come`,t:0,rest:this.range(.2,1),kx:0,kz:0,side:this.rnd()<.5?-1:1,moving:0,atk:null,fired:0};return r.board&&(i.board=r.board),r.order&&(i.cry=this.range(2,4)),r.ride&&(i.mounted=!0,i.radius=1),this.enemies.push(i),this.emit(`spawn`,{e:i}),i}nextWave(){this.wave++;let e=this.stage.waves[this.wave];if(!e){this.over=`win`,this.emit(`win`);return}this.wave>0&&this.mend(this.P.mend.wave);let[t,n]=this.stage.size,r=Object.entries(e).filter(([e])=>_m[e]).flatMap(([e,t])=>Array(t).fill(e)),i=r.length;if(!this.stage.gate)r.forEach((e,r)=>this.spawn(e,_m[e].boss?0:e_(-t+2,t-2,(r+.5)/i),-n+this.range(.6,2.4)));else{let t=r.filter(e=>_m[e].boss),n=r.filter(e=>!_m[e].boss);for(let e=n.length-1;e>0;e--){let t=Math.floor(this.rnd()*(e+1));[n[e],n[t]]=[n[t],n[e]]}this.queue=[...t,...n],this.next=0,this.plan=e}e.task&&this.charge(e),this.emit(`wave`,{n:this.wave+1,of:this.stage.waves.length,boss:Object.keys(e).some(e=>_m[e]?.boss)})}charge(e){let t=rh[e.task];this.task={...t,kind:e.task,w:e,t:0,fresh:0,next:2.5,left:e.count||e.at.length},this.task.of=this.task.left;for(let[n,r]of e.at||[]){let e=this.routes.open({x:n,z:r}),i=this.spawn(t.prop,e.x,e.z);Object.assign(i,{inside:!0,x0:e.x,z0:e.z})}}toil(e){let t=this.task;if(t.t+=e,this.over)return;let n=this.alive().filter(e=>!e.d.prop);if(t.prop)t.left=this.enemies.filter(e=>e.d.prop&&e.state!==`dead`).length;else{for(let e of this.enemies)e.kind!==t.ride||e.told||e.mounted&&e.state!==`dead`||(e.told=!0,t.left--,this.emit(`unhorsed`,{e,left:Math.max(0,t.left)}));let r=n.filter(e=>e.kind===t.ride&&e.mounted).length;(t.next-=e)<=0&&r<Math.min(t.most,t.left)&&(t.next=t.every,this.enter(t.ride))}if(t.left<=0){this.task=null,this.queue=[],this.zones=this.zones.filter(e=>e.kind!==`salvo`);for(let e of n)e.perch||(e.fired=0,e.mounted&&e.d.ride&&!e.d.boss?this.unhorse(e):this.set(e,`stagger`,{long:this.range(1.2,2)}));this.emit(`taskdone`,{text:t.done})}else if(!this.queue.length&&n.length<4&&(t.sent||0)<4?(t.fresh+=e)>3.5&&(t.fresh=0,t.sent=(t.sent||0)+1,this.queue=[...t.w.more]):t.fresh=0,t.salvo&&(t.gun=(t.gun??3)-e)<=0){let e=t.salvo,n=this.p,r=this.stage.front+.3,i=[];t.gun=e.every;for(let t=-10;t<=10;t++){let a=n.x+t*e.gap+(t?this.range(-.35,.35):0);Math.abs(a)<this.stage.size[0]-.6&&i.push({x:a,z:r,len:a_(this.solids,a,r,0,23)})}this.zones.push({kind:`salvo`,lanes:i,t:0,...e}),this.emit(`salvo`,{lanes:i,t:e.wait})}}unhorse(e){e.mounted=!1,e.foot=0,e.d={...e.d,speed:3,keep:2.1},this.set(e,`thrown`),this.emit(`thrown`,{x:e.x,z:e.z,dir:e.dir,e})}step(e,t){if(this.freeze>0){this.freeze-=e,t.slash&&this.want(`slash`,t),t.roll&&this.want(`roll`,t),t.trick&&this.want(`trick`,t),t.guard&&this.want(`guard`,t),t.call&&this.want(`call`,t);return}this.time+=e,this.over!==`lose`&&this.player(e,t),this.slow=Math.max(0,this.slow-e);let n=this.slow>0?e*.22:e;for(let e of this.enemies)this.enemy(e,n);this.powder(e);for(let n of this.allies)this.friend(n,e,t.skill);this.shots(e),this.fields(e),this.crowd();for(let e of[this.p,...this.allies,...this.alive()])this.bound(e,e.d?.radius||this.P.radius);this.enemies=this.enemies.filter(e=>e.state!==`dead`||e.t<4),this.loot.length&&this.gather(e,this.over===`win`),this.task&&this.toil(e),this.arrive(e),this.goal?this.quest(e):this.over||this.task||this.queue.length||this.enemies.some(e=>e.state!==`dead`)||(this.pause-=e,this.pause<=0&&(this.pause=1.6,this.nextWave()))}enter(e){let t=this.stage.gate;return t?this.spawn(e,t.x+this.range(-t.w,t.w),t.z-this.range(1.5,4)):this.spawn(e,this.range(-4,4),-this.stage.size[1]+1)}arrive(e){if(!this.queue.length||this.over||(this.next-=e,this.next>0||this.alive().filter(e=>!e.d.prop&&e.kind!==`horseman`).length>=this.plan.most))return;if(this.stage.edge){let e=this.rnd()<.5?-1:1,t=this.spawn(this.queue.shift(),...this.aside(e,this.range(-1,7)));t.inside=!0,this.next=this.plan.every*this.range(.6,1.4);return}let t=this.queue.shift(),n=this.stage.gate,r=this.plan.ladders&&!_m[t].boss&&this.rnd()<.45?this.stage.ladders[Math.floor(this.rnd()*this.stage.ladders.length)]:null;this.next=this.plan.every*this.range(.6,1.4);let i=r?this.spawn(t,r.x+this.range(-.3,.3),r.z):this.spawn(t,_m[t].boss?n.x:n.x+this.range(-n.w,n.w),n.z-this.range(1.5,4));r&&(i.state=`drop`,i.t=0,i.dir=0,i.inside=!0,this.emit(`drop`,{x:i.x,z:i.z}))}aside(e,t){let n=this.stage,r=this.routes.field(this.p),i;for(let a of[1,.75,.5,.3])if(i=this.routes.open({x:n.gate.x+e*n.edge*a,z:_g(this.p.z+t,n.front+4,n.size[1]-2)}),r[this.routes.cell(i)]<45)break;return[i.x,i.z]}settle(e){let t=this.stage,n=this.land=sm(t.land);this.goal=`camps`,this.set_=0,this.gateOpen=!1,this.areas=new Set,this.chests=n.chests.map(e=>({...e,open:!1})),this.rests=n.rests.map(e=>({...e,lit:!1})),this.rest=this.rests[t.rest||0],this.rest.lit=!0,this.camps=t.camps.map((e,n)=>t.packs&&!t.packs.includes(n)?{...e,n,must:!1,captive:!1,set:!0,taken:!0,away:!0}:{...e,n,set:!1,taken:!1}),e&&this.resume(e);for(let e of t.wall){let n=this.spawn(`gun`,t.gate.x+e,t.walk);Object.assign(n,{perch:3.1,inside:!0,dir:0})}}note(){let e=this.p,t=(e,t)=>e.filter(e=>e[t]).map(e=>e.n);return{land:this.stage.land,taken:this.camps.filter(e=>e.taken&&!e.away).map(e=>e.n),open:t(this.chests,`open`),lit:t(this.rests,`lit`),rest:this.rest.n,met:!!this.met,friends:this.allies.filter(e=>e.kind===`militia`).length,kills:e.kills,time:Math.round(this.time+this.before),spirit:Math.round(e.spirit),hp:e.hp}}resume(e){let t=this.p;for(let t of e.past||[]){let e=this.camps[t];e&&!e.must&&Object.assign(e,{set:!0,taken:!0,away:!0,captive:!1})}if(e.taken){for(let t of e.taken)this.camps[t]&&Object.assign(this.camps[t],{set:!0,taken:!0});for(let t of e.open)this.chests[t]&&(this.chests[t].open=!0);for(let t of e.lit)this.rests[t]&&(this.rests[t].lit=!0);this.rest=this.rests[e.rest]||this.rest,this.rest.lit=!0,Object.assign(t,{x:this.rest.x,z:this.rest.z+1.6,kills:e.kills,spirit:Math.min(this.P.spirit.max,e.spirit)}),this.before=e.time,this.met=e.met,this.back=!0,this.allies.forEach((e,n)=>{e.x=t.x+(n?-1.5:1.5),e.z=t.z+1}),e.met&&this.stage.meet&&this.join(this.stage.meet.kind,t.x+1.5,t.z+1);for(let n=0;n<Math.min(3,e.friends);n++)this.join(`militia`,t.x+(n-1)*1.2,t.z+2);this.camps.every(e=>e.taken||!e.must)&&(this.goal=`plant`)}}pitch(e){e.set=!0;let t=Object.entries(e.foes).flatMap(([e,t])=>Array(t).fill(e));t.forEach((n,r)=>{let i=r/t.length*gg+e.n,a=(e.ambush?4.6:2.2)+r%3*.75,o=this.routes.open({x:e.x+Math.cos(i)*a,z:e.z+.6+Math.sin(i)*a*.8}),s=this.spawn(n,o.x,o.z);Object.assign(s,{state:e.ambush?`drop`:`watch`,camp:e.n,inside:!0,home:o,dir:Math.atan2(Math.cos(i),Math.sin(i)+.4)}),e.ambush&&(s.t=0,this.emit(`drop`,{x:o.x,z:o.z}))}),e.ambush&&(e.up=!0,this.emit(`ambush`,{x:e.x,z:e.z}))}roam(){let e=this.p,t=this.land;if(e.state===`dead`)return;for(let t of this.camps){let n=W(t,e);if(!t.set){n<(t.ambush?lh.ambush:lh.wake)&&this.pitch(t);continue}if(t.taken)continue;let r=this.enemies.filter(e=>e.camp===t.n&&e.state!==`dead`).length;t.more&&t.up&&!t.out&&r<=3?(t.out=!0,Object.entries(t.more).flatMap(([e,t])=>Array(t).fill(e)).forEach((e,n)=>{let r=this.routes.open({x:t.x+(n%4-1.5)*1.1,z:t.z-3}),i=this.spawn(e,r.x,r.z);Object.assign(i,{inside:!0,camp:t.n,home:r}),this.set(i,`come`,{rest:this.range(.5,1.6)})}),this.emit(`more`,{x:t.x,z:t.z})):r||t.more&&!t.out||(t.taken=!0,this.won=(this.won||0)+1,t.must||t.captive?(e.hp=Math.min(this.maxHp,e.hp+Math.round(this.maxHp*.25)),e.arrows=this.maxArrows,t.captive&&this.emit(`joined`,{a:this.join(`militia`,t.x,t.z+1.6)}),this.emit(`taken`,{x:t.x,z:t.z,n:t.n,captive:!!t.captive,left:this.camps.filter(e=>e.must&&!e.taken).length})):this.emit(`clear`,{x:t.x,z:t.z,n:t.n}),this.goal===`camps`&&this.camps.every(e=>e.taken||!e.must)&&(this.goal=`plant`,this.emit(`goal`,{goal:`plant`})))}for(let t of this.chests)!t.open&&W(t,e)<1.55&&(t.open=!0,e.hp=Math.min(this.maxHp,e.hp+Math.round(this.maxHp*lh.chest.hp)),e.arrows=this.maxArrows,e.spirit=Math.min(this.P.spirit.max,e.spirit+lh.chest.spirit),this.emit(`chest`,{x:t.x,z:t.z,n:t.n,point:t.point||0}),this.leave(t.x,t.z+1,`chest`,2));for(let t of this.rests)if(W(t,e)<lh.rest&&this.rest!==t&&!this.enemies.some(t=>t.state!==`dead`&&t.state!==`watch`&&!t.perch&&W(t,e)<12)){this.rest=t;let n=!t.lit;t.lit=!0,n&&(e.hp=this.maxHp,e.arrows=this.maxArrows),this.emit(`rest`,{x:t.x,z:t.z,n:t.n,name:t.name,first:n})}let n=this.stage,r=n.meet;if(r&&!this.met&&W(this.rests[r.rest],e)<5){this.met=!0;let e=this.rests[r.rest],t=this.routes.open({x:e.x+2,z:e.z-1});this.emit(`joined`,{a:this.join(r.kind,t.x,t.z),met:!0})}n.stop&&(e.z<n.front+1.6&&!this.told?(this.told=!0,this.emit(`stop`,{text:n.stop})):e.z>n.front+9&&(this.told=!1));for(let n of t.areas)!this.areas.has(n.name)&&W(n,e)<n.r&&(this.areas.add(n.name),this.emit(`area`,{name:n.name}))}bar(e){let t=this.rests?.[e],n=this.p;return!t||!t.lit?`아직 불을 피우지 않은 곳입니다`:this.over||n.state!==`move`||this.goal===`fuse`||this.goal===`enter`?`지금은 갈 수 없습니다`:this.alive().some(e=>e.state!==`watch`&&!e.perch&&W(e,n)<lh.calm)?`적이 가까이 있으면 갈 수 없습니다`:W(t,n)<4?`지금 있는 곳입니다`:``}travel(e){let t=this.bar(e);if(t)return t;let n=this.rests[e],r=this.p,i=this.routes.open({x:n.x,z:n.z+1.9});return Object.assign(r,{x:i.x,z:i.z,dir:Math.PI,kx:0,kz:0,buffer:null,chain:0}),this.arrows=[],this.zones=[],this.rest=n,this.allies.forEach((e,t)=>{let n=this.routes.open({x:i.x+(t%2?-1:1)*(1.2+(t>>1)*.8),z:i.z+.8});e.x=n.x,e.z=n.z,this.set(e,`move`)}),this.emit(`travel`,{x:i.x,z:i.z,n:e,name:n.name}),``}revive(){if(!this.land)return!1;let e=this.p,t=this.rest;this.over=null,this.freeze=this.slow=0,this.zones=[],this.arrows=[],this.queue=[],this.goal===`plant`&&(this.called=!1,this.set_=0),Object.assign(e,{x:t.x,z:t.z+1.6,hp:this.maxHp,arrows:this.maxArrows,kx:0,kz:0,combo:0,buffer:null,safe:1.5,chain:0}),this.set(e,`move`),this.allies.forEach((t,n)=>{t.x=e.x+(n?-1.5:1.5),t.z=e.z+1,this.set(t,`move`)}),this.enemies=this.enemies.filter(e=>e.state!==`dead`&&(e.home||e.perch));for(let e of this.enemies)e.home&&(e.x=e.home.x,e.z=e.home.z,e.away=!1,e.kx=e.kz=0,e.hp=e.maxHp,this.set(e,`watch`),this.camps[e.camp].up=!1);return this.emit(`revive`,{x:e.x,z:e.z}),!0}homeward(e,t,n){if(n>lh.leave?e.away=!0:n<lh.back&&(e.away=!1),!e.away)return!1;if(W(e,e.home)<1.2)return e.away=!1,this.set(e,`watch`),this.enemies.some(t=>t.camp===e.camp&&t.state!==`dead`&&t.state!==`watch`)||(this.camps[e.camp].up=!1),!0;let r=this.routes.turn(e,e.home);return e.dir=n_(e.dir,r,9*t),e.x+=Math.sin(r)*e.d.speed*t,e.z+=Math.cos(r)*e.d.speed*t,e.moving=1,this.bound(e,e.d.radius),!0}wake(e){this.camps[e].up=!0;for(let t of this.enemies)t.camp===e&&t.state===`watch`&&this.set(t,`come`,{rest:this.range(.3,1.3)});this.emit(`alarm`,{x:this.camps[e].x,z:this.camps[e].z,n:e})}target(){if(this.task?.prop){let e=this.alive().filter(e=>e.d.prop);return e.length?e.reduce((e,t)=>W(e,this.p)<W(t,this.p)?e:t):null}if(this.goal===`camps`){let e=this.camps.filter(e=>!e.taken&&e.must),t=this.routes,n=t.cell(this.p),r=e=>t.field(e)[n];return e.reduce((e,t)=>r(e)<r(t)?e:t)}return this.goal===`plant`?this.stage.plant:this.goal===`enter`?{x:this.stage.gate.x,z:this.stage.door}:null}quest(e){if(this.over)return;let t=this.stage,n=this.p;if(this.roam(),this.goal===`plant`){let r=W(n,t.plant)<ah.near;if(r&&!this.called){this.called=!0,this.queue=Object.entries(t.help).filter(([e])=>_m[e]).flatMap(([e,t])=>Array(t).fill(e));for(let e=this.queue.length-1;e>0;e--){let t=Math.floor(this.rnd()*(e+1));[this.queue[e],this.queue[t]]=[this.queue[t],this.queue[e]]}this.plan=t.help,this.next=.6,this.emit(`help`)}if(r&&n.state===`move`&&(this.set_+=e),this.set_>=ah.set){this.goal=`fuse`;let e=t.mission===`rescue`;this.fuse=e?.05:ah.fuse,e||this.emit(`fuse`,{x:t.plant.x,z:t.door,r:ah.radius,t:ah.fuse})}}else if(this.goal===`fuse`){if(this.fuse-=e,this.fuse>0)return;let r={x:t.gate.x,z:t.door};this.goal=`enter`,this.gateOpen=!0,this.queue=[];let i=t.mission===`rescue`;if(this.emit(`gate`,{...r,r:ah.radius,ram:i}),i)return;for(let e of this.alive())W(e,r)<ah.radius&&this.hurt(e,ah.dmg,G(r,e),9,{heavy:!0});W(n,r)<ah.radius&&this.harm(ah.hurt,G(r,n),null),this.freeze=Math.max(this.freeze,.08)}else this.goal===`enter`&&Math.abs(n.x-t.gate.x)<2&&n.z<t.door+1.5&&n.z>t.door-4&&this.p.state!==`dead`&&(this.over=`next`,this.gather(0,!0),this.emit(`next`,{to:t.next}))}want(e,t){let n=this.p,r=n.buffer;e===`slash`&&r&&r.what!==`slash`&&r.until>=this.time||e===`call`&&n.spirit<this.P.spirit.max||(n.buffer={what:e,aim:t.aim,mx:t.mx,mz:t.mz,until:this.time+(e===`call`?.7:.28)})}set(e,t,n){e.d?.prop&&t!==`dead`||(e.state=t,e.t=0,Object.assign(e,n))}player(e,t){let n=this.p,r=this.P;n.t+=e,n.safe=Math.max(0,n.safe-e),n.dash=Math.max(0,n.dash-e),t.slash&&this.want(`slash`,t),t.roll&&this.want(`roll`,t),t.trick&&this.want(`trick`,t),t.guard&&this.want(`guard`,t),t.call&&this.want(`call`,t),n.counter=Math.max(0,n.counter-e),n.chainT>0&&(n.chainT-=e)<=0&&(n.chain=0),n.buffer&&n.buffer.until<this.time&&(n.buffer=null),r.refill&&n.arrows<this.maxArrows&&(n.fill=(n.fill||0)+e)>r.refill&&(n.fill=0,n.arrows++);let i=Math.hypot(t.mx,t.mz),a=i>.01?t.mx/Math.max(1,i):0,o=i>.01?t.mz/Math.max(1,i):0,s=0,c=0;n.moving=0;let l=n.state===`move`||n.state===`draw`||(n.state===`slash`||n.state===`guard`)&&(n.t>(n.atk?.hit??.1)+.05||n.t<.07);if(n.buffer?.what===`roll`&&l){let e=n.buffer;n.buffer=null;let t=Math.hypot(e.mx,e.mz)>.1?Math.atan2(e.mx,e.mz):n.dir;n.rolls=(n.rolls||0)+1,this.set(n,`roll`,{dir:t,combo:0}),this.emit(`roll`,{x:n.x,z:n.z,dir:t})}else if(n.buffer?.what===`guard`&&(n.state===`move`||n.state===`draw`||n.state===`slash`&&(n.t>n.atk.hit+.03||n.t<.08))){let e=n.buffer;n.buffer=null;let t=e.aim,r=3.6;for(let e of this.alive())e.state===`attack`&&!e.done&&W(e,n)<r&&(r=W(e,n),t=G(n,e));this.set(n,`guard`,{dir:t,combo:0}),this.emit(`guard`,{x:n.x,z:n.z,dir:t})}else n.buffer?.what===`trick`&&n.state===`slash`&&n.t>=n.atk.hit+.04&&n.combo>=1&&n.combo<=3?this.trick():n.buffer?.what===`slash`&&(n.state===`guard`&&n.counter>0||n.state===`move`||n.state===`draw`||n.state===`slash`&&n.t>=n.atk.chain)?this.slash():n.buffer?.what===`call`&&(n.state===`move`||n.state===`draw`||n.state===`slash`&&n.t>n.atk.hit+.03)&&(n.buffer=null,n.spirit=0,this.set(n,`call`,{safe:r.call.dur,done:!1}),this.emit(`call`,{x:n.x,z:n.z}));if(n.state===`move`)s=a*r.speed*this.mods.speed,c=o*r.speed*this.mods.speed,n.moving=Math.min(1,i),i>.1&&(n.dir=n_(n.dir,Math.atan2(a,o),14*e)),t.bow?n.arrows>0||r.bow.gale?(this.set(n,`draw`,{pull:0}),this.emit(`draw`)):n.dry||(n.dry=!0,this.emit(`empty`)):n.dry=!1;else if(n.state===`draw`){let i=r.bow,l=n.pull;n.pull=Math.min(1,n.t/i.full),n.dir=n_(n.dir,t.aim,16*e),s=a*r.speed*i.turn,c=o*r.speed*i.turn,l<1&&n.pull>=1&&this.emit(`full`,{x:n.x,z:n.z}),t.bow||(n.t>=i.min?i.gale?this.gale(t.aim):this.loose(t.aim):this.set(n,`move`))}else if(n.state===`slash`){let t=n.atk;if(n.t-e<t.hit+.04){let e=t.step/(t.hit+.04);s=Math.sin(n.dir)*e,c=Math.cos(n.dir)*e}!n.done&&n.t>=t.hit&&(n.done=!0,this.strike(t)),n.t>=t.dur&&this.set(n,`move`,{combo:0})}else if(n.state===`roll`){let e=r.roll,t=n.t/e.dur,i=e.dist/e.dur*(1.5-t);s=Math.sin(n.dir)*i,c=Math.cos(n.dir)*i,n.t>=e.dur&&this.set(n,`move`,{dash:e.dashWindow})}else if(n.state===`guard`)n.t>=r.guard.dur&&this.set(n,`move`);else if(n.state===`leap`){let e=r.leap,t=Math.min(1,n.t/(e.dur*.75)),i=t<1?e.dist/(e.dur*.75)*(1.5-t):0;if(s=-Math.sin(n.dir)*i,c=-Math.cos(n.dir)*i,!n.done&&n.t>=e.at){n.done=!0;let t=Math.min(e.arrows,n.arrows);for(let r=0;r<t;r++){let i=n.dir+(r-(t-1)/2)*e.fan;n.arrows--,this.arrows.push({id:++this.id,x:n.x+Math.sin(i)*.6,z:n.z+Math.cos(i)*.6,dir:i,s:30,dmg:e.dmg*this.mods.bow,pierce:!1,seen:new Set,life:1,rise:0,far:1,gone:0})}this.emit(t?`loose`:`empty`,{x:n.x,z:n.z,dir:n.dir,full:!1})}n.t>=e.dur&&this.set(n,`move`,{dash:r.roll.dashWindow})}else n.state===`release`?n.t>=r.bow.release&&this.set(n,`move`):n.state===`hurt`?n.t>=r.hurt.dur&&this.set(n,`move`):n.state===`call`&&(!n.done&&n.t>=r.call.go&&(n.done=!0,this.rain()),n.t>=r.call.dur&&this.set(n,`move`));this.push(n,e),n.x+=s*e,n.z+=c*e,this.bound(n,r.radius)}slash(){let e=this.p,t=e.buffer;e.buffer=null;let n=e.counter>0,r=!n&&e.dash>0,i=r||n?0:e.state===`slash`?e.combo%4:0,a=n?this.P.counter:r?this.P.dash:this.P.slash[i];e.counter=0;let o=t.aim,s=.6;for(let n of this.alive()){if(n.perch)continue;let r=W(e,n),i=Math.abs(t_(G(e,n)-t.aim));r<a.range+a.step+.4&&i<s&&(s=i,o=G(e,n))}this.set(e,`slash`,{atk:a,done:!1,dir:o,combo:n?0:r?1:i+1,dash:0}),a.name&&this.emit(`word`,{x:e.x,z:e.z,text:a.name}),this.emit(`swing`,{x:e.x,z:e.z,dir:o,n:r||n?3:i,atk:a})}trick(){let e=this.p,t=e.combo;e.buffer=null;let n=e.dir,r=.7;for(let t of this.alive()){if(t.perch)continue;let i=Math.abs(t_(G(e,t)-e.dir));W(e,t)<5&&i<r&&(r=i,n=G(e,t))}if(t===2&&this.P.leap){this.set(e,`leap`,{dir:n,done:!1,combo:0,safe:Math.max(e.safe,this.P.leap.safe)}),this.emit(`leap`,{x:e.x,z:e.z,dir:n}),this.emit(`word`,{x:e.x,z:e.z,text:this.P.leap.name});return}let i=t===1?this.P.kick:t===2?this.P.quake:this.P.pierce;this.set(e,`slash`,{atk:i,done:!1,dir:n,combo:+(t===1)}),this.emit(`word`,{x:e.x,z:e.z,text:i.name}),this.emit(`swing`,{x:e.x,z:e.z,dir:n,n:3,atk:i})}alive(){return this.enemies.filter(e=>e.state!==`dead`)}strike(e){let t=this.p,n=0;for(let r of this.alive()){let i=W(t,r);r.perch||i>e.range+r.d.radius||i>.7&&Math.abs(t_(G(t,r)-t.dir))>e.arc||(n++,this.hurt(r,e.dmg*this.mods.melee,G(t,r),e.push,{heavy:e.heavy,melee:!0,through:e.through,launch:e.launch}))}for(let r of this.kegs)if(!r.gone&&(e.launch||e.heavy)&&W(t,r)<e.range+.3&&Math.abs(t_(G(t,r)-t.dir))<e.arc){let i=e.launch?t.dir:G(t,r);r.vx=Math.sin(i)*oh.roll,r.vz=Math.cos(i)*oh.roll,this.light(r,e.launch?.75:.45),n||=1}e===this.P.counter&&this.enemies.some(e=>e.state===`dead`&&e.t===0)&&this.mend(this.P.mend.counter),this.mods.fx.tide&&e===this.P.slash[2]&&this.gust(t.dir,5.5,.8,24*this.mods.melee),e.slam&&this.emit(`slam`,{x:t.x,z:t.z,r:e.range}),n&&(this.freeze=e.stop,this.gain(this.P.spirit.hit*n))}mend(e){let t=this.p,n=t.hp;t.state!==`dead`&&(t.hp=Math.min(this.maxHp,t.hp+Math.round(this.maxHp*e)),t.hp>n&&this.emit(`mend`,{x:t.x,z:t.z,n:t.hp-n}))}gain(e){this.p.spirit=Math.min(this.P.spirit.max,this.p.spirit+e*this.mods.spirit)}leave(e,t,n,r=1){let i=th[n];if(i&&this.mods.lv){for(let n=0;n<r;n++)if(this.luck()<i[0]){let r=this.luck()*gg,a=this.routes.open({x:e+Math.sin(r)*.7,z:t+Math.cos(r)*.7}),o={x:a.x,z:a.z,t:0,item:ig(this.luck,this.mods.lv,this.P.id,n?0:i[2]||0,i[1]||1)};this.loot.push(o),this.emit(`loot`,o)}}}gather(e,t){let n=this.p;for(let r of this.loot)r.t+=e,(t||r.t>.45&&n.state!==`dead`&&W(r,n)<th.reach)&&(r.got=!0,this.emit(`got`,r));this.loot=this.loot.filter(e=>!e.got)}fit(e){let t=this.p,n=this.maxHp;Object.assign(this.mods,e),this.maxHp=this.P.hp+this.mods.hp,this.maxArrows=Math.max(0,this.P.maxArrows&&this.P.maxArrows+this.mods.arrows),t.hp=t.state===`dead`?0:Math.max(1,Math.min(this.maxHp,Math.round(t.hp*this.maxHp/n))),t.arrows=Math.min(t.arrows,this.maxArrows)}fall(){let e=this.p;if(this.mods.fx.rise&&!this.risen){this.risen=!0,e.hp=Math.round(this.maxHp*.4),e.safe=1.6,this.set(e,`move`,{combo:0}),this.freeze=.12,this.emit(`risen`,{x:e.x,z:e.z});for(let t of this.alive())!t.d.boss&&!t.perch&&W(t,e)<4&&(t.kx+=Math.sin(G(e,t))*9,t.kz+=Math.cos(G(e,t))*9,t.state!==`watch`&&this.set(t,`stagger`,{long:1}));return!1}return this.set(e,`dead`),this.over=`lose`,this.emit(`lose`),!0}sees(e,t){let n=W(e,t);return a_(this.solids,e.x,e.z,G(e,t),n)>=n-.1}gust(e,t,n,r){let i=this.p,a={kind:`gale`,x:i.x,z:i.z,dir:e,len:.6,max:t,s:20,w:n,dmg:r,full:!1,seen:new Set};this.zones.push(a),this.emit(`gale`,{x:i.x,z:i.z,dir:e,len:t,s:a.s,w:n,full:!1})}gale(e){let t=this.p,n=this.P.bow,r=t.pull,i=e,a=.35;for(let o of this.alive()){let s=Math.abs(t_(G(t,o)-e));!o.perch&&W(t,o)<e_(...n.far,r)&&s<a&&(a=s,i=G(t,o))}t.dir=i,this.set(t,`release`);let o={kind:`gale`,x:t.x,z:t.z,dir:i,len:.3,max:e_(...n.far,r),s:n.speed,w:n.wide*e_(.6,1,r),dmg:e_(n.dmgMin,n.dmgMax,r)*this.mods.bow,full:r>=1,seen:new Set};this.zones.push(o),this.emit(`gale`,{x:t.x,z:t.z,dir:i,len:o.max,s:o.s,w:o.w,full:o.full})}loose(e){let t=this.p,n=this.P.bow,r=t.pull,i=e_(n.speedMin,n.speedMax,r),a=null,o=.34;for(let n of this.alive()){let r=Math.abs(t_(G(t,n)-e));n.perch&&r<o&&W(t,n)<21&&(o=r,a=n)}a&&(e=G(t,a)),t.arrows--,t.dir=e,this.arrows.push({id:++this.id,x:t.x+Math.sin(e)*.7,z:t.z+Math.cos(e)*.7,dir:e,s:i,dmg:e_(n.dmgMin,n.dmgMax,r)*this.mods.bow,pierce:r>=1,seen:new Set,life:1.4,up:a?.id,rise:a?a.perch:0,far:a?W(t,a)-.7:1,gone:0}),this.set(t,`release`),this.emit(`loose`,{x:t.x,z:t.z,dir:e,full:r>=1})}rain(){let e=this.p,t=this.P.call,n=null,r=-1;for(let i of this.alive()){let a=this.alive().filter(e=>W(e,i)<t.radius*.7).length-W(e,i)*.05;a>r&&(r=a,n=i)}let i=n||{x:e.x+Math.sin(e.dir)*5,z:e.z+Math.cos(e.dir)*5};this.zones.push({kind:`rain`,x:i.x,z:i.z,r:t.radius,left:t.waves,next:.35}),this.emit(`rain`,{x:i.x,z:i.z,r:t.radius})}parry(e){let t=this.p,n=this.P.guard;if(e.parried===e.swings)return!1;if(e.parried=e.swings,t.counter=this.P.brink.keep,t.safe=Math.max(t.safe,.45),this.freeze=Math.max(this.freeze,.09),this.gain(n.spirit),this.emit(`parry`,{x:(t.x+e.x)/2,z:(t.z+e.z)/2,dir:G(t,e),e}),this.emit(`word`,{x:t.x,z:t.z,text:`쳐내기`}),this.mods.fx.echo){this.emit(`order`,{x:t.x,z:t.z,r:3.6,mine:!0});for(let n of this.alive())n!==e&&!n.d.boss&&!n.perch&&W(n,t)<3.6&&this.set(n,`stagger`,{long:.9})}return e.mounted&&!e.d.boss?this.unhorse(e):e.d.boss?(e.turned=(e.turned||0)+1,e.turned>=n.boss&&(e.turned=0,this.set(e,`open`,{long:1.7}))):(this.set(e,`stagger`,{long:n.daze}),e.kx+=Math.sin(G(t,e))*2,e.kz+=Math.cos(G(t,e))*2),!1}light(e,t=oh.fuse){!e.gone&&!(e.fuse>0)&&(e.fuse=t,this.emit(`lit`,{k:e}))}powder(e){for(let t of this.kegs){if(t.gone)continue;let n=Math.hypot(t.vx,t.vz);if(n>.1){t.x+=t.vx*e,t.z+=t.vz*e;let r=Math.exp(-1.2*e);t.vx*=r,t.vz*=r;let[i,a]=this.stage.size;n>3&&(this.alive().some(e=>!e.perch&&W(e,t)<e.d.radius+oh.r)||this.near.at(t.x,t.z).some(e=>W(e,t)<e.r+oh.r)||Math.abs(t.x)>i-.4||t.z>a-.4||t.z<(this.stage.front??-a)+.4)&&(t.fuse=Math.min(t.fuse,.001))}if(t.fuse>0&&(t.fuse-=e)<=0){t.gone=!0,this.emit(`boom`,{x:t.x,z:t.z,r:oh.radius,n:t.n});for(let e of this.alive())!e.perch&&W(e,t)<oh.radius&&this.hurt(e,oh.dmg,G(t,e),11,{heavy:!0,launch:!0});W(this.p,t)<oh.radius*.8&&this.harm(oh.hurt,G(t,this.p),null);for(let e of this.kegs)e!==t&&W(e,t)<oh.radius&&this.light(e,.18);this.freeze=Math.max(this.freeze,.06)}}this.kegs=this.kegs.filter(e=>!e.gone)}harm(e,t,n,r=!1){if(this.over)return!1;let i=this.p;if(i.state===`guard`&&i.t<this.P.guard.window&&n&&!r)return this.parry(n);i.state===`roll`&&i.t<this.P.brink.window&&i.brink!==i.rolls&&(i.brink=i.rolls,i.counter=this.P.brink.keep,this.slow=this.P.brink.slow,this.gain(8),this.emit(`brink`,{x:i.x,z:i.z})),e=Math.round(e*(1+Math.max(0,this.mods.foe-1)*.7)*this.mods.hurt);let a=this.p;return this.over||a.safe>0||a.state===`roll`&&a.t<this.P.roll.safe?(a.state===`roll`&&this.emit(`dodge`,{x:a.x,z:a.z}),!1):(a.hp=Math.max(0,a.hp-e),a.kx=Math.sin(t)*4,a.kz=Math.cos(t)*4,a.safe=this.P.hurt.safe,a.buffer=null,this.freeze=Math.max(this.freeze,.05),this.emit(`ouch`,{x:a.x,z:a.z,dir:t,dmg:e,from:n}),a.hp<=0?this.fall():this.set(a,`hurt`,{combo:0}),!0)}friend(e,t,n){let r=e.d,i=this.p,a={x:i.x+[1.5,-1.6,.8,-2.4][e.n%4],z:i.z+[.6,.9,2.2,-.4][e.n%4]},o=this.alive().filter(e=>!e.perch&&e.state!==`watch`);e.t+=t,e.gap-=t,e.cool=Math.max(0,e.cool-t),e.moving=0;let s=null,c=1e9;for(let t of o){let n=W(e,t);n<c&&W(t,a)<r.see&&(c=n,s=t)}if(r.skill&&n&&e.cool<=0&&e.state!==`skill`&&this.over!==`lose`&&(this.set(e,`skill`,{done:!1,cool:r.skill.cool}),this.emit(`skill`,{x:e.x,z:e.z,r:r.skill.radius})),e.state===`skill`){let t=r.skill;if(!e.done&&e.t>=t.hit){e.done=!0,this.emit(`slam`,{x:e.x,z:e.z,r:t.radius});for(let n of o)W(e,n)<t.radius&&this.hurt(n,t.dmg,G(e,n),t.push,{heavy:!0})}e.t>=t.dur&&this.set(e,`move`);return}if(e.state===`attack`){let t=r.atk;if(!e.done&&e.t>=t.hit){e.done=!0,this.emit(`aswing`,{x:e.x,z:e.z,dir:e.dir,atk:t,n:0});for(let n of o)W(e,n)<t.range+n.d.radius&&Math.abs(t_(G(e,n)-e.dir))<t.arc&&this.hurt(n,t.dmg,G(e,n),t.push,{ally:!0})}e.t>=t.dur&&this.set(e,`move`,{gap:r.gap});return}let l=null;if(s){if(e.dir=n_(e.dir,G(e,s),9*t),c<r.atk.range*.85){e.gap<=0&&this.set(e,`attack`,{done:!1});return}l=s}else W(e,a)>r.near&&(l=a);if(l){let n=this.routes.turn(e,l);e.dir=n_(e.dir,n,9*t),e.x+=Math.sin(n)*r.speed*t,e.z+=Math.cos(n)*r.speed*t,e.moving=1,this.bound(e,r.radius)}}hurt(e,t,n,r,i={}){let a=Math.abs(t_(n+Math.PI-e.dir)),o=e.d;if(e.state===`watch`&&(i.rain||(t*=sh.ambush,i.ambush=!0),e.state=`come`,this.wake(e.camp)),i.melee&&o.guard&&e.state===`come`&&a<.9&&!i.heavy&&!i.through&&this.rnd()<o.guard)e.guardT=.3,this.set(e,`guard`),this.emit(`block`,{x:e.x,z:e.z,dir:n,e}),e.kx+=Math.sin(n)*2,e.kz+=Math.cos(n)*2;else if(o.prop)t=Math.round(t*this.range(.92,1.08)),e.hp-=t,this.emit(`hit`,{x:e.x,z:e.z,dir:n,dmg:t,e,heavy:!!i.heavy,arrow:!!i.arrow,dead:!1,prop:!0,y:0}),e.hp<=0&&(this.set(e,`dead`,{dir:n}),this.gain(12),this.leave(e.x,e.z,`captain`),this.emit(`razed`,{x:e.x,z:e.z,dir:n,e}),o.blast&&(this.zones.push({kind:`fuse`,x:e.x,z:e.z,t:0,...o.blast}),this.emit(`fusing`,{x:e.x,z:e.z,r:o.blast.r,t:o.blast.fuse})));else if(e.board>0&&!i.rain&&!i.through&&a<o.wide&&e.state!==`stagger`&&!(e.state===`attack`&&e.done))e.board-=i.launch?3:+!!i.heavy,e.kx+=Math.sin(n)*r*.3/o.weight,e.kz+=Math.cos(n)*r*.3/o.weight,this.emit(`block`,{x:e.x,z:e.z,dir:n,e,board:!0}),e.board<=0&&(this.emit(`broken`,{x:e.x,z:e.z,dir:n,e}),this.set(e,`stagger`,{long:1.4}));else{if(e.state===`rage`&&(t*=nh.armour),o.front&&i.melee&&!i.through&&a<.6&&e.state!==`stagger`&&(t*=1-o.front),o.ride&&e.mounted&&e.state!==`thrown`&&!i.rain&&(t*=1-o.ride.armour),o.boss&&(e.state===`open`||e.state===`thrown`||e.state===`reload`)&&(t*=1.5),!i.ally&&!i.rain&&(this.mods.fx.hunt&&e.hp>=e.maxHp&&(t*=1.6),this.mods.crit&&this.luck()<this.mods.crit&&(t*=1.6,i.crit=!0)),t=Math.round(t*this.range(.92,1.08)),e.hp-=t,!i.ally){let e=this.p;e.chain++,e.chainT=2.4,e.chain>(e.best||0)&&(e.best=e.chain)}if(i.launch&&!o.boss&&(e.fly={t:.5,seen:new Set([e.id])}),e.kx+=Math.sin(n)*r/o.weight,e.kz+=Math.cos(n)*r/o.weight,this.emit(`hit`,{x:e.x,z:e.z,dir:n,dmg:t,e,heavy:!!i.heavy||!!i.crit,arrow:!!i.arrow,crit:!!i.crit,dead:e.hp<=0,ambush:!!i.ambush,y:e.perch||0}),e.hp<=0){if(e.state===`toss`&&!e.done&&this.pot(e,e,.3),o.fall&&!this.over){for(let t of this.alive())t!==e&&!t.d.boss&&!t.perch&&t.state!==`watch`&&W(t,e)<o.fall.r&&(t.fired=0,this.set(t,`stagger`,{long:o.fall.daze*this.range(.7,1.1)}));this.emit(`lost`,{x:e.x,z:e.z})}this.set(e,`dead`,{dir:n+Math.PI});let t=this.p;if(t.kills++,this.gain(this.P.spirit.kill),this.mods.leech&&!i.ally&&t.state!==`dead`&&(t.hp=Math.min(this.maxHp,t.hp+this.mods.leech)),this.leave(e.x,e.z,o.boss?`boss`:e.kind,o.boss?3:1),i.melee&&(t.arrows=Math.min(this.maxArrows,t.arrows+this.P.arrowPerKill)),this.emit(`kill`,{x:e.x,z:e.z,dir:n,e,last:!this.alive().length}),o.boss)for(let t of this.alive())this.hurt(t,999,G(e,t),3,{})}else if(e.state!==`attack`||!e.atk.firm||e.done||!i.melee||i.heavy||i.ally){if(o.ride&&!o.boss){if(e.state===`thrown`)return;if(e.mounted){(i.heavy||i.launch)&&this.unhorse(e);return}}o.boss||this.set(e,`stagger`,{long:i.launch?1:i.arrow?.75:i.heavy?.6:.34})}}}enemy(e,t){let n=this.p,r=e.d;if(e.t+=t,e.moving=0,this.push(e,t),e.fly&&this.flight(e,t),e.state===`dead`)return;if(r.prop){if(e.x=e.x0,e.z=e.z0,r.aura&&(e.beat=(e.beat||0)+t)>.5){e.beat=0;for(let t of this.alive())!t.d.prop&&!t.d.boss&&W(t,e)<r.aura&&(t.fired=Math.max(t.fired,.8))}return}let i=W(e,n),a=G(e,n),o=this.over===`lose`;if(e.state===`watch`){i<sh.see&&!o&&this.wake(e.camp);return}if(e.state===`stagger`){e.t>=e.long&&this.set(e,`come`,{rest:Math.max(e.rest,.15)});return}if(e.state===`guard`){e.t>=.3&&(e.rest=0,this.set(e,`come`));return}if(e.state===`drop`){e.t>=.7&&this.set(e,`come`,{rest:.5});return}if(e.fired=Math.max(0,e.fired-t),e.state===`rage`){e.dir=n_(e.dir,a,5*t),e.t>=nh.dur&&this.set(e,`come`,{rest:.2});return}if(r.rage&&!e.raged&&e.state===`come`&&e.hp<e.maxHp*nh.at&&!o&&(!this.stage.gate||e.inside)){e.raged=!0,e.d={...r,...r.rage},this.set(e,`rage`),this.emit(`rage`,{x:e.x,z:e.z,e,text:r.rage.text});for(let[e,t]of Object.entries(r.rage.call))for(let n=0;n<t;n++)this.enter(e);return}if(e.state===`order`){let t=r.order;if(!e.done&&e.t>=t.windup){e.done=!0;for(let n of this.alive())n!==e&&!n.d.boss&&n.state!==`watch`&&W(n,e)<t.r&&(n.fired=t.fire,n.rest=Math.min(n.rest,this.range(.1,.9)));this.emit(`order`,{x:e.x,z:e.z,r:t.r,e})}e.t>=t.windup+.5&&(e.cry=t.every,this.set(e,`come`,{rest:.6}));return}if(e.state===`toss`){let i=r.toss;e.done||(e.dir=n_(e.dir,a,6*t)),!e.done&&e.t>=i.windup&&(e.done=!0,this.pot(e,n,i.fly)),e.t>=i.dur&&this.set(e,`come`,{rest:this.range(...r.rest)});return}if(r.ride&&this.horse(e,t,i,a,o))return;if(e.state===`open`){e.t>=e.long&&this.set(e,`come`,{rest:this.range(...r.rest)});return}if(e.state===`attack`){let o=e.atk;if(e.t<o.windup*.8&&(e.dir=n_(e.dir,a,(r.turn||(r.boss?4:3))*t)),o.rush){if(e.t>o.windup&&e.t<o.windup+.5){let i=o.lunge/.5;if(e.x+=Math.sin(e.dir)*i*t,e.z+=Math.cos(e.dir)*i*t,this.bound(e,r.radius),!e.struck&&W(e,n)<o.range){let t=this.harm(o.dmg,e.dir,e);if(e.state!==`attack`)return;e.struck=t}r.boss?this.emit(`crack`,{x:e.x,z:e.z,dir:e.dir}):this.emit(`scuff`,{x:e.x,z:e.z})}}else if(e.t>o.windup-.14&&e.t<o.windup+.05){let n=o.lunge/.19;e.x+=Math.sin(e.dir)*n*t,e.z+=Math.cos(e.dir)*n*t,this.bound(e,r.radius)}if(!e.done&&e.t>=o.windup){if(e.done=!0,this.emit(`eswing`,{x:e.x,z:e.z,dir:e.dir,e,atk:o}),!o.rush&&i<o.range+this.P.radius&&(i<.6||Math.abs(t_(a-e.dir))<o.arc)&&(this.harm(o.dmg,e.dir,e),e.state!==`attack`))return;if(o.wave)for(let t of o.fan||[0])this.zones.push({kind:`crack`,x:e.x,z:e.z,dir:e.dir+t,s:13,len:0,max:11,w:.75,dmg:20,hit:!1})}e.t>=o.dur&&(o.next!==void 0&&i<r.keep+2.5?this.begin(e,r.atk[o.next]):o.open?this.set(e,`open`,{long:o.open}):this.set(e,`come`,{rest:this.range(...r.rest)}));return}if(e.state===`aim`){let n=r.shoot;if(e.t<n.aim-n.lock&&(e.dir=n_(e.dir,a,3.2*t)),e.t>=n.aim){for(let t of n.fan||[0]){let r=e.dir+t,o=a_(this.solids,e.x,e.z,r,n.range),s=Math.abs(Math.sin(t_(a-r)))*i,c=i<o&&Math.cos(t_(a-r))>0&&s<this.P.radius+.08;this.emit(`shot`,{x:e.x,z:e.z,dir:r,len:c?i:o,e,wall:!c&&o<n.range}),c&&this.harm(e.perch?Math.round(n.dmg*.6):n.dmg,r,e,!0);for(let t of this.kegs){let n=(t.x-e.x)*Math.sin(r)+(t.z-e.z)*Math.cos(r);!e.perch&&n>0&&n<(c?i:o)&&Math.abs((t.x-e.x)*Math.cos(r)-(t.z-e.z)*Math.sin(r))<oh.r+.1&&this.light(t)}}this.set(e,`reload`)}return}if(e.state===`reload`){e.t>=r.shoot.after&&this.set(e,`come`,{rest:this.range(...r.rest)});return}if(this.stage.gate&&!e.inside&&e.z<this.stage.front+r.radius+.2){let n=this.stage.gate,i=_g(e.x,n.x-n.w+.3,n.x+n.w-.3),a=Math.atan2(i-e.x,1);e.dir=n_(e.dir,a,7*t),e.x+=Math.sin(a)*r.speed*t,e.z+=Math.cos(a)*r.speed*t,e.moving=1,this.bound(e,r.radius);return}if(e.home&&this.homeward(e,t,i)||(e.rest-=t,e.dir=n_(e.dir,a,(e.board>0?r.turn:7)*t),o))return;if(r.order&&(e.cry-=t)<=0&&i>2.4&&this.alive().some(t=>t!==e&&!t.perch&&t.state!==`watch`&&W(t,e)<r.order.r)){this.set(e,`order`,{done:!1}),this.emit(`cry`,{e});return}if(r.toss&&e.rest<=0&&i<r.toss.range&&i>3&&(!r.shoot||this.rnd()<.5*t*60)&&this.enemies.filter(e=>e.state===`toss`).length<ch.throwers){this.set(e,`toss`,{done:!1}),this.emit(`light`,{e});return}let s=this.enemies.filter(t=>t!==e&&t.state===`attack`).length,c=!r.shoot||!e.camp&&e.camp!==0||a_(this.solids,e.x,e.z,a,i)>=i-.1;if(r.shoot&&c){if(e.rest<=0&&i<r.shoot.range*.8&&(i>2||r.boss)&&(!e.perch||n.z<(this.stage.door??this.stage.front)+11)&&this.enemies.filter(e=>e.state===`aim`).length<ch.shooters){this.set(e,`aim`),this.emit(`aim`,{e});return}}else if(r.atk&&e.rest<=0&&(s<this.mods.attackers+ +(e.fired>0)||r.boss)){let t=r.atk.filter((e,t)=>i<e.range+e.lunge*.8&&!(t&&r.atk[t-1].next===t));if(t.length){let n=t.reduce((e,t)=>e+(t.pick||1),0)*this.rnd(),r=0;for(;r<t.length-1&&(n-=t[r].pick||1)>0;)r++;this.begin(e,t[r]);return}}if(e.perch)return;let l=0,u=0;if(r.flee&&i<r.flee)l=-1;else if(!c||i>r.keep+(e.rest>0&&!r.shoot&&!r.boss?1.1:0))l=1;else{u=e.side*.45;let t=this.enemies.find(t=>t!==e&&t.state===`come`&&!t.perch&&W(t,e)<1.5);t&&(e.side=t_(G(n,e)-G(n,t))>0?-1:1)}let d=r.speed*(l<0?.8:1)*(e.fired>0?1.25:1),f=l>0?this.routes.turn(e,n):a,p=Math.sin(f)*l+Math.cos(a)*u,m=Math.cos(f)*l-Math.sin(a)*u;l>0&&f!==a&&(e.dir=n_(e.dir,f,9*t)),e.x+=p*d*t,e.z+=m*d*t,e.moving=Math.min(1,Math.hypot(p,m)),this.bound(e,r.radius)}flight(e,t){let n=e.fly,r=this.P.crash;if((n.t-=t)<=0||Math.hypot(e.kx,e.kz)<r.speed*.5){e.fly=null;return}for(let t of this.alive())if(!t.perch&&!n.seen.has(t.id)&&W(t,e)<t.d.radius+e.d.radius+.25){n.seen.add(t.id);let i=Math.atan2(e.kx,e.kz);this.hurt(t,r.dmg,i,5,{heavy:!0}),this.emit(`crash`,{x:t.x,z:t.z})}if(e.state===`dead`)return;let[i,a]=this.stage.size,o=e.x+Math.sign(e.kx)*.3,s=e.z+Math.sign(e.kz)*.3;if(Math.abs(o)>i-e.d.radius||s>a-e.d.radius||s<(this.stage.front??-a)+e.d.radius||this.near.at(e.x,e.z).some(t=>Math.hypot(t.x-e.x,t.z-e.z)<t.r+e.d.radius+.12)){e.fly=null;let t=Math.atan2(-e.kx,-e.kz);e.kx*=-.2,e.kz*=-.2,this.hurt(e,r.wall,t,0,{heavy:!0}),this.emit(`crash`,{x:e.x,z:e.z,wall:!0})}}horse(e,t,n,r,i){let a=e.d.ride,o=this.p;if(e.state===`ready`)return e.t<a.windup-a.lock&&(e.dir=n_(e.dir,r,5*t)),e.t>=a.windup&&(this.set(e,`charge`,{gone:0,hitP:!1}),this.emit(`charge`,{x:e.x,z:e.z,dir:e.dir,e})),!0;if(e.state===`charge`){let n=a.speed*t,r=e.x+Math.sin(e.dir)*n,i=e.z+Math.cos(e.dir)*n,[s,c]=this.stage.size,l=(this.stage.front??-c)+1;e.moving=1,e.gone+=n;let u=this.near.at(r,i).find(e=>Math.hypot(e.x-r,e.z-i)<e.r+.75),d=Math.abs(r)>s-1||i>c-1||i<l;if(u||d)return e.d.boss?(e.mounted=!1,e.foot=0,this.set(e,`thrown`),this.emit(`thrown`,{x:e.x,z:e.z,dir:e.dir,e})):this.unhorse(e),this.hurt(e,a.wall,e.dir+Math.PI,0,{heavy:!0}),this.freeze=Math.max(this.freeze,.1),e.kx=Math.sin(e.dir)*-3,e.kz=Math.cos(e.dir)*-3,!0;e.x=r,e.z=i,this.emit(`hoof`,{x:r,z:i,dir:e.dir});let f=Math.abs((o.x-r)*Math.cos(e.dir)-(o.z-i)*Math.sin(e.dir)),p=Math.abs((o.x-r)*Math.sin(e.dir)+(o.z-i)*Math.cos(e.dir));!e.hitP&&f<a.width&&p<1.6&&(e.hitP=this.harm(a.dmg,e.dir,null)||this.p.state===`roll`);for(let t of this.alive())t!==e&&!t.d.boss&&!t.perch&&!t.fly&&W(t,e)<1.5&&this.hurt(t,12,e.dir+(this.rnd()<.5?.8:-.8),16,{heavy:!0,launch:!0,ally:!0});return e.gone>=a.max&&this.set(e,`brake`),!0}if(e.state===`brake`){let o=a.speed*.45*Math.max(0,1-e.t/a.brake)*t;return e.x+=Math.sin(e.dir)*o,e.z+=Math.cos(e.dir)*o,this.bound(e,1),e.moving=.5,e.t>=a.brake&&a.twice&&!e.again&&!i&&n>3&&n<a.max&&a_(this.solids,e.x,e.z,r,n)>=n-.2?(e.again=!0,e.dir=r,this.set(e,`ready`,{t:0}),this.emit(`ready`,{e,len:a.max,w:a.width,t:a.windup}),!0):(e.t>=a.brake&&(e.again=!1),e.t>=a.brake&&this.set(e,`come`,{rest:this.range(...e.d.rest)}),!0)}if(e.state===`thrown`)return e.t>=a.thrown&&this.set(e,`come`,{rest:.4}),!0;if(e.state===`mount`)return e.t>=a.mount&&(e.mounted=!0,this.set(e,`come`,{rest:.5})),!0;if(!e.mounted)return e.foot+=t,e.foot>a.foot&&e.state===`come`&&!i&&(this.set(e,`mount`),this.emit(`mount`,{x:e.x,z:e.z,e}),!0);if(e.state!==`come`||this.stage.gate&&!e.inside)return!1;if(e.rest-=t,i)return!0;if(e.rest<=0&&n<3)return this.begin(e,e.d.stomp),!0;if(e.rest<=0&&n>4&&n<a.max&&a_(this.solids,e.x,e.z,r,n)>=n-.2)return this.set(e,`ready`),this.emit(`ready`,{e,len:a.max,w:a.width,t:a.windup}),!0;let s=n<e.d.keep-1?-.7:n>e.d.keep+2.5?.8:.12,c=this.routes.turn(e,s>.5?o:{x:e.x+Math.cos(r)*e.side*2+Math.sin(r)*s*2,z:e.z-Math.sin(r)*e.side*2+Math.cos(r)*s*2}),l=e.x,u=e.z;return e.dir=n_(e.dir,c,4.5*t),e.x+=Math.sin(e.dir)*e.d.speed*t,e.z+=Math.cos(e.dir)*e.d.speed*t,this.bound(e,.9),e.moving=1,Math.hypot(e.x-l,e.z-u)<e.d.speed*t*.4&&(e.jam=(e.jam||0)+t,e.jam>.3&&(e.jam=0,e.side*=-1)),!0}follow(e){let t=this.p,n=null,r=4.2;for(let i of this.enemies)i!==e&&i.state===`come`&&i.d.atk&&!i.d.boss&&!i.perch&&W(i,t)<r&&(r=W(i,t),n=i);n&&(n.rest=Math.min(n.rest,this.range(.28,.6)))}pot(e,t,n){let r=e.d.toss;this.zones.push({kind:`pot`,x0:e.x,z0:e.z,x:t.x,z:t.z,t:0,fly:n,r:r.r,dmg:r.dmg,burn:r.burn,tick:r.tick}),this.emit(`tossed`,{x0:e.x,z0:e.z,x:t.x,z:t.z,fly:n,r:r.r})}burn(e){let t=this.p;this.over||t.safe>0||t.state===`roll`||(e=Math.max(1,Math.round(e*this.mods.hurt)),t.hp=Math.max(0,t.hp-e),this.emit(`ouch`,{x:t.x,z:t.z,dir:t.dir,dmg:e,from:null,burn:!0}),t.hp<=0&&this.fall())}begin(e,t){!e.d.boss&&this.rnd()<.6&&this.follow(e),e.swings=(e.swings||0)+1,this.set(e,`attack`,{atk:t,done:!1,struck:!1}),this.emit(`warn`,{e,atk:t})}push(e,t){if(e.perch){e.kx=e.kz=0;return}e.x+=e.kx*t,e.z+=e.kz*t;let n=Math.exp(-7*t);e.kx*=n,e.kz*=n}bound(e,t){if(e.perch)return;let[n,r]=this.stage.size,i=this.stage.gate,a=(this.stage.front??-r)+t,o=e.kind in _m;o&&e.z>=a+.2&&(e.inside=!0),i&&o&&!e.inside&&e.z<a-.05&&Math.abs(e.x-i.x)<i.w+1.2&&(e.x=_g(e.x,i.x-i.w,i.x+i.w));let s=i&&Math.abs(e.x-i.x)<=i.w+.01;e.x=_g(e.x,-n+t,n-t),e.z=_g(e.z,s&&o&&!e.inside?-r-9:a,r-t);for(let n of this.near.at(e.x,e.z)){let r=Math.hypot(e.x-n.x,e.z-n.z),i=n.r+t;if(r<i){let t=r>.001?i/r:1;e.x=n.x+(e.x-n.x)*t,e.z=n.z+(e.z-n.z)*t}}if(e===this.p)for(let i of this.kegs){let o=Math.hypot(e.x-i.x,e.z-i.z),s=oh.r+t;if(o<s&&o>.001){i.x+=(i.x-e.x)/o*(s-o),i.z+=(i.z-e.z)/o*(s-o),i.x=_g(i.x,-n+.5,n-.5),i.z=_g(i.z,a,r-.5);for(let e of this.near.at(i.x,i.z)){let t=Math.hypot(i.x-e.x,i.z-e.z),n=e.r+oh.r;t<n&&t>.001&&(i.x=e.x+(i.x-e.x)*n/t,i.z=e.z+(i.z-e.z)*n/t)}}}}crowd(){let e=this.alive().filter(e=>!e.perch&&e.state!==`watch`);this.p.state!==`roll`&&this.p.state!==`dead`&&e.push(this.p);for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n],a=r.d?.radius||this.P.radius,o=i.d?.radius||this.P.radius,s=i.x-r.x,c=i.z-r.z,l=Math.hypot(s,c)||.001,u=a+o+(r.d&&i.d?.42:.12)-l;if(u<=0)continue;let d=r.d?r.d.weight:2,f=i.d?i.d.weight:2,p=u/l/(d+f);r.x-=s*p*f,r.z-=c*p*f,i.x+=s*p*d,i.z+=c*p*d}}shots(e){for(let t of this.arrows){let n=Math.ceil(t.s*e/.3);for(let r=0;r<n&&t.life>0;r++){t.x+=Math.sin(t.dir)*t.s*e/n,t.z+=Math.cos(t.dir)*t.s*e/n,t.gone+=t.s*e/n;for(let e of this.alive())if(!(t.seen.has(e.id)||e.perch&&t.up!==e.id||t.up&&t.gone>4&&t.gone<t.far-2||Math.hypot(e.x-t.x,e.z-t.z)>e.d.radius+.22)){if(t.seen.add(e.id),this.hurt(e,t.dmg,t.dir,t.pierce?3.4:1.6,{arrow:!0,heavy:t.pierce}),this.gain(this.P.spirit.arrow),this.mods.fx.split&&!t.child)for(let e of[-.55,.55])(this.young||=[]).push({...t,id:++this.id,dir:t.dir+e,dmg:t.dmg*.5,pierce:!1,child:!0,seen:new Set(t.seen),life:.5,up:void 0,rise:0,far:1,gone:0});if(t.pierce)this.freeze=.03;else{t.life=0;break}}}t.life-=e;let[r,i]=this.stage.size;(Math.abs(t.x)>r+.5||Math.abs(t.z)>i+.5||this.stage.camps&&!t.up&&t.z<this.stage.front||this.near.at(t.x,t.z).some(e=>e.tall&&!t.up&&Math.hypot(e.x-t.x,e.z-t.z)<e.r)||!t.up&&this.kegs.some(e=>Math.hypot(e.x-t.x,e.z-t.z)>oh.r+.3?!1:(this.light(e),!0)))&&(t.life>0&&this.emit(`stick`,{x:t.x,z:t.z,dir:t.dir}),t.life=0)}this.arrows=this.arrows.filter(e=>e.life>0),this.young&&=(this.arrows.push(...this.young),null)}fields(e){for(let t of this.zones)if(t.kind===`rain`){if(t.next-=e,t.next<=0&&t.left>0){t.left--,t.next=this.P.call.gap,this.emit(`volley`,{x:t.x,z:t.z,r:t.r});for(let e of this.alive())Math.hypot(e.x-t.x,e.z-t.z)<t.r&&this.hurt(e,this.P.call.dmg*this.mods.call,G(t,e),.8,{arrow:!0,rain:!0})}t.done=t.left<=0}else if(t.kind===`gale`){t.len+=t.s*e;let n={x:t.x+Math.sin(t.dir)*t.len,z:t.z+Math.cos(t.dir)*t.len};this.emit(`blow`,{...n,dir:t.dir,w:t.w,full:t.full});for(let e of this.alive())!e.perch&&!t.seen.has(e.id)&&W(e,n)<t.w+e.d.radius&&(t.seen.add(e.id),this.hurt(e,t.dmg,t.dir,t.full?5:2.5,{heavy:t.full,melee:!0,through:t.full}),this.gain(this.P.spirit.arrow));for(let e of this.kegs)W(e,n)<t.w+oh.r&&this.light(e);t.done=t.len>=t.max||this.near.at(n.x,n.z).some(e=>e.tall&&Math.hypot(e.x-n.x,e.z-n.z)<e.r)}else if(t.kind===`fuse`){if(t.t+=e,t.t>=t.fuse){t.done=!0,this.emit(`boom`,{x:t.x,z:t.z,r:t.r}),this.freeze=Math.max(this.freeze,.06);for(let e of this.alive())!e.perch&&W(e,t)<t.r&&this.hurt(e,t.dmg,G(t,e),11,{heavy:!0,launch:!0});W(this.p,t)<t.r*.8&&this.harm(t.hurt,G(t,this.p),null,!0);for(let e of this.kegs)W(e,t)<t.r&&this.light(e)}}else if(t.kind===`salvo`){if(t.t+=e,t.t>=t.wait){t.done=!0,this.emit(`volleyed`,{lanes:t.lanes});let e=(e,t,n)=>Math.abs(e.x-t.x)<n&&e.z>t.z&&e.z<t.z+t.len;for(let n of t.lanes){e(this.p,n,t.wide)&&this.harm(t.dmg,0,null,!0);for(let t of this.alive())!t.perch&&!t.d.prop&&!t.d.boss&&e(t,n,.45)&&this.hurt(t,16,0,2,{ally:!0})}}}else if(t.kind===`pot`){if(t.t+=e,t.t>=t.fly){t.kind=`fire`,t.left=t.burn,t.next=.5,this.emit(`burst`,{x:t.x,z:t.z,r:t.r}),W(this.p,t)<t.r+.2&&this.harm(t.dmg,G(t,this.p),null,!0);for(let e of this.alive())!e.perch&&W(e,t)<t.r&&this.hurt(e,26,G(t,e),6,{heavy:!0,ally:!0});for(let e of this.kegs)W(e,t)<t.r&&this.light(e)}}else if(t.kind===`fire`)t.left-=e,t.next-=e,t.next<=0&&(t.next=.45,W(this.p,t)<t.r*.85&&this.burn(t.tick)),t.done=t.left<=0;else{t.len+=t.s*e;let n={x:t.x+Math.sin(t.dir)*t.len,z:t.z+Math.cos(t.dir)*t.len};this.emit(`crack`,{...n,dir:t.dir}),!t.hit&&Math.hypot(this.p.x-n.x,this.p.z-n.z)<t.w+this.P.radius&&this.harm(t.dmg,t.dir,null)&&(t.hit=!0),t.done=t.len>=t.max}this.zones=this.zones.filter(e=>!e.done)}},s_=class{constructor(e){let t=new ir({color:`#ffd27a`,transparent:!0,opacity:.8,depthWrite:!1}),n=[0,0,.55,-.34,0,-.1,0,0,.1,0,0,.55,0,0,.1,.34,0,-.1],r=new dn;r.setAttribute(`position`,new E(n,3)),t.side=2,this.arrow=new z(r,t),this.arrow.renderOrder=3,this.rm=new B({transparent:!0,depthWrite:!1,uniforms:{k:{value:0},t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv*2.-1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float k, t; void main(){ float r = length(u), a = atan(u.x, u.y)/6.2832+.5; if (r > 1.) discard; float rim = smoothstep(.80,.84,r); float on = step(a, k); vec3 c = mix(vec3(1.,.72,.30), vec3(1.6,1.35,.8), on); float al = rim*mix(.45, .95, on) + (1.-rim)*(.07+.05*sin(t*4.)); gl_FragColor = vec4(c, al); }`}),this.ring=new z(new sn(2,2).rotateX(-Math.PI/2),this.rm),this.ring.renderOrder=2,e.add(this.arrow,this.ring),this.t=0,this.hide();let i=t=>{let n=new z(new ur(.8,1,36).rotateX(-Math.PI/2),new ir({color:t,transparent:!0,depthWrite:!1}));return n.renderOrder=3,n.visible=!1,e.add(n),n};this.spot=i(`#ffe6b0`),this.foe=i(`#ff5a3c`),this.st=1}hide(){this.arrow.visible=this.ring.visible=!1}click(e){this.spot.position.set(e.x,.08,e.z),this.st=0}point(e,t){this.st=Math.min(1,this.st+t*2.6),this.spot.visible=this.st<1,this.spot.scale.setScalar(.62-this.st*.4),this.spot.material.opacity=.9*(1-this.st),this.foe.visible=!!e,e&&(this.foe.position.set(e.x,.07,e.z),this.foe.scale.setScalar((e.mounted?1.3:e.d.radius)+.32),this.foe.material.opacity=.8)}update(e,t,n,r){this.t+=t;let i=(e.goal||e.task?.prop)&&!e.over?e.target():null,a=e.p;if(!i)return this.hide();let o=Math.hypot(i.x-a.x,i.z-a.z),s=e.land&&o>3?e.routes.turn(a,i):Math.atan2(i.x-a.x,i.z-a.z),c=Math.atan2(Math.sin(s-(this.a||0)),Math.cos(s-(this.a||0))),l=this.a=e.land?(this.a||0)+c*Math.min(1,t*7):s,u=1.35+Math.sin(this.t*4)*.09;this.arrow.visible=o>(e.goal===`camps`?6:3),this.arrow.position.set(a.x+Math.sin(l)*u,.09,a.z+Math.cos(l)*u),this.arrow.rotation.y=l;let d=e.goal===`plant`;this.ring.visible=d||e.goal===`enter`,this.ring.position.set(i.x,.06,i.z+(d?0:.6)),this.ring.scale.setScalar(d?n:1.6),this.rm.uniforms.k.value=d?e.set_/r:0,this.rm.uniforms.t.value=this.t}},c_=class{constructor(e){this.scene=e,this.o=new Map;let t=[[.001,0],[.23,0],[.29,.16],[.32,.38],[.29,.6],[.23,.76],[.001,.76]].map(e=>new b(...e));this.body=new h(t,14),this.hoop=new hr(.305,.018,5,18).rotateX(Math.PI/2),this.wood=new sr({color:`#8a3322`,roughness:.75}),this.iron=new sr({color:`#2b2c30`,roughness:.5,metalness:.6})}make(){let e=new k,t=new k;t.add(new z(this.body,this.wood));for(let e of[.18,.58]){let n=new z(this.hoop,this.iron);n.position.y=e,t.add(n)}t.position.y=-.38;let n=new k;return n.add(t),n.position.y=.38,e.add(n),e.userData.t=n,e.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),e}update(e,t,n){let r=new Set(e.kegs);for(let[e,t]of this.o)r.has(e)||(t.removeFromParent(),this.o.delete(e));for(let r of e.kegs){let e=this.o.get(r);e||(e=this.make(),this.scene.add(e),this.o.set(r,e));let i=Math.hypot(r.vx,r.vz),a=e.userData.t;e.position.set(r.x,0,r.z),i>.4?(e.rotation.y=Math.atan2(r.vx,r.vz),a.rotation.x+=i*n/.32):a.rotation.x*=Math.exp(-8*n),r.fuse>0&&(t.fizz(r.x,.85,r.z),i>3&&t.dust(r.x,r.z,1,.6))}}},l_=128,u_=class{constructor(e){let t=new _;t.setAttribute(`position`,new E([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.at=new pe(new Float32Array(512),4),this.v=new pe(new Float32Array(512),4),this.at.setUsage(un),this.v.setUsage(un),t.setAttribute(`at`,this.at),t.setAttribute(`v`,this.v),this.o=new z(t,new B({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec4 at, v; varying vec2 q; varying vec4 w; varying float px; void main(){ q = position.xy; w = v; px = at.w; vec4 m = viewMatrix*vec4(at.xyz, 1.); m.xy += position.xy*vec2(at.w, .075); gl_Position = projectionMatrix*m; }`,fragmentShader:`varying vec2 q; varying vec4 w; varying float px; void main(){ float x = q.x*.5 + .5, e = step(1. - .028/px, abs(q.x)) + step(.64, abs(q.y)); vec3 c = x < w.x ? mix(vec3(.62, .07, .04), vec3(.93, .23, .12), smoothstep(-1., .8, q.y)) : x < w.y ? vec3(1., .84, .45) : vec3(.07, .06, .06); if (x < w.x) c = mix(c, vec3(1.), w.w*.7); if (e > .5) c = vec3(.02); gl_FragColor = vec4(c, w.z*(x < w.y || e > .5 ? .95 : .72)); }`})),this.o.frustumCulled=!1,this.o.renderOrder=20,e.add(this.o),this.s=new Map}update(e,t,n){let r=0,i=e.p,a=new Set;for(let o of e.enemies){if(o.d.boss||r>=l_)continue;a.add(o.id);let e=this.s.get(o.id),s=Math.max(0,o.hp/o.maxHp);e||this.s.set(o.id,e={k:s,lag:s,a:0,hit:0,wait:0}),s<e.k&&(e.hit=1,e.wait=.28),e.k=s,e.wait>0?e.wait-=t:e.lag=Math.max(s,e.lag-t*1.5),e.hit=Math.max(0,e.hit-t*5);let c=o.state===`dead`?+(o.t<.35):+(o===n||o.state!==`watch`&&(s<1||Math.hypot(o.x-i.x,o.z-i.z)<7.5));if(e.a+=(c-e.a)*Math.min(1,t*(c?14:8)),e.a<.03)continue;let l=o.fly&&!o.perch?Math.sin(Math.min(1,1-o.fly.t/.5)*Math.PI)*.8:0;this.at.setXYZW(r,o.x,2.12+(o.perch||0)+l,o.z,o===n?.56:.46),this.v.setXYZW(r,s,e.lag,e.a,e.hit),r++}for(let e of this.s.keys())a.has(e)||this.s.delete(e);this.o.geometry.instanceCount=r,this.o.visible=r>0,this.at.needsUpdate=this.v.needsUpdate=!0}},d_=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),f_=class{constructor(){this.reset()}reset(){this.to=this.foe=this.was=null,this.once=this.held=!1,this.long=this.stuck=0}over(e,t,n=1){let r=null,i=n;for(let n of e.alive()){if(n.perch)continue;let e=Math.min(d_(n,t),t.body?d_(n,t.body):1e9)-(n.d.radius-.36)-(n.mounted?.6:0);e<i&&(i=e,r=n)}return r}press(e,t){this.held=this.once=!0,this.long=this.stuck=0,this.foe=this.over(e,t),this.to=this.foe?null:e.routes.open(t,e.p)}release(){this.held=!1}stop(){this.to=this.foe=null,this.once=!1}update(e,t,n,r=!1){let i=e.p,a={mx:0,mz:0,slash:!1,aim:Math.atan2(t.x-i.x,t.z-i.z)};this.held&&(this.long+=n);let o=this.held&&this.long>.2;if(r)return a.slash=this.once||o,this.stop(),a;if(this.foe&&!e.alive().includes(this.foe)&&(this.foe=this.held?this.over(e,t,2.2)||this.over(e,i,2.9):null,!this.foe&&this.held&&(this.to={x:i.x,z:i.z})),this.held&&!this.foe&&this.long>.2&&(this.foe=this.over(e,t)),this.foe){let t=this.foe,r=e.P;return a.aim=Math.atan2(t.x-i.x,t.z-i.z),r.shoots&&d_(t,i)>2.6&&d_(t,i)<r.shoots&&(i.arrows>0||i.state===`draw`)&&(this.once||o||i.state===`draw`)&&e.sees(i,t)?(a.bow=!(i.state===`draw`&&i.pull>=r.quick),a.bow||(this.once=!1,this.held||(this.foe=null)),a):d_(t,i)>1.75+t.d.radius+(t.mounted?.5:0)?this.go(e,t,a,n):(a.slash=this.once||o,this.once=!1,this.held||(this.foe=null),a)}return this.once=!1,this.held&&this.to&&d_(t,i)>.6&&(this.to=e.routes.open(t,i)),this.to?d_(this.to,i)<.22?(this.held||(this.to=null),a):this.go(e,this.to,a,n):a}go(e,t,n,r){let i=e.p,a=e.routes.turn(i,t);return n.mx=Math.sin(a),n.mz=Math.cos(a),i.state===`move`&&!this.held?(this.stuck+=r,(!this.was||d_(this.was,i)>.5)&&(this.was={x:i.x,z:i.z},this.stuck=0),this.stuck>.7&&(this.stop(),n.mx=n.mz=0)):this.stuck=0,n}},p_=3,m_=e=>document.querySelector(e),h_=class{constructor(e,t){this.go=e,this.bar=t,this.box=m_(`#fast`),this.box.hidden=!0,this.c=m_(`#mini`),this.g=this.c.getContext(`2d`),this.big=!1,this.t=0,this.c.hidden=!0}clearing(e,t){this.last={x:e,z:t};let[n,r]=this.L.size;this.trail.add(Math.floor((t+r)/6)*64+Math.floor((e+n)/6)),this.wipe(e,t)}wipe(e,t){let[n,r]=this.L.size,i=(e+n)*p_,a=(t+r)*p_,o=this.f.createRadialGradient(i,a,45*.7,i,a,45);o.addColorStop(0,`#000`),o.addColorStop(1,`#0000`),this.f.fillStyle=o,this.f.fillRect(i-45,a-45,90,90)}begin(e,t=[]){if(this.L=e.land||null,this.c.hidden=!this.L,this.size(!1),!this.L)return;let n=this.L,[r,i]=n.size;this.base=document.createElement(`canvas`),this.base.width=r*2*p_,this.base.height=i*2*p_;let a=this.base.getContext(`2d`);a.scale(p_,p_),a.translate(r,i),a.lineCap=a.lineJoin=`round`,a.fillStyle=`#6d6a4c`,a.fillRect(-r,-i,r*2,i*2),a.fillStyle=`#5b6a55`;for(let[e,t,r,i]of n.paddies)a.fillRect(e-r,t-i,r*2,i*2);let o=(e,t,n)=>{a.beginPath(),e.forEach(([e,t],n)=>n?a.lineTo(e,t):a.moveTo(e,t)),a.lineWidth=t,a.strokeStyle=n,a.stroke()};for(let e of n.waters||[{line:n.water,half:1.95}])o(e.line,e.half*2,`#5f8b99`);for(let e of n.roads)o(e,2.8,`#c9b384`);for(let e of n.put){let t={pine1:`#3f4c33`,pine2:`#3f4c33`,oak:`#4b5a37`,rock1:`#4a463f`,rock2:`#3a3733`,choga:`#d9c08a`,ruin:`#2c2622`,tent:`#b9ab8d`,wall:`#8b8375`}[e.k];t&&(a.fillStyle=t,a.beginPath(),a.arc(e.x,e.z,{choga:2.4,ruin:2.3,rock2:1.9*e.s,tent:1.5}[e.k]||1.1,0,7),a.fill())}a.fillStyle=`#2b2723`,n.wall!==void 0&&(a.fillRect(-23,n.wall-1.5,21,3),a.fillRect(2,n.wall-1.5,21,3));for(let e of n.castles||[])a.lineWidth=2.6,a.strokeStyle=`#2b2723`,a.strokeRect(e.x-e.w/2,e.z-e.d,e.w,e.d),a.fillStyle=`#c9b384`,a.fillRect(e.x-1.8,e.z-1.5,3.6,3);this.fog=document.createElement(`canvas`),this.fog.width=this.base.width,this.fog.height=this.base.height;let s=this.f=this.fog.getContext(`2d`);s.fillStyle=`#14110e`,s.fillRect(0,0,this.fog.width,this.fog.height),s.globalCompositeOperation=`destination-out`,this.last=null,this.trail=new Set(t);for(let e of t)this.wipe(e%64*6+3-r,Math.floor(e/64)*6+3-i)}size(e){this.big=e,this.c.classList.toggle(`big`,e);let t=Math.min(2,devicePixelRatio),n=e?Math.min(innerHeight*.78,900):190,r=e?n*(this.L?this.L.size[0]/this.L.size[1]:84/144):190;this.c.style.width=r+`px`,this.c.style.height=n+`px`,this.c.width=r*t,this.c.height=n*t,this.r=t,this.t=0,this.box.hidden=!e,this.box.style.width=r+`px`,this.box.style.height=n+`px`,e&&this.fires()}fires(){let e=this.L,[t,n]=e.size;this.tags=e.rests.map(e=>{let r=document.createElement(`button`);return r.style.left=`${(e.x+t)/t*50}%`,r.style.top=`${(e.z+n)/n*50}%`,e.x>0&&(r.className=`left`),r.textContent=e.name,r.onclick=()=>this.go(e.n),r});let r=document.createElement(`p`);this.note=r,this.box.replaceChildren(...this.tags,r)}toggle(){this.L&&this.size(!this.big)}seen(e,t){return this.f.getImageData((e+this.L.size[0])*p_,(t+this.L.size[1])*p_,1,1).data[3]<128}update(e,t){if(!this.L||(this.t-=t)>0)return;if(this.t=.1,this.big&&this.tags){let t=!1,n=``;e.rests.forEach((e,r)=>{let i=this.tags[r],a=this.bar(e.n);i.hidden=!e.lit&&!this.open?.has(`r`+e.n),i.disabled=!!a,i.title=a,e.lit&&(t||=!a,/적|지금은/.test(a)&&(n=a))}),this.note.textContent=n||(t?`불 피운 곳을 누르면 바로 갑니다`:`모닥불에 불을 피우면 그곳으로 바로 갈 수 있습니다`)}let n=e.p,r=this.L,[i,a]=r.size,o=this.g,s=this.c.width,c=this.c.height;(!this.last||Math.hypot(n.x-this.last.x,n.z-this.last.z)>1)&&(this.clearing(n.x,n.z),this.open=new Set([...r.chests.filter(e=>this.seen(e.x,e.z)).map(e=>`c`+e.n),...r.packs.filter(e=>this.seen(e.x,e.z)).map(e=>`p`+e.n),...r.rests.filter(e=>this.seen(e.x,e.z)).map(e=>`r`+e.n)]));let l=this.big?c/(a*2):s/52,u=this.big?s/2:s/2-n.x*l,d=this.big?c/2:c/2-n.z*l;o.setTransform(1,0,0,1,0,0),o.fillStyle=`#14110e`,o.fillRect(0,0,s,c),o.setTransform(l,0,0,l,u,d),o.imageSmoothingEnabled=!0,o.drawImage(this.base,-i,-a,i*2,a*2),o.drawImage(this.fog,-i,-a,i*2,a*2);let f=this.r/l,p=(e,t,n,r,i)=>{o.fillStyle=r,o.strokeStyle=`#14110e`,o.lineWidth=1.2*f,o.beginPath(),i?o.rect(e-n*f,t-n*f,n*2*f,n*2*f):o.arc(e,t,n*f,0,7),o.fill(),o.stroke()};for(let t of e.rests)(t.lit||this.open.has(`r`+t.n))&&p(t.x,t.z,4.5,t.lit?`#ff9a3c`:`#8a7b68`);for(let t of e.chests)this.open.has(`c`+t.n)&&!t.open&&p(t.x,t.z,4,`#ffe08a`,!0);for(let t of e.camps)(t.must||t.captive)&&!t.taken&&(t.must||this.open.has(`p`+t.n))&&p(t.x,t.z,6,t.captive?`#8fd08a`:`#e0452f`,!0);for(let t of e.enemies)t.state!==`dead`&&t.state!==`watch`&&!t.perch&&p(t.x,t.z,2.6,`#ff6a50`);for(let t of e.allies)p(t.x,t.z,3,`#9fd0ff`);o.save(),o.translate(n.x,n.z),o.rotate(-n.dir),o.scale(f,f),o.beginPath(),o.moveTo(0,8),o.lineTo(5.5,-6),o.lineTo(0,-3),o.lineTo(-5.5,-6),o.closePath(),o.fillStyle=`#fff`,o.strokeStyle=`#14110e`,o.lineWidth=1.5,o.fill(),o.stroke(),o.restore()}};async function g_(e,t){let n=await fetch(t);if(!n.ok)throw Error(`${t} ${n.status}`);let r=await n.arrayBuffer(),i=new Uint8Array(r,0,2);return i[0]===31&&i[1]===139&&(r=await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()),e.parseAsync(r,t.slice(0,t.lastIndexOf(`/`)+1))}var __=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+m.name+`;`+o.toString()+m.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)}function p(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function m(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){f(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,u){return l.length>0?p(e,t,n,c[a],s[u]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[u]]),i})}}})(),e1={coat:[`#ffffff`,.52,0],mane:[`#1c1613`,.55,0],hoof:[`#2b2420`,.45,0],eye:[`#120a06`,.08,0],silk:[`#a81d14`,.62,0],brocade:[`#5c1420`,.7,0],lacquer:[`#0d0b0c`,.16,.1],leather:[`#241812`,.48,0],gold:[`#d9a441`,.3,1],iron:[`#4a4c52`,.4,.8]},t1={coat:`float a = hn(vP.yz*vec2(26., 210.) + hn(vP.yz*9.)*3.), b = hn(vP.yz*vec2(9., 60.) + 7.), d = hn(vP.yz*13. + vP.x*9.); gC = mix(.80, 1.20, a*.6 + b*.4)*mix(.90, 1.10, d); gH = a*.7 + b*.5;`,mane:`float a = hn(vec2(vP.y*150. + vP.x*170., vP.z*7.)), b = hn(vec2(vP.y*48. + vP.x*60., vP.z*3.)); gC = mix(.45, 1.7, a*b*1.6); gH = a*1.4;`,silk:`float a = abs(sin((vP.x + vP.y*1.1 + vP.z*1.3)*150.)); gC = mix(.55, 1.2, a); gH = a*1.6;`,brocade:`vec2 q = vec2(vP.y, vP.z + abs(vP.x)*.6)*11.; vec2 c = abs(fract(q + vec2(0., .5*mod(floor(q.x), 2.))) - .5); float r = length(c), m = smoothstep(.03, .0, abs(r - .30)) + smoothstep(.10, .07, r) + smoothstep(.03, .0, abs(c.x + c.y - .47)); gM = min(1., m); gC = mix(.8, 1.1, hn(vP.yz*300.)); gH = gM;`,leather:`float a = hn(vP.yz*90. + vP.x*60.); gC = mix(.75, 1.2, a); gH = a*.7;`},n1=e=>{let[t,n,r]=e1[e.name]||e1.leather,i=t1[e.name],a=new hn({name:e.name,color:t,roughness:n,metalness:r,vertexColors:!0,side:e.name===`mane`?2:0,envMapIntensity:.8});return e.name===`coat`&&(a.sheen=.42,a.sheenRoughness=.38,a.sheenColor.set(`#c98a55`),a.color.setRGB(.98,1.04,1.1)),e.name===`mane`&&(a.sheen=.5,a.sheenRoughness=.4,a.sheenColor.set(`#6a5444`)),e.name===`lacquer`&&(a.clearcoat=1,a.clearcoatRoughness=.08),i&&(a.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP; float gH = 0., gM = 0.; float hh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5); } float hn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
{ float gC = 1.; ${i} diffuseColor.rgb *= gC; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .34, .10)*vColor.r, gM*.85); }`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
#ifdef USE_SHEEN
material.sheenColor *= smoothstep(.02, .14, vColor.r);
#endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{ vec3 X = dFdx(-vViewPosition), Y = dFdy(-vViewPosition), a = cross(Y, normal), b = cross(normal, X); float t = dot(X, a); normal = normalize(abs(t)*normal - sign(t)*(dFdx(gH)*a + dFdy(gH)*b)*.0016); }`)},a.customProgramCacheKey=()=>`horse`+e.name),a},r1=[`walk`,`trot`,`gallop`],i1=null,a1=async e=>{let[t,n]=await Promise.all([g_(new cr().setMeshoptDecoder(__),`${e}models/horse.glb`),fetch(`${e}models/horse.json`).then(e=>e.json())]);t.scene.traverse(e=>{e.isMesh&&(e.material=n1(e.material),e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1)}),i1={scene:t.scene,clips:t.animations,info:n}},o1=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},s1=class{constructor(e,t){this.o=new k,this.body=nr(i1.scene),this.o.add(this.body),this.o.scale.setScalar(t),this.scale=t,e.add(this.o),this.mix=new ot(this.body),this.a={};for(let e of i1.clips){let t=this.a[e.name]=this.mix.clipAction(e);t.play(),t.setEffectiveWeight(+(e.name===`idle`)),t.timeScale=0}this.saddle=this.body.getObjectByName(`seat`),this.w={idle:1,walk:0,trot:0,gallop:0,rear:0},this.phase=0,this.t=0,this.v=0,this.rear=0,this.away=0,this.home=!0,this.seat={p:new T,pitch:0},this.was=null}gait(e,t){let n=this.o.position,r=this.was?Math.hypot(n.x-this.was.x,n.z-this.was.z):0;e>0&&r<3&&(this.v+=(r/e-this.v)*(1-Math.exp(-e/.09))),this.was={x:n.x,z:n.z},this.t+=e;let i=this.v,a=+!!t,o=o1(.25,.8,i)*(1-a),s=o1(1.7,2.3,i),c=o1(3.4,4.3,i),l={idle:(1-o)*(1-a),walk:o*(1-s),trot:o*s*(1-c),gallop:o*c,rear:a},u=this.w,d=0;for(let t in u)u[t]+=(l[t]-u[t])*(1-Math.exp(-e/(t===`rear`||a?.13:.11))),d+=u[t];let f=0,p=0;for(let e of r1){let t=i1.info[e];f+=u[e]*Math.min(1.65,Math.max(.6,i/(t.speed*this.scale)))/t.duration,p+=u[e]}p>.01&&(this.phase=(this.phase+e*f/p)%1);for(let e in u){let t=this.a[e],n=i1.info[e].duration;t.setEffectiveWeight(u[e]/d),t.time=r1.includes(e)?this.phase*n:this.t%n}this.mix.update(0),this.rear=u.rear,this.fast=u.gallop,this.go=p,this.o.updateMatrixWorld(!0);let m=this.saddle.matrixWorld.elements,h=this.seat,g=this.o.rotation.y;h.p.set(m[12],m[13],m[14]),h.pitch=Math.atan2((m[4]*Math.sin(g)+m[6]*Math.cos(g))/this.scale,m[5]/this.scale)}drop(){this.mix.stopAllAction(),this.o.removeFromParent()}},c1={lacq:[1,.34,.15],cloth:[2,.86,0],trim:[3,.72,0],flag:[4,.8,0],gold:[`#c8953a`,.32,.9],iron:[`#3d4046`,.42,.7],blade:[`#c3cad2`,.22,.9],straw:[`#8f7038`,.95,0],bamboo:[`#7d6736`,.8,0],wood:[`#5d4126`,.82,0],hair:[`#14110f`,.6,0],felt:[`#1b1a1c`,.85,0],white:[`#a8a294`,.92,0],leather:[`#3a2618`,.62,0]},l1=Object.keys(c1),u1={},d1=new pr,f1=new T(0,1,0),p1=new T,m1=e=>new I(e),h1=(e,t)=>{let n=0;for(let[,t]of e)n+=t;let r=t*n;for(let[t,n]of e)if((r-=n)<=0)return t;return e[0][0]},g1=e=>{let t=e*0x9e3779b1>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,(t>>>=0)/4294967296)},_1={red:[`#7c1a13`,`#8e1d16`],black:[`#1a1a1e`,`#23232a`],blue:[`#1d2f57`,`#223a6e`],green:[`#22402f`,`#2a5238`],rust:[`#6b3a18`,`#8a4a1c`]},e0={"last-fortress":`red`,jeolla:`red`,geumsan:`rust`,cheongju:`black`,chungju:`blue`,chungcheong:`black`},t0=`red`,n0=e=>{t0=e0[e.replace(/-(out|raid)$/,``)]||`red`},r0=[`#26262a`,`#3a3230`,`#4a3a26`,`#2c3340`],i0=[`#3b2a1f`,`#2c3242`,`#4c4436`,`#33402f`,`#55483a`,`#2a2a30`,`#5b3426`],a0=[[1,1,1],[.86,.8,.76],[1.08,1.04,1.02],[.94,.88,.82],[.78,.7,.64]],o0=[`#cfc6b2`,`#b9ac90`,`#a8a698`,`#8d8264`,`#6f7f8f`,`#9c8b6a`,`#d8d2c4`],s0=[`#23406e`,`#6e1f1a`,`#4a5a34`,`#3a3026`,`#7a5a22`];function c0(e,t,n={}){let r=g1(t*7+e.length*131),i=e=>e[r()*e.length|0],a={skin:i(a0),wide:.95+r()*.11,tall:.97+r()*.065,face:.95+r()*.1,hide:[],gear:[]},o=_1[t0];if(n.boss)return{...a,skin:a0[0],wide:1,tall:1,...{spearlord:{arm:`#1b1b20`,cloth:`#5c1712`,trim:`#8f6a24`,flag:`#7c1a13`,hide:[5],gear:[`kabuto_horns`,`coat`,`mempo`]},gunlord:{arm:`#22402f`,cloth:`#232a24`,trim:`#b08a3a`,flag:`#22402f`,hide:[5,9],gear:[`kabuto_fan`,`coat`]},rider:{arm:`#5a1412`,cloth:`#1c1c22`,trim:`#c8c0b0`,flag:`#1a1a1e`,hide:[5],gear:[`kabuto_moon`,`mempo`]}}[e]||{}};if(e===`shield`){let e=c0(`yari`,t),n=e.gear.find(e=>/hat|jingasa|eboshi|hachimaki/.test(e));return{...e,wide:1.04,hide:[5,...e.hide.filter(e=>e===6)],gear:[n||`jingasa`,`tate`]}}if(e===`bomb`){let e=c0(`yari`,t);return{...e,arm:i(r0),hide:[5,7,...e.hide.filter(e=>e===6)],gear:[i([`hachimaki`,`towel`,`eboshi`]),`basket`,`w_pot`]}}if(e===`captain`)return{...a,arm:o[0],cloth:`#1f1d22`,trim:`#b08a3a`,flag:o[1],hide:[5,9],gear:[`kabuto_fan`,`mempo`,`banner`]};if(e===`yari`||e===`gun`){let t=r()<.62,n=h1([[null,38],[`jingasa`,22],[`hachimaki`,15],[`strawhat`,14],[`eboshi`,7]],r()),s=h1(e===`yari`?[[null,58],[`flag_plain`,9],[`flag_bars`,9],[`flag_half`,8],[`flag_disc`,6],[`mino`,7],[`bundle`,5]]:[[null,50],[`flag_bars`,8],[`flag_disc`,7],[`mino`,6],[`bundle`,10]],r()),c=e===`yari`?h1([[null,52],[`w_naginata`,18],[`w_cross`,18],[`w_pike`,12]],r()):null,l={...a,arm:i(t?o:r0),cloth:i(i0),trim:i(t?o:s0),flag:o[1]};return e===`gun`&&(r()<.5||s)&&l.hide.push(9),n&&(l.hide.push(5),l.gear.push(n)),s&&l.gear.push(s),c&&(l.hide.push(7),l.gear.push(c)),r()<.45&&l.hide.push(6),l}if(e===`sam`){let e=r()<.55,t=h1([[null,34],[`kabuto_moon`,14],[`kabuto_horns`,14],[`kabuto_fan`,14],[`hachimaki`,14],[`eboshi`,6]],r()),n={...a,arm:i(e?o:[`#1c1c20`,`#2e2624`,`#3b2016`,`#20304a`]),cloth:i(i0),trim:i([`#8f6a24`,`#6e1f1a`,`#23406e`,`#cfc6b2`]),flag:o[1]};return t&&(n.hide.push(5,9),n.gear.push(t)),t?.startsWith(`kabuto`)&&r()<.5&&n.gear.push(`mempo`),r()<.16&&n.gear.push(i([`flag_half`,`flag_plain`])),r()<.4&&n.hide.push(6),n}if(e===`militia`){let e=h1([[null,26],[`topknot`,14],[`towel`,14],[`paeraengi`,16],[`satgat`,14],[`beonggeoji`,16]],r()),t=h1([[null,34],[`w_dangpa`,18],[`w_fork`,18],[`w_sickle`,16],[`w_woldo`,14]],r()),n={...a,cloth:i(o0),trim:i(s0),flag:`#23406e`};return e&&(n.hide.push(5,8),n.gear.push(e)),t&&(n.hide.push(7),n.gear.push(t)),r()<.16&&n.gear.push(`bundle`),r()<.5&&n.hide.push(6),n}if(e===`woman`){let e=r()<.24,t=!e&&r()<.38,n=i([[`#cdbf9c`,`#3d5273`,`#6e1f1a`],[`#d6d0c0`,`#6b2a35`,`#23406e`],[`#b8c0b0`,`#4c5b3a`,`#6e1f1a`],[`#c9a9a0`,`#5a4a66`,`#4a2438`],[`#d8d2c4`,`#8a7a5a`,`#6b5a3a`],[`#8fa0a8`,`#39424e`,`#8a7a5a`]]);return{...a,bare:!0,wide:.95+r()*.07,tall:e?.955:.98+r()*.05,face:.97+r()*.05,skin:i(e?[[.84,.78,.72],[.9,.84,.78]]:[[1,1,1],[.92,.87,.82],[1.05,1.02,1],[.86,.8,.74]]),cloth:e?`#cbc5b6`:n[0],arm:e?`#8f897c`:n[1],trim:e?`#8d8264`:n[2],hair:e?i([`#8c8880`,`#6a665f`]):null,hide:[t?5:9]}}return e===`porter`?{...a,cloth:i(o0),trim:i(s0),hide:[5,6,7,8],gear:[i([`towel`,`paeraengi`]),`jige`]}:e===`elder`?{...a,cloth:`#d2ccbe`,trim:`#8d8264`,hide:[5,7,8],gear:[`topknot`],tall:.95}:e===`farmer`?{...a,cloth:i(o0),trim:i(s0),hide:[5,7,8,...r()<.5?[6]:[]],gear:[i([`satgat`,`towel`,`paeraengi`,`topknot`])]}:null}var l0={sword:1.42,bow:1.12},u0=e=>e===`bow`?{skin:[1.06,1.03,1],wide:.96,tall:1,face:1,hide:[5],gear:[`topknot`],arm:`#6b4a2b`,cloth:`#5d7354`,trim:`#d8d0bc`}:e===`sword`?{skin:[1,1,1],wide:1.04,tall:1.01,face:1,hide:[9],gear:[],arm:`#30343c`,cloth:`#20283c`,trim:`#a8322a`}:null,d0=(e,t={})=>{let n=u0(e);if(!n)return null;let{hat:r,...i}=t;return{...n,...i,...r?{hide:[...n.hide.filter(e=>e!==5),...r===`own`?[]:[5]],gear:r===`own`?[]:[r]}:{}}},f0=e=>e.startsWith(`w_`)?`wr`:/^(flag|mino|coat|bundle|jige|tate|banner|basket)/.test(e)?`chest`:`head`;function p0(e,t,n,r,i,a=1.35){let o=Array.from({length:10},()=>new se(1,1,1,0)),s=new Float32Array(10),c=(e,t,r=.92)=>{if(t&&n?.[e]){let i=m1(t),a=i.r*.3+i.g*.6+i.b*.1,s=n[e]/.6,c=e===3||e===4?.28:.1;o[e].set((i.r+(a-i.r)*c)/s,(i.g+(a-i.g)*c)/s,(i.b+(a-i.b)*c)/s,r)}};if(c(2,t.arm),c(5,t.arm),c(3,t.cloth,.9),c(4,t.trim,.85),c(9,t.flag,.8),t.bare){o[5].w=o[9].w=0;for(let e of[5,8,9])c(e,t.hair);for(let e=0;e<3;e++)o[3].setComponent(e,o[3].getComponent(e)*.66),o[8].setComponent(e,o[8].getComponent(e)*.55)}for(let e of t.hide)s[e]=1;let l={pal:{value:o},hide:{value:s},skin:{value:new se(...t.skin,+!!t.hide.includes(6))},face:{value:new b(t.bare?-99:a,n?.[1]||.2)}};e.o.scale.x*=t.wide,e.o.scale.z*=t.wide,e.o.scale.y*=t.tall,e.bones.head&&e.bones.head.scale.set(t.face,1,t.face);let u=[`#ffffff`,t.arm||`#26262a`,t.skirt||t.cloth||`#55483a`,t.trim||`#6e1f1a`,t.flag||`#7c1a13`].map(m1);e.worn=[];for(let n of t.gear){let t=u1[n],a=e.bones[f0(n)];if(!t||!a)continue;let o=new sr({vertexColors:!0,side:2,envMapIntensity:.7});o.userData.cols={value:u},i(o);let s=new z(t,o);if(s.castShadow=s.receiveShadow=!0,n.startsWith(`w_`)&&r){let e=r.base||r.a,t=r.tip||r.b;s.quaternion.copy(d1.setFromUnitVectors(f1,p1.subVectors(t,e).normalize()))}s.name=n,a.add(s),e.mats.push(o),e.worn.push(s)}return l}var m0={body:{vert:`attribute float _part; varying float vPart; varying vec3 vRest; uniform float uHide[10];`,hide:`
if (uHide[int(_part + .5)] > .5) gl_Position = vec4(2., 2., 2., 1.); vPart = _part; vRest = position;`,frag:`varying float vPart; varying vec3 vRest; uniform vec4 uPal[10]; uniform vec4 uSkin; uniform vec2 uFace;`,paint:`
{ int pn = int(vPart + .5); vec3 c0 = diffuseColor.rgb; if (pn == 1) { float u = (vRest.y - uFace.x)/.26, l = dot(c0, vec3(.3, .6, .1)), dark = 1. - smoothstep(.13, .27, l), at_ = smoothstep(-.02, .06, u)*(1. - smoothstep(.43, .49, u))*max(uSkin.w, smoothstep(.026, .034, abs(vRest.x))); diffuseColor.rgb = mix(c0, vec3(.42, .222, .128), dark*at_*.9)*uSkin.rgb; c0 = diffuseColor.rgb; } vec4 pq = uPal[pn]; if (pq.a > 0.) { float mx = max(c0.r, max(c0.g, c0.b)), mn = min(c0.r, min(c0.g, c0.b)), gr = c0.g/max(c0.r, .001), gilt = pn == 2 || pn == 5 ? smoothstep(.55, .8, (mx - mn)/max(mx, .001))*smoothstep(.25, .4, gr)*(1. - smoothstep(.9, 1., gr)) : 0.; vec3 c1 = pq.rgb*dot(c0, vec3(.3, .6, .1)); diffuseColor.rgb = mix(c0, min(c1, vec3(1.)), pq.a*(1. - gilt)); } }`},gear:{vert:`attribute vec4 kind; varying vec4 vKind; varying vec3 vG;`,set:`
vKind = kind; vG = position;`,frag:`varying vec4 vKind; varying vec3 vG; uniform vec3 uCols[5]; float gr1 = 0.; float gh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5); } float gn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(gh(i), gh(i + vec2(1, 0)), f.x), mix(gh(i + vec2(0, 1)), gh(i + vec2(1, 1)), f.x), f.y); }`,paint:`
diffuseColor.rgb *= uCols[int(vKind.x + .5)]; { int k = int(vKind.w + .5); float ang = atan(vG.x, -vG.z), rad = length(vG.xz), big = gn(vG.xy*9. + vG.z*7.); float g = 1.;
      if (k == 7) { float s = gn(vec2(ang*46., rad*9. + vG.y*7.)), t = gn(vec2(ang*120., rad*16.)); g = mix(.42, 1.35, s*.6 + t*.4); gr1 = s*.8 + t*.6; } else if (k == 8) { float a = sin(ang*70.), b = sin((rad + vG.y)*260.); g = mix(.55, 1.2, step(0., a*b)*.6 + big*.4); gr1 = a*b*.5; }
      else if (k == 1 || k == 3 || k == 12 || k == 2) { float w = gn(vG.xy*vec2(240., 60.)), v = gn(vG.xy*vec2(60., 240.) + 9.), f = gn(vec2(vG.x*22. + vG.z*16., vG.y*3.)); g = mix(.62, 1.18, f*.55 + (w + v)*.22)*mix(.8, 1.08, big); gr1 = (w + v)*.35 + f*2.2; } else if (k == 0) { float d = gn(vG.xy*40. + vG.z*31.); g = mix(.72, 1.12, big)*mix(.86, 1.06, d); gr1 = d*.25; }
      else if (k == 9 || k == 13) { float s = gn(vec2((vG.x + vG.z)*150., vG.y*9.)); g = mix(.6, 1.25, s); gr1 = s; } else if (k == 10) { float s = gn(vec2(ang*60., vG.y*14.)); g = mix(.5, 2.2, s*s); gr1 = s; } else { float d = gn(vG.xy*55. + vG.z*40.); g = mix(.72, 1.12, d); gr1 = d*.3; }
      diffuseColor.rgb *= g; }`,bump:`
{ vec3 X = dFdx(-vViewPosition), Y = dFdy(-vViewPosition), a = cross(Y, normal), b = cross(normal, X); float t = dot(X, a); normal = normalize(abs(t)*normal - sign(t)*(dFdx(gr1)*a + dFdy(gr1)*b)*.0028); }`}},h0=64,g0=class{constructor(e,t=`#dbe8ff`,n=.15){this.life=n,this.s=[];let r=this.g=new dn;this.p=new ft(new Float32Array(384),3),this.a=new ft(new Float32Array(256),2);for(let e of[this.p,this.a])e.setUsage(un);r.setAttribute(`position`,this.p),r.setAttribute(`a`,this.a);let i=[];for(let e=0;e<63;e++)i.push(e*2,e*2+1,e*2+2,e*2+2,e*2+1,e*2+3);r.setIndex(i),this.u={c:{value:new I(t)},k:{value:1}},this.o=new z(r,new B({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:this.u,vertexShader:`attribute vec2 a; varying vec2 q; void main(){ q = a; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 q; uniform vec3 c; uniform float k; void main(){ float f = q.y*q.y, e = smoothstep(.72, .98, q.x)*smoothstep(1.02, .97, q.x); float al = f*(smoothstep(.0, 1., q.x)*.42 + e*1.1); gl_FragColor = vec4(mix(c, vec3(1.), e*.7)*(1. + e*1.3), al*k); }`})),this.o.frustumCulled=!1,this.o.renderOrder=6,this.o.visible=!1,e.add(this.o)}color(e,t=1){this.u.c.value.set(e),this.u.k.value=t}add(e,t){this.s.push({b:e.clone(),t:t.clone(),age:0}),this.s.length>h0&&this.s.shift()}cut(){this.s.length=0}update(e){for(let t of this.s)t.age+=e;for(;this.s.length&&this.s[0].age>this.life;)this.s.shift();let t=this.s.length;this.o.visible=t>1,t<2||(this.s.forEach((e,t)=>{this.p.setXYZ(t*2,e.b.x,e.b.y,e.b.z),this.p.setXYZ(t*2+1,e.t.x,e.t.y,e.t.z);let n=1-e.age/this.life;this.a.setXY(t*2,0,n),this.a.setXY(t*2+1,1,n)}),this.p.needsUpdate=this.a.needsUpdate=!0,this.g.setDrawRange(0,(t-1)*6))}drop(){this.o.removeFromParent(),this.g.dispose(),this.o.material.dispose()}},_0=8,ev=new T,tv=new T,nv=new pr,rv=new T;new T(0,1,0);var iv=class{constructor(e,t=150){this.hem=e,this.k=t,this.at=Array.from({length:_0},(t,n)=>{let r=n/_0*Math.PI*2;return new T(Math.cos(r)*e.r,-e.down,-Math.sin(r)*e.r)}),this.p=null,this.u={value:Array.from({length:_0},()=>new T)},this.t=Math.random()*9,this.floor={value:-9},this.ground=0}update(e,t,n){t.updateWorldMatrix(!0,!1),this.t+=e;let r=this.hem.most;this.floor.value=(this.ground-n.position.y)/n.scale.y,nv.copy(n.quaternion).invert(),this.p||=this.at.map(e=>({x:e.clone().applyMatrix4(t.matrixWorld),v:new T,o:null}));let i=e>0?Math.max(1,Math.min(8,Math.ceil(e*120))):0,a=i?e/i:0;for(let o=0;o<_0;o++){let s=this.p[o];ev.copy(this.at[o]).applyMatrix4(t.matrixWorld),s.x.distanceToSquared(ev)>1.4&&(s.x.copy(ev),s.v.set(0,0,0),s.o=null),s.o||=ev.clone();let c=e>1e-4?tv.subVectors(ev,s.o).divideScalar(e).multiplyScalar(.44):tv.set(0,0,0),l=Math.min(6,Math.hypot(c.x,c.z)),u=c.x,d=c.y,f=c.z,p=s.o.x,m=s.o.y,h=s.o.z;for(let e=1;e<=i;e++){let t=e/i,n=Math.sin(this.t*13+o*2.4)*l*1.6;s.v.x+=((p+(ev.x-p)*t-s.x.x)*this.k-(s.v.x-u)*11)*a,s.v.y+=((m+(ev.y-m)*t-s.x.y)*this.k*1.3-(s.v.y-d)*13+n)*a,s.v.z+=((h+(ev.z-h)*t-s.x.z)*this.k-(s.v.z-f)*11)*a,s.x.addScaledVector(s.v,a)}s.o.copy(ev),tv.subVectors(s.x,ev);let g=tv.length();g>r&&(tv.multiplyScalar(r/g),s.x.addVectors(ev,tv),s.v.multiplyScalar(.7)),rv.copy(this.at[o]).setY(0).normalize().transformDirection(t.matrixWorld);let _=tv.dot(rv);_<-.05&&tv.addScaledVector(rv,-(_+.05)*.85),this.u.value[o].copy(tv).applyQuaternion(nv).divideScalar(n.scale.x)}}},av={head:`attribute vec2 _cloth; uniform vec3 uSway[8]; uniform float uFloor;`,body:`if (_cloth.x > 0.) { float cs = mod(_cloth.y, 8.), cf = fract(cs); int ca = int(floor(cs)); int cb = ca == 7 ? 0 : ca + 1; transformed += mix(uSway[ca], uSway[cb], cf*cf*(3. - 2.*cf))*_cloth.x; transformed.y = max(transformed.y, uFloor + .02*_cloth.x); }`},ov=.765,sv={},cv=new pr,lv=new T,uv=new T(0,1,0),dv=new T,fv=new T,pv={f:new p,m:new lr,s:new ut(new T,3.4),on:!1},mv=e=>{e.updateMatrixWorld(),pv.f.setFromProjectionMatrix(pv.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),pv.on=!0},hv=(e,[t,n])=>{e.drawRange.start=t,e.drawRange.count=n};function gv(e,t){let n=e.userData.lod;if(!n)return;let r=n[+!t];hv(e.geometry,n[0]),e.onBeforeRender=(e,t,n,i)=>hv(i,r),e.onAfterRender=(e,t,r,i)=>hv(i,n[0]),e.onBeforeShadow=(e,t,r,i,a)=>hv(a,n[2]),e.onAfterShadow=(e,t,r,i,a)=>hv(a,n[0])}var _v=class{constructor(){this.vx=this.vz=0,this.lean=0}read(e,t){if((this.x===void 0||Math.hypot(e.x-this.x,e.z-this.z)>2)&&(this.x=e.x,this.z=e.z,this.dir=e.dir),t<.003)return this;let n=1-Math.exp(-t/.055);this.vx+=((e.x-this.x)/t-this.vx)*n,this.vz+=((e.z-this.z)/t-this.vz)*n;let r=Math.atan2(Math.sin(e.dir-this.dir),Math.cos(e.dir-this.dir))/t;this.x=e.x,this.z=e.z,this.dir=e.dir,this.v=Math.hypot(this.vx,this.vz);let i=Math.atan2(this.vx,this.vz)-e.dir;i=Math.atan2(Math.sin(i),Math.cos(i)),this.back=this.v>.22&&Math.abs(i)>(this.back?1.45:1.75),this.back&&(i-=Math.sign(i)*Math.PI);let a=this.v>.22?Math.max(-1.5,Math.min(1.5,i)):0;return this.a=(this.a||0)+(a-(this.a||0))*Math.min(1,t*10),this.lean+=(Math.max(-.2,Math.min(.2,-r*.035*Math.min(1,this.v/4)))-this.lean)*Math.min(1,t*9),this}get speed(){return(this.v||0)*(this.back?-1:1)}};function ey(e){let t=0,n=null,r=0,i=null,a=new T;return e.traverse(e=>{if(!e.isSkinnedMesh)return;let o=e.skeleton.bones.findIndex(e=>e.name===`wr`),s=e.geometry,c=s.attributes.position,l=s.attributes.skinIndex,u=s.attributes.skinWeight;if(!(o<0))for(let s=0;s<c.count;s++){let d=0;for(let e=0;e<4;e++)l.getComponent(s,e)===o&&(d+=u.getComponent(s,e));if(d<.9)continue;a.fromBufferAttribute(c,s).applyMatrix4(e.bindMatrix).applyMatrix4(e.skeleton.boneInverses[o]);let f=a.length();f>t&&(t=f,n=a.clone()),a.y>r&&(r=a.y,i=a.clone())}}),i&&r>.55&&(n=i),n&&{tip:n,base:n.clone().multiplyScalar(r>.55?.5:.22)}}var ty=e=>(e.userData.hit={value:0},e.userData.warn={value:0},e.userData.edge||={value:new se(1,.55,.38,.1)},e.onBeforeCompile=t=>{t.uniforms.uHit=e.userData.hit,t.uniforms.uWarn=e.userData.warn,t.uniforms.uEdge=e.userData.edge,e.userData.sway&&(t.uniforms.uSway=e.userData.sway,t.uniforms.uFloor=e.userData.floor,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+av.head).replace(`#include <skinning_vertex>`,`#include <skinning_vertex>
`+av.body));let n=e.userData.look?m0.body:e.userData.cols?m0.gear:null;e.userData.look&&(t.uniforms.uPal=e.userData.look.pal,t.uniforms.uHide=e.userData.look.hide,t.uniforms.uSkin=e.userData.look.skin,t.uniforms.uFace=e.userData.look.face),e.userData.cols&&(t.uniforms.uCols=e.userData.cols),n&&(t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+n.vert).replace(`#include <project_vertex>`,`#include <project_vertex>`+(n.hide||n.set)),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+n.frag).replace(`#include <color_fragment>`,`#include <color_fragment>`+n.paint),e.userData.cols&&(t.fragmentShader=t.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vKind.y;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vKind.z;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>`+n.bump))),t.fragmentShader=t.fragmentShader.replace(`void main() {`,`uniform float uHit, uWarn; uniform vec4 uEdge;
void main() {`).replace(`#include <opaque_fragment>`,`float fr = pow(1. - min(1., abs(dot(normalize(normal), normalize(vViewPosition)))), 3.); outgoingLight += vec3(.55, .62, .75) * fr * .06 + diffuseColor.rgb * vec3(.17, .18, .20); outgoingLight = mix(outgoingLight, vec3(1.0, .93, .80), uHit) + vec3(1., .86, .6) * fr * uHit * 9.; outgoingLight += uEdge.rgb * uEdge.a * fr * 2.4; outgoingLight += vec3(1., .28, .08) * uWarn * (fr * .85 + .03);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`fighter`+!!e.userData.sway+!!e.userData.look+!!e.userData.cols,e),ny=(e,t)=>{let n=t?new ct:new ln({depthPacking:gr});return n.onBeforeCompile=t=>{t.uniforms.uHide=e.hide,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float _part; uniform float uHide[10]; varying float vOff;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vOff = uHide[int(_part + .5)];`),t.fragmentShader=t.fragmentShader.replace(`void main() {`,`varying float vOff;
void main() {
if (vOff > .5) discard;`)},n.customProgramCacheKey=()=>`shade`+!!t,n},ry=class{constructor(e,t=1,n,r){let i=sv[e];this.clips=i.clips,this.blade=i.blade,this.info=i.info.clips,this.o=nr(i.scene),this.o.scale.setScalar(t),this.bones={},this.mats=[],this.cloth=i.info.hem?new iv(i.info.hem,[`yari`,`gun`,`sam`].includes(e)?210:150):null;let a=[];if(this.o.traverse(t=>{t.isBone&&(this.bones[t.name]=t),t.isMesh&&(t.material=t.material.clone(),this.cloth&&t.geometry.attributes._cloth&&(t.material.userData.sway=this.cloth.u,t.material.userData.floor=this.cloth.floor),t.material.userData.look=null,a.push(t.material),n&&t.material.color.set(n),this.mats.push(t.material),gv(t,e===`hero`))}),r){let e=p0(this,r,i.tone,i.blade,ty,i.info.joints?.head);for(let t of a)t.userData.look=e;this.o.traverse(t=>{t.isSkinnedMesh&&(t.customDepthMaterial=ny(e),t.customDistanceMaterial=ny(e,!0),this.dark=[t.customDepthMaterial,t.customDistanceMaterial])})}a.forEach(ty),this.mix=new ot(this.o),this.cur=null,this.flash=0,this.warn=0,this.away=!1,this.owed=0}play(t,{speed:n=1,fade:r=.12,again:i=!1}={}){if(this.name===t&&!i)return this.cur.timeScale=n,this.cur;let a=this.clips[t];if(!a)return this.cur;let o=this.mix.clipAction(a),s=this.info[t].loop,c=this.cur;return o.reset(),o.setLoop(s?e:D,1/0),o.clampWhenFinished=!0,o.timeScale=n,o.setEffectiveWeight(1),o.enabled=!0,o.play(),c&&c!==o&&(r>0?c.crossFadeTo(o,r,!1):c.stop()),this.cur=o,this.name=t,o}gait(e,t=1,n=`idle`){let r=e=>this.info[e].events.speed*t,i=Math.abs(e),a=this.name===`run`||this.name===`walk`?this.name:null;if(i<.22)return this.play(n,{fade:.2});let o=i>(a===`run`?.62:.72)*r(`run`)?`run`:`walk`,s=a&&a!==o?this.cur.time/this.info[a].duration:a||(this.lead=!this.lead)?0:.5,c=Math.max(.55,Math.min(1.9,i/r(o)))*Math.sign(e);this.play(o,{speed:c,fade:a?.16:.1}),a!==o&&(this.cur.time=s*this.info[o].duration)}step(){if(this.name!==`run`&&this.name!==`walk`)return this.half=-1,!1;let e=Math.floor(this.cur.time/this.info[this.name].duration*2);if(e===this.half)return!1;let t=this.half>=0;return this.half=e,t}twist(e){if(this.away||Math.abs(e)<.02)return;let t=this.bones.hips,n=this.bones.chest;t.quaternion.premultiply(cv.setFromAxisAngle(uv,e)),n.quaternion.premultiply(cv.setFromAxisAngle(uv,-e*.82))}hang(e){this.away||this.cloth?.update(e,this.bones.hips,this.o)}at(e,t,n){this.o.position.x=e,this.o.position.z=t,this.o.rotation.y=n}side(e,t,n,r){for(let i of this.mats)i.userData.edge.value.set(e,t,n,r)}sweep(e,t,n){if(!t||!this.blade||e<1e-4)return this.mix.update(e);let r=Math.min(12,Math.max(1,Math.ceil(e*260))),i=this.bones.wr,a=this.o.position.x,o=this.o.position.z,s=t.s.length>0;for(let c=1;c<=r;c++)this.mix.update(e/r),n&&s&&(this.o.position.x=n.x+(a-n.x)*c/r,this.o.position.z=n.z+(o-n.z)*c/r),i.updateWorldMatrix(!0,!1),t.update(e/r),fv.copy(this.blade.tip).applyMatrix4(i.matrixWorld),dv.copy(this.blade.base).applyMatrix4(i.matrixWorld),t.add(dv,fv);this.o.position.x=a,this.o.position.z=o}update(e,t,n){if(pv.s.center.copy(this.o.position).y+=1,pv.on&&!pv.f.intersectsSphere(pv.s))this.away||(this.away=!0,this.home=this.o.parent,this.o.removeFromParent()),this.owed+=e,this.flash=0;else{this.away&&(this.away=!1,this.home.add(this.o),this.mix.update(this.owed),this.owed=0,this.cloth&&(this.cloth.p=null),t=null),this.sweep(e,t,n),this.flash=Math.max(0,this.flash-e*13);for(let t of this.mats)t.userData.hit.value=Math.min(.075,this.flash*.08),t.userData.warn.value+=(this.warn-t.userData.warn.value)*Math.min(1,e*14)}}world(e,t){return this.bones[e].updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.bones[e].matrixWorld)}drop(){this.o.removeFromParent(),this.o.traverse(e=>{e.isSkinnedMesh&&e.skeleton.dispose()}),this.mats.forEach(e=>e.dispose()),this.dark?.forEach(e=>e.dispose()),this.mix.stopAllAction()}},iy=class{constructor(e,t,n){this.id=t,this.big=l0[t]||1.25,this.f=new ry(`hero`,1,null,d0(t,n)),e.add(this.f.o),this.key=``,this.pace=new _v,this.tip=0,this.tv=0,this.trail=new g0(e,`#cfe0ff`,.17),this.f.bones.wr.scale.setScalar(this.big),this.f.side(.45,.75,1.3,.2)}drop(){this.f.drop(),this.trail.drop()}sync(e,t,n){let r=this.f,i=this.pace.read(e,t);r.o.rotation.set(0,0,0),r.at(e.x,e.z,e.dir),this.foot=!1;let a=e.state+(e.state===`slash`?e.atk.clip:``),o=a!==this.key||e.t<this.t;if(this.key=a,this.t=e.t,e.state===`move`?(r.gait(e.moving>.1?Math.max(2,i.speed):0,1,this.alert?`ready`:`idle`),this.foot=r.step(),this.went&&!(e.moving>.1)&&(this.tv=1.7),this.went=e.moving>.1):this.went=!1,e.state!==`move`&&o){let t=e.state;t===`slash`?r.play(e.atk.clip,{fade:.05,again:!0}):t===`guard`?r.play(`parry`,{fade:.03,again:!0}):t===`leap`?r.play(`leap`,{fade:.04,again:!0}):t===`draw`?this.id===`sword`?r.play(`slash3`,{fade:.1,again:!0,speed:.55}):r.play(`draw`,{fade:.08,again:!0,speed:this.id===`bow`?1.3:1}):t===`release`?this.id===`sword`?(r.cur.time=.2,r.cur.timeScale=1.1):r.play(`release`,{fade:.02,again:!0}):t===`roll`?r.play(`roll`,{fade:.04,again:!0,speed:1}):t===`hurt`?r.play(`hit`,{fade:.04,again:!0}):t===`call`?r.play(`call`,{fade:.08,again:!0}):t===`dead`&&r.play(`fall`,{fade:.06,again:!0})}{let t=e.atk,n=0;if(e.state===`slash`&&t.spin){let r=Math.max(0,Math.min(1,(e.t-t.hit*.7)/(t.dur*.62-t.hit*.7)));n=-Math.PI*2*(1-(1-r)**2)}r.o.rotation.y=e.dir+n,r.o.position.y=e.state===`leap`?Math.sin(Math.min(1,e.t/.42)*Math.PI)*.75:0}this.id===`sword`&&e.state===`draw`&&r.cur.time>.17&&(r.cur.time=.17,r.cur.timeScale=0);let s=this.id!==`sword`&&(e.state===`leap`||e.state===`draw`||e.state===`release`);r.bones.wr.scale.setScalar(s?.001:this.big);let c=e.atk,l=this.id===`sword`&&e.state===`release`&&e.t<.24||e.state===`slash`&&c.clip!==`kick`&&e.t>c.hit-(c.spin?.1:c.clip===`slash3`?.085:.07)&&e.t<c.hit+(c.spin?.3:.13);o&&(this.trail.cut(),e.state===`slash`&&this.trail.color(c.clip===`rise`?`#8fd0ff`:c.heavy?`#ffd890`:`#cfe0ff`,c.heavy?1.15:.95)),r.update(t,l?this.trail:null,this.was),l||this.trail.update(t),this.was={x:r.o.position.x,z:r.o.position.z},this.tv+=(-170*this.tip-17*this.tv)*Math.min(t,.02),this.tip+=this.tv*Math.min(t,.02),e.state===`move`&&(r.o.quaternion.multiply(cv.setFromAxisAngle(lv.set(0,0,1),i.lean)),r.o.quaternion.multiply(cv.setFromAxisAngle(lv.set(1,0,0),this.tip))),r.hang(t)}},ay=class{constructor(e,t){this.scene=e,this.f=new ry(t.d.model,1,null,c0(t.d.model,t.id??t.x*13|0)),this.f.side(.55,1,.7,.11),e.add(this.f.o),this.key=``,this.t=0,this.pace=new _v}sync(e,t){let n=this.f,r=this.pace.read(e,t);n.at(e.x,e.z,e.dir);let i=e.state!==this.key||e.t<this.t;if(this.key=e.state,this.t=e.t,e.state===`move`)n.gait(r.speed);else if(i){let t=e.state===`skill`?e.d.skill:e.d.atk;n.play(t.clip,{again:!0,fade:.08,speed:(t.hitClip||(t.clip===`slash3`?.27:.15))/t.hit})}else e.done&&(n.cur.timeScale=.8);let a=e.state===`attack`?e.d.atk:e.state===`skill`?e.d.skill:null,o=a&&a.clip!==`thrust`&&e.t>a.hit-.16&&e.t<a.hit+.14;o&&!this.trail&&(this.trail=new g0(this.scene,`#dfe6cf`,.15)),i&&this.trail?.cut(),n.update(t,o?this.trail:null,this.was),o||this.trail?.update(t),this.was={x:n.o.position.x,z:n.o.position.z},e.state===`move`&&n.twist(r.a),n.hang(t)}drop(){this.f.drop(),this.trail?.drop()}},oy=class{horse(e,t){let n=this.h,r=n.o;if(e.mounted&&e.state!==`dead`){r.position.set(e.x,0,e.z),r.rotation.y=e.dir,n.home=!0,n.away=0,n.gait(t,e.state===`attack`&&e.t<e.atk.windup||e.state===`ready`&&e.t<.45);return}if(n.home&&(n.home=!1,n.away=0,n.turn=r.rotation.y+1.9),n.away+=t,e.state===`mount`){let i=(1-Math.min(1,e.t/e.d.ride.mount))*9;r.position.set(e.x-Math.sin(e.dir)*i,0,e.z-Math.cos(e.dir)*i),r.rotation.y=e.dir,r.visible=!0,n.gait(t,!1);return}r.rotation.y+=(n.turn-r.rotation.y)*Math.min(1,t*5);let i=n.away<.35?0:9;r.position.x+=Math.sin(r.rotation.y)*i*t,r.position.z+=Math.cos(r.rotation.y)*i*t,n.gait(t,n.away<.5),r.visible=n.away<2.6}rider(e,t){let n=this.f,r=e.d,i=e.state!==this.key;if(this.key=e.state,this.t=e.t,n.warn=e.state===`ready`?e.t/r.ride.windup:e.state===`attack`&&e.t<e.atk.windup?e.t/e.atk.windup:0,e.mounted&&e.state!==`dead`){let t=this.h,r=e.state===`charge`||t.fast>.5?`charge`:t.go>.5?`trot`:`ride`;n.play(r,{fade:.16,speed:+(r===`ride`)}),r!==`ride`&&(n.cur.time=t.phase*n.info[r].duration);let i=t.seat,a=i.pitch*.55,o=ov*this.size;n.o.rotation.order=`YXZ`,n.at(i.p.x-Math.sin(e.dir)*Math.sin(a)*o,i.p.z-Math.cos(e.dir)*Math.sin(a)*o,e.dir),n.o.position.y=i.p.y-Math.cos(a)*o,n.o.rotation.x=a}else if(e.state===`thrown`){i&&n.play(`flung`,{fade:.05,again:!0});let t=Math.min(1,e.t/.5);n.at(e.x,e.z,e.dir),n.o.rotation.x=0,n.o.position.y=(1-t)*.74+Math.sin(t*Math.PI)*.7,e.t>r.ride.thrown-.5&&n.play(`idle`,{fade:.4})}else{n.at(e.x,e.z,e.dir),n.o.rotation.x=0;let t=Math.max(0,(e.t/r.ride.mount-.6)/.4);n.o.position.y=t*.74,n.play(t>.4?`ride`:`idle`,{fade:.2})}n.update(t),n.hang(t)}constructor(e,t){let n=t.d;this.f=new ry(n.model,n.scale||1,n.tint,n.model===`boss`?null:c0(t.kind,t.id,n)),this.f.o.scale.multiplyScalar(n.boss?1:.97+t.id*7%7*.01),e.add(this.f.o),this.key=``,this.t=0,this.boss=!!n.boss,this.scene=e,n.model===`sam`&&this.f.bones.wr.scale.setScalar(1.18),this.pace=new _v,this.size=this.f.o.scale.x,this.f.mix.setTime(t.id*.37%2),n.ride&&(this.h=new s1(e,1.16))}drop(){this.f.drop(),this.h?.drop(),this.trail?.drop()}jolt(e,t){this.j={x:Math.sin(e),z:Math.cos(e),a:this.j?.a>0?this.j.a:0,v:7.5*t/(this.boss?3:1)}}sway(e){let t=this.j;if(t){for(let n=Math.max(1,Math.ceil(e*120)),r=0;r<n;r++)t.v+=(-190*t.a-15*t.v)*e/n,t.a+=t.v*e/n;Math.abs(t.a)<.003&&Math.abs(t.v)<.05?this.j=null:this.f.o.quaternion.premultiply(cv.setFromAxisAngle(lv.set(t.z,0,-t.x),t.a))}}sync(e,t){if(e.board!==void 0||e.d.toss)for(let t of this.f.worn||[])t.name===`tate`&&(t.visible=e.board>0),t.name===`w_pot`&&(t.visible=!(e.state===`toss`&&e.done)&&e.state!==`dead`&&!(e.state===`come`&&e.rest>1.1));if(this.h&&this.horse(e,t),this.h&&(e.mounted||e.state===`thrown`||e.state===`mount`))return this.rider(e,t);let n=this.f,r=this.pace.read(e,t);n.o.rotation.set(0,0,0),n.at(e.x,e.z,e.dir);let i=e.state+(e.atk?.clip||``),a=i!==this.key||e.t<this.t-1e-6;if(this.key=i,this.t=e.t,n.warn=0,e.state===`watch`)n.play(`idle`,{fade:.16});else if(e.state===`come`)n.gait(r.speed,this.size,`ready`);else if(e.state===`attack`){let t=e.atk;a&&n.play(t.clip,{speed:t.hitClip/t.windup,fade:.1,again:!0}),e.t>=t.windup&&(n.cur.timeScale=(n.info[t.clip].duration-t.hitClip)/(t.dur-t.windup)*.9+.1),n.warn=e.t<t.windup?Math.min(1,e.t/t.windup*1.3):0}else if(e.state===`toss`){let t=e.d.toss;a&&n.play(`throw`,{speed:.56/t.windup,fade:.12,again:!0}),e.t>=t.windup&&(n.cur.timeScale=.44/(t.dur-t.windup)),n.warn=e.done?0:e.t/t.windup}else if(e.state===`order`){let t=e.d.order;a&&n.play(`slash3`,{speed:.25/t.windup,fade:.2,again:!0}),e.t>=t.windup&&(n.cur.timeScale=.7),n.warn=e.done?0:e.t/t.windup*.6}else e.state===`rage`?(a&&n.play(`hit`,{speed:.35,fade:.15,again:!0}),e.t>.8&&n.play(`ready`,{fade:.3}),n.warn=.5+.5*Math.sin(e.t*18)):a&&(e.state===`aim`?n.play(`aim`,{fade:.1,again:!0}):e.state===`reload`?(n.play(`fire`,{fade:.02,again:!0}),this.re=.45):e.state===`stagger`?n.play((this.n=(this.n||e.id)+1)%2?`hit`:`hit2`,{fade:.03,again:!0,speed:.36/Math.min(e.long,.7)}):e.state===`guard`?n.play(`slash2`in n.clips?`slash2`:`hit`,{fade:.04,again:!0,speed:.4}):e.state===`open`?n.play(`hit`,{fade:.2,again:!0,speed:.3}):e.state===`dead`&&(this.high=Math.min(1.1,Math.hypot(e.kx,e.kz)*.11)*+!e.perch,this.spin=this.high>.35?(e.id*7%5-2)*.5:0,n.play(this.high>=.35&&n.info.flung?`flung`:e.id%2?`fall2`:`fall`,{fade:.05,again:!0})));e.state===`reload`&&this.re>0&&(this.re-=t)<=0&&n.play(`reload`,{fade:.15,again:!0,speed:1.6/Math.max(.6,e.d.shoot.after-.45)}),e.state===`aim`&&(n.warn=Math.min(1,e.t/e.d.shoot.aim)),e.state===`drop`?(n.o.position.y=Math.max(0,1-e.t/.55)**1*2.6,a&&n.play(`walk`,{again:!0})):e.state!==`dead`&&(n.o.position.y=e.perch||0),e.fly&&!e.perch&&(n.o.position.y+=Math.sin(Math.min(1,1-e.fly.t/.5)*Math.PI)*.8),n.o.rotation.x=e.fly&&e.state!==`dead`?-.55*Math.sin(Math.min(1,1-e.fly.t/.5)*Math.PI):0,e.state===`dead`&&(n.o.position.y=(e.perch||0)-Math.max(0,e.t-2.6)*.45+this.high*Math.sin(Math.min(1,e.t/.5)*Math.PI)),e.state===`dead`&&(n.o.rotation.y+=this.spin*Math.min(1,e.t/.5)),this.sway(t);let o=e.state===`attack`&&(e.atk.clip.startsWith(`slash`)||e.atk.clip===`sweep`)&&e.t>e.atk.windup-.2&&e.t<e.atk.windup+.16;o&&(this.trail||=new g0(this.scene,this.boss?`#ff8a50`:`#ff9d6e`,.16)),n.update(t,o?this.trail:null,this.was),o||this.trail?.update(t),this.was={x:n.o.position.x,z:n.o.position.z},e.state===`come`&&n.twist(r.a),n.hang(t)}},sy={near:8.5,safe:13,wait:2.5,far:17},cy=(e,t,n)=>Math.hypot(e.x-t,e.z-n),ly=e=>e.enemies.filter(e=>e.state!==`dead`&&e.state!==`watch`&&!e.away&&!e.perch),uy=(e,t,n)=>{let r=null,i=1/0;for(let a of e){let e=cy(a,t,n);e<i&&(i=e,r=a)}return{e:r,d:i}},dy=(e,t,n,r=.35)=>Math.abs(t)<e.stage.size[0]-1&&Math.abs(n)<e.stage.size[1]-1&&!e.near.at(t,n).some(e=>cy(e,t,n)<e.r+r);function fy(e,t,n,r,i){let a=Math.ceil(Math.hypot(r-t,i-n)/.5);for(let o=1;o<=a;o++)if(!dy(e,t+(r-t)*o/a,n+(i-n)*o/a))return!1;return!0}function py(e,t,n,r=[]){let i=null,a=-1/0;for(let o of[7,4.5,2.5])for(let s=0;s<20;s++){let c=s/20*Math.PI*2,l=t.x+Math.sin(c)*o,u=t.z+Math.cos(c)*o,d=Math.min(14,uy(n,l,u).d)+Math.min(6,uy(n,(l+t.x)/2,(u+t.z)/2).d)-Math.max(0,cy(t.home,l,u)-9)*.9;r.some(e=>cy(e,l,u)<1.2)&&(d-=4),d>a&&cy(t.home,l,u)<sy.far&&fy(e,t.x,t.z,l,u)&&(a=d,i={x:l,z:u})}return i&&uy(n,i.x,i.z).d>uy(n,t.x,t.z).d+1?i:null}function my(e,t,n,r,i,a){let{d:o}=uy(n,t.x,t.z);if(!t.mood&&o>sy.near)return null;if(o<sy.near&&t.mood!==`flee`&&!(t.stuck>0)&&(t.goal=py(e,t,n,a),t.mood=t.goal?`flee`:`cower`,t.stuck=t.goal?0:.8,t.trail||=[{x:t.x,z:t.z}]),t.stuck=Math.max(0,(t.stuck||0)-r),t.calm=o>sy.safe?(t.calm||0)+r:0,t.mood===`cower`&&t.calm>sy.wait&&(t.mood=`back`,t.goal=null),t.mood===`cower`)return`cower`;if(t.mood===`back`&&(t.goal||=t.trail.pop(),!t.goal))return t.mood=null,t.trail=null,null;let s=cy(t.goal,t.x,t.z),c=i[t.mood]*r;return s<=c?(t.x=t.goal.x,t.z=t.goal.z,t.mood===`flee`&&(t.trail.push({...t.goal}),t.mood=`cower`),t.goal=null,t.mood):(t.face=Math.atan2(t.goal.x-t.x,t.goal.z-t.z),t.x+=Math.sin(t.face)*c,t.z+=Math.cos(t.face)*c,t.mood)}var hy=[[`woman`,`talk`],[`elder`,`talk`],[`farmer`,`work`],[`porter`,`fold`],[`woman`,`rest`],[`hunter`,`rest`],[`farmer`,`stroll`],[`woman`,`stroll`]],gy=[[`hunter`,`fold`],[`farmer`,`work`],[`elder`,`rest`]],_y=(e,t,n,r)=>e.solids.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+r),e2=class{constructor(e){this.scene=e,this.L=[]}drop(){for(let e of this.L)e.f.drop();this.L=[]}settle(e){if(this.drop(),!e.land)return;let t=40,n=e.stage.rest||0;for(let[r,i]of e.land.rests.entries()){if(e.stage.quiet?.includes(r))continue;let a=r===n?hy:gy,o=1.1+r*1.7,s=null;for(let[n,r]of a){t++;let a,c,l=!1;r===`talk`&&s&&(a=s.x+Math.sin(s.a0+1.4)*1.05,c=s.z+Math.cos(s.a0+1.4)*1.05,l=!_y(e,a,c,.4));for(let n=0;n<24&&!l;n++){o+=.62;let s=r===`stroll`?5.6:r===`work`?2:2.7+(n+t)%4*.55;a=i.x+Math.sin(o)*s,c=i.z+Math.cos(o)*s,l=!_y(e,a,c,.5)&&this.L.every(e=>Math.hypot(e.x-a,e.z-c)>1.1)&&(r!==`stroll`||!_y(e,i.x+Math.sin(o+.9)*s,i.z+Math.cos(o+.9)*s,.5))}if(!l)continue;let u=n===`hunter`?{...c0(`elder`,t),cloth:null,trim:null,hide:[7],gear:[],tall:1,skin:[1,1,1]}:c0(n,t),d=new ry(n===`hunter`||n===`woman`?n:`militia`,n===`hunter`?.92:1,null,u),f={f:d,x:a,z:c,a0:o,home:i,does:r,kind:n,dir:Math.atan2(i.x-a,i.z-c),way:1,t};r===`talk`&&(s?(f.dir=Math.atan2(s.x-a,s.z-c),s.dir=f.dir+Math.PI,s=null):s=f),f.face=f.dir,d.play(r,{fade:0}),d.mix.update(t*.73%3),d.at(a,c,f.dir),this.scene.add(d.o),this.L.push(f)}}}update(e,t){let n=t.over?[]:ly(t);for(let r of this.L){let i=Math.hypot(t.p.x-r.x,t.p.z-r.z);if(r.f.o.visible=i<34,!r.f.o.visible)continue;let a=r.f.info,o=r.mood,s=my(t,r,n,e,{flee:a.flee.events.speed,back:a.stroll.events.speed},this.L.filter(e=>e!==r&&e.mood));if(s){if(s===`cower`){let{e}=uy(n,r.x,r.z);e&&(r.face=Math.atan2(e.x-r.x,e.z-r.z))}r.f.play({flee:`flee`,cower:`cower`,back:`stroll`}[s],{fade:s===`flee`?.16:.35})}else if(r.does===`stroll`){let n=i<1.5;if(n)r.face=Math.atan2(t.p.x-r.x,t.p.z-r.z);else{let t=5.6,n=r.f.info.stroll.events.speed;r.a=(r.a??0)+r.way*n/t*e,Math.abs(r.a-.45)>.45&&(r.way=r.a>.45?-1:1,r.a=Math.min(.9,Math.max(0,r.a)));let i=r.a0+r.a;r.x=r.home.x+Math.sin(i)*t,r.z=r.home.z+Math.cos(i)*t,r.face=i+r.way*Math.PI/2}r.f.play(n?`rest`:`stroll`,{fade:.3})}else o&&r.f.play(r.does,{fade:.4}),r.face=i<2.6&&r.does!==`work`?Math.atan2(t.p.x-r.x,t.p.z-r.z):r.dir;let c=Math.atan2(Math.sin(r.face-r.f.o.rotation.y),Math.cos(r.face-r.f.o.rotation.y));r.f.at(r.x,r.z,r.f.o.rotation.y+c*Math.min(1,e*(r.mood===`flee`?11:4))),r.f.update(e),r.f.hang(e)}}},t2=2600;new T;var n2=e=>{let t=document.createElement(`canvas`);return t.width=t.height=64,e(t.getContext(`2d`)),new _t(t)},r2=()=>n2(e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`#fff`),t.addColorStop(.35,`#fffa`),t.addColorStop(1,`#fff0`),e.fillStyle=t,e.fillRect(0,0,64,64)}),i2=()=>n2(e=>{for(let t=0;t<26;t++){let n=t*2.4,r=Math.sqrt(t/26)*17,i=32+Math.cos(n)*r,a=32+Math.sin(n)*r,o=e.createRadialGradient(i,a,0,i,a,14);o.addColorStop(0,`#ffffff2e`),o.addColorStop(1,`#fff0`),e.fillStyle=o,e.fillRect(0,0,64,64)}}),a2=new Map,o2=e=>{let t=e.type+(e.fragmentShader||``)+!!e.map;a2.has(t)&&a2.get(t)!==e?e.dispose():a2.set(t,e)},s2=class{constructor(e,t,n){let r=this.g=new dn;this.n=0,this.p=new Float32Array(t2*3),this.c=new Float32Array(t2*4),this.s=new Float32Array(t2),this.v=new Float32Array(t2*3),this.l=new Float32Array(t2*2),this.k=new Float32Array(t2*4),this.a=new Float32Array(t2),r.setAttribute(`position`,new ft(this.p,3)),r.setAttribute(`color`,new ft(this.c,4)),r.setAttribute(`size`,new ft(this.s,1)),this.m=new B({uniforms:{map:{value:t},H:{value:900}},transparent:!0,depthWrite:!1,blending:n,vertexShader:`attribute float size; attribute vec4 color; varying vec4 c; uniform float H; void main(){ c = color; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = size * H * projectionMatrix[1][1] * .5 / gl_Position.w; }`,fragmentShader:`uniform sampler2D map; varying vec4 c; void main(){ float a = texture2D(map, gl_PointCoord).a * c.a; if(a < .003) discard; gl_FragColor = vec4(c.rgb, a);
#include <colorspace_fragment>
}`}),this.o=new at(r,this.m),this.o.frustumCulled=!1,this.o.renderOrder=5,e.add(this.o)}add(e,t,n,r,i,a,o,s,c,l,u,d=1,f=0){if(this.few?.()&&Math.random()<.5)return;let p=this.n<t2?this.n++:Math.random()*t2|0;this.p.set([e,t,n],p*3),this.v.set([r,i,a],p*3),this.c.set([o.r,o.g,o.b,s],p*4),this.a[p]=s,this.l.set([c,c],p*2),this.k.set([l,u,d,f],p*4)}update(e){for(let t=0;t<this.n;t++){if(this.l[t*2]-=e,this.l[t*2]<=0){let e=--this.n;if(t!==e)for(let[n,r]of[[this.p,3],[this.v,3],[this.c,4],[this.l,2],[this.k,4],[this.a,1]])n.copyWithin(t*r,e*r,e*r+r);t--;continue}let n=1-this.l[t*2]/this.l[t*2+1],r=Math.exp(-this.k[t*4+2]*e);for(let n=0;n<3;n++)this.v[t*3+n]*=r,this.p[t*3+n]+=this.v[t*3+n]*e;this.v[t*3+1]-=this.k[t*4+3]*e,this.p[t*3+1]<.03&&(this.p[t*3+1]=.03,this.v[t*3+1]*=-.35),this.s[t]=this.k[t*4]+(this.k[t*4+1]-this.k[t*4])*Math.sqrt(n),this.c[t*4+3]=this.a[t]*Math.min(1,(1-n)*1.6)}this.g.setDrawRange(0,this.n);for(let e of[`position`,`color`,`size`])this.g.attributes[e].needsUpdate=!0}},c2=e=>new I(e),K=(e,t)=>e+Math.random()*(t-e),q={fire:c2(`#ffb14a`),hot:c2(`#fff0c0`),dust:c2(`#a58b66`),smoke:c2(`#b9b3aa`),ink:c2(`#0d0c10`),blue:c2(`#9cc8ff`),red:c2(`#ff4a26`),earth:c2(`#5d482f`)};q.fire.multiplyScalar(2.2),q.hot.multiplyScalar(3);var l2=new B({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},c:{value:c2(`#dfeaff`)},w:{value:1},l:{value:1}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t, w, l; uniform vec3 c; void main(){ float head = t*1.5, a = smoothstep(head-.75, head, u.x)*step(u.x, head); float v = clamp(u.y, 0., 1.), edge = pow(max(v, 1e-4), 2.2)*(1. - smoothstep(.93, 1., v)); float fade = 1.-smoothstep(.55, 1., t); float line = smoothstep(.86, .95, v)*(1. - smoothstep(.97, 1., v))*l; gl_FragColor = vec4(c*(edge*.75+line*1.8)*w, a*fade*(edge*.8+line)); }`});function u2(e,t,n,r=40){let i=[],a=[],o=[];for(let s=0;s<=r;s++){let c=s/r,l=n-2*n*c;for(let[n,r]of[[e,0],[t,1]])i.push(Math.sin(l)*n,0,Math.cos(l)*n),a.push(c,r);if(s<r){let e=s*2;o.push(e,e+1,e+2,e+1,e+3,e+2)}}let s=new dn;return s.setAttribute(`position`,new E(i,3)),s.setAttribute(`uv`,new E(a,2)),s.setIndex(o),s}var d2=new sn(2,2).rotateX(-Math.PI/2),f2=class{constructor(e){this.scene=e,this.glow=new s2(e,r2(),2),this.mist=new s2(e,i2(),1),this.glow.o.renderOrder=6,this.live=[],this.few=!1,this.glow.few=this.mist.few=()=>this.few,this.shake=0,this.arrowGeo=new lt(.013,.013,.8,5).rotateX(Math.PI/2),this.arrowMat=new sr({color:`#cdb88c`,roughness:.8}),this.stuck=[],this.lights=[0,1,2].map(()=>{let t=new rn(`#ffb060`,0,9,1.8);return t.position.y=1.2,e.add(t),t}),this.lamp=new rn(`#cfe0ff`,0,7.5,1.5),e.add(this.lamp),this.ink=n2(e=>{e.fillStyle=`#fff`;for(let t=0;t<40;t++){let t=Math.random()*7,n=Math.random()**1.6*28,r=(1-n/32)*K(2,9);e.beginPath(),e.ellipse(32+Math.cos(t)*n,32+Math.sin(t)*n,r,r*K(.5,1),t,0,7),e.fill()}})}mark(e,t,n){if(!this.foot){let e=new B({transparent:!0,depthWrite:!1,blending:2,uniforms:{k:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv*2. - 1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform float k; void main(){ float r = length(u), a = smoothstep(.74, .84, r)*(1. - smoothstep(.88, .98, r)) + .16*(1. - smoothstep(.1, .86, r)); gl_FragColor = vec4(vec3(.42, .72, 1.25), a*k); }`});this.foot=new z(d2,e),this.foot.position.y=.075,this.foot.scale.setScalar(.72),this.foot.renderOrder=1,this.scene.add(this.foot)}let r=e&&e.state!==`dead`,i=this.foot.material.uniforms.k,a=this.lamp;i.value+=((r?.3+.3*t:0)-i.value)*Math.min(1,n*6),this.foot.visible=i.value>.01,a.intensity+=((r?7*t:0)-a.intensity)*Math.min(1,n*4),e&&(this.foot.position.x=e.x,this.foot.position.z=e.z,a.position.set(e.x,2.7,e.z+.9))}put(e,t,n,r){return this.scene.add(e),this.live.push({o:e,t:0,life:t,fn:n,end:r}),e}light(e,t,n,r,i,a=`#ffb060`){let o=this.lights.reduce((e,t)=>e.intensity<t.intensity?e:t);o.position.set(e,t,n),o.color.set(a),o.intensity=r,o.userData={power:r,life:i,t:0}}dust(e,t,n=6,r=1,i=.1){for(let a=0;a<n;a++){let n=Math.random()*7,a=K(.3,1.5)*r;this.mist.add(e,i,t,Math.cos(n)*a,K(.2,.8)*r,Math.sin(n)*a,q.dust,K(.18,.34),K(.4,.8),.22*r,.95*r,3)}}sparks(e,t,n,r,i=12,a=1){for(let o=0;o<i;o++){let i=r+K(-.9,.9),o=K(2,8)*a;this.glow.add(e,t,n,Math.sin(i)*o,K(.5,5)*a,Math.cos(i)*o,Math.random()<.4?q.hot:q.fire,1,K(.12,.38),K(.05,.11),.02,3,12)}}flame(e,t,n){this.glow.add(e+K(-.13,.13),t+K(-.05,.1),n+K(-.13,.13),K(-.1,.1),K(.9,1.7),K(-.1,.1),Math.random()<.3?q.fire:q.red,.75,K(.3,.6),K(.32,.5),.06,.6),Math.random()<.12&&this.glow.add(e,t+.4,n,K(-.4,.4),K(1.5,3),K(-.4,.4),q.hot,1,K(.6,1.3),.04,.02,.4,-.3)}swing(e){let t=e.atk,n=l2.clone();n.uniforms.l.value=e.foe||t.spin?1:.15,n.uniforms.w.value=t.heavy?1.7:1,n.uniforms.c.value=c2(e.foe?`#ff9a6a`:t.heavy?`#fff0c8`:`#d8e6ff`).multiplyScalar(t.spin?.55:t.clip===`slash3`?.1:.12);let r=new z(u2(t.range*.42,t.range*(e.k||1),Math.min(t.arc,3)+.15),n),i=new k;i.add(r),i.position.set(e.x,e.y||1.05,e.z),i.rotation.y=e.dir,r.rotation.set(e.n===2?.3:.05,0,(e.n%2?-1:1)*(e.n===2?.05:.16)),e.n%2&&(r.scale.x=-1),this.put(i,t.heavy?.26:.2,e=>n.uniforms.t.value=e,()=>{r.geometry.dispose(),o2(n)})}hit(e){let t=1.1+(e.y||0),n=performance.now(),r=n-(this.lastHit||0)<30?++this.run:this.run=0,i=r?.35:1;this.lastHit=n,this.sparks(e.x,t,e.z,e.dir,Math.ceil((e.heavy?20:11)*i),e.heavy?1.25:.9),this.glow.add(e.x,t+.1,e.z,0,0,0,q.fire,.34*i,.1,e.heavy?.55:.35,e.heavy?1:.6);for(let n=0;n<(e.dead?16:5)*!e.y;n++){let n=e.dir+K(-.6,.6),r=K(1,5);this.mist.add(e.x,t,e.z,Math.sin(n)*r,K(0,3),Math.cos(n)*r,q.ink,.8,K(.25,.55),K(.06,.16),K(.12,.3),3,9)}e.y||this.dust(e.x,e.z,e.heavy?7:3,e.heavy?1.2:.8),e.heavy&&!r&&this.light(e.x,1.4,e.z,9,.14)}kill(e){if(e.e.perch)return;let t=new ir({map:this.ink,color:`#100d0d`,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),n=new z(d2,t);n.position.set(e.x+Math.sin(e.dir)*.9,.015+Math.random()*.01,e.z+Math.cos(e.dir)*.9),n.rotation.y=Math.random()*7;let r=K(.7,1.1);this.put(n,9,e=>{n.scale.setScalar(r*Math.min(1,e*60)),t.opacity=.55*Math.min(1,(1-e)*3)},()=>o2(t)),setTimeout(()=>this.dust(e.x+Math.sin(e.dir)*.6,e.z+Math.cos(e.dir)*.6,12,1.3),560)}block(e){this.sparks(e.x-Math.sin(e.dir)*.4,1.25,e.z-Math.cos(e.dir)*.4,e.dir+Math.PI,20,1),this.light(e.x,1.3,e.z,10,.1,`#ffe0a0`)}aimLine(e,t,n,r,i,a=[0]){let o=new ir({color:`#ff3a1c`,transparent:!0,opacity:0,depthWrite:!1,blending:2}),s=new k,c=new sn(1,r).rotateX(-Math.PI/2).translate(0,0,r/2),l=a.map(e=>{let t=new z(c,o),n=new k;return n.rotation.y=e,n.add(t),s.add(n),t});return s.position.set(e,.06,t),s.rotation.y=n,this.put(s,i,e=>{for(let t of l)t.scale.x=.2*(1-e)+.03;o.opacity=.25+.75*e**2},()=>{o2(o),c.dispose()})}lane(e,t,n,r,i,a){let o=new B({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float y = 1. - u.y, e = abs(u.x - .5)*2.; float rim = smoothstep(.88,.96,e), a = fract(y*5. - t*3. - e*.45), arrow = smoothstep(.62,.70,a)*smoothstep(1.,.92,a); float fill = step(y, t)*.20 + .08; gl_FragColor = vec4(1.,.27,.12, max(max(fill, rim*.8), arrow*.45)*smoothstep(0.,.12,t)*smoothstep(1.,.86,y)); }`}),s=new sn(i*2,r).rotateX(-Math.PI/2).translate(0,0,r/2),c=new z(s,o);return c.position.set(e,.05,t),c.rotation.y=n,c.renderOrder=2,this.put(c,a,e=>o.uniforms.t.value=e,()=>{o2(o),s.dispose()})}hoof(e){let t=Math.random()<.5?.3:-.3;this.dust(e.x-Math.sin(e.dir)*.9+Math.cos(e.dir)*t,e.z-Math.cos(e.dir)*.9-Math.sin(e.dir)*t,1,1.7),Math.random()<.3&&this.mist.add(e.x,.1,e.z,K(-2,2),K(2,5),K(-2,2),q.earth,.9,.5,.08,.16,2,12),this.shake=Math.max(this.shake,.05)}thrown(e){this.crash({x:e.x+Math.sin(e.dir)*.9,z:e.z+Math.cos(e.dir)*.9,wall:!0}),this.dust(e.x,e.z,26,2.2),this.sparks(e.x+Math.sin(e.dir),1.2,e.z+Math.cos(e.dir),e.dir+Math.PI,26,1.4),this.shake=Math.max(this.shake,.55),this.light(e.x,1.6,e.z,24,.2)}pot(e){this.sector(e.x,e.z,0,e.r,3.2,e.fly),this.potGeo||=new ei(.12,10,8).scale(1,.92,1),this.potMat||=new sr({color:`#4a2f20`,roughness:.7});let t=new z(this.potGeo,this.potMat);t.castShadow=!0;let n=e.fly*2.6;this.put(t,e.fly,r=>{let i=e.x0+(e.x-e.x0)*r,a=e.z0+(e.z-e.z0)*r,o=1.6*(1-r)+.1+Math.sin(r*Math.PI)*n;t.position.set(i,o,a),t.rotation.set(r*9,0,r*5),Math.random()<.7&&this.glow.add(i,o+.12,a,K(-.4,.4),K(.2,1),K(-.4,.4),q.fire,.9,K(.15,.3),.14,.03)})}burst(e){this.boom({...e,r:e.r}),this.shake=Math.min(this.shake,.3)}burning(e,t){for(let n=e.r*e.r*16*t*Math.min(1,e.left);n>0;n--)if(Math.random()<n){let t=K(0,6.3),n=Math.sqrt(Math.random())*e.r*.9;this.flame(e.x+Math.cos(t)*n,.14,e.z+Math.sin(t)*n)}}splinter(e){this.sparks(e.x,1,e.z,e.dir,14),this.dust(e.x,e.z,14,1.5),this.wood||=new sr({color:`#5d4126`,roughness:.85}),this.chip||=new ar(.09,.5,.025);for(let t=0;t<9;t++){let t=new z(this.chip,this.wood),n=e.dir+K(-1.1,1.1),r=K(1.5,5),i=K(2,5),a=[K(-9,9),K(-9,9),K(-9,9)],o=K(.5,1.1);t.scale.set(K(.6,1.4),o,1),t.castShadow=!0,this.put(t,2.6,o=>{let s=o*2.6;Math.min(s,.2*i);let c=Math.max(.03,1+i*s-7*s*s),l=c>.03?s:Math.min(s,(i+Math.sqrt(i*i+28))/14);t.position.set(e.x+Math.sin(n)*r*l,c-Math.max(0,s-2)*.2,e.z+Math.cos(n)*r*l),c>.031?t.rotation.set(a[0]*s,a[1]*s,a[2]*s):t.rotation.x=Math.PI/2})}}gale(e){this.windMat||=new B({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},k:{value:1}},vertexShader:`varying vec2 u; void main(){ u = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform float t, k; void main(){ float r = length(u), a = abs(atan(u.x, u.y))/1.45; if (r > 1. || a > 1.) discard; float th = .42*(1. - a*a), e = smoothstep(1. - th, 1. - th*.25, r)*smoothstep(1., .97, r); vec3 c = mix(vec3(.35, .6, 1.3), vec3(1.7, 1.9, 2.2), pow(e, 2.)); gl_FragColor = vec4(c, e*(1. - a*a)*k*smoothstep(0., .08, t)*smoothstep(1., .7, t)); }`});let t=this.windMat.clone(),n=new k;t.uniforms.k.value=e.full?1:.6;for(let[r,i,a]of[[.35,1,0],[.85,.92,.5]]){let o=new z(d2,t);o.position.y=r,o.scale.setScalar(i*e.w*1.7),o.rotation.x+=a*.35,n.add(o)}n.rotation.y=e.dir+Math.PI,this.put(n,e.len/e.s,r=>{t.uniforms.t.value=r,n.position.set(e.x+Math.sin(e.dir)*e.len*r,0,e.z+Math.cos(e.dir)*e.len*r)},()=>t.dispose())}blow(e){if(Math.random()<.6){let t=Math.random()*2-1;this.dust(e.x+Math.cos(e.dir)*t*e.w,e.z-Math.sin(e.dir)*t*e.w,1,1.1),this.sparks(e.x,.3,e.z,e.dir,1,.5)}}salvo(e){let t=new B({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float w = abs(u.x - .5)*2., e = smoothstep(1. - t*.9, 1. - t*.9 + .12, w)*(1. - smoothstep(.92, 1., w)); float core = 1. - smoothstep(0., .1 + .1*t, w); gl_FragColor = vec4(1.3, .22, .08, (core*.75 + e*.5 + .10)*smoothstep(0., .1, t)*(.6 + .4*step(.75, t)*step(.5, fract(t*24.)))); }`}),n=new k;for(let r of e.lanes){let e=new z(d2,t);e.scale.set(.5,1,r.len/2),e.position.set(r.x,.07,r.z+r.len/2),n.add(e)}this.put(n,e.t,e=>t.uniforms.t.value=e,()=>t.dispose())}volleyed(e){for(let t of e.lanes){for(let e=0;e<7;e++)this.mist.add(t.x+K(-.2,.2),K(1.4,2.3),t.z+K(0,.8),K(-.5,.5),K(.2,.9),K(1,5),new I(.55,.53,.5),.5,K(.7,1.4),.35,K(1.1,1.9),2.2,-.4);this.glow.add(t.x,1.7,t.z+.3,0,0,2,q.hot,1,.1,.9,.3);for(let e=0;e<6;e++)this.glow.add(t.x,1.1,t.z+e/6*t.len,0,0,34,q.fire,.8,.1,.2,.05);this.dust(t.x,t.z+t.len-.3,5,1.1),this.sparks(t.x,.5,t.z+t.len-.2,Math.PI,4,.7)}this.light(0,2.4,e.lanes[0].z+1,26,.16,`#ffcf90`)}order(e){this.sector(e.x,e.z,0,e.r,3.2,.5,`#ffc14a`);for(let t=0;t<30;t++){let n=t/30*6.283;this.glow.add(e.x+Math.cos(n)*.6,1.2,e.z+Math.sin(n)*.6,Math.cos(n)*9,.4,Math.sin(n)*9,q.fire,.8,.5,.3,.05,3)}}rage(e){this.sector(e.x,e.z,0,5,3.2,.6,`#ff2c14`),this.light(e.x,2,e.z,34,.6,`#ff4020`),this.shake=Math.max(this.shake,.35);for(let t=0;t<60;t++){let t=K(0,6.3),n=K(1,8);this.glow.add(e.x,K(.3,2),e.z,Math.cos(t)*n,K(1,6),Math.sin(t)*n,Math.random()<.5?q.fire:q.red,1,K(.3,.8),.3,.04,2)}this.dust(e.x,e.z,24,2.4)}sector(e,t,n,r,i,a,o=`#ff4a22`){let s=new B({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},c:{value:c2(o)},hw:{value:i}},vertexShader:`varying vec2 u; void main(){ u = uv*2.-1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t, hw; uniform vec3 c; void main(){ float r = length(u), a = abs(atan(u.x, -u.y)); if(r > 1. || a > hw) discard; float rim = smoothstep(.94,.985,r) + (hw < 3.1 ? smoothstep(.045, .0, (hw-a)*r) : 0.); float fill = step(r, t)*.22 + .07; gl_FragColor = vec4(c, max(fill, rim*.8)*smoothstep(0.,.12,t)); }`}),c=new z(d2,s);return c.position.set(e,.05,t),c.scale.set(r,1,r),c.rotation.y=n,c.renderOrder=2,this.put(c,a,e=>s.uniforms.t.value=e,()=>o2(s))}shot(e){let t=e.e.perch||0,n=1.32+t,r=e.x+Math.sin(e.dir)*1.1,i=e.z+Math.cos(e.dir)*1.1;for(let t=0;t<16;t++){let t=e.dir+K(-.22,.22),a=K(1,7);this.mist.add(r,n,i,Math.sin(t)*a,K(-.2,.7),Math.cos(t)*a,q.smoke,K(.25,.5),K(.6,1.5),.16,K(.7,1.3),4,-.4)}this.sparks(r,n,i,e.dir,14,1.1),this.glow.add(r,n,i,0,0,0,q.hot,1,.07,1,1.6),this.light(r,n,i,26,.1);let a=new ir({color:`#ffd9a0`,transparent:!0,blending:2,depthWrite:!1}),o=new z(new ar(.03,.03,Math.hypot(e.len,t)).translate(0,0,Math.hypot(e.len,t)/2),a);o.position.set(e.x,1.3+t,e.z),o.rotation.set(Math.atan2(t,e.len),e.dir,0,`YXZ`),this.put(o,.09,e=>a.opacity=1-e,()=>{o2(a),o.geometry.dispose()})}ring(e,t,n,r,i,a,o=null){let s=new B({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},c:{value:c2(a)}},vertexShader:`varying vec2 u; void main(){ u = uv*2. - 1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform float t; uniform vec3 c; void main(){ float r = length(u), h = 1. - pow(1. - t, 3.), w = .05 + .16*(1. - t), d = (h - r)/w; if (r > 1. || d < 0.) discard; float a = exp(-d*2.2)*smoothstep(0., .12, d); gl_FragColor = vec4(c*(1. + a), a*(1. - t)*(1. - t)); }`}),c=new z(d2,s);c.position.set(e,t,n),c.scale.setScalar(r),o!==null&&(c.rotation.order=`YXZ`,c.rotation.set(Math.PI/2,o,0)),this.put(c,i,e=>s.uniforms.t.value=e,()=>s.dispose())}cracks(e,t,n,r,i){this.split||=[!1,!0].map(e=>{let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`);n.strokeStyle=`#fff`,n.lineCap=`round`;let r=(t,i,a,o,s)=>{for(;o>0&&s>.35;){let c=8+Math.random()*16,l=t+Math.cos(a)*c,u=i+Math.sin(a)*c;n.lineWidth=s,n.beginPath(),n.moveTo(t,i),n.lineTo(l,u),n.stroke(),Math.random()<.3&&r(l,u,a+(Math.random()<.5?-1:1)*(.5+Math.random()*.7),o*.4,s*.5),t=l,i=u,o-=c,a+=(Math.random()-.5)*(e?.7:1.1),s*=.955}};if(e)r(256,500,-Math.PI/2,470,8),r(262,420,-Math.PI/2+.35,200,4),r(250,380,-Math.PI/2-.4,180,4);else for(let e=0;e<13;e++){let t=e/13*6.283+Math.random()*.4,n=20+Math.random()*50;r(256+Math.cos(t)*n,256+Math.sin(t)*n,t,90+Math.random()*110,3+Math.random()*3)}let i=new _t(t);return i.anisotropy=4,i});let a=new ir({map:this.split[+i],color:`#120d0a`,transparent:!0,opacity:.58,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),o=new z(d2,a);o.position.set(e,.022,t),o.rotation.y=n+Math.PI,o.scale.set(i?r*.55:r,1,r),this.put(o,4,e=>a.opacity=.58*Math.min(1,(1-e)*2.5),()=>a.dispose())}cleave(e){let t=e.atk.range,n=Math.sin(e.dir),r=Math.cos(e.dir);this.soon(.075,()=>{e.atk.slam||this.cracks(e.x+n*(t*.5+.4),e.z+r*(t*.5+.4),e.dir,t*.55,!0),this.ring(e.x+n*t*.72,.07,e.z+r*t*.72,1.7,.32,`#ffd9a0`),this.sparks(e.x+n*t*.72,.15,e.z+r*t*.72,e.dir,18,1.1),this.light(e.x+n*t*.7,.8,e.z+r*t*.7,14,.16,`#ffd8a0`);let i=new B({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float y = 1. - u.y, w = abs(u.x - .5)*2., h = min(1., t*3.), th = (1. - y*.8)*(1. - t*.7); float a = (1. - smoothstep(0., max(th, .01), w))*step(y, h)*(1. - t)*smoothstep(0., .08, y); gl_FragColor = vec4(mix(vec3(1.8, .95, .35), vec3(3.2, 2.7, 1.9), 1. - w/max(th, .01)), a); }`}),a=new z(new sn(1.5,t*1.15).rotateX(-Math.PI/2).translate(0,0,t*.575),i);a.position.set(e.x+n*.4,.06,e.z+r*.4),a.rotation.y=e.dir,this.put(a,.3,e=>i.uniforms.t.value=e,()=>{i.dispose(),a.geometry.dispose()});for(let i=0;i<14;i++){let a=K(.8,t),o=Math.random()<.5?1:-1;this.mist.add(e.x+n*a,.1,e.z+r*a,r*o*K(1,3)+n,K(1.5,4.4),-n*o*K(1,3)+r,i%2?q.earth:q.dust,.8,K(.35,.7),i%2?.08:.2,i%2?K(.12,.24):K(.5,1),1.6,11)}})}soon(e,t){(this.wait||=[]).push({t:e,fn:t})}slam(e){this.ring(e.x,.06,e.z,e.r*1.05,.42,`#ffcf8a`),this.ring(e.x,.1,e.z,e.r*.62,.3,`#fff2d0`),this.cracks(e.x,e.z,K(0,6),e.r*.82,!1);for(let t=0;t<40;t++){let n=t/40*6.283,r=K(5,9);this.mist.add(e.x+Math.cos(n)*.6,.12,e.z+Math.sin(n)*.6,Math.cos(n)*r,K(.3,1.6),Math.sin(n)*r,q.dust,.5,K(.4,.7),.3,1.3,3.4)}for(let t=0;t<26;t++){let t=K(0,6.3),n=K(.5,e.r*.8);this.mist.add(e.x+Math.cos(t)*n,.1,e.z+Math.sin(t)*n,Math.cos(t)*2,K(2.5,6),Math.sin(t)*2,q.earth,.9,K(.4,.8),.09,K(.12,.26),1.2,13)}this.sparks(e.x,.3,e.z,0,24,1.2),this.light(e.x,1.3,e.z,22,.25,`#ffd28a`),this.shake=Math.max(this.shake,.32)}rain(e){this.sector(e.x,e.z,0,e.r,3.2,.38,`#a9c4e8`)}volley(e){for(let t=0;t<26;t++){let t=Math.random()*7,n=Math.sqrt(Math.random())*e.r,r=e.x+Math.cos(t)*n,i=e.z+Math.sin(t)*n,a=new z(this.arrowGeo,this.arrowMat),o=Math.random()*.12;a.rotation.set(K(.95,1.2),K(-.5,.5),0),this.put(a,.22+o,(e,t)=>{let n=Math.max(0,1-Math.max(0,t-o)/.22);a.position.set(r,.28+n*9,i-n*3)},()=>{this.dust(r,i,1,.8),this.sparks(r,.15,i,t,2,.5),this.stick(r,i,a.rotation.x,a.rotation.y,.28)})}this.shake=Math.max(this.shake,.16)}stick(e,t,n,r,i){let a=new z(this.arrowGeo,this.arrowMat);a.position.set(e,i,t),a.rotation.set(n,r,0,`YXZ`),this.scene.add(a),this.stuck.push(a),this.stuck.length>46&&this.stuck.shift().removeFromParent()}parry(e){let t=new B({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv*2.-1.; vec4 c = modelViewMatrix * vec4(0.,0.,0.,1.); gl_Position = projectionMatrix * (c + vec4(position.xy*2.4, 0., 0.)); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float r = length(u), a = atan(u.y, u.x); float ring = smoothstep(.10, 0., abs(r - .25 - t*.65)); float star = pow(max(0., cos(a*2.+.6)), 40.)*smoothstep(1., 0., r)*1.6 + pow(max(0., sin(a*3.)), 60.)*smoothstep(.7, 0., r); float k = 1.-t; gl_FragColor = vec4(vec3(1.7,1.6,1.25)*(ring + star*k), (ring*.8 + star)*k*k); }`}),n=new z(new sn(1,1),t);n.position.set(e.x,1.3,e.z),n.renderOrder=5,this.put(n,.3,e=>t.uniforms.t.value=e,()=>{o2(t),n.geometry.dispose()}),this.sparks(e.x,1.3,e.z,e.dir+1.57,20,1.3),this.sparks(e.x,1.3,e.z,e.dir-1.57,20,1.3),this.light(e.x,1.6,e.z,30,.18,`#fff0d0`),this.shake=Math.max(this.shake,.2)}brink(e){for(let t=0;t<34;t++){let n=t/34*6.283;this.glow.add(e.x+Math.cos(n)*.5,.5,e.z+Math.sin(n)*.5,Math.cos(n)*6,0,Math.sin(n)*6,q.blue,.7,.45,.35,.05,4)}}kick(e){let t=e.x+Math.sin(e.dir)*1.3,n=e.z+Math.cos(e.dir)*1.3;for(let r=0;r<18;r++){let r=e.dir+K(-.5,.5),i=K(4,11);this.mist.add(t,K(.6,1.2),n,Math.sin(r)*i,K(0,1.2),Math.cos(r)*i,q.dust,.5,K(.2,.45),.2,K(.6,1.1),5)}this.dust(e.x,e.z,6,1),this.soon(.05,()=>{this.ring(t,.95,n,1.25,.26,`#ffe2b0`,e.dir),this.ring(t+Math.sin(e.dir)*.5,.95,n+Math.cos(e.dir)*.5,.8,.22,`#fff4dc`,e.dir)})}jab(e,t,n=`#ffb98a`){let r=new B({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0},c:{value:c2(n)}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t; uniform vec3 c; void main(){ float y = 1. - u.y, w = abs(u.x - .5)*2., h = min(1., t*3.2 + .25); gl_FragColor = vec4(c*1.3, smoothstep(h - .7, h, y)*step(y, h)*smoothstep(1., .2, w)*(1. - smoothstep(.25, 1., t))); }`}),i=new z(new sn(.16,t).rotateX(-Math.PI/2).translate(0,0,t/2+.5),r);i.position.set(e.x,e.y||1.2,e.z),i.rotation.y=e.dir,this.put(i,.2,e=>r.uniforms.t.value=e,()=>{o2(r),i.geometry.dispose()})}streak(e,t){{let n=new B({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float t; void main(){ float h = min(1., t*2.4), w = abs(u.x - .5)*2., y = 1. - u.y; float body = smoothstep(h - .8, h, y)*step(y, h)*(1. - smoothstep(0., .25 + .75*(h - y) , w)); gl_FragColor = vec4(vec3(1.4,1.55,1.9), body*(1. - smoothstep(.5, 1., t))); }`}),r=new z(new sn(.9,t+1.2).rotateX(-Math.PI/2).translate(0,0,(t+1.2)/2),n);r.position.set(e.x,1.15,e.z),r.rotation.y=e.dir,this.put(r,.3,e=>n.uniforms.t.value=e,()=>{o2(n),r.geometry.dispose()})}for(let n=0;n<26;n++){let n=K(0,t),r=K(-.25,.25);this.glow.add(e.x+Math.sin(e.dir)*n+Math.cos(e.dir)*r,K(1,1.35),e.z+Math.cos(e.dir)*n-Math.sin(e.dir)*r,Math.sin(e.dir)*5,0,Math.cos(e.dir)*5,Math.random()<.5?q.blue:q.hot,.55,K(.12,.28),K(.12,.3),.02,4)}}ghost(e,t,n){for(let n=0;n<5;n++)this.glow.add(e+K(-.2,.2),.3+n*.32,t+K(-.2,.2),0,0,0,q.blue,.16,.3,.7,.4)}crash(e){this.sparks(e.x,1,e.z,0,10,.9),this.dust(e.x,e.z,e.wall?16:8,1.5),this.shake=Math.max(this.shake,e.wall?.24:.12)}boom(e){this.sector(e.x,e.z,0,e.r,3.2,.22,`#ffb45a`),this.glow.add(e.x,2.1,e.z,0,0,0,q.hot,.8,.1,2.6,3.6),this.light(e.x,1.8,e.z,44,.45),this.shake=Math.max(this.shake,.6);for(let t=0;t<46;t++){let t=K(0,6.3),n=K(1,9),r=Math.random();this.mist.add(e.x,K(.2,1.1),e.z,Math.cos(t)*n,K(.5,6),Math.sin(t)*n,new I(1.35-r*.55,.36-r*.26,.035),.9,K(.22,.6),K(.5,1),K(1.1,2.1),3.4,-1)}setTimeout(()=>{for(let t=0;t<22;t++){let t=K(0,6.3),n=K(.5,5),r=K(.1,.24);this.mist.add(e.x,K(.3,1.4),e.z,Math.cos(t)*n,K(.8,3.4),Math.sin(t)*n,new I(r,r*.9,r*.82),.55,K(.9,1.9),.6,K(1.6,2.8),2.4,-.7)}},170),this.sparks(e.x,.8,e.z,0,40,1.6);let t=new ir({map:this.ink,color:`#0c0a09`,transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),n=new z(d2,t);n.position.set(e.x,.018,e.z),n.scale.setScalar(1.7),this.put(n,40,e=>t.opacity=.58*Math.min(1,(1-e)*4),()=>o2(t))}taken(e){for(let t=0;t<36;t++){let t=Math.random()*7,n=K(.5,3);this.glow.add(e.x+Math.cos(t)*.7,K(.1,1),e.z+Math.sin(t)*.7,Math.cos(t)*n*.4,K(1.5,4.5),Math.sin(t)*n*.4,q.fire,.8,K(.5,1.1),.1,.02,1.6,.5)}this.dust(e.x,e.z,14,1.3),this.light(e.x,1.4,e.z,16,.5)}fizz(e,t,n){for(let r=0;r<3;r++)this.glow.add(e,t,n,K(-1.6,1.6),K(.8,3.4),K(-1.2,1.8),Math.random()<.5?q.hot:q.fire,1,K(.15,.4),K(.06,.12),.02,2,9);Math.random()<.5&&this.mist.add(e,t+.1,n,K(-.2,.2),K(.6,1.3),K(-.2,.3),q.smoke,.3,K(.6,1.1),.12,.6,1,-.3)}blast(e){let t=e.z+.5;if(e.ram)this.dust(e.x,t,46,2.6,.8),this.shake=.8,this.planks(e,t);else{this.glow.add(e.x,1.7,t,0,0,0,q.hot,1,.16,5,9),this.light(e.x,2.2,t+1.5,130,.7,`#ffb060`),this.shake=1;for(let n=0;n<70;n++){let n=K(-1.5,1.5),r=K(2,11),i=K(.2,1);this.glow.add(e.x+K(-1,1),K(.4,2.6),t,Math.sin(n)*r,K(1,7)*i,Math.cos(n)*r*.8,Math.random()<.35?q.fire:q.red,.8,K(.3,.8),K(.7,1.5),.15,2.6,-1)}for(let n=0;n<60;n++){let n=K(-1.6,1.6),r=K(1,8),i=Math.random();this.mist.add(e.x+K(-1.3,1.3),K(.3,2.8),t,Math.sin(n)*r,K(.6,3.8),Math.cos(n)*r*.7,new I(.1+i*.16,.09+i*.14,.085+i*.12),.62,K(1.1,2.8),K(.6,1.1),K(1.8,3.4),2.4,-.7)}for(let n=0;n<80;n++){let n=K(-1.5,1.5),r=K(1.5,13),i=Math.random();this.mist.add(e.x+K(-1.2,1.2),K(.4,2.6),t+K(0,.8),Math.sin(n)*r,K(.5,7),Math.cos(n)*r*.85,new I(1.35-i*.55,.36-i*.26,.035),.9,K(.28,.75),K(.7,1.2),K(1.4,2.6),3.2,-1.2)}this.sparks(e.x,1.6,t,0,90,1.9),this.planks(e,t),this.scorch(e,t)}}planks(e,t){let n=this.plank||=new sr({color:`#4a3424`,roughness:.9});for(let r=0;r<34;r++){let r=new z(this.box||=new ar(1,1,1),n),i=K(.35,1.7),a=K(-1.25,1.25),o=K(3,11),s=new T(Math.sin(a)*o,K(2.5,8.5),Math.cos(a)*o),c=new T(K(-9,9),K(-9,9),K(-9,9));r.scale.set(K(.1,.34),.07,i),r.position.set(e.x+K(-1.5,1.5),K(.4,2.8),t),r.rotation.set(K(0,6),K(0,6),0),r.castShadow=!0;let l=0,u=!1;this.put(r,14,(e,t)=>{let n=Math.min(.05,t-l);l=t,u?e>.85&&(r.position.y-=n*.1):(s.y-=17*n,r.position.addScaledVector(s,n),r.rotation.x+=c.x*n,r.rotation.y+=c.y*n,Math.random()<.25&&t<1&&this.glow.add(r.position.x,r.position.y,r.position.z,0,.4,0,q.fire,.7,.3,.22,.05),r.position.y<.06&&(r.position.y=.06,Math.abs(s.y)<3?(u=!0,r.rotation.x=K(-.08,.08),r.rotation.z=K(-.08,.08),this.dust(r.position.x,r.position.z,2,.8)):(s.y*=-.32,s.x*=.5,s.z*=.5,c.multiplyScalar(.5))))})}}scorch(e,t){let n=new ir({map:this.ink,color:`#0c0a09`,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),r=new z(d2,n);r.position.set(e.x,.02,t+1.2),r.scale.set(3.4,1,2.6),this.put(r,60,()=>{},()=>o2(n))}clear(){this.wait=[];for(let e of this.live)e.o.removeFromParent(),e.end?.();this.live=[];for(let e of this.stuck)e.removeFromParent();this.stuck=[],this.glow.n=this.mist.n=0}crack(e){for(let t=0;t<2;t++)this.mist.add(e.x+K(-.35,.35),.1,e.z+K(-.35,.35),K(-.6,.6),K(1.5,4),K(-.6,.6),Math.random()<.5?q.earth:q.dust,.8,K(.3,.6),.14,K(.4,.8),2,9);this.glow.add(e.x,.15,e.z,0,K(.5,1.5),0,q.fire,.5,.25,.5,.1),this.shake=Math.max(this.shake,.06)}update(e){if(this.wait?.length){let t=this.wait.filter(t=>(t.t-=e)<=0);this.wait=this.wait.filter(e=>e.t>0);for(let e of t)e.fn()}this.glow.update(e),this.mist.update(e),this.shake*=Math.exp(-7*e);for(let t of this.lights)if(t.intensity>0){let n=t.userData;n.t+=e,t.intensity=n.power*Math.max(0,1-n.t/n.life)}this.live=this.live.filter(t=>{t.t+=e;let n=Math.min(1,t.t/t.life);return t.fn?.(n,t.t),t.t<t.life&&!t.stop||(t.o.removeFromParent(),t.end?.(),!1)})}},p2=class{start(){if(this.x)return;let e=this.x=new AudioContext;this.out=e.createGain(),this.out.gain.value=this.volume??.8;let t=e.createDynamicsCompressor();this.out.connect(t).connect(e.destination);let n=(this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate)).getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.beat=0,this.next=e.currentTime+.3}loud(e){this.volume=e,this.out&&(this.out.gain.value=e)}hush(e){this.x&&(e?this.x.suspend():this.x.resume())}n(e,t,n,r,i=`bandpass`,a=1,o=0){let s=this.x;if(!s)return;let c=s.currentTime+o,l=s.createBufferSource(),u=s.createBiquadFilter(),d=s.createGain();l.buffer=this.noise,u.type=i,u.Q.value=a,u.frequency.setValueAtTime(e,c),u.frequency.exponentialRampToValueAtTime(t,c+n),d.gain.setValueAtTime(r,c),d.gain.exponentialRampToValueAtTime(.001,c+n),l.connect(u).connect(d).connect(this.out),l.start(c,Math.random()),l.stop(c+n)}t(e,t,n,r,i=`sine`,a=0){let o=this.x;if(!o)return;let s=o.currentTime+a,c=o.createOscillator(),l=o.createGain();c.type=i,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(t,s+n),l.gain.setValueAtTime(r,s),l.gain.exponentialRampToValueAtTime(.001,s+n),c.connect(l).connect(this.out),c.start(s),c.stop(s+n)}play(e){let t=.92+Math.random()*.16;switch(e.type){case`swing`:this.n(900*t,e.atk.heavy?260:420,e.atk.heavy?.26:.16,e.atk.heavy?1.3:.9,`bandpass`,1,.06);break;case`eswing`:this.n(700*t,300,.18,.2,`bandpass`,1.2);break;case`hit`:this.n(2600*t,500,.07,.5,`bandpass`,.8),this.t((e.heavy?130:170)*t,48,e.heavy?.26:.15,e.heavy?1.3:.9),e.heavy&&this.n(300,60,.3,.5,`lowpass`);break;case`block`:for(let e of[2100,3170,4630])this.t(e*t,e*.98,.32,.1,`triangle`);this.n(6e3,3e3,.05,.4,`highpass`);break;case`kill`:this.n(420,80,.3,.45,`lowpass`,1,.5);break;case`draw`:this.n(300,900,.5,.06,`bandpass`,6);break;case`full`:this.t(1250,1300,.18,.1,`triangle`);break;case`loose`:this.t(e.full?210:300,90,.2,.4,`triangle`),this.n(3e3,700,.22,e.full?.5:.3,`bandpass`,1);break;case`roll`:this.n(500*t,160,.3,.3,`lowpass`);break;case`aim`:this.t(620,880,.8,.05,`square`);break;case`warn`:e.e.d.boss&&this.t(180,320,.4,.3,`sawtooth`);break;case`shot`:this.n(5e3,120,.55,1,`lowpass`),this.t(120,38,.3,.9),this.n(900,200,1.2,.14,`lowpass`,1,.1);break;case`ouch`:this.t(220,70,.22,.7,`triangle`),this.n(900,200,.14,.5,`lowpass`);break;case`call`:this.t(196,294,.5,.3,`sawtooth`),this.t(294,392,.7,.22,`sawtooth`,.25);break;case`volley`:for(let e=0;e<4;e++)this.n(3600*t,900,.2,.5,`bandpass`,2,e*.03);this.n(260,60,.3,.5,`lowpass`,1,.2);break;case`crack`:this.n(180,50,.18,.22,`lowpass`);break;case`slam`:this.t(110,32,.5,1),this.n(400,60,.5,.7,`lowpass`);for(let e of[1870,2630])this.t(e,e,.8,.07,`triangle`);break;case`aswing`:this.n(800*t,350,.18,.22,`bandpass`,1.2);break;case`wave`:[0,.28,.56,.7].forEach((e,t)=>this.drum(t===3?1.1:.8,e));break;case`win`:[392,440,523,659,784].forEach((e,t)=>this.t(e,e,.9,.16,`triangle`,t*.16));break;case`lose`:[330,294,247,196].forEach((e,t)=>this.t(e,e*.98,1.1,.18,`triangle`,t*.3));break;case`guard`:this.n(1300*t,2400,.1,.35,`bandpass`,2);break;case`ready`:this.t(520,980,.28,.3,`sawtooth`),this.t(980,430,.5,.26,`sawtooth`,.26),this.n(1800,700,.7,.35,`bandpass`,3,.1);break;case`charge`:for(let e=0;e<12;e++)this.t(120,55,.09,.6,`sine`,e*.085),this.n(500,160,.05,.4,`lowpass`,1,e*.085);break;case`thrown`:this.n(900,60,.5,1.3,`lowpass`),this.t(110,40,.4,1.2),this.t(900,380,.6,.26,`sawtooth`,.1);break;case`mount`:this.t(1400,2100,.25,.2,`triangle`),this.t(1400,2100,.25,.2,`triangle`,.3);break;case`joined`:[440,554,659].forEach((e,t)=>this.t(e,e,.4,.14,`triangle`,t*.09));break;case`parry`:for(let[e,n]of[[1480,.3],[2230,.24],[3390,.18],[5120,.12]])this.t(e*t,e*.985,.75,n,`triangle`);this.n(7e3,2500,.07,1.1,`highpass`),this.t(140,60,.2,.8);break;case`brink`:this.t(900,220,.5,.22,`sine`),this.n(4e3,500,.5,.5,`bandpass`,2);break;case`leap`:this.n(400,900,.2,.5,`bandpass`,1);break;case`crash`:this.n(700,90,.22,.9,`lowpass`),this.t(150,50,.2,.9);break;case`lit`:this.n(5200,7e3,.5,.4,`bandpass`,3);break;case`gale`:this.n(500,3200,.16,1.1,`bandpass`,1.2),this.n(2600,300,.5,e.full?1:.5,`bandpass`,.8,.08),e.full&&this.t(130,60,.3,.8);break;case`mend`:this.t(523,784,.35,.1,`sine`),this.t(659,988,.4,.07,`sine`,.08);break;case`salvo`:this.t(520,760,1.2,.07,`square`),this.n(3e3,5200,1.1,.08,`highpass`);break;case`volleyed`:for(let e=0;e<6;e++)this.n(4600,120,.5,.7,`lowpass`,1,e*.028);this.t(110,36,.4,1);break;case`razed`:this.n(900,90,.5,1.1,`lowpass`),this.n(2400,500,.2,.6,`bandpass`,1);break;case`taskdone`:[392,523,659].forEach((e,t)=>this.t(e,e,.5,.14,`triangle`,t*.11));break;case`loot`:if(e.item.r>1)for(let[t,n]of[784,988,1319,1568].slice(0,e.item.r+1).entries())this.t(n,n,.7,.1,`triangle`,t*.09);else this.n(900,300,.12,.2,`bandpass`,1);break;case`got`:this.t(620,930,.12,.14,`triangle`),this.n(2400,1200,.08,.2,`bandpass`,2);break;case`risen`:this.t(110,220,.9,.7,`sawtooth`),this.drum(1.2,0);break;case`travel`:this.n(300,1400,.7,.4,`bandpass`,1.2),this.t(392,523,.5,.09,`sine`,.2);break;case`light`:this.n(4200,6500,.7,.12,`highpass`);break;case`tossed`:this.n(500,1100,.3,.25,`bandpass`,1.4);break;case`burst`:this.n(2200,50,.8,.95,`lowpass`),this.t(105,32,.6,.9),this.n(3e3,900,1.6,.16,`bandpass`,.7,.2);break;case`broken`:this.n(1600,200,.22,1,`bandpass`,.8),this.n(700,120,.35,.8,`lowpass`,1,.04);break;case`cry`:this.t(233,311,.5,.16,`sawtooth`);break;case`order`:this.t(311,466,.7,.28,`sawtooth`),this.t(155,233,.7,.2,`sawtooth`),this.drum(1,.05);break;case`lost`:this.t(330,147,.8,.2,`sawtooth`);break;case`rage`:this.t(90,45,1.2,1.1,`sawtooth`),this.n(300,1400,.9,.6,`bandpass`,1.2),this.drum(1.2,.1),this.drum(1.2,.4);break;case`boom`:this.n(2600,45,1.1,1.3,`lowpass`),this.t(95,28,.8,1.2);break;case`alarm`:for(let e=0;e<5;e++)this.t(880,860,.16,.13,`triangle`,e*.13),this.t(1410,1400,.12,.06,`triangle`,e*.13);break;case`more`:case`help`:this.t(147,220,.7,.28,`sawtooth`),this.drum(.9,.1),this.drum(.9,.4);break;case`taken`:[523,659,784].forEach((e,t)=>this.t(e,e,.5,.15,`triangle`,t*.1)),this.t(130,60,.25,.6);break;case`fuse`:this.n(5200,7e3,e.t,.4,`bandpass`,3);break;case`gate`:this.n(3e3,40,1.9,1.3,`lowpass`),this.t(80,24,1.3,1.3);for(let e=0;e<9;e++)this.n(1400,300,.1,.32,`bandpass`,2,.25+Math.random()*1.1);break;case`next`:[294,392,440].forEach((e,t)=>this.t(e,e,.6,.15,`triangle`,t*.12));break;case`empty`:this.t(300,260,.08,.15,`square`)}}drum(e=.6,t=0){e*=.5,this.t(105,46,.42,e,`sine`,t),this.n(700,120,.1,e*.35,`lowpass`,1,t)}music(e){let t=this.x;if(t)for(;this.next<t.currentTime+.15;){let n=this.next-t.currentTime,r=this.beat++%12;(e>0?[0,3,4,6,9,10].includes(r):[0,6].includes(r))&&this.drum((r===0?.42:.26)*(e>0?1:.6),Math.max(0,n)),e>.5&&[2,5,8,11].includes(r)&&this.n(5e3,2500,.05,.08,`highpass`,1,Math.max(0,n)),this.next+=e>.5?.165:.2}}},m2={easy:{name:`쉬움`,note:`적이 약하고 덜 덤빕니다`,foe:.8,hurt:.6,attackers:2},normal:{name:`보통`,note:`쳐내기와 구르기를 섞어 싸웁니다`,foe:1,hurt:1,attackers:3},hard:{name:`어려움`,note:`적이 단단하고 넷까지 함께 덤빕니다`,foe:1.2,hurt:1.35,attackers:4}},h2={auto:{name:`자동`,ratio:2,shadow:4096},high:{name:`최고`,ratio:2,shadow:4096},low:{name:`낮음`,ratio:.75,shadow:1024}},g2=`last-stand-options`,_2={level:`normal`,quality:`auto`,volume:8,calm:!1,taught:[]},e4=class{constructor(e=globalThis.localStorage){this.store=e,Object.assign(this,_2,{taught:[]});let t;try{t=JSON.parse(e?.getItem(g2)||`{}`)}catch{t={}}t&&typeof t==`object`&&(Object.hasOwn(m2,t.level)&&(this.level=t.level),Object.hasOwn(h2,t.quality)&&(this.quality=t.quality),Number.isFinite(t.volume)&&(this.volume=Math.max(0,Math.min(10,t.volume))),this.calm=t.calm===!0,Array.isArray(t.taught)&&(this.taught=t.taught.filter(e=>typeof e==`string`)))}set(e,t){this[e]=t;try{this.store?.setItem(g2,JSON.stringify(Object.fromEntries(Object.keys(_2).map(e=>[e,this[e]]))))}catch{}}learned(e){this.taught.includes(e)||this.set(`taught`,[...this.taught,e])}mods(e){let t=m2[this.level];return{...e,foe:e.foe*t.foe,hurt:t.hurt*(e.take??1),attackers:t.attackers}}},t4=[{id:`move`,text:`<kbd>왼쪽 클릭</kbd> 으로 땅을 눌러 움직이세요`,need:3,count:(e,t,n)=>n.walked},{id:`slash`,text:`<kbd>Shift</kbd> 를 누른 채 <kbd>왼쪽 버튼</kbd> 을 누르고 있으면 제자리에서 이어 벱니다`,need:1,count:e=>+(e.type===`swing`&&e.n===2)},{id:`bow`,text:e=>e.P.words.lesson,need:1,count:e=>(e.type===`loose`||e.type===`gale`)&&e.full?1:0},{id:`roll`,text:`<kbd>Space</kbd> 로 구르세요. 구르는 동안은 맞지 않습니다`,need:1,count:e=>+(e.type===`roll`)}],n4=[{id:`hunt`,on:(e,t)=>e.type===`wave`&&e.n===1,text:`적을 누르면 다가가 벱니다. 누르고 있으면 계속 이어서 벱니다`},{id:`rest`,on:e=>e.type===`rest`,text:`모닥불에 불을 붙였습니다. 쓰러지면 여기서 다시 일어납니다`},{id:`travel`,on:(e,t)=>e.type===`rest`&&t.rests.filter(e=>e.lit).length>1,text:`<kbd>Tab</kbd> 지도에서 불 피운 곳을 누르면 바로 갈 수 있습니다`},{id:`bag`,on:e=>e.type===`got`,text:`<kbd>I</kbd> 를 누르면 짐이 열립니다. 더 좋은 것은 ▲ 로 보입니다`},{id:`chest`,on:(e,t)=>!!t.chests?.some(e=>!e.open&&Math.hypot(e.x-t.p.x,e.z-t.p.z)<9),text:`상자에 다가가면 열립니다. 체력과 화살, 기세가 찹니다`},{id:`tab`,on:(e,t)=>!!t.land&&t.time>14,text:`<kbd>Tab</kbd> 을 누르면 지도가 커집니다`},{id:`aim`,on:e=>e.type===`aim`,text:`붉은 선은 조총이 겨누는 곳입니다. 가늘어지면 <kbd>Space</kbd>`},{id:`guard`,on:(e,t)=>e.type===`warn`&&!e.e.d.boss&&Math.hypot(e.e.x-t.p.x,e.e.z-t.p.z)<3.5,text:`적이 붉게 빛나며 내리치는 순간 <kbd>F</kbd> 로 쳐내고 바로 베세요`},{id:`shield`,on:(e,t)=>t.enemies.some(e=>e.board>0&&e.state!==`watch`&&e.state!==`dead`&&Math.hypot(e.x-t.p.x,e.z-t.p.z)<4),text:`방패는 한 번 벤 뒤 <kbd>오른쪽 버튼</kbd> 발차기로 부수거나, 옆과 뒤로 돌아가 베세요`},{id:`pot`,on:e=>e.type===`tossed`,text:`붉은 원에 화약 항아리가 떨어집니다. 불이 꺼질 때까지 들어가지 마세요`},{id:`captain`,on:e=>e.type===`cry`,text:`깃발 대장이 돌격을 명하면 적이 거세집니다. 먼저 쓰러뜨리면 모두 흔들립니다`},{id:`trick`,on:(e,t)=>e.type===`wave`&&e.n===2,text:e=>`한 번 벤 뒤 <kbd>오른쪽 버튼</kbd> 은 발차기, 두 번 벤 뒤에는 ${e.P.words.two}`},{id:`keg`,on:(e,t)=>t.wave>=0&&t.kegs.some(e=>Math.hypot(e.x-t.p.x,e.z-t.p.z)<3),text:`붉은 화약통은 쏘거나 차면 터집니다`},{id:`call`,on:(e,t)=>t.p.spirit>=100,text:`기세가 찼습니다. <kbd>Q</kbd> 로 화살비를 부르세요`},{id:`open`,on:e=>e.type===`warn`&&e.e.d.boss,text:`붉은 바닥에서 벗어나세요. 적장이 멈칫할 때 베면 더 아픕니다`},{id:`skill`,on:(e,t)=>t.allies.some(e=>e.d.skill&&e.cool<=0)&&t.alive().length>2,text:`<kbd>1</kbd> 을 누르면 승병이 둘레의 적을 날립니다`}],r4=(e,t)=>typeof e.text==`function`?e.text(t):e.text,i4=class{constructor(e){this.o=e}begin(e,t){this.steps=t?t4.filter(e=>!this.o.taught.includes(e.id)):[],this.k=0,this.got=0,this.hold=this.steps.length>0,this.show=null,this.left=0,this.wait=0,this.at={x:e.p.x,z:e.p.z}}skip(e){this.hold&&(t4.forEach(e=>this.o.learned(e.id)),this.end(e))}end(e){this.hold=!1,this.show=null,e.pause=1}update(e,t,n){if(this.hold){e.pause=1;let r=e.p,i={walked:Math.hypot(r.x-this.at.x,r.z-this.at.z)};if(this.at={x:r.x,z:r.z},r.arrows=Math.max(r.arrows,1),this.wait>0){if((this.wait-=n)>0)return;if(this.k++,this.got=0,this.k>=this.steps.length)return this.end(e)}let a=this.steps[this.k];for(let n of a.id===`move`?[{}]:t)this.got+=a.count(n,e,i);this.show={text:r4(a,e),n:`${this.k+1} / ${this.steps.length}`,done:this.got>=a.need,skip:!0},this.got>=a.need&&(this.o.learned(a.id),this.wait=.7)}else if(this.left>0)(this.left-=n)<=0&&(this.show=null);else if(!e.over){for(let n of n4)if(!this.o.taught.includes(n.id)&&(t.some(t=>n.on(t,e))||n.on({},e))){this.o.learned(n.id),this.show={text:r4(n,e)},this.left=5;return}}}},a4=1/30,o4=[`여름`,`가을`,`겨울`,`봄`],s4=(e,t,n)=>[e,t,n],c4=[{ground:s4(.5,.62,.26),leaf:[s4(.9,1.05,.55),.1],bloom:[s4(.9,1.05,.55),.1],bush:[s4(.9,1.05,.55),.1],grass:[s4(.95,1.1,.5),.25],rice:[s4(.75,1.25,.4),.5,1],bare:0,snow:0,air:`#cfe0ea`},{ground:s4(.66,.55,.27),leaf:[s4(3.4,1.35,.3),.92],bloom:[s4(3.3,2,.35),.9],bush:[s4(2.6,.95,.35),.75],grass:[s4(1.9,1.35,.55),.85],rice:[s4(2.7,1.9,.55),.95,1.15],bare:.22,snow:0,air:`#e6d8c0`},{ground:s4(.6,.55,.42),leaf:[s4(1.5,1.1,.7),.9],bloom:[s4(1.5,1.1,.7),.9],bush:[s4(1.3,1,.7),.85],grass:[s4(1.7,1.45,.95),.9],rice:[s4(1.7,1.4,.8),.9,.28],bare:.94,snow:1,air:`#dfe7f0`},{ground:s4(.56,.66,.3),leaf:[s4(1.35,1.75,.55),.6],bloom:[s4(4.1,2.75,3.1),.95],bush:[s4(1.4,1.7,.55),.55],grass:[s4(1.1,1.4,.5),.5],rice:[s4(.95,1.5,.5),.6,.5],bare:.12,snow:0,air:`#dbe4ea`}],l4=[[0,`#9db8ff`,1.75,`#8ea4d8`,`#544e5a`,1.95,`#0b0f1c`,[7,18,-3],52],[4.2,`#9db8ff`,1.3,`#8197cc`,`#4c4650`,1.5,`#10162a`,[9,15,-1],50],[5.4,`#ffc0a0`,1,`#9aa8d2`,`#5a4c4c`,1.35,`#5d5f7c`,[13,9,2],36],[7,`#ffe0b4`,2.8,`#bcd0ec`,`#7a6850`,1.55,`#a5afbb`,[12,12,5],14],[10,`#fff1d6`,3.3,`#c9dcf0`,`#7d705a`,1.7,`#a9b7c2`,[7,17,6],10],[14,`#fff3dc`,3.3,`#c9dcf0`,`#7d705a`,1.7,`#a9b7c2`,[-4,18,7],10],[17,`#ffe2b8`,2.8,`#a9bde0`,`#6a5338`,1.35,`#7d8597`,[-10,13,5],24],[18.8,`#ffb87c`,2.4,`#a4a9d6`,`#6e5444`,1.6,`#4c4254`,[-14,8,3],36],[20.2,`#a9b4f0`,1.3,`#8c9ad0`,`#524a58`,1.8,`#171b2e`,[-6,13,-2],48],[22,`#9db8ff`,1.75,`#8ea4d8`,`#544e5a`,1.95,`#0b0f1c`,[4,18,-3],52],[24,`#9db8ff`,1.75,`#8ea4d8`,`#544e5a`,1.95,`#0b0f1c`,[7,18,-3],52]].map(e=>e.map(e=>typeof e==`string`?new I(e):e)),u4=(e,t,n)=>e+(t-e)*n,d4=e=>e*e*(3-2*e);function f4(e){let t=(e-17+1e-6)/48,n=Math.floor(t),r=t-n;return{now:(n%4+4)%4,next:((n+1)%4+4)%4,k:d4(Math.max(0,(r-.67)/.33))}}var p4=e=>(e%24+24)%24;function m4(e){let t=f4(e),n=p4(e);return`${o4[t.k>.5?t.next:t.now]} · ${n<4.5?`깊은 밤`:n<6.5?`새벽`:n<11?`아침`:n<16.5?`낮`:n<19.5?`해 질 녘`:`밤`}`}var h4=e=>Math.floor((e-7)/24+1)*24+7,g4={leaf:{value:new se},bloom:{value:new se},bush:{value:new se},grass:{value:new se},rice:{value:new se},tall:{value:1},stone:{value:new se(1.02,1.04,1.08,.62)},none:{value:new se(0,0,0,0)}},_4={value:0},e3={value:0},t3={value:new T(.5,.62,.26)},n3=class{constructor(e,t,n){this.scene=e,this.sun=t,this.sky=n,this.fire=26,this.bare=-1,this.want=0,this.snap=!0,this.crowns=[],this.t=0;let r=new Float32Array(1560),i=new Float32Array(520);for(let e=0;e<520;e++)r[e*3]=Math.random(),r[e*3+1]=Math.random(),r[e*3+2]=Math.random(),i[e]=Math.random();let a=new dn;a.setAttribute(`position`,new ft(r,3)),a.setAttribute(`s`,new ft(i,1));let o=this.u={t:{value:0},at:{value:new T},col:{value:new I},kind:{value:0},H:{value:800},lit:{value:1}};this.air=new at(a,new B({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`attribute float s; uniform float t, kind, H; uniform vec3 at; varying float vS, vA; void main(){ vec3 v = kind > 2.5 ? vec3(.0) : vec3(.35, kind > 1.5 ? -1.5 : -.85, .25); vec3 q = position*vec3(40., 13., 34.) + v*t*(.7 + s*.7) + vec3(sin(t*(.6 + s) + s*40.), kind > 2.5 ? sin(t*.7 + s*50.)*.5 : 0., cos(t*(.5 + s) + s*70.))*(kind > 1.5 && kind < 2.5 ? .35 : .9); vec3 b = vec3(40., 13., 34.); q = mod(q - at + b*.5, b) - b*.5 + at; q.y = kind > 2.5 ? .4 + mod(q.y, 1.6) : mod(q.y, 13.); vS = s; vA = smoothstep(20., 13., length(q.xz - at.xz)); vec4 m = viewMatrix*vec4(q, 1.); gl_Position = projectionMatrix*m; gl_PointSize = H*(kind > 2.5 ? .16 : kind > 1.5 ? .075 : .13)*(.6 + s*.8)/-m.z; }`,fragmentShader:`uniform float t, kind, lit; uniform vec3 col; varying float vS, vA; void main(){ vec2 p = gl_PointCoord*2. - 1.; float a; vec3 c = col; if (kind > 2.5) { float d = length(p); a = (exp(-d*d*9.) + exp(-d*d*60.)*2.)*smoothstep(-.2, .9, sin(t*(1.2 + vS) + vS*60.)); c *= 2.; } else if (kind > 1.5) a = smoothstep(1., .35, length(p))*.85; else { float r = t*(1. + vS*2.) + vS*20.; p = mat2(cos(r), -sin(r), sin(r), cos(r))*p; p.y /= .35 + .5*abs(sin(r*.7)); a = smoothstep(1., .8, length(p*vec2(1., 1.6))); c *= .75 + vS*.5; } if (a*vA < .02) discard; gl_FragColor = vec4(c*(kind > 2.5 ? 1. : lit), a*vA); }`})),this.air.frustumCulled=!1,this.air.renderOrder=4,e.add(this.air),this.max=520}crown(e){this.crowns.push({g:e,n:e.index.count}),this.bare=-1}set(e,t,n,r){let i=f4(e),a=c4[i.now],o=c4[i.next],s=i.k,c=p4(e),l=1;for(;l4[l][0]<c;)l++;let u=l4[l-1],d=l4[l],f=(c-u[0])/(d[0]-u[0]),p=this.sun,m=e3.value=u4(a.snow,o.snow,s);p.color.lerpColors(u[1],d[1],f),p.intensity=u4(u[2],d[2],f)*(1-m*.16),this.sky.color.lerpColors(u[3],d[3],f),this.sky.groundColor.lerpColors(u[4],d[4],f),this.sky.intensity=u4(u[5],d[5],f),p.userData.from=u[7].map((e,t)=>u4(e,d[7][t],f)),this.fire=u4(u[8],d[8],f),this.scene.environmentIntensity=this.sky.intensity*.3*(.35+.65*Math.min(1,p.intensity/2.8)),this.sky.intensity*=.8;let h=this.scene.fog.color.lerpColors(u[6],d[6],f),g=Math.min(1,Math.max(0,(p.intensity-1.6)/1.2));_4.value+=(this.want-_4.value)*(this.snap?1:Math.min(1,n*.8)),this.snap=!1;let _=_4.value,v=_*(.35+.65*g);this.g||=[`#d9a078`,`#8b8d92`,`#5a4a3e`,`#4a443e`].map(e=>new I(e)),p.intensity*=1-.26*v,p.color.lerp(this.g[0],.42*v),this.sky.intensity*=1-.14*v,this.sky.color.lerp(this.g[1],.6*v),this.sky.groundColor.lerp(this.g[2],.6*v),this.fire=Math.max(this.fire,u4(this.fire,32,_));let y=Math.min(1,Math.max(0,(p.intensity-1.6)/1.2));this.c||=new I,h.lerp(this.c.set(a.air).lerp(new I(o.air),s),.3*y*(1-_)),h.lerp(this.g[3],.88*v),this.scene.background.copy(h),t3.value.set(...a.ground.map((e,t)=>u4(e,o.ground[t],s)));for(let e of[`leaf`,`bloom`,`bush`,`grass`,`rice`])g4[e].value.set(...a[e][0].map((t,n)=>u4(t,o[e][0][n],s)),u4(a[e][1],o[e][1],s));if(_>0&&m<.5){t3.value.lerp(this.ash||=new T(.36,.32,.23),.62*_);for(let e of[`leaf`,`bloom`,`bush`,`grass`,`rice`]){let t=g4[e].value;t.set(u4(t.x,.92,.72*_),u4(t.y,.78,.72*_),u4(t.z,.5,.72*_),Math.max(t.w,.72*_))}}g4.tall.value=u4(a.rice[2],o.rice[2],s);let b=Math.round(Math.max(u4(a.bare,o.bare,s),.34*_)*25)/25;if(b!==this.bare){this.bare=b;for(let e of this.crowns)e.g.setDrawRange(0,Math.round(e.n/6*(1-b))*6)}let x=s>.5?i.next:i.now,S=Math.abs(s-.5)*2,C=c<4.5||c>20,w=this.u;this.t+=n,w.t.value=this.t,w.at.value.set(t.x,6,t.z),w.H.value=r,w.lit.value=C?.55:1;let[E,ee,te]=_>.3&&x!==2?[2,`#8a837b`,170]:x===0?[3,`#c8ff70`,C?70:0]:x===1?[1,`#d9772a`,70]:x===2?[2,`#f4f8ff`,520]:[1,`#ffc9d6`,120];w.kind.value=E,w.col.value.set(ee),this.air.geometry.setDrawRange(0,Math.round(te*S)),this.air.visible=te>0&&S>.02}},r3={value:0},i3={value:Array.from({length:10},()=>new T)},a3=e=>`{ vec3 wo = instanceMatrix[3].xyz; float hh = ${e}, sink = 0.; vec2 push = vec2(0.); for (int i = 0; i < 10; i++) { vec2 dv = wo.xz - uFeet[i].xy; float dl = length(dv), k = (1. - smoothstep(.12, uFeet[i].z, dl))*step(.01, uFeet[i].z)*hh; push += dv/max(dl, .05)*k*.42; sink = max(sink, k); } mat3 iM = mat3(instanceMatrix); transformed += transpose(iM)*vec3(push.x, 0., push.y)/dot(iM[1], iM[1]); transformed.y *= 1. - .45*sink; }`,o3=18,s3=new Set([`tuft`,`rice`,`fern`,`grave`,`bridge`,`reed`]),c3={oak:[`oak`,`oak2`],pine2:[`pine2`,`pine2b`],bush:[`bush`,`bush2`,`fern`],rock1:[`rock1`,`rock1b`,`rock1c`],rock2:[`rock2`,`rock2b`,`rock2c`]},l3={oak:`leaf`,oak2:`bloom`,bush:`bush`,bush2:`bush`,fern:`grass`,tuft:`grass`,rice:`rice`,reed:`grass`},u3={pine1:[3.04,4.21,2.46],pine2:[3.04,4.21,2.46],pine2b:[2.9,3.92,2.61],"pine1-wood":[1.6,1.5,1.42],"pine2-wood":[1.45,1.42,1.38],"pine2b-wood":[1.55,1.46,1.38],oak:[2.9,3.19,2.32],oak2:[2.61,2.9,2.32],tuft:[3.2,3.6,2.4],rice:[3,3.8,2.2],rock1:[2.6,2.75,3],rock2b:[2.6,2.75,3],rock2c:[2.6,2.75,3],rock1c:[2.3,2.4,2.6],rock1b:[1.25,1.4,1.6],rock2:[1.2,1.5,2]},d3;function f3(e,t,n,r){return d3||=Promise.all([`pine`,`leaf`,`rock`].map(n=>g_(e,`${t}models/nature-${n}.glb`))).then(e=>{let t={};for(let i of e)for(let e of[...i.scene.children])e.updateMatrixWorld(!0),t[e.name]=[],e.traverse(i=>{if(!i.isMesh)return;let a=i.geometry.clone().applyMatrix4(i.matrixWorld);a.rotateY(Math.PI),t[e.name].push({g:a,mat:h3(i.material.clone(),e.name,i.material.name,n)}),i.material.name.startsWith(`card_oak`)&&r.crown(a)});return t.rice=[{g:p3(),mat:h3(new sr({side:2}),`rice`,`rice`,n)}],t.rice[0].mat.color.setRGB(.12,.2,.04),t.reed=[{g:m3(),mat:h3(new sr({side:2}),`reed`,`reed`,n)}],t.reed[0].mat.color.setRGB(.23,.27,.09),t}).catch(e=>{throw d3=null,e})}function p3(){let e=[],t=[],n=[];for(let r=0;r<24;r++){let i=r*2.4,a=Math.sqrt((r+.5)/24),o=.74-.26*a+.08*Math.sin(r*5),s=.05+.36*a,c=Math.cos(i),l=Math.sin(i),u=.022,d=e.length/3;for(let[n,r]of[[0,1],[.55,.85],[1,0]]){let i=c*(.07*a+s*n*n),d=l*(.07*a+s*n*n),f=o*(n-.16*a*n*n);for(let n of r?[-1,1]:[0])e.push(i-l*u*r*n,f,d+c*u*r*n),t.push(c*.35,.9,l*.35)}n.push(d,d+1,d+2,d+2,d+1,d+3,d+2,d+3,d+4)}let r=new dn;return r.setAttribute(`position`,new E(e,3)),r.setAttribute(`normal`,new E(t,3)),r.setIndex(n),r}function m3(){let e=[],t=[],n=[];for(let r=0;r<13;r++){let i=r*2.4,a=Math.sqrt(r/13),o=Math.cos(i),s=Math.sin(i),c=1.25-.45*a+.12*Math.sin(r*3),l=.22*a,u=.1+.22*a,d=.02,f=e.length/3;for(let[n,r]of[[0,1],[.6,.8],[1,0]]){let i=o*(l+u*n*n),a=s*(l+u*n*n);for(let l of r?[-1,1]:[0])e.push(i-s*d*r*l,c*n,a+o*d*r*l),t.push(o*.3,.9,s*.3)}n.push(f,f+1,f+2,f+2,f+1,f+3,f+2,f+3,f+4)}let r=new dn;return r.setAttribute(`position`,new E(e,3)),r.setAttribute(`normal`,new E(t,3)),r.setIndex(n),r}function h3(e,t,n,r){let i=n.startsWith(`card_`),a=!i&&/^(pine|oak)/.test(t),o=i||!a&&t in l3,s=a?g4.none:t.startsWith(`rock`)?g4.stone:g4[l3[t]]||g4.none;e.metalness=0,e.roughness=.92,e.transparent=!1,e.depthWrite=!0,e.alphaTest=i?.45:0,e.vertexColors=i,e.alphaToCoverage=i,e.side=o?2:0;for(let t of[e.map,e.normalMap])t&&(t.anisotropy=4);e.color.setRGB(...u3[t+(a?`-wood`:``)]||(a?[1.9,1.8,1.7]:[1.6,1.6,1.6]));let c=[`tuft`,`rice`,`reed`,`fern`].includes(t);return t.startsWith(`rock`)&&(e.userData.moss=.9),e.onBeforeCompile=e=>{e.uniforms.uTint=s,c&&(e.uniforms.uFeet=i3),i&&(e.uniforms.uWind=r3,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ vec3 wr = instanceMatrix[3].xyz; float wa = uWind*1.1 + wr.x*.35 + wr.z*.2, wh = smoothstep(.5, 6., position.y); transformed.xz += vec2(.10, .05)*(sin(wa) + .5*sin(wa*2.3 + 1.))*wh + vec2(.022, .026)*sin(uWind*3.7 + position.x*4.1 + position.z*3.3 + wr.x); }`),e.fragmentShader=e.fragmentShader.replace(`#include <alphatest_fragment>`,`{ vec2 tz = vMapUv*vec2(textureSize(map, 0)), dx = dFdx(tz), dy = dFdy(tz); diffuseColor.a = min(1., diffuseColor.a*(1. + max(0., .5*log2(max(dot(dx, dx), dot(dy, dy))))*.35)); vec3 fN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); diffuseColor.a *= smoothstep(.18, .48, abs(dot(fN, normalize(vViewPosition)))); }
#include <alphatest_fragment>`)),e.uniforms.uTall=t===`rice`?g4.tall:{value:1},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTall;`+(c?` uniform vec3 uFeet[10];`:``)).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.y *= uTall;`+(c?a3(`smoothstep(0., .5, position.y)`):``)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uTint;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(.3, .6, .1))*uTint.rgb, uTint.a);`),o&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,V.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`)))},e.customProgramCacheKey=()=>`nature`+o+i+c,r(e,!0)}function g3(e,t,n){let r=new lr,i=new pr,a=new T(0,1,0),o=new T,s=new T,c=new Map;e.forEach((e,n)=>{let r=c3[e.k],i=r?r[Math.abs(Math.floor(e.x*7.3+e.z*3.1+n))%r.length]:e.k;if(!t[i])return;let a=`${i}|${Math.floor(e.x/o3)}|${Math.floor(e.z/o3)}`;c.has(a)||c.set(a,[]),c.get(a).push(e)});for(let[e,l]of c){let c=e.split(`|`)[0];for(let{g:e,mat:u}of t[c]){let t=new de(e,u,l.length);l.forEach((e,n)=>{let c=e.s??1;t.setMatrixAt(n,r.compose(o.set(e.x,e.y||0,e.z),i.setFromAxisAngle(a,e.a||0),s.set(c,c,c)))}),t.castShadow=!s3.has(c),t.receiveShadow=!0,t.computeBoundingSphere(),n.add(t)}}}var _3;async function e6(e,t,n){return _3||=g_(e,`${t}models/props.glb`).then(e=>{e.scene.updateMatrixWorld(!0);let t={};for(let r of[...e.scene.children]){let e=[];r.traverse(t=>{if(t.isMesh){let r=t.geometry.clone().applyMatrix4(t.matrixWorld);r.rotateY(Math.PI),e.push({g:r,mat:n(t.material.name)})}}),t[r.name]=e}return t.ours=t.banner.map(({g:e,mat:t})=>({g:e,mat:t===n(`banner`)?n(`ours`):t})),t}).catch(e=>{throw _3=null,e})}function t6(e,t,n,r){let i=new k,a={};g3(e.show,t,i);let o=n6(e,i,r),s=a6(e.burn.filter(e=>e.hot));i.add(s.o);let c=(e,n,r,o,s=0,c=0)=>{let l=new k;for(let{g:n,mat:r}of t[e]){let e=new z(n,r);e.castShadow=e.receiveShadow=!0,l.add(e)}return l.position.set(n,s,r),l.rotation.y=c,i.add(l),o&&(a[o]=l),l};for(let t of e.packs)(t.must||t.captive)&&c(t.captive?`cage`:`pile`,t.x,t.z,`pile`+t.n);for(let[t,n]of(e.castles||[]).entries())e.put.filter(e=>e.k===`gateflag`&&Math.abs(e.x-n.x)<9&&Math.abs(e.z-n.z)<9).forEach((e,n)=>{c(`banner`,e.x,e.z,`foe${t}_${n}`),c(`ours`,e.x,e.z,`our${t}_${n}`)});for(let t of e.chests)c(`chest`,t.x,t.z),c(`lid`,t.x,t.z-.34,`lid`+t.n,.56);e.wall!==void 0&&c(`front`,0,e.wall);let l=e.gates||[{x:0,z:e.wall}];l.forEach((e,t)=>{let n=t===l.length-1,r=n?``:t;c(`doorL`,e.x,e.z,`doorL`+r),c(`doorR`,e.x,e.z,`doorR`+r),n&&c(`keg`,e.x,e.z+1.8,`keg`)});let u=dm(e),[d,f]=e.size,p=(()=>{let e=.9,t=Math.ceil((d*2+56)/e),n=Math.ceil((f*2+56)/e),r=-d-28,i=-f-28,a=new Float32Array((t+1)*(n+1)),o=new Map,s=[],c=[],l=[],p=u.map(e=>[e.line[0],e.line.at(-1)].filter(e=>Math.abs(e[0])<d+2&&Math.abs(e[1])<f+2));for(let o=0;o<=n;o++)for(let n=0;n<=t;n++){let s=r+n*e,c=i+o*e,l=-9;u.forEach((e,t)=>{let n=e.half+.35-_p(s,c,e.line);if(n>-1.2)for(let r of p[t]){let t=Math.hypot(r[0]-s,r[1]-c)/9;t<1&&(n-=(1-t)*e.half*1.15)}l=Math.max(l,n)}),a[o*(t+1)+n]=l}let m=(n,l)=>{let u=l*(t+1)+n;return o.has(u)||(o.set(u,s.length/3),s.push(r+n*e,0,i+l*e),c.push(a[u])),o.get(u)};for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=e*(t+1)+n;if(Math.max(a[r],a[r+1],a[r+t+1],a[r+t+2])<=0)continue;let i=m(n,e),o=m(n+1,e),s=m(n,e+1),c=m(n+1,e+1);l.push(i,s,o,o,s,c)}let h=new dn;return h.setAttribute(`position`,new E(s,3)),h.setAttribute(`ed`,new E(c,1)),h.setIndex(l),h.computeVertexNormals(),h})(),m={uT:{value:0},uN:{value:n},uSnow:e3,uGm:_4},h=new sr({color:`#46676b`,roughness:.16,transparent:!0,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});h.defines={USE_UV:``},h.onBeforeCompile=e=>{Object.assign(e.uniforms,m),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float ed; varying float vE; varying vec3 vR;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vE = ed; vR = (modelMatrix*vec4(position, 1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vE; varying vec3 vR; uniform float uGm, uT, uSnow; uniform sampler2D uN; vec3 rip; float dp;`).replace(`#include <map_fragment>`,`
    vec2 wu = vR.xz*.42; rip = texture2D(uN, wu*.55 + vec2(-uT*.05, .01*uT)).xyz + texture2D(uN, wu*1.5 + vec2(-uT*.10, -.02*uT)).xyz - 1.; float ed = vE + rip.x*.10;
    dp = smoothstep(.05, 1.9, ed); vec3 v = normalize(cameraPosition - vR); float fr = pow(1. - max(0., v.y), 2.2);
    vec3 deep = mix(vec3(.060, .078, .050), vec3(.010, .040, .046), dp); vec3 sky = mix(vec3(.30, .40, .48), vec3(.55, .62, .66), smoothstep(-.2, .5, rip.x + rip.y));
    float glint = smoothstep(.50, .78, rip.x*.9 + rip.y*.7); float cl = smoothstep(.40, .62, texture2D(uN, vR.xz*.012 + rip.xy*.02 + uT*.002).x*.6 + texture2D(uN, vR.xz*.031 - uT*.003 + rip.xy*.03).y*.4); diffuseColor.rgb = mix(deep, sky, .06 + fr*.40 + glint*.30 + cl*.26); diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(.33))*vec3(.80, .78, .72), uGm*.72);
    float foam = smoothstep(.30, .06, abs(ed - .16 - rip.y*.14))*smoothstep(-.05, .25, rip.x); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.66, .70, .66), foam*.42);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.66, .76, .84) + rip.x*.12, uSnow*.8*smoothstep(1.4, .3, ed + rip.y*.3)); diffuseColor.a = mix(.35, .96, smoothstep(.0, .9, ed))*smoothstep(-.02, .12, ed);`).replace(`#include <normal_fragment_maps>`,`normal = normalize(normal + vec3(rip.xy*.55, 0.));`)};{let e=new z(p,h);e.position.y=-.16,e.receiveShadow=!0,e.renderOrder=1,i.add(e)}let g=new Set;return{o:i,parts:a,info:{solids:e.solids,fires:e.fires.map(t=>{let n=e.rests.findIndex(e=>e.x===t.x&&e.z===t.z);return n<0?t:{...t,rest:n}})},reset(){g.clear();for(let e in a)e.startsWith(`lid`)&&(a[e].rotation.x=0)},open(e){g.add(a[`lid`+e])},update(e){m.uT.value+=e,o.value=s.t.value=m.uT.value;for(let t of g)t.rotation.x+=(-1.9-t.rotation.x)*Math.min(1,e*6)}}}function n6(e,t,n){let[r,i]=e.size,a=[],o=[],s=[],c={value:0};for(let e=0;e<13;e++){let t=e*2.4+1,n=Math.sqrt((e+.5)/13),r=Math.cos(t),i=Math.sin(t),c=.34-.12*n+.07*Math.sin(e*7),l=.3*n,u=.05+.1*n,d=.021,f=a.length/3;for(let[e,t]of[[0,1],[.6,.75],[1,0]]){let n=r*(l+u*e*e),s=i*(l+u*e*e);for(let l of t?[-1,1]:[0])a.push(n-i*d*t*l,c*e,s+r*d*t*l),o.push(r*.25,.95,i*.25)}s.push(f,f+1,f+2,f+2,f+1,f+3,f+2,f+3,f+4)}let l=new dn;l.setAttribute(`position`,new E(a,3)),l.setAttribute(`normal`,new E(o,3)),l.setIndex(s);let u=new sr({roughness:1,side:2});u.onBeforeCompile=e=>{e.uniforms.uT=c,e.uniforms.uGr=t3,e.uniforms.uFeet=i3,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT; varying float vH; uniform vec3 uFeet[10];`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vH = position.y*3.; vec3 wo = instanceMatrix[3].xyz; float gu = sin(uT*1.3 + wo.x*.35 + wo.z*.22)*.5 + sin(uT*2.9 + wo.x*1.3 - wo.z*.9)*.28; transformed.xz += vec2(.10, .05)*gu*vH*vH;`+a3(`min(1., vH)`)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uGr; varying float vH;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= uGr*mix(.17, .60, clamp(vH, 0., 1.));`).replace(`#include <normal_fragment_begin>`,V.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`))},u.customProgramCacheKey=()=>`meadow`,n(u,!0);let d=new Map,f=new Map,p=(e,t)=>e*4096+t,m=(e,t,n)=>{for(let r=Math.floor(e-n);r<=e+n;r++)for(let i=Math.floor(t-n);i<=t+n;i++)Math.hypot(r+.5-e,i+.5-t)<n+.3&&f.set(p(r,i),1)};for(let t of e.solids)t.r>.5&&!(e.height(t.x,t.z)>.4)&&m(t.x,t.z,t.r);for(let[t,n,r]of e.clear)m(t,n,r*.55);for(let t of e.burn)m(t.x,t.z,t.r*.95);let h=5,g=()=>(h=h*16807%0x7fffffff)/0x7fffffff,_=dm(e),v=new lr,y=new pr,b=new T(0,1,0),x=new T,S=new T,C=new I,w=Math.round(r*i*4*(e.thick||3));for(let t=0;t<w;t++){let t=(g()*2-1)*(r+8),n=(g()*2-1)*(i+8),a=um(t*.13,n*.13)*.6+um(t*.45+3,n*.45)*.4;if(g()>(e.thick?(a-.47)*4.5:.25+a*1.15)||f.has(p(Math.floor(t),Math.floor(n))))continue;let o=9;for(let r of e.roads)o=Math.min(o,_p(t,n,r));if(o<1.35+g()*1.1||_.some(e=>_p(t,n,e.line)<e.half+.5)||e.paddies.some(e=>Math.abs(t-e[0])<e[2]+1&&Math.abs(n-e[1])<e[3]+1&&fm(t,n,e)<.15)||e.castles?.some(e=>Math.hypot((t-e.x)/(e.w/2),(n-e.z+e.d/2)/(e.d/2))<1.08))continue;let s=Math.floor(t/16)+`,`+Math.floor(n/16);d.has(s)||d.set(s,[]);let c=um(t*.06+20,n*.06),l=.85+g()*.5;d.get(s).push([t,e.height(t,n)-.03,n,g()*6,.7+a*.8+g()*.25,C.setRGB((.78+c*.42)*l,(1+c*.06)*l,(.62+c*.1)*l).clone()])}for(let e of d.values()){let n=new de(l,u,e.length);e.forEach(([e,t,r,i,a,o],s)=>{n.setMatrixAt(s,v.compose(x.set(e,t,r),y.setFromAxisAngle(b,i),S.set(a,a*(.8+s%5*.1),a))),n.setColorAt(s,o)}),n.receiveShadow=!0,n.computeBoundingSphere(),t.add(n)}return c}function r6(e){let t=new sn(240,240,176,176).rotateX(-Math.PI/2),n=t.attributes.position;for(let t=0;t<n.count;t++)n.setY(t,e.height(n.getX(t),n.getZ(t)));return t.computeVertexNormals(),t}function i6(e){let t=(e.size[0]+12)*2,n=(e.size[1]+12)*2,r=e=>{let r=document.createElement(`canvas`);r.width=t*e,r.height=n*e;let i=r.getContext(`2d`);return i.fillStyle=`#000`,i.fillRect(0,0,r.width,r.height),{c:r,g:i,lay(a,o,s){let c=document.createElement(`canvas`);c.width=r.width,c.height=r.height;let l=c.getContext(`2d`);l.scale(e,e),l.translate(t/2,n/2),l.lineCap=l.lineJoin=`round`,s(l),i.globalCompositeOperation=o,i.filter=a?`blur(${a}px)`:`none`,i.drawImage(c,0,0),i.filter=`none`},done(){i.globalCompositeOperation=`source-over`,i.strokeStyle=`#000`,i.lineWidth=6,i.strokeRect(0,0,r.width,r.height);let e=new _t(r);return e.flipY=!1,e.generateMipmaps=!1,e.minFilter=er,e}}},i=(e,t,n,r)=>{e.beginPath(),e.arc(t,n,r,0,7),e.fill()},a=(e,t,n,r)=>{e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.lineWidth=n,e.strokeStyle=r,e.stroke()},o=r(4);o.lay(4,`lighter`,t=>{for(let n of e.roads)a(t,n,3.6,`#f00`);t.fillStyle=`#f00`;for(let[n,r,a]of e.clear)i(t,n,r,a)}),o.lay(4,`lighter`,t=>{for(let n of dm(e))a(t,n.line,n.half*2+2.3,`#00f`)}),o.lay(1,`lighter`,t=>{t.fillStyle=`#0f0`;for(let n of e.paddies){let[e,r,i,a]=n;for(let o=-a-1;o<a+1;o+=.25){let a=null;for(let s=-i-1;s<=i+1.01;s+=.25){let c=s<=i+1&&fm(e+s,r+o,n)<0;c&&a===null&&(a=s),!c&&a!==null&&(t.fillRect(e+a,r+o,s-a,.3),a=null)}}}});let s=r(3),c=(e,t)=>{let n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`),i=r.createRadialGradient(32,32,0,32,32,32);return i.addColorStop(0,`rgba(${e},${t})`),i.addColorStop(.55,`rgba(${e},${t})`),i.addColorStop(1,`rgba(${e},0)`),r.fillStyle=i,r.fillRect(0,0,64,64),n},l=c(`255,0,0`,.42),u=c(`0,255,0`,.55);s.lay(0,`lighter`,t=>{t.globalCompositeOperation=`lighter`;let n=(e,n,r,i)=>t.drawImage(e,n-i,r-i,i*2,i*2);for(let t of e.show)/^(pine|oak)/.test(t.k)?(n(l,t.x,t.z,3.4*t.s),n(u,t.x,t.z,1)):/^(rock|bush|stump)/.test(t.k)&&n(u,t.x,t.z,(t.k===`rock2`?2.6:1.1)*t.s)}),s.lay(1.5,`lighter`,t=>{t.fillStyle=`rgb(0,150,0)`;for(let n of e.solids)n.tall&&n.r>.6&&!(e.height(n.x,n.z)>.3)&&i(t,n.x,n.z,n.r+.55);for(let n of e.rests)i(t,n.x,n.z,2)}),s.lay(3,`lighter`,t=>{t.fillStyle=`#00f`;for(let n of e.burn)i(t,n.x,n.z,n.r),i(t,n.x+n.r*.8,n.z+n.r*.5,n.r*.45),i(t,n.x-n.r*.7,n.z+n.r*.7,n.r*.35);for(let n of e.put)/^(rampartB|gatehouseB|turretB)$/.test(n.k)&&i(t,n.x,n.z,2.4)});let d=r(8);return d.lay(1.2,`lighter`,t=>{for(let n of e.roads){let e=[];for(let t=1;t<n.length;t++){let[r,i]=n[t-1],[a,o]=n[t],s=Math.hypot(a-r,o-i),c=Math.max(1,Math.ceil(s/.5));for(let t=0;t<c;t++)e.push([r+(a-r)*t/c,i+(o-i)*t/c])}if(e.length<8)continue;let r=e.map((t,n)=>{let r=0,i=0,a=0;for(let t=-5;t<=5;t++){let o=e[n+t];o&&(r+=o[0],i+=o[1],a++)}return[r/a,i/a]});for(let e of[-.62,.62,.95]){let n=!1;t.lineWidth=e>.9?.1:.19;for(let i=1;i<r.length-1;i++){let a=r[i+1][0]-r[i-1][0],o=r[i+1][1]-r[i-1][1],s=Math.hypot(a,o)||1,c=e+Math.sin(i*.21+e*3)*.1,l=r[i][0]-o/s*c,u=r[i][1]+a/s*c,d=um(l*.21+9,u*.21)*(e>.9?.7:1.25);n&&(t.strokeStyle=`rgba(255,0,0,${Math.min(1,Math.max(0,d-.18))})`,t.lineTo(l,u),t.stroke()),t.beginPath(),t.moveTo(l,u),n=!0}}}}),{t:o.done(),shade:s.done(),ruts:d.done(),ground:r6(e),box:[-t/2,-n/2,1/t,1/n]}}function a6(e,t=34){let n=[],r=[],i={value:0},a=new dn;e.forEach((e,i)=>{for(let a=0;a<t;a++)n.push(e.x+e.r*.2,e.y??1.2,e.z-.3),r.push((a+i*.37%1)/t,(a*.618+i*.31)%1,e.r/5)}),a.setAttribute(`position`,new E(n,3)),a.setAttribute(`q`,new E(r,3));let o=document.createElement(`canvas`);o.width=o.height=64;{let e=o.getContext(`2d`);for(let t=0;t<26;t++){let n=t*2.4,r=Math.sqrt(t/26)*17,i=32+Math.cos(n)*r,a=32+Math.sin(n)*r,o=e.createRadialGradient(i,a,0,i,a,14);o.addColorStop(0,`#ffffff2e`),o.addColorStop(1,`#fff0`),e.fillStyle=o,e.fillRect(0,0,64,64)}}let s=new B({transparent:!0,depthWrite:!1,uniforms:{t:i,map:{value:new _t(o)},uGm:_4},vertexShader:`attribute vec3 q; uniform float H, t, uGm; varying float vA, vU; varying vec2 vR; void main(){ float u = fract(q.x + t*.055), s = q.y*6.283; vU = u; vec3 p = position + vec3(cos(s)*(.5 + u*1.6) + u*u*7., u*15., sin(s)*(.5 + u*1.4) - u*2.5)*vec3(1., .6 + q.z*.5, 1.); vec4 m = viewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*m; float size = (1.5 + u*5.4)*q.z; gl_PointSize = min(420., size*projectionMatrix[1][1]*(H*.5)/-m.z); vA = uGm*smoothstep(0., .10, u)*pow(1. - u, 1.1)*1.0*smoothstep(4.5, 11., -m.z); float r = s + t*(.12 + q.y*.1); vR = vec2(cos(r), sin(r)); }`,fragmentShader:`uniform sampler2D map; varying float vA, vU; varying vec2 vR; void main(){ vec2 p = gl_PointCoord - .5; p = mat2(vR.x, -vR.y, vR.y, vR.x)*p + .5; float a = texture2D(map, p).a*vA; if (a < .004) discard; gl_FragColor = vec4(mix(vec3(.030, .027, .025), vec3(.210, .195, .182), smoothstep(0., .7, vU)), a);
#include <colorspace_fragment>
}`});s.uniforms.H={value:900};let c=new at(a,s);return c.frustumCulled=!1,c.renderOrder=7,c.onBeforeRender=e=>{s.uniforms.H.value=e.domElement.height},c.visible=e.length>0,{o:c,t:i}}var o6=null,s6=(e,t,n)=>o6||=g_(e,`${t}models/litter.glb`).then(e=>{e.scene.updateMatrixWorld(!0);let t={};for(let r of[...e.scene.children]){let e=[];r.traverse(t=>{if(t.isMesh){let r=t.geometry.clone().applyMatrix4(t.matrixWorld);r.rotateY(Math.PI),e.push({g:r,mat:n(t.material.name)})}}),t[r.name]=e}return t}).catch(e=>{throw o6=null,e}),c6=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,l6=(e,t)=>{let n=0;for(let t of Object.values(e))n+=t;let r=t*n;for(let[t,n]of Object.entries(e))if((r-=n)<=0)return t},u6={arrows:6,arrow1:7,spear:5,flag:3,rag:3,shield:4,hat:3,planks:3,stones:4,wheel:1.5,shards:2},d6={bales:4,bale:4,basket:3,bucket:3,logs:4,straw:5,tools:2.5,stones:1.5,shards:1.5},f6={tuft:7,bush2:1.6,fern:2.2},p6=(e,t,n,r,i)=>e.push({k:t,x:n,z:r,a:i()*6.28,s:.85+i()*.35});function m6(e,t){let n=c6([...e].reduce((e,t)=>e*31+t.charCodeAt(0)&0xffffff,7)+1),r=[],i=[],[a,o,s]=[16.2,-10.6,11.2],c=(e,n,r)=>!t.some(t=>Math.hypot(t.x-e,t.z-n)<t.r+r),l=(e,t,n,r)=>e.every(e=>Math.hypot(e.x-t,e.z-n)>r);for(let e=0;e<1500&&r.length<60;e++){let e=(n()*2-1)*a,i=o+n()*(s-o),u=Math.min(a-Math.abs(e),i-o,s-i),d=t.some(t=>t.tall&&Math.hypot(t.x-e,t.z-i)<t.r+1.3);n()>(u<2.4?.8:d?.7:.12)||Math.abs(e)<1.9||!c(e,i,.45)||!l(r,e,i,1.15)||p6(r,l6((u<2.2||d)&&n()<.55?d6:u6,n()),e,i,n)}for(let e=0;e<700&&i.length<54;e++){let e=(n()*2-1)*a,r=o+n()*(s-o);Math.min(a-Math.abs(e),r-o,s-r)>1.5&&!t.some(t=>t.tall&&Math.hypot(t.x-e,t.z-r)<t.r+.7)||!c(e,r,.15)||Math.abs(e)<2.2||(p6(i,l6(f6,n()),e,r,n),i.at(-1).s*=.75)}return{litter:r,plants:i}}function h6(e){let t=c6(4242),n=[],r=(t,n)=>!(e.height?.(t,n)>.25),i=(t,i,a)=>!e.solids.some(e=>Math.abs(e.x-t)<6&&Math.hypot(e.x-t,e.z-i)<e.r+a)&&!e.paddies.some(([e,n,r,a])=>Math.abs(t-e)<r+1.4&&Math.abs(i-n)<a+1.4)&&!(e.waters||[{line:e.water,half:2}]).some(e=>(e.line||e).some(n=>Math.hypot(n[0]-t,n[1]-i)<(e.half||2)+1.6))&&r(t,i)&&n.every(e=>Math.abs(e.x-t)>1||Math.abs(e.z-i)>1),a=(e,r,a,o,s)=>{for(let c=0,l=0;c<r*7&&l<r;c++){let r=t()*6.28,c=a+t()*(o-a),u=e.x+Math.sin(r)*c,d=e.z+Math.cos(r)*c;i(u,d,.4)&&(p6(n,l6(s,t()),u,d,t),l++)}};for(let t of e.packs)a(t,6,1.5,t.r+1.5,u6),a(t,5,2,t.r+2,d6);for(let t of e.burn)a(t,4,t.r*.7,t.r+2.2,{planks:5,shards:3,rag:2,stones:3,bucket:1,wheel:1});for(let[t,n]of e.rests.entries())a(n,t?5:13,2.2,t?4.5:11,d6);for(let r of e.roads)for(let e=1;e<r.length;e++){let[a,o]=r[e-1],[s,c]=r[e];if(t()<.16){let e=t(),r=(t()<.5?-1:1)*(1.5+t()*1.2),l=Math.hypot(s-a,c-o)||1,u=a+(s-a)*e-(c-o)/l*r,d=o+(c-o)*e+(s-a)/l*r;i(u,d,.4)&&p6(n,l6({arrow1:4,stones:5,spear:2,wheel:1,straw:3,shards:1,hat:1},t()),u,d,t)}}return n}var g6=`modulepreload`,_6=function(e,t){return new URL(e,t).href},eb={},tb={},nb=function(e){return e.pathname.endsWith(`.css`)},rb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ib=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=_6(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=nb(i);return rb(eb,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?tb[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:g6,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete tb[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(tb[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ab=(e,t,n=1,r=0,i=1,a=.3,o=0)=>(e.onBeforeCompile=s=>{s.uniforms.tri={value:e.userData.map},s.uniforms.triN={value:e.userData.bump},s.vertexShader=s.vertexShader.replace(`#include <common>`,`#include <common>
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
{ vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition), n0 = normal, q1p = cross(q1, n0), q0p = cross(n0, q0); vec2 s0 = dFdx(vTu), s1 = dFdy(vTu); vec3 tT = q1p*s0.x + q0p*s1.x, tB = q1p*s0.y + q0p*s1.y; float dt = max(dot(tT, tT), dot(tB, tB)); if (dt > 0.) { dt = inversesqrt(dt); normal = normalize(n0 + (tT*(nTx.x - .5) + tB*(nTx.y - .5))*dt*${(2*i).toFixed(2)}); } }`)},e.customProgramCacheKey=()=>`skin`+[t,n,r,i,a,o],e),ob={stone:[`granite`,.42,3.4,`#8b8d8f`,.62,1.2,.26],rock:[`granite`,.6,3.3,`#858078`,.75,1.5,.4],rooftile:[`weather`,.55,4.2,`#565c61`,.72,.9,.55],dkwood:[`timber`,.8,1.05,`#c0b4a4`,0,1.1,.3],timber:[`timber`,.8,1.9,`#d6cdbd`,0,1.3,.35],wood:[`timber`,.8,1.8,`#d0b492`,0,1.1,.3],rafter:[`timber`,.8,1.25,`#c49a80`,0,1,.3],char:[`timber`,1,10.3,`#1d1917`,.85,1.8,.4],danred:[`timber`,.8,10.3,`#7f3022`,.5,1,.16,.22],dangreen:[`timber`,.8,10.3,`#3c6b58`,.5,1,.16,.22],danblue:[`timber`,.8,10.3,`#30507a`,.5,1,.16,.18],ochre:[`timber`,.8,10.3,`#b58a3c`,.5,1,.16,.18],lime:[`limewash`,.45,3.7,`#c2baa8`,.85,1.1,.08],paper:[`limewash`,.9,3.7,`#d3c8ac`,.4,.4,.1],clay:[`limewash`,.55,3.7,`#8a725a`,.9,1.6,.12],soot:[`weather`,.6,4.2,`#4a433c`,.8,1.3,.3],thatch:[`thatch`,.55,2.6,`#d2bb90`,0,1.3,.12],straw:[`thatch`,.8,3.2,`#d8c092`,0,1,.35],iron:[`weather`,1.2,4.2,`#46484d`,.7,.7,.2],rope:[`timber`,1,10.3,`#97815a`,.5,1,.2],cloth:[`limewash`,.5,3.7,`#cbbd9c`,.45,.5,.06],banner:[0,0,0,`#2a4a7c`],ours:[0,0,0,`#2a4a7c`],hole:[0,0,0,`#0c0b0c`],needle:[0,0,0,`#4c6a35`],needled:[0,0,0,`#27391f`],leaf:[0,0,0,`#5c6f38`],leafd:[0,0,0,`#2c3d1c`],grass:[0,0,0,`#7d8a45`]},sb={value:new T(0,-99,0)},cb=(e,t=!1)=>{let n=e.userData.moss||0,r=e.onBeforeCompile,i=e.customProgramCacheKey();return e.onBeforeCompile=(i,a)=>{r.call(e,i,a),i.uniforms.uEye=sb,i.uniforms.uSnow=e3,i.uniforms.uGm=_4,i.vertexShader=i.vertexShader.replace(`void main() {`,`varying vec3 vSee, vTop;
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
if (uSnow > 0.) { float sk = (sN(vSee.xz*1.6)*.6 + sN(vSee.xz*5.1)*.4 - .5)*.7; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.47, .52, .60), smoothstep(${t?`.45, .95`:`.40, .72`}, vTop.y + sk)*smoothstep(0., 1., uSnow*1.5 - .25 + sk)*${t?`.82`:`.95`}); }`)},e.customProgramCacheKey=()=>`sieve`+t+n+i,e};function lb(e,t,n){let r=n.gates||[],i=r.findIndex(e=>e.x===t.gate.x);if(i>=0){e.keg.position.set(t.gate.x,0,t.gate.z+1.8);for(let t of[`doorL`,`doorR`]){let n=r.map((n,i)=>e[t+(i===r.length-1?``:i)]);n.forEach((e,t)=>{e.visible=t>=i}),e[t]=n[i]}for(let t in e){let n=/^(foe|our)(\d)_/.exec(t);n&&(e[t].visible=n[1]===`our`==+n[2]<i)}}if(t.packs)for(let r of n.packs)e[`pile`+r.n]&&(e[`pile`+r.n].visible=t.packs.includes(r.n))}function ub(){let e=new Uint8Array(1048576),t=Array.from({length:4096},(e,t)=>{let n=Math.sin(t*127.1+(t/64|0)*311.7)*43758.5453;return n-Math.floor(n)}),n=e=>e*e*(3-2*e);for(let r=0;r<512;r++)for(let i=0;i<512;i++){let a=i/512*64,o=r/512*64,s=a|0,c=o|0,l=n(a-s),u=n(o-c),d=(e,n)=>t[(c+n)%64*64+(s+e)%64],f=(r*512+i)*4;e[f]=e[f+1]=e[f+2]=255*((d(0,0)*(1-l)+d(1,0)*l)*(1-u)+(d(0,1)*(1-l)+d(1,1)*l)*u),e[f+3]=255}let r=new o(e,512,512);return r.wrapS=r.wrapT=pt,r.magFilter=er,r.minFilter=x,r.generateMipmaps=!0,r.needsUpdate=!0,r}async function db(e,t,n,r=!0){let a=new s,o=async(e,t,r)=>{let i=await a.loadAsync(`${n}tex/${e}.jpg`);return i.wrapS=i.wrapT=pt,i.repeat.set(t,t),i.anisotropy=8,r&&(i.colorSpace=on),i},[l,u,d]=await Promise.all([o(`park_dirt`,16,!0),o(`park_dirt_n`,16),o(`withered_grass`,16,!0)]),f={uAsh:{value:await o(`ash`,16,!0)},uTm:{value:0},uSky:{value:new I},gmap:{value:d},uC:{value:new se},uG:{value:0},uL:{value:0},uM:{value:null},uB:{value:new se},uSnow:e3,uW:{value:0},uGr:t3,uS:{value:null},uEye:sb,uRt:{value:null},uLf:g4.leaf,uNz:{value:ub()}};e.background=new I(`#1b2233`),e.fog=new ae(`#1b2233`,26,52);let p=new z(new sn(80,80).rotateX(-Math.PI/2),new sr({map:l,normalMap:u,roughness:.95,color:`#ffffff`}));{let e=p.material;e.onBeforeCompile=e=>{Object.assign(e.uniforms,f),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
normal = normalize(normal + mat3(viewMatrix)*vec3(gB.x, 0., gB.y));`)}}let m=p.geometry;p.receiveShadow=!0,e.add(p);let h=new c(`#ffe2b8`,2.6);h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:2,far:45}),h.shadow.bias=-5e-4,h.shadow.intensity=.8,h.shadow.normalBias=.03,e.add(h,h.target);let g=new i(`#a9bde0`,`#6a5338`,1.25);e.add(g);let[_,v]=U.yard.size,y=new de(new lt(.09,.12,2.1,7),new sr({color:`#5a3d28`,roughness:.9}),400),b=new lr,x=0,S=(e,t)=>{b.makeRotationY(x),b.setPosition(e,.95+x*7%5*.04,t),y.setMatrixAt(x++,b)};for(let e=-_-.3;e<=_+.3;e+=.34)S(e,-v-.4),Math.abs(e)>99&&S(e,v+.4);for(let e=-v;e<=v;e+=.34)S(-_-.4,e),S(_+.4,e);y.count=x,y.castShadow=y.receiveShadow=!0;let C=e=>{f.uG.value=+!!e,e&&f.uC.value.set(e[0].x,e[0].z,e[1].x,e[1].z)},w=e=>{f.uL.value=+!!e;let t=e?3:1;p.geometry=e?e.ground:m;{let t=e?19:15;Object.assign(h.shadow.camera,{left:-t,right:t,top:t,bottom:-t}),h.shadow.camera.updateProjectionMatrix()}l.repeat.set(16*t,16*t),u.repeat.set(16*t,16*t),e&&(f.uM.value=e.t,f.uS.value=e.shade,f.uRt.value=e.ruts,f.uB.value.set(...e.box))};if(!r)return{sun:h,sky:g,field:C,wide:w,ripple:u,wreck:e=>f.uW.value=e,tick:(e,t)=>{f.uTm.value=e,f.uSky.value.copy(t).lerp(new I().setScalar(t.r*.3+t.g*.6+t.b*.1),.65)},update(){}};e.add(y);let T=[[-1,-1],[1,-1]].map(([t,n])=>{let r=new rn(`#ff9040`,30,13,1.7);return r.position.set(t*(_-1),2,n*(v-1)),e.add(r),r}),E=0;return{sun:h,sky:g,update(e){E+=e,T.forEach((e,t)=>e.intensity=30+Math.sin(E*11+t*2)*4+Math.sin(E*23+t)*3)}}}var fb=e=>document.querySelector(e),pb=new T,mb=class{constructor(){this.nums=[],this.begin(mm.maxArrows)}begin(e){fb(`#arrows`).replaceChildren(...Array.from({length:e},()=>document.createElement(`i`))),this.pips=[...fb(`#arrows`).children],this.old={}}set(e,t,n){this.old[e]!==t&&(this.old[e]=t,n(t))}say(e,t=``){let n=fb(`#msg`);if(n.textContent=e,t){let e=document.createElement(`small`);e.textContent=t,n.append(e)}n.style.opacity=1,clearTimeout(this.tm),this.tm=setTimeout(()=>n.style.opacity=0,2300)}place(e){let t=fb(`#place`);t.textContent=e,t.style.opacity=1,clearTimeout(this.pm),this.pm=setTimeout(()=>t.style.opacity=0,2600)}sky(e){this.set(`sky`,e,()=>fb(`#sky`).textContent=e)}lesson(e){let t=e?e.text+(e.n||``)+!!e.done:``;this.set(`ls`,t,()=>{let t=fb(`#lesson`);t.hidden=!e,e&&(t.classList.toggle(`done`,!!e.done),t.innerHTML=`${e.n?`<b>${e.n}</b>`:``}<span>${e.text}</span>${e.skip?`<small>안내 건너뛰기 <kbd>Enter</kbd></small>`:``}`)})}hurt(e){let t=fb(`#flash`);t.style.transition=`none`,t.style.opacity=e?.25:.75,requestAnimationFrame(()=>{t.style.transition=`opacity .45s`,t.style.opacity=0})}number(e,t){let n=document.createElement(`div`);n.className=`num`+(e.heavy?` h`:``)+(e.crit?` crit`:``)+(e.me?` me`:``),n.textContent=e.dmg,fb(`#hud`).append(n),this.nums.push({d:n,x:e.x,y:2.1+(e.y||0),z:e.z,t:0,j:Math.random()*40-20}),this.cam=t,this.nums.length>40&&this.nums.shift().d.remove()}word(e,t,n){let r=document.createElement(`div`);r.className=`num word`,r.textContent=e,fb(`#hud`).append(r),this.nums.push({d:r,x:t.x,y:2.7,z:t.z,t:0,j:0}),this.cam=n}update(e,t){this.set(`cb`,e.p.chain,e=>{let t=fb(`#combo`);t.classList.toggle(`on`,e>2),e>2&&(t.firstChild.textContent=e,t.classList.remove(`pop`),t.offsetWidth,t.classList.add(`pop`),t.dataset.k=e>=40?3:e>=20?2:1)});let n=e.p;this.set(`hp`,n.hp,t=>{let n=`scaleX(${t/e.maxHp})`;fb(`.hp i`).style.transform=n,fb(`.hp b`).style.transform=n}),this.set(`sp`,Math.round(n.spirit),e=>{fb(`.sp i`).style.transform=`scaleX(${e/100})`,fb(`.sp`).classList.toggle(`full`,e>=100),fb(`#callkey`).classList.toggle(`on`,e>=100)}),this.set(`ar`,n.arrows,e=>this.pips.forEach((t,n)=>t.classList.toggle(`x`,n>=e)));let r=e.allies.find(e=>e.d.skill);this.set(`al`,r?Math.ceil(r.cool):-1,e=>{fb(`#skillkey`).hidden=e<0,r&&(fb(`#skillkey span`).textContent=`${r.d.name} 내려치기${e>0?` ${e}초`:``}`),fb(`#skillkey`).style.opacity=e>0?.5:1});let i=e.alive().filter(e=>!e.d.prop).length+e.queue.length,a=e.task,o=e.camps?.filter(e=>e.must),s=o?.filter(e=>e.taken).length,c=e.stage.mission===`rescue`,l={camps:c?`붙잡힌 의병을 풀어 주세요 · ${s} / ${o?.length}`:`적 진지에서 화약통을 빼앗으세요 · ${s} / ${o?.length}`,plant:c?`의병과 함께 성문을 미세요`:`성문 앞에 화약을 놓으세요`,fuse:`성문에서 물러서세요`,enter:`부서진 성문으로 들어가세요`};this.set(`wv`,e.goal?e.goal+s:a?a.kind+a.left:e.wave+`/`+i,()=>fb(`#wave`).textContent=e.goal?l[e.goal]:a?`${a.line} · ${a.left} 남음`:e.wave>=0&&!e.over?`공세 ${e.wave+1} / ${e.stage.waves.length} · 남은 적 ${i}`:``);let u=e.enemies.find(e=>e.d.boss&&e.state!==`dead`);this.set(`bs`,u?u.hp:-1,e=>{if(fb(`#boss`).hidden=e<0,u){fb(`#boss span`).textContent=u.d.name;let t=`scaleX(${Math.max(0,e/u.maxHp)})`;fb(`#boss i`).style.transform=t,fb(`#boss b`).style.transform=t}}),this.nums=this.nums.filter(e=>(e.t+=t,e.t>.8?(e.d.remove(),!1):(pb.set(e.x,e.y+e.t*1.1,e.z).project(this.cam),e.d.style.transform=`translate(${(pb.x*.5+.5)*innerWidth+e.j}px,${(-pb.y*.5+.5)*innerHeight}px) translate(-50%,-50%) scale(${1+Math.max(0,.15-e.t)*5})`,e.d.style.opacity=Math.min(1,(.8-e.t)*3),!0)))}},hb={wood:new sr({color:`#4a3422`,roughness:.85}),gold:new sr({color:`#c8953a`,roughness:.35,metalness:.8}),stone:new sr({color:`#6c675e`,roughness:.95}),tarp:new sr({color:`#7d6a4a`,roughness:.95,side:2})},gb=null;function _b(e){let t=(t,n,r=0,i=0,a=0)=>{let o=new z(t,n);return o.position.set(r,i,a),o.castShadow=o.receiveShadow=!0,e.add(o),o};t(new lt(.055,.085,4.6,10),hb.wood,0,2.3),t(new ei(.12,12,8),hb.gold,0,4.66);let n=t(new lt(.035,.035,1.5,8),hb.wood,.62,4.35);n.rotation.z=Math.PI/2;for(let e=0;e<4;e++)t(new lt(.05,.06,1.3,7),hb.wood,Math.sin(e*1.571)*.42,.5,Math.cos(e*1.571)*.42).rotation.set(-Math.cos(e*1.571)*.7,0,Math.sin(e*1.571)*.7);for(let e=0;e<7;e++)t(new re(.16+e%3*.05),hb.stone,Math.sin(e*.9)*.38,.09,Math.cos(e*.9)*.38).rotation.set(e,e*2,0);let r={t:{value:0},hit:{value:0}},i=new sr({color:`#ffffff`,roughness:.9,side:2});return i.onBeforeCompile=e=>{e.uniforms.uT=r.t,e.uniforms.uHitB=r.hit,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uT; varying vec2 vB;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vB = uv; float hang = 1. - uv.y; transformed.z += (sin(uT*2.6 + uv.y*5. + uv.x*2.)*.16 + sin(uT*4.3 + uv.x*6.)*.05)*hang; transformed.x += sin(uT*1.7 + uv.y*3.)*.05*hang;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vB; uniform float uHitB;`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec2 q = (vB - vec2(.5, .62))*vec2(1.25, 2.9); float disc = 1. - smoothstep(.40, .43, length(q)); float edge = step(vB.y, .05) + step(.95, vB.y); diffuseColor.rgb = mix(vec3(.42, .035, .025), vec3(.75, .70, .60), disc); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .34, .10), min(1., edge)); diffuseColor.rgb += uHitB*.5;`)},t(new sn(1.25,2.9,10,16),i,.68,2.86),r}function e8(e,t){gb||=new c_(t);for(let[t,n,r,i]of[[-.42,0,-.3,0],[.42,0,-.28,0],[0,0,.42,0],[-.1,.76,-.02,0],[.75,.32,.35,1.4]]){let a=gb.make();a.position.set(t,n,r),a.rotation.z=i,a.rotation.y=t*5,e.add(a)}for(let[t,n,r]of[[-.95,.3,.5],[.15,-.95,.56]]){let i=new z(new ar(r,r*.8,r),hb.wood);i.position.set(t,r*.4,n),i.rotation.y=t,i.castShadow=i.receiveShadow=!0,e.add(i)}let n=new z(new tn(.75,.5,7,1,!0),hb.tarp);return n.position.y=1.62,n.castShadow=!0,e.add(n),null}var t8=class{constructor(e,t){this.o=new k,this.f={flash:0,o:this.o},this.kind=t.kind,this.u=t.kind===`banner`?_b(this.o):e8(this.o,e),this.o.position.set(t.x,0,t.z),this.o.rotation.y=t.kind===`banner`?-.25:t.x,this.y=this.o.rotation.y,e.add(this.o),this.shake=0}jolt(e,t){this.shake=Math.min(1,this.shake+t),this.dir=e}sync(e,t){this.f.flash=Math.max(0,this.f.flash-t*6),this.shake=Math.max(0,this.shake-t*4),this.u&&(this.u.t.value+=t,this.u.hit.value=this.f.flash);let n=this.dir||0,r=Math.sin(performance.now()*.06)*this.shake*.05;if(e.state===`dead`){if(this.kind===`store`)this.o.visible=e.t<e.d.blast.fuse,r=Math.sin(e.t*70)*.03;else{let t=Math.min(1,e.t/.75);r=t*t*1.5,this.o.position.y=-Math.max(0,e.t-2.6)*.4}}this.o.rotation.set(0,0,0),this.o.quaternion.setFromAxisAngle(new T(Math.cos(n),0,-Math.sin(n)),r).multiply(new pr().setFromAxisAngle(new T(0,1,0),this.y))}drop(){this.o.removeFromParent()}},n8=e=>document.querySelector(e),r8=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r},i8={sword:`M5 27 21 8 27 4 25 11 9 29ZM3 23 11 30`,bow:`M9 3C25 8 25 24 9 29M9 3V29M4 16H28`,armor:`M9 5 13 8H19L23 5 28 10 24 14V28H8V14L4 10ZM8 18H24M8 23H24`,hat:`M3 21C8 17 24 17 29 21 24 25 8 25 3 21M10 18C10 8 22 8 22 18M16 10V6`,charm:`M16 3V9M10 9H22L20 18H12ZM13 18V29M16 18V30M19 18V29`},a8=e=>{let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`),n=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return t.setAttribute(`viewBox`,`0 0 32 32`),t.setAttribute(`aria-hidden`,`true`),n.setAttribute(`d`,i8[e.slot===`weapon`?e.hero:e.slot]),t.append(n),t},o8=class{constructor(e,t){this.c=e,this.done=t,this.on=!1,this.fresh=new Set,n8(`#bagclose`).onclick=()=>this.close(),n8(`#forge`).onclick=()=>{e.forge()&&this.draw()}}open(){this.on||(this.on=!0,this.sel=this.best(),n8(`#bag`).hidden=!1,this.draw(),(n8(`#bagbox [aria-pressed=true]`)||n8(`#bagclose`)).focus())}close(){this.on&&(this.on=!1,this.fresh.clear(),n8(`#bag`).hidden=!0,this.done())}best(){let e=this.c.s,t=0,n=-1e9;return e.bag.forEach((r,i)=>{let a=this.fits(r)?og(r)-og(e.worn[r.slot]):-1e6;a>n&&(n=a,t=i)}),t}fits(e){return e.slot!==`weapon`||e.hero===this.c.s.hero}tell(e,t){let n=r8(`div`,`thing`);n.style.setProperty(`--r`,dh[e.r].color),n.append(r8(`b`,``,ng(e)),r8(`small`,``,`${fh[e.slot]} · 가치 ${og(e)}${t?` · 입고 있음`:``}`));for(let t of rg(e))n.append(r8(`span`,``,t));return e.r===3&&n.append(r8(`em`,``,tg(e).says)),n}draw(){let e=this.c.s;this.sel=Math.min(this.sel,e.bag.length-1),n8(`#worn`).replaceChildren(...Object.entries(fh).map(([t,n])=>{let r=e.worn[t];if(r)return this.tell(r,!0);let i=r8(`div`,`thing none`);return i.append(r8(`small`,``,n),r8(`span`,``,`비어 있음`)),i})),n8(`#bagbox`).replaceChildren(...Array.from({length:24},(t,n)=>{let r=e.bag[n],i=r8(`button`);if(!r)return i.disabled=!0,i.setAttribute(`aria-label`,`빈칸`),i;i.style.setProperty(`--r`,dh[r.r].color),i.append(a8(r));let a=og(r)-og(e.worn[r.slot]);return i.setAttribute(`aria-label`,`${ng(r)}, ${rg(r).join(`, `)}`),i.setAttribute(`aria-pressed`,n===this.sel),this.fits(r)?a>0&&i.append(r8(`i`,``,`▲`)):i.classList.add(`no`),this.fresh.has(r)&&i.classList.add(`new`),i.onclick=()=>{this.sel=n,this.draw(),n8(`#bagbox`).children[n].focus()},i.ondblclick=()=>this.put(n),i}));let t=e.bag[this.sel],n=n8(`#detail`);if(!t)n.replaceChildren(r8(`p`,``,e.bag.length?``:`짐이 비어 있습니다. 적과 상자가 물건을 남깁니다`));else{let r=sg(e.worn),i=sg({...e.worn,[t.slot]:t}),a=r8(`ul`);for(let[e,t,n,o,s]of[[`공격`,r.power*100,i.power*100,`%`,1],[`체력`,r.hp,i.hp,``,1],[`받는 피해`,r.take*100,i.take*100,`%`,-1],[`급소 확률`,r.crit*100,i.crit*100,`%`,1],[`빠르기`,r.speed*100,i.speed*100,`%`,1],[`쓰러뜨리면 체력`,r.leech,i.leech,``,1],[`기세`,r.spirit*100,i.spirit*100,`%`,1],[`화살비`,r.call*100,i.call*100,`%`,1]]){let r=Math.round(n-t);r&&a.append(r8(`li`,r*s>0?`up`:`down`,`${e} ${r>0?`+`:``}${r}${o}`))}let o=r8(`button`,`main`,this.fits(t)?`입기`:`이 주인공은 못 씁니다`),s=r8(`button`,`side`,`녹이기 · 쇠 ${dh[t.r].iron}`);o.disabled=!this.fits(t),o.onclick=()=>this.put(this.sel),s.onclick=()=>{this.c.melt(this.sel),this.draw(),(n.querySelector(`.side`)||n8(`#bagclose`)).focus()},n.replaceChildren(this.tell(t),r8(`small`,``,e.worn[t.slot]?`지금 입은 것과 바꾸면`:`입으면`),a.children.length?a:r8(`p`,``,`달라지는 것이 없습니다`),o,s)}n8(`#bagcount`).textContent=`짐 ${e.bag.length} / 24`,n8(`#iron`).textContent=`쇠 ${e.iron} / 30`,n8(`#forge`).disabled=e.iron<30}put(e){this.c.wear(e)&&(this.draw(),(n8(`#bagbox`).children[Math.max(0,this.sel)]||n8(`#bagclose`)).focus())}note(e,t){this.fresh.add(e);let n=r8(`div`,``,t===`iron`?`짐이 가득 차 녹였다: ${ng(e)}`:ng(e));for(n.style.color=dh[e.r].color,t===`better`&&n.append(r8(`small`,``,` 더 좋습니다 · I`)),n8(`#feed`).append(n);n8(`#feed`).children.length>4;)n8(`#feed`).firstChild.remove();setTimeout(()=>n.classList.add(`off`),3600),setTimeout(()=>n.remove(),4200)}},s8=class{constructor(e,t){this.scene=e,this.names=t,this.L=new Map,this.beam=new lt(.03,.075,1,10,1,!0).translate(0,.5,0),this.sack=new ei(.17,10,8).scale(1.15,.72,1).translate(0,.11,0),this.ring=new sn(1.5,1.5).rotateX(-Math.PI/2),this.light=dh.map(e=>new B({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{c:{value:new I(e.color).multiplyScalar(1.5)},t:{value:0}},vertexShader:`varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform vec3 c; uniform float t; void main(){ float a = pow(1. - u.y, 1.6)*(.55 + .12*sin(t*3. + u.y*9.)); gl_FragColor = vec4(c, a*.6); }`})),this.glow=dh.map(e=>new B({transparent:!0,depthWrite:!1,blending:2,uniforms:{c:{value:new I(e.color)}},vertexShader:`varying vec2 u; void main(){ u = uv*2. - 1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform vec3 c; void main(){ float r = length(u); gl_FragColor = vec4(c, .55*pow(max(0., 1. - r), 2.)); }`})),this.cloth=dh.map(e=>new sr({color:new I(`#5c4a36`).lerp(new I(e.color),.28),roughness:.85}))}make(e){let t=e.item.r,n=new k,r=new z(this.sack,this.cloth[t]),i=new z(this.beam,this.light[t]),a=new z(this.ring,this.glow[t]);r.castShadow=!0,i.scale.set(1+t*.35,[1,1.9,3.2,5][t],1+t*.35),a.position.y=.06,a.scale.setScalar(.8+t*.35),n.add(r,i,a),n.userData.b=i;let o=document.createElement(`div`);return o.className=`loot`,o.style.color=dh[t].color,o.textContent=ng(e.item),this.names.box.append(o),this.scene.add(n),{g:n,d:o}}update(e,t,n){let r=new Set(e?.loot);for(let e of this.light)e.uniforms.t.value+=t;for(let[e,t]of this.L)r.has(e)||(t.g.removeFromParent(),t.d.remove(),this.L.delete(e));for(let e of r){let t=this.L.get(e);t||this.L.set(e,t=this.make(e));let r=Math.min(1,e.t/.4);t.g.position.set(e.x,Math.sin(r*Math.PI)*.9,e.z),t.g.userData.b.visible=r>=1,t.g.rotation.y=e.x*9,this.names.put(t.d,e.x,.62,e.z,n)}}},c8=e=>document.querySelector(e),l8={sword:-1.35,bow:1.35},u8=5,d8={sword:[[`slash1`,.3],[`slash2`,.3],[`slash3`,.62],[`ready`,.9],[`spin`,.74],[`ready`,1.5],[`parry`,.42],[`rise`,.56],[`ready`,1.8]],bow:[[`draw`,.72],[`hold`,.5],[`release`,.4],[`draw`,.55],[`release`,.4],[`ready`,1.1],[`leap`,.56],[`ready`,.9],[`draw`,.8],[`hold`,.7],[`release`,.5],[`ready`,1.6]]},f8=class{constructor(e){this.scene=e,this.on=!1}open(e,t){this.close(),this.on=!0,this.go=t,this.f={};for(let e in l8){let t=this.f[e]=new ry(`hero`,1,null,d0(e));t.play(`idle`,{fade:0}),t.mix.update(e===`bow`?1.1:.2),t.at(l8[e],u8,e===`sword`?.22:-.22),this.scene.add(t.o)}c8(`#cards`).replaceChildren(...Object.keys(l8).map(e=>{let t=gm[e],n=document.createElement(`button`),r=(e,t)=>{let r=document.createElement(e);return r.textContent=t,n.append(r),r};n.dataset.k=e,r(`small`,t.title),r(`b`,t.name),r(`span`,t.note);let i=r(`i`,``);for(let[e,n]of Object.entries(t.bars)){let t=document.createElement(`em`),r=document.createElement(`u`);t.textContent=e,r.style.setProperty(`--n`,n),r.setAttribute(`aria-label`,`5 가운데 ${n}`),i.append(t,r)}return n.onclick=()=>this.choose(e),n.onfocus=()=>this.choose(e),n})),c8(`#pick`).hidden=!1,c8(`#pickgo`).onclick=()=>this.done(),this.keys=e=>{e.code===`ArrowLeft`&&this.choose(`sword`,!0),e.code===`ArrowRight`&&this.choose(`bow`,!0)},addEventListener(`keydown`,this.keys),this.sel=null,this.choose(e||`sword`,!0)}choose(e,t){if(this.sel!==e){this.sel&&this.f[this.sel].play(`idle`,{fade:.3}),this.sel=e,this.n=-1,this.t=0;for(let t of c8(`#cards`).children)t.setAttribute(`aria-pressed`,t.dataset.k===e);c8(`#pickgo`).textContent=`${gm[e].name}로 시작`}t&&[...c8(`#cards`).children].find(t=>t.dataset.k===e).focus()}done(){let e=this.sel,t=this.go;this.close(),t(e)}close(){if(this.on){this.on=!1,c8(`#pick`).hidden=!0,removeEventListener(`keydown`,this.keys);for(let e of Object.values(this.f))e.drop()}}update(e,t){let n=Math.min(1,t.aspect/1.5);t.position.set(0,1.9,u8+6.4/n),t.lookAt(0,.42,u8),mv(t);let r=this.f[this.sel],i=d8[this.sel];if((this.t-=e)<=0){this.n=(this.n+1)%i.length;let[e,t]=i[this.n];this.t=t,r.play(e,{fade:e===`ready`?.25:.07,again:!0})}for(let[t,n]of Object.entries(this.f)){let r=t===this.sel,a=l8[t],o=n.o.position.z+((r?5.45:4.75)-n.o.position.z)*Math.min(1,e*6);n.at(a,o,t===`sword`?.22:-.22),r&&i[this.n]?.[0]===`spin`&&(n.o.rotation.y-=Math.PI*2*(1-Math.max(0,this.t/.74-.15)/.85)**1);let s=r&&[`draw`,`hold`,`release`,`leap`].includes(n.name);n.o.position.y=r&&i[this.n]?.[0]===`leap`?Math.sin(Math.min(1,1-this.t/.56)*Math.PI)*.5:0,n.bones.wr.scale.setScalar(s?.001:l0[t]),n.update(e),n.hang(e)}}},p8=new T,m8=(e,t,n)=>{let r=e.charCodeAt(e.length-1)-44032;return e+(r>=0&&r<11172&&r%28?t:n)},h8=(e,t)=>e.state!==`dead`&&(e===t||(e.d.boss||e.d.order||e.d.prop)&&e.state!==`watch`),g8=e=>e.d.prop?e.kind===`banner`?4.9:2.35:(e.d.boss?2.1*(e.d.scale||1)+.18:e.d.order?2.42:2.3)+(e.mounted?.95:0)+(e.perch||0),_8=class{constructor(){this.L=new Map,this.msg=document.querySelector(`#msg`),this.box=document.createElement(`div`),this.box.id=`names`,document.querySelector(`#hud`).append(this.box)}tag(e,t,n){let r=this.L.get(e);if(r)return r;if(r=document.createElement(`div`),r.className=n,t.title){let e=document.createElement(`small`);e.textContent=t.title,r.append(e)}return r.append(t.name),this.box.append(r),this.L.set(e,r),r}put(e,t,n,r,i,a=0){p8.set(t,n,r).project(i);let o=p8.z<1&&Math.abs(p8.x)<1.1&&Math.abs(p8.y)<1.1;e.style.visibility=o?`visible`:`hidden`,o&&(e.style.transform=`translate(${((p8.x*.5+.5)*innerWidth).toFixed(1)}px,${Math.max(a,(-p8.y*.5+.5)*innerHeight).toFixed(1)}px) translate(-50%,-100%)`)}update(e,t,n){let r=new Set,i=+this.msg.style.opacity?212:150;n.updateMatrixWorld();for(let a of e.enemies)h8(a,t)&&(r.add(a),this.put(this.tag(a,a.d,a.d.boss?`lord`:a.d.order||a.d.prop?`cap`:`foe`),a.x,g8(a),a.z,n,a.d.boss?i:0));for(let t of e.allies)r.add(t),this.put(this.tag(t,t.d,`friend`),t.x,2.15,t.z,n);for(let[e,t]of this.L)r.has(e)||(t.remove(),this.L.delete(e))}},ex=[[`jeolla`],[`chungcheong`],[`gyeongsang-west`],[`gyeonggi`,`gangwon`,`hwanghae`,`pyeongan`,`hamgyeong`],[`gyeongsang-east`]],tx={sword:{name:`환도`,max:5,text:e=>`베기 피해 +${e*12}%`},bow:{name:`활`,max:5,text:e=>`활 피해 +${e*14}%, 화살 +${e*2}`},call:{name:`호령`,max:5,text:e=>`호령 피해 +${e*20}%, 기세 +${e*8}%`},body:{name:`체력`,max:5,text:e=>`체력 +${e*15}`}},nx=(e,t)=>e===`sword`||e===`bow`?{...tx[e],name:t[+(e===`bow`)],text:e===`bow`&&t[1]!==`활`?e=>`${t[1]} 피해 +${e*14}%`:tx[e].text}:tx[e],rx={jeolla:`의병 부대와 군량`,chungcheong:`승병`,"gyeongsang-west":`당파와 편곤`,gyeonggi:`화차`,gangwon:`산포수`,hwanghae:`화살비 호령`,pyeongan:`대형 화포`,hamgyeong:`기마대`,"gyeongsang-east":`비격진천뢰`},ix=.3,ax=`last-stand-save`,ox=1,sx=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{},cx=e=>Array.isArray(e)&&e.every(e=>Number.isInteger(e)&&e>=0),lx=e=>e&&typeof e==`object`&&[`taken`,`open`,`lit`,`trail`].every(t=>cx(e[t]))&&[`rest`,`friends`,`kills`,`time`,`spirit`,`hp`].every(t=>Number.isFinite(e[t])&&e[t]>=0),ux=class{constructor(e,t=globalThis.localStorage){this.map=e,this.store=t,this.by=Object.fromEntries(e.castles.map(e=>[e.id,e])),this.reset(),this.load()}region(e){return e.region_id||e.region}castles(e){return this.map.castles.filter(t=>this.region(t)===e)}reset(){this.s={v:ox,freed:[],points:0,skills:{sword:0,bow:0,call:0,body:0},best:{},raid:null,found:[],clock:17,hero:null,bag:[],worn:{},iron:0,way:{},past:{}}}play(e){return!this.s.hero&&(this.s.hero=e,this.save(),!0)}isFree(e){return this.s.freed.includes(e)}regionFree(e){return this.castles(e).every(e=>this.isFree(e.id))}tier(e){return ex.findIndex(t=>t.includes(e))}isOpen(e){if(this.isFree(e))return!0;let t=this.by[e],n=this.region(t),r=this.tier(n);if(!ex.slice(0,r).flat().every(e=>this.regionFree(e)))return!1;if(e===this.map.castles[0].id)return!0;let i=this.castles(n).findIndex(t=>t.id===e);return r===3||i===0||t.links.some(e=>this.isFree(e)&&this.region(this.by[e])===n)}strike(e){let t=this.s.freed.length;if(t<2||t%2||t>=this.map.castles.length)return null;let n=this.s.freed.filter(t=>t!==e);return n[(t/2-1)%n.length]}defend(){return this.s.raid?(this.s.raid=null,this.s.points++,this.save(),1):0}strength(e){return 1+this.s.freed.filter(t=>t!==e).length*ix}win(e,t={}){let n=!this.isFree(e),r=this.region(this.by[e]),i=this.regionFree(r);this.s.clock=h4(this.s.clock);let a=this.s.way[e];a&&(a.land&&(this.s.past[a.land]=[...new Set([...this.s.past[a.land]||[],...a.taken])]),delete this.s.way[e]),n&&(this.s.freed.push(e),this.s.points+=2,this.s.raid=this.strike(e)),t.time&&(!this.s.best[e]||t.time<this.s.best[e])&&(this.s.best[e]=Math.round(t.time));let o=!i&&this.regionFree(r)?r:null;return o&&(this.s.points+=1),this.save(),{first:n,region:o,reward:o?rx[o]:null,points:n?2+ +!!o:0,done:this.s.freed.length===this.map.castles.length}}mark(e,t){this.by[e]&&(this.s.way[e]=t,this.save())}forget(e){this.s.way[e]&&(delete this.s.way[e],this.save())}road(e,t){return{...this.s.way[e]||{},past:this.isFree(e)?[]:this.s.past[t]||[]}}find(e,t){return!t||this.s.found.includes(e)?0:(this.s.found.push(e),this.s.points+=t,this.save(),t)}learn(e){let t=this.s;return!tx[e]||t.points<1||t.skills[e]>=tx[e].max?!1:(t.points--,t.skills[e]++,this.save(),!0)}take(e){let t=this.s;return t.bag.length>=24?(t.iron+=dh[e.r].iron,this.save(),`iron`):(t.bag.push(e),this.save(),og(e)>og(t.worn[e.slot])?`better`:`kept`)}wear(e){let t=this.s,n=t.bag[e];if(!n||n.slot===`weapon`&&n.hero!==t.hero)return!1;let r=t.worn[n.slot];return t.worn[n.slot]=n,r?t.bag[e]=r:t.bag.splice(e,1),this.save(),!0}melt(e){let t=this.s,n=t.bag[e];return n?(t.bag.splice(e,1),t.iron+=dh[n.r].iron,this.save(),dh[n.r].iron):0}forge(){let e=this.s;return e.iron<30?!1:(e.iron-=30,e.points++,this.save(),!0)}cut(e){return!!this.s.raid&&this.s.raid!==e}mods(e){let t=this.s.skills,n=sg(this.s.worn);return{lv:this.s.freed.length+1,crit:n.crit,speed:n.speed,leech:n.leech,fx:n.fx,take:n.take,melee:(1+t.sword*.12)*n.power,bow:(1+t.bow*.14)*n.power,arrows:t.bow*2-(e&&this.cut(e)?6:0),call:(1+t.call*.2)*n.call,spirit:(1+t.call*.08)*n.spirit,hp:t.body*15+n.hp,foe:e?this.strength(e):1}}save(){try{let e=JSON.stringify(this.s);return this.store.setItem(ax,e),this.saved=this.store.getItem(ax)===e}catch{return this.saved=!1}}load(){try{let e=JSON.parse(this.store?.getItem(ax)||`null`);if(!e||e.v!==ox||!Array.isArray(e.freed))return;this.s={...this.s,hero:[`sword`,`bow`].includes(e.hero)?e.hero:null,bag:Array.isArray(e.bag)?e.bag.filter(lg).slice(0,24):[],worn:Object.fromEntries(Object.entries(e.worn&&typeof e.worn==`object`?e.worn:{}).filter(([e,t])=>lg(t)&&t.slot===e)),iron:Math.max(0,e.iron|0),way:Object.fromEntries(Object.entries(sx(e.way)).filter(([e,t])=>this.by[e]&&lx(t))),past:Object.fromEntries(Object.entries(sx(e.past)).filter(([,e])=>cx(e))),points:Math.max(0,e.points|0),best:e.best||{},clock:Number.isFinite(e.clock)?Math.max(17,e.clock):17,found:Array.isArray(e.found)?[...new Set(e.found.filter(e=>typeof e==`string`))]:[],raid:e.freed.includes(e.raid)&&this.by[e.raid]?e.raid:null,freed:[...new Set(e.freed.filter(e=>this.by[e]))],skills:Object.fromEntries(Object.keys(tx).map(t=>[t,Math.min(tx[t].max,Math.max(0,e.skills?.[t]|0))]))}}catch{}}},dx={jeolla:`#c98a4b`,chungcheong:`#d2a94a`,"gyeongsang-west":`#8f9f52`,gyeonggi:`#a983a8`,gangwon:`#5f9a94`,hwanghae:`#c46f5c`,pyeongan:`#6f9163`,hamgyeong:`#6c84b4`,"gyeongsang-east":`#c4705f`},fx=`http://www.w3.org/2000/svg`,px=(e,t={},n)=>{let r=document.createElementNS(fx,e);for(let e in t)r.setAttribute(e,t[e]);return n?.append(r),r},mx=e=>document.querySelector(e),hx=class{constructor(e,t){this.c=e,this.go=t;let n=e.map,r=e=>`${(e[0]??e.x)*100},${-(e[1]??e.y)*100}`,i=e=>`M`+e.map(r).join(`L`)+`Z`,a=n.regions.flatMap(e=>e.polygons).flatMap(e=>Array.isArray(e[0][0])?e[0]:e),o=a.map(e=>e[0]*100),s=a.map(e=>-e[1]*100),c=Math.min(...o)-40,l=Math.min(...s)-25,u=this.svg=px(`svg`,{viewBox:`${c} ${l} ${Math.max(...o)-c+40} ${Math.max(...s)-l+45}`,role:`group`,"aria-label":`팔도 지도`}),d=px(`g`,{class:`land`},u);this.reg={};for(let e of n.outline){let t=e.points||e.polygon||e.coordinates||e;px(`path`,{d:(Array.isArray(t[0]?.[0])?t:[t]).map(i).join(``),class:`isle`},d)}for(let e of n.regions){let t=px(`g`,{class:`region`},d);t.style.setProperty(`--c`,dx[e.id]);for(let n of e.polygons)px(`path`,{d:(Array.isArray(n[0][0])?n:[n]).map(i).join(``)},t);this.reg[e.id]=t}for(let e of n.rivers||[]){let t=e.points||e.line||e.lines||e.coordinates||e.polylines;if(t)for(let e of Array.isArray(t[0][0])?t:[t])px(`path`,{d:`M`+e.map(r).join(`L`),class:`river`},u)}let f=new Set;for(let t of n.castles)for(let n of t.links){let r=[t.id,n].sort().join();if(f.has(r))continue;f.add(r);let i=e.by[n];px(`line`,{x1:t.x*100,y1:-t.y*100,x2:i.x*100,y2:-i.y*100,class:`road`},u)}for(let e of n.regions){let t=e.label,n=px(`text`,{x:(t.x??t[0])*100,y:-(t.y??t[1])*100,class:`rname`},u);n.textContent=e.name}this.mark={};let p=new Set([`doksan`,`haengju`,`yeonan`,`last-fortress`,`geumsan`,`cheongju`,`pyeongyang`]);for(let e of n.castles){let t=px(`g`,{class:`castle`,transform:`translate(${e.x*100} ${-e.y*100}) scale(1.75)`,tabindex:0,role:`button`},u);px(`circle`,{r:11,class:`halo`},t),px(`path`,{d:`M-6 5V-1H-4V-4H-1.5V-1H1.5V-4H4V-1H6V5Z`,class:`fort`},t);let n=px(`g`,{class:`flag`},t);px(`path`,{d:`M0 -4V-15`,class:`pole`},n),px(`path`,{d:`M0 -15L9 -12L0 -9Z`},n);let r=p.has(e.id),i=px(`text`,{x:r?-10:10,y:e.id===`hanseong`?-4:4,"text-anchor":r?`end`:`start`},t);i.textContent=e.name,t.onclick=()=>this.pick(e.id),t.onkeydown=t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),this.pick(e.id))},this.mark[e.id]=t}mx(`#mapbox`).append(u)}home(e){if(mx(`#base`).hidden=!e,e){let e=this.c.regionFree(`jeolla`);mx(`#base`).style.backgroundImage=`linear-gradient(#0d0b0a55, #0d0b0a22 40%, #0d0b0add), url(./tex/base-${e?`free`:`ruin`}.jpg)`,mx(`#bnote`).textContent=e?`전라도를 되찾았다. 마을에 사람들이 돌아온다`:`불탄 마을. 전라도를 되찾으면 사람들이 돌아온다`,this.base(),mx(`#tomap`).focus()}}show(e){mx(`#map`).hidden=!1,this.home(!1),this.draw(e);let t=this.c.by[this.c.s.raid]||this.c.map.castles.find(e=>this.c.isOpen(e.id)&&!this.c.isFree(e.id));this.pick(t?.id||this.c.map.castles[0].id)}draw(e){for(let e of this.c.map.regions){let t=this.c.castles(e.id),n=t.filter(e=>this.c.isFree(e.id)).length;this.reg[e.id].style.setProperty(`--k`,n/t.length)}for(let t of this.c.map.castles){let n=this.mark[t.id],r=this.c.isFree(t.id),i=this.c.isOpen(t.id);n.setAttribute(`class`,`castle ${r?`free`:i?`open`:`shut`}${e===t.id?` fresh`:``}${this.c.s.raid===t.id?` raid`:``}`),n.setAttribute(`aria-label`,`${t.name}, ${this.c.s.raid===t.id?`반격을 받는 중`:r?`되찾음`:i?`갈 수 있음`:`아직 갈 수 없음`}`)}mx(`#count`).textContent=`되찾은 성 ${this.c.s.freed.length} / ${this.c.map.castles.length}`;let t=this.c.by[this.c.s.raid];mx(`#alert`).textContent=t?`${t.name}에 적이 반격해 왔습니다. 두고 다른 성을 치면 화살이 6발 줄어듭니다`:``,this.base()}pick(e){this.sel=e;let t=this.c.by[e],n=this.c.isFree(e),r=this.c.isOpen(e),i=this.c.s.raid===e,a=U[i?e+`-raid`:e],o=this.c.map.regions.find(e=>e.id===this.c.region(t));for(let t in this.mark)this.mark[t].classList.toggle(`sel`,t===e);mx(`#cname`).textContent=t.name,mx(`#cregion`).textContent=`${o.name} · ${i?`반격을 받는 중`:n?`되찾은 성`:r?`적이 차지한 성`:`길이 막혀 있음`}`,mx(`.boss`).hidden=i,mx(`#cboss`).textContent=t.boss_name||t.boss,mx(`#cnote`).textContent=a?.note||``;let s=this.c.s.best[e],c=i?null:this.c.s.way[e],l=c&&!c.in&&U[U[e].before];mx(`#cbest`).textContent=c?c.in?`성문을 열었습니다. ${t.name} 안에서 이어집니다`:`${l&&sm(l.land).rests[c.rest]?.name||``}까지 왔습니다. 그곳에서 이어집니다`:s?`가장 빠른 기록 ${Math.floor(s/60)}분 ${s%60}초`:``,mx(`#creward`).textContent=i?`막아 내면 거점 점수 +1`:`지역 해방 보상: ${rx[o.id]}`;let u=mx(`#go`);u.disabled=!r||!a,u.textContent=r?a?i?`막으러 가기`:this.c.s.way[e]?`이어서 가기`:n?`다시 싸우기`:`출진`:`아직 만드는 중입니다`:`앞의 성을 먼저 되찾으세요`,u.onclick=()=>{mx(`#map`).hidden=!0,this.go(e,i)}}base(){let e=this.c.s,t=gm[e.hero]||gm.sword;mx(`#who`).textContent=`주인공: ${t.name}`,mx(`#tobag`).textContent=`짐 ${e.bag.length}`,mx(`#pts`).textContent=`남은 점수 ${e.points}`,mx(`#tobase`).textContent=e.points?`거점으로 · 쓸 점수 ${e.points}`:`거점으로`,mx(`#skills`).replaceChildren(...Object.keys(tx).map(n=>{let r=nx(n,t.words.skill),i=e.skills[n],a=document.createElement(`button`),o=document.createElement(`span`),s=document.createElement(`small`);return o.textContent=`${r.name} ${i} / ${r.max}`,s.textContent=i?r.text(i):`다음: ${r.text(1)}`,a.append(o,s),a.disabled=!e.points||i>=r.max,a.onclick=()=>{this.c.learn(n)&&this.base()},a}))}},gx=`varying vec2 vUv; void main(){ vUv = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;B.prototype.onBeforeCompile=function(e){if(this.userData.raw||e.fragmentShader.includes(`colorspace_fragment`))return;let t=e.fragmentShader.lastIndexOf(`}`);e.fragmentShader=e.fragmentShader.slice(0,t)+`
gl_FragColor.rgb = pow(max(gl_FragColor.rgb, 0.), vec3(2.2));
}`};var _x=(e,t)=>{let n=new B({uniforms:e,vertexShader:gx,fragmentShader:t,depthTest:!1,depthWrite:!1,toneMapped:!1});return n.userData.raw=!0,n},e5=(e=ni)=>new a(4,4,{type:e,depthBuffer:!1,generateMipmaps:!1}),t5=5,n5=class{constructor(e,t){this.r=e,this.scene=t,this.low=!1,this.w=0,this.t=0,this.on={ao:!0,bloom:!0},this.lamps=null,this.haze=.0011,this.quad=new z(new dn().setAttribute(`position`,new E([-1,-1,0,3,-1,0,-1,3,0],3))),this.quad.frustumCulled=!1,this.stage=new it().add(this.quad),this.eye=new ht,this.shade=e5(ie),this.soft=e5(ie),this.glow=Array.from({length:t5},()=>e5()),this.near=new lr,this.world=new lr;let n=()=>({value:new b});this.mShade=_x({d:{value:null},inv:{value:this.near},px:n(),R:{value:.75},S:{value:1}},`varying vec2 vUv; uniform sampler2D d; uniform mat4 inv; uniform vec2 px; uniform float R, S;
      vec3 at(vec2 u){ vec4 p = inv*vec4(u*2. - 1., texture2D(d, u).r*2. - 1., 1.); return p.xyz/p.w; }
      void main(){ float z = texture2D(d, vUv).r; if (z >= .99999) { gl_FragColor = vec4(1.); return; } vec3 p = at(vUv), a = at(vUv + vec2(px.x*1.5, 0.)) - p, b = p - at(vUv - vec2(px.x*1.5, 0.)), c = at(vUv + vec2(0., px.y*1.5)) - p, e = p - at(vUv - vec2(0., px.y*1.5)); vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(e.z) ? c : e));
      float r = min(S*R/-p.z, .12), sum = 0., t0 = 6.283*fract(52.9829189*fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))); vec2 asp = vec2(px.x/px.y, 1.);
      for (int i = 0; i < 12; i++) { float k = (float(i) + .5)/12., t = t0 + float(i)*2.39996; vec3 v = at(vUv + vec2(cos(t), sin(t))*asp*r*sqrt(k)*k) - p; float l = dot(v, v); sum += max(0., dot(v, n) - .045 + p.z*.0008)/(l + .02)*max(0., 1. - l/(R*R))*sqrt(l + .02); }
      float ao = clamp(1. - sum/12.*2.6, 0., 1.); gl_FragColor = vec4(ao, fract(-p.z*.0078125*255.), floor(-p.z*.0078125*255.)/255., 1.); }`),this.mSoft=_x({m:{value:this.shade.texture},px:n()},`varying vec2 vUv; uniform sampler2D m; uniform vec2 px; float dz(vec4 c){ return (c.b*255. + c.g)*.5; } void main(){ vec4 c = texture2D(m, vUv); float z = dz(c), s = 0., w = 0.; for (int i = -2; i < 3; i++) for (int j = -2; j < 3; j++) { vec4 q = texture2D(m, vUv + vec2(i, j)*px); float k = exp(-abs(dz(q) - z)*3.)*(1. - .12*length(vec2(i, j))); s += q.r*k; w += k; } gl_FragColor = vec4(s/w, c.g, c.b, 1.); }`),this.mBright=_x({m:{value:null},px:n()},`varying vec2 vUv; uniform sampler2D m; uniform vec2 px; vec3 q(vec2 o){ vec3 c = min(texture2D(m, vUv + o*px).rgb, vec3(24.)); float l = max(c.r, max(c.g, c.b)); return c*max(0., l - 1.05)/max(l, .001)/(1. + l*.12); } void main(){ gl_FragColor = vec4((q(vec2(-1, -1)) + q(vec2(1, -1)) + q(vec2(-1, 1)) + q(vec2(1, 1)))*.25, 1.); }`),this.mDown=_x({m:{value:null},px:n()},`varying vec2 vUv; uniform sampler2D m; uniform vec2 px; void main(){ vec3 c = texture2D(m, vUv).rgb*4.; c += texture2D(m, vUv - px).rgb + texture2D(m, vUv + px).rgb + texture2D(m, vUv + vec2(px.x, -px.y)).rgb + texture2D(m, vUv + vec2(-px.x, px.y)).rgb; gl_FragColor = vec4(c/8., 1.); }`),this.mUp=_x({m:{value:null},px:n(),k:{value:1}},`varying vec2 vUv; uniform sampler2D m; uniform vec2 px; uniform float k; void main(){ vec3 c = vec3(0.); c += texture2D(m, vUv + vec2(-2., 0.)*px).rgb + texture2D(m, vUv + vec2(2., 0.)*px).rgb + texture2D(m, vUv + vec2(0., 2.)*px).rgb + texture2D(m, vUv + vec2(0., -2.)*px).rgb; c += 2.*(texture2D(m, vUv + px).rgb + texture2D(m, vUv - px).rgb + texture2D(m, vUv + vec2(px.x, -px.y)).rgb + texture2D(m, vUv + vec2(-px.x, px.y)).rgb); gl_FragColor = vec4(c/12.*k, 1.); }`),this.mUp.blending=5,this.mUp.blendSrc=this.mUp.blendDst=201,this.mOut=_x({m:{value:null},d:{value:null},a:{value:this.soft.texture},g:{value:this.glow[0].texture},px:n(),inv:{value:this.near},wld:{value:this.world},uF:{value:Array.from({length:4},()=>new se)},uFc:{value:new I(`#ff9a50`)},eye:{value:new T},t:{value:0},uA:{value:1},uB:{value:1},uM:{value:0},fogC:{value:new I}},`float h2(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5); } float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
varying vec2 vUv; uniform sampler2D m, d, a, g; uniform vec2 px; uniform mat4 inv, wld; uniform float t, uA, uB, uM; uniform vec3 fogC, uFc, eye; uniform vec4 uF[4];
      void main(){ vec3 c = texture2D(m, vUv).rgb; vec3 s = texture2D(m, vUv + vec2(px.x, 0.)).rgb + texture2D(m, vUv - vec2(px.x, 0.)).rgb + texture2D(m, vUv + vec2(0., px.y)).rgb + texture2D(m, vUv - vec2(0., px.y)).rgb; c = max(c + clamp((c - s*.25)*.45, -.12*c - .01, .20*c + .01), 0.);
      float l = max(c.r, max(c.g, c.b)), ao = mix(1., texture2D(a, vUv).r, uA*(1. - smoothstep(1.2, 3., l))); c *= mix(vec3(ao), vec3(1.), (1. - ao)*vec3(.10, .07, .05));
      if (uM > 0.) { float z = texture2D(d, vUv).r; vec4 q = inv*vec4(vUv*2. - 1., z*2. - 1., 1.); vec3 w = (wld*vec4(q.xyz/q.w, 1.)).xyz; float k = n2(w.xz*.11 + vec2(t*.05, t*.02))*.6 + n2(w.xz*.31 + vec2(-t*.07, t*.05))*.4; c = mix(c, fogC*1.25, z < .99999 ? smoothstep(.42, .88, k)*exp(-max(0., w.y)*1.1)*.17*uM : 0.); }
      if (uF[0].w + uF[1].w + uF[2].w + uF[3].w > 0.) { float z = texture2D(d, vUv).r; vec4 q = inv*vec4(vUv*2. - 1., z*2. - 1., 1.); vec3 w = (wld*vec4(q.xyz/q.w, 1.)).xyz, v = w - eye; float D = length(v), s_ = 0.; v /= D;
        for (int i = 0; i < 4; i++) if (uF[i].w > 0.) { vec3 o = uF[i].xyz - eye; float b = dot(o, v), h = sqrt(max(dot(o, o) - b*b, .16)); if (h < 7.) s_ += uF[i].w*(atan((D - b)/h) + atan(b/h))/h*pow(1. - h/7., 2.); }
        float hz = .65 + .7*n2(vec2(w.x + w.z*.4, w.y*1.4 + w.z*.5)*.55 + vec2(t*.10, -t*.22)); c += uFc*s_*hz; }
      c += texture2D(g, vUv).rgb*.55*uB; gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb += (h2(gl_FragCoord.xy + fract(t)*61.) - .5)*.016; }`),this.mOut.toneMapped=!0}size(){let e=this.r.getDrawingBufferSize(new b),t=this.low?0:this.r.getPixelRatio()>1.6?2:4;if(e.x===this.w&&e.y===this.h&&t===this.k)return;this.w=e.x,this.h=e.y,this.k=t,this.main?.depthTexture.dispose(),this.main?.dispose(),this.main=new a(e.x,e.y,{type:ni,samples:t,depthTexture:new u(e.x,e.y)});let n=Math.ceil(e.x/2),r=Math.ceil(e.y/2);this.shade.setSize(n,r),this.soft.setSize(n,r),this.glow.forEach((e,t)=>e.setSize(Math.max(2,n>>t),Math.max(2,r>>t))),this.mShade.uniforms.px.value.set(1/n,1/r),this.mSoft.uniforms.px.value.set(1/n,1/r),this.mBright.uniforms.px.value.set(1/e.x,1/e.y),this.mOut.uniforms.px.value.set(1/e.x,1/e.y)}run(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.stage,this.eye)}async warm(e){this.size(),this.r.setRenderTarget(this.main);let t=this.r.compileAsync(this.scene,e);this.r.setRenderTarget(null),await t}draw(e,t=0,n=0){let r=this.r,i=this.mOut.uniforms;this.size(),this.t+=t;let a=r.autoClear,o=r.shadowMap.autoUpdate;r.shadowMap.needsUpdate,r.setRenderTarget(this.main),r.render(this.scene,e),r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!1,this.near.copy(e.projectionMatrixInverse),this.world.copy(e.matrixWorld);let s=this.on.ao&&!this.low;if(s&&(this.mShade.uniforms.d.value=this.main.depthTexture,this.mShade.uniforms.S.value=e.projectionMatrix.elements[5]*.5,this.run(this.mShade,this.shade),this.run(this.mSoft,this.soft)),this.on.bloom){let e=this.glow;this.mBright.uniforms.m.value=this.main.texture,this.run(this.mBright,e[0]);for(let t=1;t<t5;t++)this.mDown.uniforms.m.value=e[t-1].texture,this.mDown.uniforms.px.value.set(1/e[t-1].width,1/e[t-1].height),this.run(this.mDown,e[t]);r.autoClear=!1;for(let t=4;t>0;t--)this.mUp.uniforms.m.value=e[t].texture,this.mUp.uniforms.px.value.set(.5/e[t].width,.5/e[t].height),this.mUp.uniforms.k.value=.72,this.run(this.mUp,e[t-1]);r.autoClear=a}i.m.value=this.main.texture,i.d.value=this.main.depthTexture,i.t.value=this.t,i.uA.value=+!!s,i.uB.value=+!!this.on.bloom,i.uM.value=this.low?0:n,i.eye.value.setFromMatrixPosition(e.matrixWorld),i.uF.value.forEach((e,t)=>{let n=this.lamps?.[t];n&&n.intensity&&!this.low?e.set(n.position.x,n.position.y,n.position.z,n.intensity*this.haze):e.set(0,0,0,0)}),this.scene.fog&&i.fogC.value.copy(this.scene.fog.color),this.run(this.mOut,null),r.shadowMap.autoUpdate=o}},J=e=>document.querySelector(e),r5=new URLSearchParams(location.search),i5=J(`#c`),a5=new pp({canvas:i5,antialias:!1,powerPreference:`high-performance`});a5.shadowMap.enabled=!0,a5.shadowMap.type=1,V.tonemapping_pars_fragment=V.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 CustomToneMapping( vec3 color ) { vec3 c = ACESFilmicToneMapping(color); float l = dot(c, vec3(.299, .587, .114)); c = mix(vec3(l), c, .94); c += mix(vec3(-.010, .002, .020), vec3(.022, .009, -.020), smoothstep(.05, .75, l)); c = clamp(c, 0., 1.); return mix(c, c*c*(3. - 2.*c), .36); }`),a5.toneMapping=5,a5.toneMappingExposure=1.42;var o5=new it,s5=new n5(a5,o5),c5=new _n(35,1,.5,90),l5=new p2,Y=new mb,u5=new e4,d5=new i4(u5),f5=u5.calm,p5=1,m5=!1;l5.loud(u5.volume/10);function h5(){if(a5.setPixelRatio(p5),a5.setSize(innerWidth,innerHeight,!1),c5.aspect=innerWidth/innerHeight,c5.updateProjectionMatrix(),X)for(let e of[X.glow,X.mist])e.m.uniforms.H.value=innerHeight*p5}var X,Z,g5,_5=new Map,e7=new Map,t7=new Map,n7=!1,r7=1,i7=new T(0,.6,3),a7=new T,o7=new st,s7=new pn(new T(0,1,0),-.9),c7=new pn(new T(0,1,0),0),l7={x:0,z:0,body:a7},u7=new T,d7=new f_,f7=new h_(e=>uS(e),e=>Z.bar(e)),p7=new b(0,-.2),m7=new Set,h7={r:!1},g7={roll:!1,call:!1,skill:!1,guard:!1,trick:!1};addEventListener(`keydown`,e=>{if(h9?.on)(e.code===`Escape`||e.code===`KeyI`)&&(e.preventDefault(),h9.close());else{if(e.code===`KeyI`&&!e.repeat&&!hS?.on)return g9();if(e.code===`Escape`&&!e.repeat&&(m5||n7))return e.preventDefault(),eS(!m5);!m5&&n7&&(e.code===`Enter`&&Z&&!e.repeat&&d5.skip(Z),(e.code===`Tab`||e.code===`Space`)&&e.preventDefault(),e.repeat||(m7.add(e.code),e.code===`Tab`&&f7.toggle(),e.code===`Space`&&(g7.roll=!0),e.code===`KeyF`&&(g7.guard=!0),e.code===`KeyQ`&&(g7.call=!0),(e.code===`Digit1`||e.code===`KeyE`)&&(g7.skill=!0)))}}),addEventListener(`keyup`,e=>m7.delete(e.code)),addEventListener(`blur`,()=>{m7.clear(),d7.reset(),h7.r=!1,n7&&!rC&&!Z.over&&!h9?.on&&eS(!0)}),i5.addEventListener(`pointerdown`,e=>{p7.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),e.button===0&&n7&&!m5&&!rC&&(_7(),d7.press(Z,l7),d7.to&&l9.click(d7.to)),e.button===2&&(h7.r=!0,g7.trick=!0,d7.held||d7.stop()),e.button===1&&(e.preventDefault(),g7.guard=!0)}),addEventListener(`pointerup`,e=>{e.button===0&&d7.release(),e.button===2&&(h7.r=!1)}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`pointermove`,e=>p7.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2));function _7(){o7.setFromCamera(p7,c5),o7.ray.intersectPlane(s7,a7),o7.ray.intersectPlane(c7,u7)&&(l7.x=u7.x,l7.z=u7.z)}function e9(e){_7();let t=d7.update(Z,l7,e,m7.has(`ShiftLeft`)||m7.has(`ShiftRight`)),n={...i_(),...t},r=Math.atan2(a7.x-Z.p.x,a7.z-Z.p.z);t.slash||(n.aim=r),n.bow=h7.r||!!t.bow,n.roll=g7.roll,n.call=g7.call,n.skill=g7.skill,n.guard=g7.guard,n.trick=g7.trick,h7.r&&!d7.held&&(n.mx=n.mz=0),n.roll&&(n.mx=Math.sin(r),n.mz=Math.cos(r),d7.held||d7.stop());for(let e in g7)g7[e]=!1;return n}var t9=[],n9=[];function r9(e){if(!n9.length)return;let t=Z.p;n9.sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z));for(let t of n9.splice(0,e))Z.enemies.includes(t)&&_5.set(t.id,t.d.prop?new t8(o5,t):new oy(o5,t))}function i9(e){if(e.type===`swing`&&!e.now){t9.push({t:Math.max(0,e.atk.hit-.075),go:()=>{let t=Z.p;t.state===`slash`&&t.atk===e.atk&&i9({...e,x:t.x,z:t.z,dir:t.dir,now:!0})}});return}l5.play(e);let t=f5?.25:1;switch(e.type){case`spawn`:n9.push(e.e);break;case`swing`:if(e.atk.clip===`kick`){X.kick(e);break}if(e.atk.through){X.streak(e,e.atk.step+1.6);break}e.atk.clip===`slash3`&&X.cleave(e),e.atk.slam||X.swing({...e,k:1.02}),e.atk.spin&&X.dust(e.x,e.z,14,1.4),e.atk.heavy&&X.dust(e.x,e.z,5,.9);break;case`eswing`:if(e.atk.clip===`thrust`&&!e.atk.spin){X.jab({...e,y:e.e.d.boss?1.08:.9},e.atk.range);break}X.swing({...e,foe:!0,n:e.atk.clip===`slash2`?1:e.atk.clip===`slash3`?2:0,y:e.e.d.boss?1.25:1,atk:e.atk.clip===`thrust`?{range:e.atk.range,arc:.16}:e.atk}),(e.atk.wave||e.atk.spin)&&(X.shake=.35*t,X.dust(e.x,e.z,16,1.8));break;case`hit`:X.hit(e);{let t=_5.get(e.e.id);t&&(t.f.flash=e.heavy?1:.75,t.jolt(e.dir,e.heavy?1:.55))}X.shake=Math.max(X.shake,(e.heavy?.17:.05)*t),Y.number(e,c5);break;case`kill`:X.kill(e),e.last&&!Z.land&&(r7=.28);break;case`drop`:setTimeout(()=>X.dust(e.x,e.z,8,1.1),540);break;case`block`:X.block(e);break;case`gale`:X.gale(e),X.shake=Math.max(X.shake,(e.full?.16:.06)*t);break;case`blow`:X.blow(e);break;case`mend`:Y.word(`체력 +${e.n}`,e,c5);for(let t=0;t<14;t++)X.glow.add(e.x+Math.random()-.5,Math.random()*1.2,e.z+Math.random()-.5,0,1.8,0,new I(.5,2.2,.8),.8,.7,.16,.03);break;case`tossed`:X.pot(e);break;case`burst`:X.burst(e),f5&&(X.shake=.08);break;case`broken`:X.splinter(e),Y.word(`방패가 부서졌다`,e,c5);break;case`order`:X.order(e),Y.word(`돌격 명령`,e,c5);break;case`lost`:Y.word(`적의 기세가 꺾였다`,e,c5),X.dust(e.x,e.z,14,1.6);break;case`rage`:X.rage(e),f5&&(X.shake=.1),Y.say(`${e.e.d.name}의 기세가 바뀌었다`,e.text);break;case`word`:Y.word(e.text,e,c5);break;case`parry`:X.parry(e),f5&&(X.shake=.05);break;case`brink`:X.brink(e),J(`#slowveil`).style.opacity=f5?.4:1;break;case`leap`:X.dust(e.x,e.z,10,1.2);break;case`crash`:X.crash(e);break;case`scuff`:X.dust(e.x,e.z,1,.7);break;case`boom`:X.boom(e),f5&&(X.shake=.12);break;case`roll`:X.dust(e.x,e.z,9,1);break;case`full`:X.glow.add(e.x+Math.sin(Z.p.dir)*.8,1.45,e.z+Math.cos(Z.p.dir)*.8,0,0,0,new I(2,2.4,3),.7,.18,.25,.8);break;case`aim`:{let t=e.e.d.shoot,n=X.aimLine(e.e.x,e.e.z,e.e.dir,t.range,t.aim,t.fan);e7.set(e.e.id,n);break}case`aswing`:e.atk.clip===`thrust`?X.jab({...e,y:.95},e.atk.range,`#e6f0d0`):X.swing(e);break;case`skill`:X.dust(e.x,e.z,8,1);break;case`slam`:X.slam(e),f5&&(X.shake=.06);break;case`warn`:if(e.e.d.boss){let t=e.atk;if(t.fan)for(let n of t.fan)n&&X.sector(e.e.x,e.e.z,e.e.dir+n,11,.09,t.windup);e7.set(e.e.id,X.sector(e.e.x,e.e.z,e.e.dir,t.wave?11:t.rush?t.lunge+t.range:t.range+t.lunge*.8,t.wave?.09:t.rush?.2:Math.min(t.arc,3.2),t.windup))}else _5.get(e.e.id)&&X.glow.add(e.e.x,1.9,e.e.z,0,.4,0,e.atk.firm?new I(3.4,2.4,.5):new I(3,.9,.3),.9,e.atk.firm?.5:.3,e.atk.firm?.8:.5,.1),e.atk.clip===`sweep`&&e7.set(e.e.id,X.sector(e.e.x,e.e.z,e.e.dir,e.atk.range,e.atk.arc,e.atk.windup));break;case`shot`:X.shot(e),X.shake=Math.max(X.shake,.08*t);break;case`ouch`:if(e.burn){X.flame(e.x,.6,e.z),Y.number({...e,me:!0},c5);break}X.sparks(e.x,1.2,e.z,e.dir,8),X.shake=.3*t,Y.hurt(f5),Y.number({...e,me:!0},c5);break;case`call`:J(`#dark`).style.opacity=f5?.2:.5;break;case`rain`:J(`#dark`).style.opacity=0,X.rain(e);break;case`volley`:X.volley(e);break;case`stick`:X.stick(e.x,e.z,.06,e.dir,1);break;case`crack`:X.crack(e);break;case`wave`:Y.say(e.boss?(e=>`${e.title} ${m8(e.name,`이`,`가`)} 나타났다`)(Z.enemies.find(e=>e.d.boss)?.d||{title:``,name:`적장`}):Z.task?Z.task.say:[`첫 번째`,`두 번째`,`세 번째`,`네 번째`][e.n-1]+` 공세`,e.boss?Z.enemies.find(e=>e.d.boss)?.d.hint||`큰 기술 뒤의 빈틈을 노리세요`:Z.task?.sub||``);break;case`taken`:$.parts[`pile`+e.n].visible=!1,X.taken(e),e.captive?Y.say(`의병이 합류했다`,e.left?`갇힌 의병이 ${e.left}곳 더 있습니다`:`끝까지 함께 싸웁니다`):e.left&&Y.say(`화약통을 빼앗았다`,`진지가 한 곳 더 남았습니다`);break;case`ambush`:Y.say(`매복이다`),X.shake=.12*t;break;case`chest`:{$.kit.open(e.n),X.taken(e);let t=Q.find(`${Z.stage.land}-${e.n}`,e.point);Y.say(t?`숨은 상자를 찾았다`:`상자를 열었다`,t?`거점 점수 +${t}`:`체력과 화살, 기세가 찼습니다`);break}case`rest`:{let t=$.fires.find(t=>t.rest===e.n);t&&(t.off=!1),Y.say(e.name,e.first?`모닥불을 피웠다. 체력과 화살이 찼습니다`:`여기서 다시 시작합니다`);break}case`razed`:X.splinter(e),X.taken(e),X.shake=Math.max(X.shake,.22*t);break;case`unhorsed`:Y.word(`떨어뜨렸다`,e.e,c5);break;case`taskdone`:Y.say(e.text,`적의 기세가 꺾였습니다`),X.shake=.2*t;break;case`fusing`:X.sector(e.x,e.z,0,e.r,3.2,e.t);break;case`salvo`:X.salvo(e);break;case`volleyed`:X.volleyed(e),X.shake=Math.max(X.shake,.18*t);break;case`loot`:e.item.r>1&&(X.taken(e),X.shake=Math.max(X.shake,.08*t));break;case`got`:h9.note(e.item,Q.take(e.item)),J(`#newbag`).textContent=h9.fresh.size;break;case`risen`:X.slam({x:e.x,z:e.z,r:4}),Y.word(`다시 일어섰다`,e,c5);break;case`travel`:Y.place(e.name),X.dust(e.x,e.z,10,1.2);break;case`area`:d5.hold||Y.place(e.name);break;case`joined`:u9.push(new ay(o5,e.a)),e.met&&Y.say(`${e.a.d.name}이 합류했다`,`여럿이 몰려들면 내려치기를 부탁하세요`);break;case`stop`:Y.say(...e.text);break;case`ready`:e7.set(e.e.id,X.lane(e.e.x,e.e.z,e.e.dir,e.len,e.w,e.t));break;case`charge`:X.dust(e.x,e.z,14,1.8);break;case`hoof`:X.hoof(e);break;case`thrown`:X.thrown(e),f5&&(X.shake=.1),e.e.d.boss&&Y.say(`말에서 떨어졌다`,`지금 몰아치세요`);break;case`mount`:Y.say(`말을 불렀다`);break;case`more`:X.dust(e.x,e.z,16,1.6);break;case`goal`:U[oC].mission===`rescue`?Y.say(`성문을 밀어 열어라`,`의병과 함께 빛나는 원 안에 서세요`):Y.say(`성문 앞에 화약을 놓아라`,`빛나는 원 안에 잠시 서 있으면 됩니다`);break;case`help`:Y.say(`적이 몰려온다`,Z.P.words.wall);break;case`fuse`:X.sector(e.x,e.z+.4,0,e.r,3.2,e.t),Y.say(`물러서라`);break;case`gate`:for(let e of[`doorL`,`doorR`,`keg`])$.parts[e].visible=!1;X.blast(e),f5&&(X.shake=.15),e.ram||$.fires.push({x:e.x-1.5,z:e.z-.6,y:.25},{x:e.x+1.4,z:e.z-.9,y:.3}),r7=.4,m9={x:e.x,z:e.z+5,t:2.1},setTimeout(()=>Z.goal===`enter`&&Y.say(`성문이 부서졌다`,`안으로 들어가세요`),1500);break;case`next`:c9(!0),J(`#dark`).style.opacity=1,p9={hp:Z.p.hp,spirit:Z.p.spirit,kills:Z.p.kills,time:Z.time+Z.before,friends:Z.allies.filter(e=>e.kind===`militia`).map(e=>e.kind)},oC=e.to,setTimeout(a9,450);break;case`win`:$.free?.(),oS(),Y.say(d9===`last-fortress`||U[oC].raid?`성을 지켜 냈다`:`성을 되찾았다`,Q.saved?`여기까지 저장했습니다`:`저장하지 못했습니다. 창을 닫으면 진행이 사라집니다`),setTimeout(cS,3e3);break;case`lose`:Y.say(`쓰러졌다`),setTimeout(fS,2200)}}async function a9(){hS?.close();let e=oC;try{await $.dress?.(e)}catch{return iS(`싸움터를 불러오지 못했다`,`연결을 확인하고 다시 눌러 주세요`,``,`다시 불러오기`,a9,!0)}if(e!==oC)return;U[e].land&&a5.compileAsync&&(J(`#dark`).style.opacity=1,i7.set(U[e].startX||0,.6,U[e].start),c5.position.set(i7.x,14,i7.z+15.5),c5.lookAt(i7),await s5.warm(c5),s5.draw(c5)),U[e].next&&$.load(U[e].next).catch(()=>{}),U[e].before||(p9=null),d7.reset(),t9=[],n9=[],X.clear(),m9=null;for(let e of _5.values())e.drop();_5.clear(),n0(oC);for(let e of t7.values())e.removeFromParent();t7.clear(),e7.clear();let t=U[e].land&&U[d9]?.before===e?Q.road(d9,U[e].land):null;(Z=new o_(oC,+(r5.get(`seed`)||Date.now()%1e6),_9(),p9,t)).back&&o9(),(_S||=new e2(o5)).settle(Z),d5.begin(Z,oC===`last-fortress`&&!Q.isFree(oC)&&!rC),Y.begin(Z.maxArrows),J(`#holdkey`).textContent=Z.P.words.hold,J(`#two`).textContent=`${Z.P.words.two}: ${Z.P.words.twoNote}`,f7.begin(Z,t?.trail),J(`#hud`).classList.toggle(`land`,!!Z.land),J(`#tabkey`).hidden=!Z.land,J(`#map`).hidden=J(`#result`).hidden=!0,i7.set(Z.p.x,.6,Z.p.z),u9.forEach(e=>e.drop()),u9=Z.allies.map(e=>new ay(o5,e)),g5&&g5.drop(),g5=new iy(o5,Z.P.id,cg(Q.s.worn)),n7=!0,r7=1,J(`#menu`).hidden=!0,J(`#hud`).hidden=!1,J(`#dark`).style.opacity=0,l5.start(),window.GAME.sim=Z,Z.back?Y.say(Z.rest.name,`여기서 이어서 갑니다`):Z.land?Y.say(`${U[U[e].next].name}을 되찾으러 간다`,U[e].tip):U[e].before&&Y.say(`${U[e].name} 안마당`,`남은 적과 적장을 쓰러뜨리세요`)}function o9(){for(let e of Z.camps)e.taken&&$.parts[`pile`+e.n]&&($.parts[`pile`+e.n].visible=!1);for(let e of Z.chests)e.open&&$.kit.open(e.n);for(let e of $.fires)e.rest!==void 0&&Z.rests[e.rest].lit&&(e.off=!1)}var s9=new Set([`rest`,`taken`,`clear`,`chest`,`joined`]);function c9(e){U[d9]?.before===oC&&Z.land&&Q.mark(d9,{...Z.note(),trail:[...f7.trail],...e?{in:!0,hp:Z.p.hp}:{}})}var l9,u9=[],d9=`last-fortress`,Q,f9,p9=null,m9=null,h9=null;function g9(){!h9||h9.on||m5&&n7||!n7&&J(`#map`).hidden||(m5=n7,d7.reset(),m7.clear(),h7.r=!1,h9.open())}var _9=()=>({...u5.mods(Q.mods(Q.by[d9]?d9:null)),hero:Q.s.hero||`sword`});function eS(e){if(!(e&&(m5||!n7&&J(`#menu`).hidden))){m5=e,J(`#pause`).hidden=!e,J(`#pt`).textContent=n7?`멈춤`:`설정`,J(`#pgo`).textContent=n7?`계속하기`:`닫기`,J(`#pmore`).hidden=!n7,J(`#pmap`).hidden=!Q?.s.freed.length,l5.hush(e&&n7),e?(tS(),J(`#pgo`).focus()):n7||J(`#opt`).focus(),m7.clear(),h7.r=!1,d7.reset();for(let e in g7)g7[e]=!1}}function tS(){let e=(e,t,n)=>J(e).replaceChildren(...Object.entries(t).map(([t,r])=>{let i=document.createElement(`button`);return i.textContent=r.name,i.setAttribute(`aria-pressed`,u5[n]===t),i.onclick=()=>{u5.set(n,t),n===`quality`&&nS(),tS(),[...J(e).children].find(e=>e.getAttribute(`aria-pressed`)===`true`).focus()},i}));e(`#level`,m2,`level`),e(`#quality`,h2,`quality`),J(`#lnote`).textContent=m2[u5.level].note+(n7?`. 다음 싸움부터 바뀝니다`:``),J(`#vol`).value=u5.volume,J(`#calm`).checked=f5}function nS(e=u5.quality===`low`){let t=h2[e?`low`:`high`];p5=Math.min(devicePixelRatio,t.ratio),X.few=e,s5.low=e,$.lamps&&($.lamps[0].castShadow=!e);let n=$.sun.shadow;n.mapSize.x!==t.shadow&&(n.mapSize.set(t.shadow,t.shadow),n.map?.dispose(),n.map=null),a5.shadowMap.autoUpdate=!e,h5()}function rS(){n7=!1,J(`#hud`).hidden=!0,J(`#result`).hidden=!0,r7=1}function iS(e,t,n,r,i,a){n7=!1,J(`#hud`).hidden=!0,J(`#rt`).textContent=e,J(`#rs`).textContent=t,J(`#rp`).textContent=n,J(`#rgo`).textContent=r,J(`#rgo`).onclick=i,J(`#rmap`).hidden=!a,J(`#result`).hidden=!1,J(`#rgo`).focus()}var aS=null;function oS(){let e=Q.s.clock;aS=U[oC].raid?{n:Q.defend()}:Q.win(d9,{time:Z.time+Z.before}),U[oC].raid&&!aS.n&&Q.save(),aS.clock=Q.s.clock,Q.s.clock=e}var sS={"last-fortress":[`geumsan`,`산성 밖으로 나가기`],cheongju:[`chungju`,`충주로 걸어가기`]};function cS(){if(Z.over!==`win`||!aS)return;if(Q.s.clock=aS.clock,U[oC].raid){let e=aS.n;return iS(`반격을 막아 냈다`,`쓰러뜨린 적 ${Z.p.kills}명`,e?`거점 점수 +${e}`:``,`지도로`,()=>{rS(),f9.show()})}let e=Q.by[d9],t=aS,n=t.region&&Q.map.regions.find(e=>e.id===t.region);iS(t.done?`조선을 되찾았다`:d9===`last-fortress`?`${e.name}을 지켜 냈다`:`${e.name}을 되찾았다`,`쓰러뜨린 적 ${Z.p.kills}명 · ${Math.floor((Z.time+Z.before)/60)}분 ${Math.floor((Z.time+Z.before)%60)}초`,[t.points?`거점 점수 +${t.points}`:``,n?`${n.name} 해방: ${t.reward}`:``].filter(Boolean).join(` · `),...sS[d9]&&t.first?[sS[d9][1],()=>{d9=sS[d9][0],oC=U[d9].before,p9=null,a9()},!0]:[`지도로`,()=>{rS(),f9.show(t.first?d9:null)}])}var lS=!1;function uS(e){if(lS||!n7||m5)return;let t=Z.bar(e);if(t)return Y.say(`갈 수 없다`,t);lS=!0;let n=Z;f7.size(!1),d7.reset(),J(`#dark`).style.opacity=1,setTimeout(()=>{if(lS=!1,J(`#dark`).style.opacity=0,Z!==n||!n7)return;let t=Z.travel(e);if(t)return Y.say(`갈 수 없다`,t);g5.drop(),g5=new iy(o5,Z.P.id,cg(Q.s.worn)),u9.forEach(e=>e.drop()),u9=Z.allies.map(e=>new ay(o5,e)),i7.set(Z.p.x,.6,Z.p.z)},260)}function dS(){J(`#result`).hidden=!0,J(`#hud`).hidden=!1,d7.reset(),Z.revive(),n9=[];for(let e of _5.values())e.drop();_5.clear();for(let e of Z.enemies)_5.set(e.id,new oy(o5,e));g5.drop(),g5=new iy(o5,Z.P.id,cg(Q.s.worn)),i7.set(Z.p.x,.6,Z.p.z),n7=!0,r7=1}function fS(){if(Z.over===`lose`){if(Z.land)return iS(`쓰러졌다`,`쓰러뜨린 적 ${Z.p.kills}명 · 빼앗은 진지와 연 상자는 그대로입니다`,``,`${Z.rest.name}에서 일어나기`,dS,!0);iS(`쓰러졌다`,`쓰러뜨린 적 ${Z.p.kills}명 · ${Z.goal?`성 밖`:`${Z.wave+1}번째 공세`}`,`구르기 직후 베면 돌진 베기가 나갑니다`,`다시 싸우기`,a9,!0)}}var pS=r5.has(`hour`)||r5.has(`season`)?(r5.get(`season`)||0)*24*2+24+ +(r5.get(`hour`)||10):null,mS=0,hS=null;async function gS(e){rS(),J(`#menu`).hidden=J(`#map`).hidden=!0,J(`#dark`).style.opacity=1;try{await $.dress?.(`last-fortress`)}catch{}for(let e of _5.values())e.drop();_5.clear(),n9=[];for(let e of t7.values())e.removeFromParent();t7.clear(),e7.clear(),X.clear(),u9.forEach(e=>e.drop()),u9=[],g5?.drop(),g5=null,_S?.drop(),Z=null,J(`#dark`).style.opacity=0,(hS||=new f8(o5)).open(Q.s.hero,t=>{Q.play(t),e()})}var _S=null,eC=null,tC=1/120,nC=0,rC=null;function iC(e){let t=e;if(r7+=(1-r7)*Math.min(1,t*1.6),e*=r7<.97?r7:1,m5){s5.draw(c5);return}if(hS?.on){hS.update(t,c5),i7.set(0,.6,4),sb.value.set(0,1,6);for(let e of $.fires||[])!e.small&&!e.off&&Math.random()<t*26&&X.flame(e.x,e.y??1.3,e.z);X.update(t);let e=$.sun.userData.from||[-9,17,5];$.sun.position.set(e[0],e[1],4+e[2]),$.sun.target.position.set(0,0,4),$.update(t,i7,innerHeight*p5),s5.draw(c5,t,.35+.65*_4.value);return}if(n7){let n=rC?{...i_(),...rC(Z)}:e9(t);for(nC=Math.min(nC+e,.1);nC>=tC;){if(Z.step(tC,n),nC-=tC,n=rC?{...i_(),...rC(Z)}:{...n,slash:!1,roll:!1,call:!1,skill:!1,guard:!1,trick:!1},!(Z.freeze>0)){for(let e of t9)e.t-=tC;let e=t9.filter(e=>e.t<=0);if(e.length){t9=t9.filter(e=>e.t>0);for(let t of e)t.go()}}let e=Z.events.splice(0);d5.update(Z,e,tC);for(let t of e)i9(t);e.some(e=>s9.has(e.type))&&c9()}Y.lesson(d5.show)}if(n7&&!Z.over&&(Q.s.clock+=t*a4,(mS+=t)>30&&(mS=0,Q.save())),$.time?.(pS??Q?.s.clock??17),Y.sky(m4(pS??Q?.s.clock??17)),Z){r9(2),mv(c5);let n=Z.freeze>0?e*.06:e;g5.sync(Z.p,n),Z.allies.forEach((e,t)=>u9[t]?.sync(e,n));let r=new Set;for(let e of Z.enemies){r.add(e.id),_5.get(e.id)?.sync(e,Z.slow>0?n*.22:n);let t=e7.get(e.id);if(t){if(e.state===`aim`||e.state===`attack`||e.state===`ready`)t.position.x=e.x,t.position.z=e.z,t.rotation.y=e.dir;else{let n=X.live.find(e=>e.o===t);n&&(n.stop=!0),e7.delete(e.id)}}}for(let[e,t]of _5)r.has(e)||(t.drop(),_5.delete(e));let i=new Set;for(let e of Z.arrows){i.add(e.id);let t=t7.get(e.id);t||(t=new z(X.arrowGeo,X.arrowMat),o5.add(t),t7.set(e.id,t));let n=1.25+e.rise*Math.min(1,e.gone/e.far);t.position.set(e.x,n,e.z),t.rotation.set(-Math.atan2(e.rise,e.far),e.dir,0,`YXZ`);let r=e.pierce?new I(1.6,2,2.8):new I(.9,.85,.7);for(let t=0;t<(e.pierce?3:1);t++)X.glow.add(e.x-Math.sin(e.dir)*t*.14,n,e.z-Math.cos(e.dir)*t*.14,0,0,0,r,e.pierce?.5:.25,.16,e.pierce?.16:.08,.02)}for(let[e,t]of t7)i.has(e)||(t.removeFromParent(),t7.delete(e));g5.alert=Z.enemies.some(e=>e.state!==`dead`&&e.state!==`watch`&&!e.perch&&Math.hypot(e.x-Z.p.x,e.z-Z.p.z)<9),g5.foot&&X.dust(Z.p.x-Math.sin(Z.p.dir)*.2,Z.p.z-Math.cos(Z.p.dir)*.2,2,.6),sC.update(Z,X,e);for(let t of Z.zones)t.kind===`fire`&&X.burning(t,e);for(let t of Z.enemies)t.fired>0&&t.state!==`dead`&&Math.random()<e*9&&X.glow.add(t.x+Math.random()*.5-.25,.4+Math.random()*1.3,t.z+Math.random()*.5-.25,0,1.4,0,new I(3,1.5,.3),.9,.5,.12,.02);if(Z.slow>0||(J(`#slowveil`).style.opacity=0),Z.p.state===`roll`&&(Z.p.brink===Z.p.rolls||Math.random()<.3)&&X.ghost(Z.p.x,Z.p.z),Y.update(Z,t),n7&&l5.music(Z.enemies.some(e=>e.d.boss&&e.state!==`dead`)?1:Z.enemies.some(e=>e.state!==`dead`&&(!Z.land||e.state!==`watch`))?.4:0),f7.update(Z,t),Z.goal){if($.parts.keg.visible=Z.set_>0&&!Z.gateOpen&&Z.stage.mission!==`rescue`,Z.goal===`plant`&&Z.stage.mission===`rescue`){let e=Math.min(1,Z.set_/ah.set);for(let t of[`doorL`,`doorR`])$.parts[t].position.z=Z.stage.gate.z+(e?Math.sin(performance.now()*.05)*.05*e:0)}Z.goal===`fuse`&&X.fizz(Z.stage.gate.x,1.45,Z.stage.door+.2)}l9.update(Z,t,ah.near,ah.set);{let n=n7&&!rC&&!m5?d7.foe||d7.over(Z,l7):null;l9.point(n,t),cC.update(Z,e,n),eC=n,i5.style.cursor=n?`crosshair`:`default`}if(m9&&(m9.t-=t)>0){let e=Math.min(1,t*6);i7.x+=(m9.x-i7.x)*e,i7.z+=(m9.z-i7.z)*e}sb.value.set(Z.p.x,1,Z.p.z);let a=Z.land?Z.stage.size[0]-8:10,o=Z.p,s=n7&&!rC?.16:0;m9?.t>0||(i7.x+=(_g(o.x+(a7.x-o.x)*s,-a,a)-i7.x)*Math.min(1,t*5),i7.z+=(o.z-(Z.goal&&Math.abs(o.x-Z.stage.gate.x)<14&&o.z>Z.stage.door-1?_g((Z.stage.door+14.3-o.z)*.45,0,3):0)+(a7.z-o.z)*s-i7.z)*Math.min(1,t*5))}for(let e of $.fires||[])!e.small&&!e.off&&Math.abs(e.z-i7.z)<24&&Math.abs(e.x-i7.x)<22&&Math.random()<t*26&&X.flame(e.x,e.y??1.3,e.z);X.mark(n7?Z?.p:null,_4.value,t),X.update(Z?.freeze>0?e*.25:e);let n=X.shake,r=performance.now()*.05,i=Z?.land?1.16:1;c5.position.set(i7.x+Math.sin(r*1.3)*n,12.2*i+Math.sin(r*1.7)*n,i7.z+13.4*i+Math.sin(r)*n*.5),c5.lookAt(i7.x+Math.sin(r*1.3)*n*.7,.8,i7.z-1.5),Z&&lC.update(Z,eC,c5),uC.update(n7?Z:null,e,c5);let a=$.sun.userData.from||[-9,17,5];if($.sun.position.set(i7.x+a[0],a[1],i7.z+a[2]),$.sun.target.position.set(i7.x,0,i7.z),$.update(t,i7,innerHeight*p5),_S&&Z&&_S.update(t,Z),$.tread&&Z){s5.lamps=$.lamps;let e=[...Z.enemies.filter(e=>e.state!==`dead`),...Z.allies||[]].filter(e=>Math.hypot(e.x-Z.p.x,e.z-Z.p.z)<13).slice(0,9);$.tread([Z.p,...e].map(e=>({x:e.x,z:e.z,r:.75})))}s5.draw(c5,t,.35+.65*_4.value)}var aC=()=>{try{return!!(e=>e?.hero||e?.freed?.length)(JSON.parse(localStorage.getItem(`last-stand-save`)))}catch{return!1}},$;window.GAME={ready:!1,frame:iC,begin:a9,go:e=>(oC=e,p9=null,a9()),setBot:e=>rC=e,fps:0,renderer:a5,scene:o5,cam:c5,pic:s5,Figure:ry,EnemyView:oy,loadHorse:a1,lookOf:c0,stand:n0,sound:l5,world:()=>$,guide:()=>l9,folk:()=>_S,draw:e=>s5.draw(e,0,.35+.65*_4.value)};var oC=r5.get(`stage`)||`last-fortress`;oC!==`yard`&&(d9=oC.replace(/-(out|raid)$/,``)),await($=await(oC===`yard`?db:async function(e,t,n){let r=await db(e,t,n,!1),{GLTFLoader:i}=await ib(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-BamHTMQ3.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1]),import.meta.url),a=new s,o=new i().setMeshoptDecoder(__),c={},l={};await Promise.all([`granite`,`timber`,`limewash`,`weather`,`thatch`].flatMap(e=>[e,e+`_p`]).map(async e=>{let t=c[e]=await a.loadAsync(`${n}tex/${e}.jpg`);t.wrapS=t.wrapT=pt,e.endsWith(`_p`)||(t.colorSpace=on),t.anisotropy=8}));{let n=document.createElement(`canvas`);n.width=256,n.height=128;let r=n.getContext(`2d`),i=r.createLinearGradient(0,0,0,128);for(let[e,t]of[[0,`#8d99a8`],[.3,`#a9b0b6`],[.47,`#d8d2c6`],[.52,`#6b6256`],[1,`#2a2520`]])i.addColorStop(e,t);r.fillStyle=i,r.fillRect(0,0,256,128),r.filter=`blur(6px)`;for(let e=0;e<46;e++){let t=e*2.4;r.fillStyle=e%3?`rgba(60,64,72,.30)`:`rgba(255,248,232,.55)`,r.beginPath(),r.ellipse(e*61.8%256,8+e*17.3%48,16+9*Math.sin(t),4+2*Math.cos(t),0,0,7),r.fill()}r.fillStyle=`rgba(255,240,210,1)`,r.beginPath(),r.arc(64,34,7,0,7),r.fill();let a=new _t(n);a.mapping=303,a.colorSpace=on;let o=new ga(t);e.environment=o.fromEquirectangular(a).texture,o.dispose(),a.dispose()}let u=[],d={},f=e=>{if(d[e])return d[e];let[t,n,r,i,...a]=ob[e]||ob.wood,o=d[e]=new sr({color:i,roughness:e===`iron`?.5:.88,metalness:e===`iron`?.6:0,side:[`banner`,`ours`,`cloth`,`needle`,`leaf`,`grass`].includes(e)?2:0});return t&&(o.userData.map=c[t],o.userData.bump=c[t+`_p`],ab(o,n,r,...a)),o.userData.moss={stone:.8,rock:1,rooftile:.7,thatch:.55}[e]||0,[`banner`,`ours`,`hole`].includes(e)||cb(o),e===`banner`&&u.push(o),e===`ours`&&o.color.set(`#2a4a7c`),o},p=new k,m=new sr({color:`#d6c6a4`,roughness:.88});m.userData.map=c.timber,m.userData.bump=c.timber_p,ab(m,.8,1.8),e.add(p);let h=[0,1,2,3].map(()=>{let t=new rn(`#ff9d55`,26,11,1.9);return e.add(t),t}),g=new rn(`#dfe4ff`,0,8.5,1.5);e.add(g);{let e=h[0],t=e.shadow;e.castShadow=!0,t.mapSize.set(1024,1024),t.camera.near=1.1,t.autoUpdate=!1,t.camera.far=11,t.bias=-.004,t.normalBias=.04,t.radius=3}let _=new n3(e,r.sun,r.sky),v=0,y=null,b=17,x=()=>f3(o,n,cb,_),S=t=>{let i=U[t].scene||U[t].land;return U[t].land?l[i]||=Promise.all([e6(o,n,f),x(),s6(o,n,f)]).then(([t,n,a])=>{let o=t6(sm(i),{...t,...n},r.ripple,cb);return g3(h6(sm(i)),a,o.o),o.o.visible=!1,o.land=sm(i),o.mask=i6(o.land),e.add(o.o),o}).catch(e=>{throw delete l[i],e}):l[i]||=Promise.all([g_(o,`${n}models/${i}.glb`),fetch(`${n}models/${i}.json`).then(e=>e.json()),x(),s6(o,n,f)]).then(([t,n,r,a])=>{let o=t.scene,s={};o.rotation.y=Math.PI,o.position.z=-12,o.visible=!1,o.traverse(e=>{/^(door|pile|keg)/.test(e.name)&&(s[e.name]||=e),e.isMesh&&(e.material=f(e.material.name),e.castShadow=e.receiveShadow=!0)}),o.visible=!0;let c=new k;c.visible=!1,c.add(o),g3(n.nature||[],r,c);{let e=m6(i,n.solids);g3(e.plants,r,c),g3(e.litter,a,c)}let l=n6({size:[17,12],thick:i===`fortress`?1.6:3.4,roads:i===`in-mountain`?[]:[[[0,-14],[0,14]]],waters:[],paddies:[],clear:[],burn:[],solids:n.solids,height:()=>0},c,cb);e.add(c);for(let e in U)U[e].scene===i&&(U[e].solids=n.solids);return{o:c,info:n,parts:s,update:e=>{l.value+=e}}}).catch(e=>{throw delete l[i],e})},C=(e,t)=>U[e].raid?.45:e===`last-fortress`?.6:e===`chungju-out`?.55+.45*Math.min(1,Math.max(0,(30-t)/30)):e===`jeolla`?.5+.5*Math.min(1,Math.max(0,(56-t)/26)):1,w=null,T={...r,fires:[],lamps:h,load:S,tread(e){i3.value.forEach((t,n)=>e[n]?t.set(e[n].x,e[n].z,e[n].r):t.set(0,0,0))},free:()=>{w=null,_.want=0,u.forEach(e=>e.color.set(`#2a4a7c`))},async dress(e){let t=U[e],n=await S(e);y&&(y.o.visible=!1),y=n,n.o.visible=!0;let i=T.parts={...n.parts};for(let e in i)i[e].visible=e!==`keg`;t.land&&lb(i,t,n.land),u.forEach(n=>n.color.set(e===`last-fortress`||t.raid?`#2a4a7c`:`#6e1c14`)),w=e,_.snap=!0,r.wreck(C(e,0)),r.field(n.info.ground),r.wide(n.mask),n.reset?.(),T.kit=n,T.fires=n.info.fires.map(e=>e.rest===void 0?{...e}:{...e,off:e.rest!==(t.rest||0)}),h.forEach((e,t)=>{let n=[...T.fires].sort((e,t)=>e.z-t.z)[t];e.position.set(n.x,(n.y??1.3)+.6,n.z)}),p.clear();for(let[e,n]of t.cover||[])for(let[t,r,i,a,o]of[[-.36,.34,0,.68,.1],[.36,.34,.06,.68,-.15],[0,1,.02,.64,.3]]){let s=new z(new ar(a,a,a),m);s.position.set(e+t,r,n+i),s.rotation.y=o,s.castShadow=s.receiveShadow=!0,p.add(s)}},time(e){b=e},update(t,n,i=800){v+=t,r3.value=v,T.kit?.update?.(t),w&&(_.want=C(w,n?.z??60)),_.set(b,n||{x:0,z:0},t,i),g.position.set(sb.value.x+.5,3.4,sb.value.z+1.5),g.intensity=13*Math.min(1,Math.max(0,(2.35-r.sun.intensity)/.9));let a=_.fire,o=n?T.fires.filter(e=>!e.off).sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z)):T.fires;if(o[0]&&n){let e=h.findIndex(e=>e.position.x===o[0].x&&e.position.z===o[0].z);if(e>0){let t=h[0],n=h[e],r=t.position.clone(),i=t.userData.k;t.position.copy(n.position),t.userData.k=n.userData.k,n.position.copy(r),n.userData.k=i}}h[0].shadow.needsUpdate=T.odd=!T.odd,r.tick(v,(T.air||=new I).copy(e.fog.color).lerp(r.sky.color,.35)),h.forEach((e,n)=>{let r=o[n];r?(e.position.x===r.x&&e.position.z===r.z||o.slice(0,4).some(t=>t.x===e.position.x&&t.z===e.position.z)||h.some(e=>e.position.x===r.x&&e.position.z===r.z)||(e.position.set(r.x,(r.y??1.3)+.6,r.z),e.userData.k=0),e.userData.k=Math.min(1,(e.userData.k??1)+t*2),e.intensity=(a+Math.sin(v*11+n*2)*4+Math.sin(v*23+n)*3)*e.userData.k):e.intensity=0})}};return T})(o5,a5,`./`)).dress?.(oC),X=new f2(o5),l9=new s_(o5);var sC=new c_(o5),cC=new u_(o5),lC=new _8,uC=new s8(o5,lC);h5(),addEventListener(`resize`,h5),await async function(e,t=``){let n=new cr().setMeshoptDecoder(__);await Promise.all(e.map(async e=>{let[r,i]=await Promise.all([g_(n,`${t}models/${e}.glb`),fetch(`${t}models/${e}.json`).then(e=>e.json())]);r.scene.traverse(e=>{if(e.isMesh){e.castShadow=!0,e.receiveShadow=!0,e.frustumCulled=!1,e.material.envMapIntensity=.6;for(let t of[e.material.map,e.material.normalMap,e.material.roughnessMap])t&&(t.anisotropy=8);e.material.normalScale?.setScalar(1.15),e.material.color.setScalar(1.22)}}),sv[e]={tone:i.tone,blade:ey(r.scene),scene:r.scene,clips:Object.fromEntries(r.animations.map(e=>[e.name,e])),info:i}}))}([`hero`,`yari`,`sam`,`gun`,`monk`,`militia`,`hunter`,`woman`,`boss`],`./`),async function(e){let t=await g_(new cr().setMeshoptDecoder(__),`${e}models/gear.glb`);t.scene.updateMatrixWorld(!0);for(let e of t.scene.children){let t=[];e.traverse(e=>{if(!e.isMesh)return;let n=e.geometry.clone().applyMatrix4(e.matrixWorld),r=e.material.name.replace(/^g_/,``).replace(/\.\d+$/,``),[i,a,o]=c1[r]||c1.wood,s=l1.indexOf(r),c=n.attributes.position.count,l=new Float32Array(c*3),u=new Float32Array(c*4),d=new I(typeof i==`string`?i:`#ffffff`);for(let e=0;e<c;e++)l.set([d.r,d.g,d.b],e*3),u.set([typeof i==`number`?i:0,a,o,s],e*4);let f=new dn;f.setAttribute(`position`,new ft(Float32Array.from({length:c*3},(e,t)=>n.attributes.position.getComponent(t/3|0,t%3)),3)),f.setAttribute(`normal`,new ft(Float32Array.from({length:c*3},(e,t)=>n.attributes.normal.getComponent(t/3|0,t%3)),3)),f.setAttribute(`color`,new ft(l,3)),f.setAttribute(`kind`,new ft(u,4)),f.setIndex(n.index),t.push(f)}),t.length&&(u1[e.name]=L(t))}}(`./`),await a1(`./`),window.GAME.fx=X;var dC=[`hero`,`yari`,`sam`,`gun`,`monk`,`militia`,`hunter`,`woman`,`boss`].map((e,t)=>{let n=new ry(e,1,null,c0(e,t+3));return n.play(n.info.idle?`idle`:`rest`),n.mix.update(.1),n.at(t-2.5,3,0),o5.add(n.o),n});{X.pot({x0:0,z0:0,x:1,z:1,r:2,fly:1}),X.splinter({x:0,z:0,dir:0}),X.gale({x:0,z:0,dir:0,len:3,s:9,w:1,full:!0}),X.ring(0,.1,0,2,1,`#ffffff`),X.cracks(0,0,0,1,!0),X.cracks(1,0,0,1,!1);for(let e of[`shield`,`bomb`,`captain`]){let t=new ry(e===`captain`?`sam`:`yari`,1,null,c0(e,7));t.play(`idle`),t.mix.update(.1),t.at(dC.length-4,1,0),o5.add(t.o),dC.push(t)}dC.push(new s1(o5,1.16));let e={x:0,z:0,dir:0,y:1,r:3,n:0,e:{x:0,z:0,d:{},id:0},atk:{range:2,arc:1,clip:`slash1`,step:1}};for(let t of[()=>X.swing(e),()=>X.jab(e,3),()=>X.streak(e,3),()=>X.sector(0,0,0,3,1,1),()=>X.lane(0,0,0,5,1,1),()=>X.aimLine(0,0,0,9,1),()=>X.kill(e),()=>X.parry(e),()=>X.stick(0,0,.1,0,1)])t()}var fC=new g0(o5);c5.position.set(0,12,16),c5.lookAt(0,.8,3),await s5.warm(c5),s5.draw(c5);for(let e of dC)e.o.removeFromParent();fC.o.removeFromParent(),X.clear(),X.shake=0,nS(),J(`#calm`).onchange=e=>{f5=e.target.checked,u5.set(`calm`,f5)},J(`#vol`).oninput=e=>{u5.set(`volume`,+e.target.value),l5.loud(u5.volume/10)},J(`#pgo`).onclick=()=>eS(!1),J(`#opt`).onclick=()=>eS(!0),J(`#pagain`).onclick=()=>{eS(!1),U[oC].land&&Q.forget(d9),a9()},J(`#pmap`).onclick=()=>{eS(!1),rS(),f9.show()},J(`#start`).disabled=!1,J(`#start`).textContent=aC()?`이어서 하기`:`싸우러 가기`,Q=new ux(await fetch(`./data/map.json`).then(e=>e.json())),J(`#tobase`).onclick=()=>f9.home(!0),J(`#tomap`).onclick=()=>{f9.home(!1),f9.draw()},f9=new hx(Q,(e,t)=>{d9=e;let n=!t&&Q.s.way[e];oC=t?e+`-raid`:n?.in?e:U[e].before||e,p9=n?.in?{hp:n.hp,spirit:n.spirit,kills:n.kills,time:n.time,friends:Array(Math.min(3,n.friends)).fill(`militia`)}:null,a9()}),J(`#rmap`).onclick=()=>{rS(),f9.show()},J(`#wipe`).onclick=()=>{confirm(`저장된 진행을 모두 지우고 인물부터 새로 고를까요?`)&&(Q.reset(),Q.save(),pC())},J(`#start`).onclick=()=>{l5.start(),J(`#menu`).hidden=!0;let e=()=>Q.s.freed.length?f9.show():a9();Q.s.hero?e():gS(e)};var pC=()=>gS(()=>{d9=oC=`last-fortress`,p9=null,a9()});h9=new o8(Q,function(){if(m5=!1,J(`#newbag`).textContent=``,f9.base(),!n7)return J(`#tobag`).focus();let{hero:e,foe:t,attackers:n,...r}=_9();Z.fit(r),Y.begin(Z.maxArrows),g5.drop(),g5=new iy(o5,Z.P.id,cg(Q.s.worn))}),J(`#tobag`).onclick=g9,Object.assign(window.GAME,{bag:h9,openBag:g9,choose:gS,picking:()=>hS,camp:Q,mapv:f9,opts:u5,teach:d5,pause:eS}),window.GAME.ready=!0,document.title=`ready 마지막 고을`,setTimeout(()=>document.title=`마지막 고을`,4e3);var mC=performance.now(),hC=16,gC=0,_C=!1;r5.has(`manual`)||a5.setAnimationLoop(e=>{let t=Math.min(.05,(e-mC)/1e3);hC+=(e-mC-hC)*.04,mC=e,window.GAME.fps=1e3/hC,(gC+=t)>2&&(gC=0,u5.quality===`auto`&&hC>21&&!m5&&(p5>1?(p5=Math.max(1,p5*.85),h5()):X.few||nS(!0))),a5.shadowMap.autoUpdate||(a5.shadowMap.needsUpdate=_C=!_C),iC(t)});