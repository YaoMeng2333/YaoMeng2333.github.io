((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={wA:function wA(d,e,f){this.a=d
this.b=e
this.$ti=f},
bRB(){return new A.vX(null)},
vX:function vX(d){this.a=d},
mA:function mA(d,e,f){var _=this
_.a=d
_.b=e
_.d=f
_.e=1},
Vq:function Vq(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.c=_.a=_.z=null},
b5D:function b5D(d,e,f){this.a=d
this.b=e
this.c=f},
b5M:function b5M(d){this.a=d},
b5O:function b5O(d){this.a=d},
b5P:function b5P(d){this.a=d},
b5G:function b5G(d,e){this.a=d
this.b=e},
b5N:function b5N(d,e){this.a=d
this.b=e},
b5H:function b5H(d){this.a=d},
b5I:function b5I(d){this.a=d},
b5F:function b5F(d){this.a=d},
b5J:function b5J(){},
b5K:function b5K(){},
b5L:function b5L(d,e){this.a=d
this.b=e},
b5E:function b5E(d,e){this.a=d
this.b=e},
afj:function afj(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
b2b:function b2b(){}},D,E
J=c[1]
B=c[0]
C=c[2]
F=c[8]
A=a.updateHolder(c[4],A)
D=c[11]
E=c[7]
A.wA.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.wA&&this.a===e.a&&this.b===e.b},
gA(d){return B.brF(C.f.gA(this.a),C.f.gA(this.b),0)},
a5(d,e){var x=this.$ti,w=x.c
return new A.wA(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.wA(w.a(this.a-e.a),w.a(this.b-e.b),x)},
am(d,e){var x=this.$ti,w=x.c
return new A.wA(w.a(this.a*e),w.a(this.b*e),x)}}
A.vX.prototype={
ae(){return new A.Vq(D.aTk,D.aTl)}}
A.mA.prototype={}
A.Vq.prototype={
aD(){this.aP()
this.IF()},
IF(){var x=0,w=B.M(y.v),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$IF=B.H(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:h=null
u=4
x=7
return B.B(B.EZ(null),$async$IF)
case 7:h=e
u=2
x=6
break
case 4:u=3
g=t.pop()
h=C.qj
x=6
break
case 3:x=2
break
case 6:q=J.CV(h,120).e2(0)
p=B.b([],y.g)
for(o=y.n,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
p.push(new A.mA(q[n],new A.wA(Math.sin(l)*Math.cos(n*2.399963),Math.cos(l),o),C.j))}k=B.b([],y.z)
for(n=0;n<q.length;n=j)for(j=n+1,i=j;i<q.length;++i){o=q[n].r
o=o.hm(o)
m=q[i].r
m=o.ny(m.hm(m))
if(m.gcC(m))k.push(new B.a0(n,i))}if(s.c==null){x=1
break}s.G(new A.b5D(s,p,k))
case 1:return B.K(v,w)
case 2:return B.J(t.at(-1),w)}})
return B.L($async$IF,w)},
aMy(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.v)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=t.a
B.kb(x).ke("/journal/"+w.a,null)}},
N(d){var x=this,w=null,v=B.z(d),u=F.bpl(w,B.ct(w,w,w,C.x4,w,w,w,new A.b5M(d),w,w,w,w,w),D.bM2)
if(x.y)v=C.em
else v=x.d.length===0?D.akn:B.jF(w,B.jf(new A.b5N(x,v.ax)),C.aS,!1,w,w,w,w,w,w,w,w,w,w,w,new A.b5O(x),new A.b5P(x),w,w,w,w,w,w,w,x.gaMx(),w,w,w,w,w,w,!1,C.cq)
return B.GK(u,v)}}
A.afj.prototype={
al(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a3()
x=B.aE()
w=j.d
x.r=w.O(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){r=v[s]
d.ce(t[r.a].d,t[r.b].d,x)}$.a3()
q=B.aE()
q.r=j.e.O(0.18).gp()
q.b=C.ah
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.oJ(B.ni(p,u*n,v*n),q)}v=B.y(t,y.q)
C.c.e5(v,new A.b2b())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a3()
o=new B.d8(C.aj,C.X,C.aw,C.ay,C.ao)
o.r=w.O(0.14).gp()
d.d4(r,l*2.2,o)
o=m.d
r=new B.d8(C.aj,C.X,C.aw,C.ay,C.ao)
r.r=w.gp()
d.d4(o,l,r)
r=m.d
o=new B.d8(C.aj,C.X,C.aw,C.ay,C.ao)
o.r=C.t.O(0.9).gp()
d.d4(r,l*0.45,o)
k=new B.eu(new B.cL(m.a.b,i,i,C.ad,i,i,i,i,i,i,new B.T(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.J,C.G,new B.dO(1),"\u2026",i,1,i,C.P,i,C.ab)
k.wo(120)
r=m.d
k.al(d,new B.l(r.a+(l+4),r.b+-6))}},
dW(d){return!0}}
var z=a.updateTypes(["~(qJ)","E(mA)","i(mA)","h(mA,mA)"])
A.b5D.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.b5M.prototype={
$0(){return B.kb(this.a).ke("/",null)},
$S:0}
A.b5O.prototype={
$1(d){return this.a.x=1},
$S:252}
A.b5P.prototype={
$1(d){var x=this.a
x.G(new A.b5G(x,d))},
$S:253}
A.b5G.prototype={
$0(){var x=this.a,w=this.b,v=w.a
x.r=x.r+v.a*0.008
x.f=C.f.a2(x.f+v.b*0.008,-1.2,1.2)
w=w.d
if(w!==1){x.w=C.f.a2(x.w*w/x.x,0.5,2.6)
x.x=w}},
$S:0}
A.b5N.prototype={
$2(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=a2.b,f=a2.d,e=this.a,d=e.z,a0=e.d
if(!(d==null)){d=B.C(a0).h("aS<1>")
a0=B.y(new B.aS(a0,new A.b5H(e),d),d.h("G.E"))}for(d=a0.length,x=g/2,w=f/2,v=0;v<a0.length;a0.length===d||(0,B.v)(a0),++v){u=a0[v]
t=u.b
s=t.a
r=t.b
q=Math.sqrt(Math.max(0,1-s*s-r*r))
p=Math.cos(e.r)
o=Math.sin(e.r)
n=Math.cos(e.f)
m=Math.sin(e.f)
l=-s*o+q*p
k=Math.min(g,f)*0.38*e.w
j=u.e=1/(1.6-(r*m+l*n)*0.45)
u.d=new B.l(x+(s*p+q*o)*k*j*1.6,w+(r*n-l*m)*k*j*1.6)}g=e.e
f=this.b
d=f.CW
if(d==null)d=f.y
f=B.qk(0,B.h8(h,h,h,new A.afj(a0,g,f.b,d,f.k3,h),C.O))
d=y.u
g=B.b([E.as6(h,D.bLB,new A.b5I(e),e.z==null,h)],d)
x=e.d
x=new B.D(x,new A.b5J(),B.C(x).h("D<1,i>")).pq(0,new A.b5K())
x=B.e8(x,x.$ti.h("G.E"))
x=B.y(x,B.t(x).c)
C.c.kg(x)
w=x.length
v=0
for(;v<x.length;x.length===w||(0,B.v)(x),++v){i=x[v]
g.push(E.as6(h,B.a1(i+" \u65f6\u5149\u673a",h,h,h,h,h,h,h,h),new A.b5L(e,i),e.z===i,h))}return B.h2(C.bQ,B.b([f,B.kL(12,B.fr(C.aq,g,C.by,0,8),h,h,16,16,h,h)],d),C.H,C.c6,h)},
$S:871}
A.b5H.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.V(d.a.e,x)},
$S:z+1}
A.b5I.prototype={
$1(d){var x=this.a
return x.G(new A.b5F(x))},
$S:7}
A.b5F.prototype={
$0(){return this.a.z=null},
$S:0}
A.b5J.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.H(x,0,4):""},
$S:z+2}
A.b5K.prototype={
$1(d){return d.length!==0},
$S:8}
A.b5L.prototype={
$1(d){var x=this.a
return x.G(new A.b5E(x,this.b))},
$S:7}
A.b5E.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.b2b.prototype={
$2(d,e){return C.f.bB(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.Vq.prototype,"gaMx","aMy",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[A.wA,A.mA])
w(A.vX,B.a5)
w(A.Vq,B.ae)
x(B.vk,[A.b5D,A.b5M,A.b5G,A.b5F,A.b5E])
x(B.l6,[A.b5O,A.b5P,A.b5H,A.b5I,A.b5J,A.b5K,A.b5L])
x(B.yG,[A.b5N,A.b2b])
w(A.afj,B.DR)})()
B.JE(b.typeUniverse,JSON.parse('{"vX":{"a5":[],"k":[]},"Vq":{"ae":["vX"]},"afj":{"az":[]}}'))
var y={z:B.a6("w<+(h,h)>"),u:B.a6("w<k>"),g:B.a6("w<mA>"),n:B.a6("wA<W>"),q:B.a6("mA"),v:B.a6("~")};(function constants(){var x=a.makeConstList
D.bM1=new B.aR("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.bg,null,null,null,null,null,null,null)
D.bs9=new B.as(C.jj,D.bM1,null)
D.akn=new B.hp(C.aa,null,null,D.bs9,null)
D.aTk=x([],y.g)
D.aTl=x([],y.z)
D.bLB=new B.aR("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)
D.bM2=new B.aR("3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["9+IJHSZDJZhQbcLdQOTffna/G/Y="]=a.current})($__dart_deferred_initializers__);