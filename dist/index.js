"use strict";var t=function(a,r){return function(){try{return r||a((r={exports:{}}).exports,r),r.exports}catch(e){throw (r=0, e)}};};var c=t(function(J,_){
var j=require('@stdlib/math-base-assert-is-nan/dist');function h(a,r,e,d,n,s,q,u){var i,p,y,l,v;if(a<=0){n[s]=0,q[u]=0;return}if(i=d,e===0){if(j(r[i])){n[s]=0,q[u]=0;return}n[s]=r[i]*a,q[u]=a;return}for(v=0;v<a&&(l=r[i],j(l)!==!1);v++)i+=e;if(v===a){n[s]=0,q[u]=0;return}for(y=1,p=l,i+=e,v+=1;v<a;v++)j(r[i])===!1&&(p+=r[i],y+=1),i+=e;n[s]=p,q[u]=y}_.exports=h
});var k=t(function(K,b){
var o=require('@stdlib/strided-base-stride2offset/dist'),w=c();function z(a,r,e,d,n){w(a,r,e,o(a,e),d,0,n,0)}b.exports=z
});var O=t(function(L,E){
var A=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),x=k(),B=c();A(x,"ndarray",B);E.exports=x
});var D=require("path").join,F=require('@stdlib/utils-try-require/dist'),G=require('@stdlib/assert-is-error/dist'),H=O(),R,g=F(D(__dirname,"./native.js"));G(g)?R=H:R=g;module.exports=R;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
