((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={wS:function wS(d,e,f){this.a=d
this.b=e
this.$ti=f},
c2c(){var x=$.bvh
return x==null?$.bvh=new A.bnO().$0():x},
bnO:function bnO(){},
bnK:function bnK(d){this.a=d},
bnL:function bnL(d){this.a=d},
bnM:function bnM(){},
Nf:function Nf(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
afT:function afT(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.c=_.a=null},
b3b:function b3b(d){this.a=d},
b39:function b39(d){this.a=d},
b3a:function b3a(d){this.a=d},
bTU(){return new A.wd(null)},
wd:function wd(d){this.a=d},
mE:function mE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
VP:function VP(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
b6W:function b6W(d,e,f){this.a=d
this.b=e
this.c=f},
b6Z:function b6Z(){},
b7_:function b7_(){},
b70:function b70(d){this.a=d},
b6Y:function b6Y(d){this.a=d},
b71:function b71(d,e){this.a=d
this.b=e},
b6X:function b6X(d,e){this.a=d
this.b=e},
b6U:function b6U(d){this.a=d},
b6V:function b6V(d){this.a=d},
b6R:function b6R(d,e){this.a=d
this.b=e},
b6T:function b6T(d,e){this.a=d
this.b=e},
b6S:function b6S(d){this.a=d},
b74:function b74(d){this.a=d},
b75:function b75(d){this.a=d},
b73:function b73(d){this.a=d},
b76:function b76(d){this.a=d},
b77:function b77(d){this.a=d},
b72:function b72(d){this.a=d},
afU:function afU(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
b3c:function b3c(){}},D,E
J=c[1]
B=c[0]
C=c[2]
F=c[8]
A=a.updateHolder(c[4],A)
D=c[11]
E=c[7]
A.wS.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.wS&&this.a===e.a&&this.b===e.b},
gA(d){return B.btW(C.f.gA(this.a),C.f.gA(this.b),0)},
a6(d,e){var x=this.$ti,w=x.c
return new A.wS(w.a(this.a+e.a),w.a(this.b+e.b),x)},
ad(d,e){var x=this.$ti,w=x.c
return new A.wS(w.a(this.a-e.a),w.a(this.b-e.b),x)},
am(d,e){var x=this.$ti,w=x.c
return new A.wS(w.a(this.a*e),w.a(this.b*e),x)}}
A.Nf.prototype={
ab(){return new A.afT()},
bbO(d){return this.x.$1(d)},
anw(){return this.y.$0()}}
A.afT.prototype={
ga8l(){var x,w=this.d
if(w===$){x=$.bDX
$.bDX=x+1
w=this.d="yomu-garden3d-"+x}return w},
aB(){this.aN()
$.apW()
var x=this.ga8l()
$.rr().AG(x,new A.b3b(this),!0)},
Iv(){var x=0,w=B.K(y.o),v,u=this,t,s,r,q,p
var $async$Iv=B.G(function(d,e){if(d===1)return B.H(e,w)
for(;;)switch(x){case 0:if(u.r||u.f!=null||u.e==null){x=1
break}u.r=!0
x=3
return B.A(A.c2c(),$async$Iv)
case 3:t=e
if(u.c==null){x=1
break}s=b.G.YomuGarden3D
if(!t||s==null||!s.supported()){u.a.anw()
x=1
break}r=u.a
r=B.aD(B.q(["primary",r.d,"tertiary",r.e,"label",r.f,"reduceMotion",r.r,"onSelect",B.fb(new A.b39(u))],y.N,y.O))
r.toString
B.fa(r)
q=u.e
q.toString
p=s.mount(q,u.a.c,r)
if(p==null){u.a.anw()
x=1
break}u.f=p
p.setYear(u.a.w)
case 1:return B.I(v,w)}})
return B.J($async$Iv,w)},
aQ(d){var x,w
this.b5(d)
x=this.a.w
if(d.w!=x){w=this.f
if(w!=null)w.setYear(x)}},
m(){var x=this.f
if(x!=null)x.dispose()
this.f=null
this.aE()},
N(d){return new B.F6(this.ga8l(),new A.b3a(this),null,C.zq,null)}}
A.wd.prototype={
ab(){return new A.VP(D.aUb,D.aUc)}}
A.mE.prototype={}
A.VP.prototype={
TO(d){return"#"+C.b.lU(C.e.j8(d.v()&16777215,16),6,"0")},
gaHg(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.v)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.H(q,0,4):""
p=s.b
n.push(B.q(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.v)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.cm.we(B.q(["nodes",n,"edges",x],v,y.Q),null)}return n},
aB(){this.aN()
this.J5()},
J5(){var x=0,w=B.K(y.o),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$J5=B.G(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.A(B.Fm(120,null),$async$J5)
case 7:g=e
u=2
x=6
break
case 4:u=3
f=t.pop()
g=C.qo
x=6
break
case 3:x=2
break
case 6:q=J.Dj(g,120).dY(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.mE(q[n],new A.wS(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=o.hq(o)
m=q[h].r
m=o.nH(m.hq(m))
if(m.gcH(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.F(new A.b6W(s,p,j))
case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$J5,w)},
aNS(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.v)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=t.a
B.jh(x).jb("/journal/"+w.a,null)}},
ah7(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.E(r,new A.b6Z(),B.C(r).h("E<1,i>")).pC(0,new A.b7_())
r=B.e9(r,r.$ti.h("L.E"))
x=B.z(r,B.t(r).c)
C.c.kn(x)
r=B.b([E.asY(s,D.bMH,new A.b70(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.v)(x),++v){u=x[v]
r.push(E.asY(s,B.a1(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.b71(t,u),t.z===u,s))}return B.kN(12,B.fx(C.aq,r,C.by,0,8),s,s,16,16,s,s)},
aCn(d){var x=this,w=null
return B.jg(w,B.jl(new A.b6T(x,d)),C.aR,!1,w,w,w,w,w,w,w,w,w,w,w,new A.b6U(x),new A.b6V(x),w,w,w,w,w,w,w,x.gaNR(),w,w,w,w,w,w,!1,C.ci)},
N(d){var x,w,v,u,t,s,r=this,q=null,p=B.x(d).ax,o=B.bp(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.a1(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.cr(q,q,q,C.x9,q,q,q,new A.b74(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.cr(q,q,q,B.c9(x?D.aLd:C.IC,q,q,q),q,q,q,new A.b75(r),q,q,q,s,q))
w=F.brD(t,v,w)
if(r.y)v=C.ow
else if(r.d.length===0)v=D.akQ
else if(x){v=r.gaHg()
t=r.TO(p.b)
s=p.CW
v=B.fv(C.bA,B.b([B.no(0,new A.Nf(v,t,r.TO(s==null?p.y:s),r.TO(p.k3),o,r.z,new A.b76(d),new A.b77(r),q)),r.ah7()],u),C.H,C.bQ,q)}else v=r.aCn(p)
return B.H3(w,v)}}
A.afU.prototype={
ak(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a2()
x=B.ay()
w=j.d
x.r=w.O(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){r=v[s]
d.cg(t[r.a].d,t[r.b].d,x)}$.a2()
q=B.ay()
q.r=j.e.O(0.18).gp()
q.b=C.af
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.qs(B.oY(p,u*n,v*n),q)}v=B.z(t,y.H)
C.c.e7(v,new A.b3c())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a2()
o=new B.d5(C.ai,C.Z,C.av,C.az,C.ao)
o.r=w.O(0.14).gp()
d.cO(r,l*2.2,o)
o=m.d
r=new B.d5(C.ai,C.Z,C.av,C.az,C.ao)
r.r=w.gp()
d.cO(o,l,r)
r=m.d
o=new B.d5(C.ai,C.Z,C.av,C.az,C.ao)
o.r=C.t.O(0.9).gp()
d.cO(r,l*0.45,o)
k=new B.ex(new B.cL(m.a.b,i,i,C.a8,i,i,i,i,i,i,new B.T(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.I,C.J,new B.dP(1),"\u2026",i,1,i,C.S,i,C.aa)
k.wG(120)
r=m.d
k.ak(d,new B.l(r.a+(l+4),r.b+-6))}},
dQ(d){return!0}}
var z=a.updateTypes(["~(qT)","i(mE)","D(mE)","h(mE,mE)"])
A.bnO.prototype={
$0(){var x=0,w=B.K(y.y),v,u,t,s,r,q
var $async$$0=B.G(function(d,e){if(d===1)return B.H(e,w)
for(;;)switch(x){case 0:q=b.G
if(q.YomuGarden3D!=null){v=!0
x=1
break}u=new B.at($.aC,y.k)
t=new B.bv(u,y.a)
s=B.bzX()
s.type="module"
s.src="/garden3d/garden3d.js"
r=y.h.c
B.Cr(s,"load",new A.bnK(t),!1,r)
B.Cr(s,"error",new A.bnL(t),!1,r)
q=q.document.head
if(q!=null)q.appendChild(s)
v=u.a1d(C.HA,new A.bnM())
x=1
break
case 1:return B.I(v,w)}})
return B.J($async$$0,w)},
$S:101}
A.bnK.prototype={
$1(d){return this.a.dT(b.G.YomuGarden3D!=null)},
$S:3}
A.bnL.prototype={
$1(d){return this.a.dT(!1)},
$S:3}
A.bnM.prototype={
$0(){$.bvh=null
return!1},
$S:47}
A.b3b.prototype={
$1(d){var x=B.bzW()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:159}
A.b39.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bbO(d)},
$S:140}
A.b3a.prototype={
$1(d){return this.a.Iv()},
$S:33}
A.b6W.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.b6Z.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.H(x,0,4):""},
$S:z+1}
A.b7_.prototype={
$1(d){return d.length!==0},
$S:8}
A.b70.prototype={
$1(d){var x=this.a
return x.F(new A.b6Y(x))},
$S:7}
A.b6Y.prototype={
$0(){return this.a.z=null},
$S:0}
A.b71.prototype={
$1(d){var x=this.a
return x.F(new A.b6X(x,this.b))},
$S:7}
A.b6X.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.b6U.prototype={
$1(d){return this.a.x=1},
$S:255}
A.b6V.prototype={
$1(d){var x=this.a
x.F(new A.b6R(x,d))},
$S:256}
A.b6R.prototype={
$0(){var x=this.a,w=this.b,v=w.a
x.r=x.r+v.a*0.008
x.f=C.f.a1(x.f+v.b*0.008,-1.2,1.2)
w=w.d
if(w!==1){x.w=C.f.a1(x.w*w/x.x,0.5,2.6)
x.x=w}},
$S:0}
A.b6T.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.C(a2).h("aS<1>")
a2=B.z(new B.aS(a2,new A.b6S(a0),a1),a1.h("L.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.v)(a2),++v){u=a2[v]
t=u.b
s=t.a
r=t.b
q=u.c
p=Math.cos(a0.r)
o=Math.sin(a0.r)
n=Math.cos(a0.f)
m=Math.sin(a0.f)
l=-s*o+q*p
k=Math.min(e,d)*0.38*a0.w
j=u.e=1/(1.6-(r*m+l*n)*0.45)
u.d=new B.l(x+(s*p+q*o)*k*j*1.6,w+(r*n-l*m)*k*j*1.6)}e=B.r(y.H,y.q)
for(i=0;i<a2.length;++i)e.n(0,a2[i],i)
d=B.b([],y.n)
for(a1=a0.e,x=a1.length,v=0;v<a1.length;a1.length===x||(0,B.v)(a1),++v){w=a1[v]
h=w.a
g=w.b
if(e.ae(a0.d[h])&&e.ae(a0.d[g])){w=e.i(0,a0.d[h])
w.toString
t=e.i(0,a0.d[g])
t.toString
d.push(new B.a0(w,t))}}e=this.b
a1=e.CW
if(a1==null)a1=e.y
return B.fv(C.bA,B.b([B.no(0,B.fZ(f,f,f,new A.afU(a2,d,e.b,a1,e.k3,f),C.R)),a0.ah7()],y.p),C.H,C.bQ,f)},
$S:883}
A.b6S.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.V(d.a.e,x)},
$S:z+2}
A.b74.prototype={
$0(){return B.jh(this.a).jb("/",null)},
$S:0}
A.b75.prototype={
$0(){var x=this.a
return x.F(new A.b73(x))},
$S:0}
A.b73.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.b76.prototype={
$1(d){return B.jh(this.a).jb("/journal/"+d,null)},
$S:13}
A.b77.prototype={
$0(){var x=this.a
if(x.c!=null)x.F(new A.b72(x))},
$S:0}
A.b72.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.b3c.prototype={
$2(d,e){return C.f.bC(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.VP.prototype,"gaNR","aNS",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[A.wS,A.mE])
x(B.vB,[A.bnO,A.bnM,A.b6W,A.b6Y,A.b6X,A.b6R,A.b74,A.b75,A.b73,A.b77,A.b72])
x(B.l9,[A.bnK,A.bnL,A.b3b,A.b39,A.b3a,A.b6Z,A.b7_,A.b70,A.b71,A.b6U,A.b6V,A.b6S,A.b76])
x(B.a3,[A.Nf,A.wd])
x(B.ac,[A.afT,A.VP])
x(B.yZ,[A.b6T,A.b3c])
w(A.afU,B.Ef)})()
B.K_(b.typeUniverse,JSON.parse('{"Nf":{"a3":[],"k":[]},"afT":{"ac":["Nf"]},"wd":{"a3":[],"k":[]},"VP":{"ac":["wd"]},"afU":{"aB":[]}}'))
var y=(function rtii(){var x=B.aa
return{S:x("w<B<h>>"),J:x("w<p<i,F>>"),n:x("w<+(h,h)>"),p:x("w<k>"),P:x("w<mE>"),t:x("w<h>"),Q:x("B<F>"),w:x("kK"),K:x("F"),X:x("wS<W>"),N:x("i"),a:x("bv<D>"),h:x("UU<bg>"),k:x("at<D>"),H:x("mE"),y:x("D"),q:x("h"),O:x("F?"),o:x("~")}})();(function constants(){var x=a.makeConstList
D.bN7=new B.aH("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.ba,null,null,null,null,null,null,null)
D.bt4=new B.ar(C.jp,D.bN7,null)
D.akQ=new B.hd(C.U,null,null,D.bt4,null)
D.aLd=new B.ao(983689,"MaterialIcons",null,!1)
D.aUb=x([],y.P)
D.aUc=x([],y.n)
D.bMH=new B.aH("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bvh=null
$.bDX=0})()};
(a=>{a["tbYEeyPATK6Mc3W/njeFHbMA1Ig="]=a.current})($__dart_deferred_initializers__);