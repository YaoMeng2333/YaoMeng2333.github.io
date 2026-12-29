((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={y4:function y4(d,e,f){this.a=d
this.b=e
this.$ti=f},
cj_(){var x=$.bJS
return x==null?$.bJS=new A.bBx().$0():x},
bBx:function bBx(){},
bBs:function bBs(d){this.a=d},
bBt:function bBt(d){this.a=d},
bBu:function bBu(){},
PV:function PV(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
alz:function alz(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
bd5:function bd5(d){this.a=d},
bd3:function bd3(d){this.a=d},
bd4:function bd4(d){this.a=d},
c8Y(){return new A.xo(null)},
xo:function xo(d){this.a=d},
nm:function nm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
Zt:function Zt(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
bhI:function bhI(d,e,f){this.a=d
this.b=e
this.c=f},
bhL:function bhL(){},
bhM:function bhM(){},
bhN:function bhN(d){this.a=d},
bhK:function bhK(d){this.a=d},
bhO:function bhO(d,e){this.a=d
this.b=e},
bhJ:function bhJ(d,e){this.a=d
this.b=e},
bhG:function bhG(d){this.a=d},
bhH:function bhH(d){this.a=d},
bhD:function bhD(d,e){this.a=d
this.b=e},
bhF:function bhF(d,e){this.a=d
this.b=e},
bhE:function bhE(d){this.a=d},
bhR:function bhR(d){this.a=d},
bhS:function bhS(d){this.a=d},
bhQ:function bhQ(d){this.a=d},
bhT:function bhT(d){this.a=d},
bhU:function bhU(d){this.a=d},
bhP:function bhP(d){this.a=d},
alA:function alA(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
bd6:function bd6(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[9]
A=a.updateHolder(c[4],A)
D=c[14]
A.y4.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.y4&&this.a===e.a&&this.b===e.b},
gv(d){return B.bIu(C.h.gv(this.a),C.h.gv(this.b),0)},
a4(d,e){var x=this.$ti,w=x.c
return new A.y4(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.y4(w.a(this.a-e.a),w.a(this.b-e.b),x)},
ao(d,e){var x=this.$ti,w=x.c
return new A.y4(w.a(this.a*e),w.a(this.b*e),x)}}
A.PV.prototype={
Y(){return new A.alz()},
bh0(d){return this.x.$1(d)},
Qb(){return this.y.$0()}}
A.alz.prototype={
gabI(){var x,w=this.d
if(w===$){x=$.bTo
$.bTo=x+1
w=this.d="yomu-garden3d-"+x}return w},
ap(){this.aH()
$.a4_()
var x=this.gabI()
$.qB().xV(x,new A.bd5(this),!0)},
zd(){var x=0,w=B.K(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zd=B.G(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
q=r.w
u=4
x=7
return B.z(r.Kd(q),$async$zd)
case 7:s.push(6)
x=5
break
case 4:u=3
o=t.pop()
if(r.c!=null&&J.e(q,r.w))r.a.Qb()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
r.r=!1
if(r.c!=null&&!J.e(q,r.w)&&r.f==null)r.zd()
x=s.pop()
break
case 6:case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$zd,w)},
Kd(d){return this.aTY(d)},
aTY(d){var x=0,w=B.K(y.H),v,u=this,t,s,r,q,p
var $async$Kd=B.G(function(e,f){if(e===1)return B.H(f,w)
for(;;)switch(x){case 0:x=3
return B.z(A.cj_(),$async$Kd)
case 3:p=f
if(u.c==null||d!==u.w){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Qb()
x=1
break}s=u.a
s=B.aM(B.r(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fx(new A.bd3(u))],y.N,y.O))
s.toString
B.fl(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.Qb()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.I(v,w)}})
return B.J($async$Kd,w)},
aI(d){var x,w,v,u=this
u.aQ(d)
x=u.a
if(d.c!==x.c||d.d!==x.d||d.f!==x.f||d.r!==x.r){++u.w
try{x=u.f
if(x!=null)x.dispose()}catch(w){}u.f=null
u.zd()
return}x=x.w
if(d.w!=x)try{v=u.f
if(v!=null)v.setYear(x)}catch(w){u.a.Qb()}},
l(){var x,w,v=this;++v.w
try{x=v.f
if(x!=null)x.dispose()}catch(w){}v.f=null
v.an()},
F(d){return new B.B3(this.gabI(),new A.bd4(this),null,C.ub,null)}}
A.xo.prototype={
Y(){return new A.Zt(D.b1B,D.b1D)}}
A.nm.prototype={}
A.Zt.prototype={
W7(d){return"#"+C.b.il(C.e.i0(d.q()&16777215,16),6,"0")},
gaLE(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.w)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.L(q,0,4):""
p=s.b
n.push(B.r(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.w)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.cx.xc(B.r(["nodes",n,"edges",x],v,y.Q),null)}return n},
ap(){this.aH()
this.KQ()},
KQ(){var x=0,w=B.K(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$KQ=B.G(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.z(B.nU(120,null),$async$KQ)
case 7:g=e
u=2
x=6
break
case 4:u=3
f=t.pop()
g=C.j2
x=6
break
case 3:x=2
break
case 6:q=J.tx(g,120).ek(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.nm(q[n],new A.y4(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.ko(o,B.D(o).c)
m=q[h].r
m=o.nj(B.ko(m,B.D(m).c))
if(m.gcO(m))j.push(new B.a1(n,h))}if(s.c==null){x=1
break}s.E(new A.bhI(s,p,j))
case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$KQ,w)},
aSn(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.w)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dz(2,t.a.a,C.S,!1)
B.el(x).ec("/journal/"+w+"/",null)}},
akW(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.F(r,new A.bhL(),B.D(r).h("F<1,j>")).oU(0,new A.bhM())
r=B.dM(r,r.$ti.h("O.E"))
x=B.C(r,B.u(r).c)
C.c.kN(x)
r=B.b([B.a5n(s,D.bTL,new A.bhN(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.w)(x),++v){u=x[v]
r.push(B.a5n(s,B.Z(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.bhO(t,u),t.z===u,s))}return B.j3(12,B.eD(C.ar,r,C.bg,0,8),s,s,16,16,s,s)},
aGl(d){var x=this,w=null
return B.fX(w,B.jp(new A.bhF(x,d)),C.aA,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.bhG(x),new A.bhH(x),w,w,w,w,w,w,w,x.gaSm(),w,w,w,w,w,w,!1,C.bu)},
F(d){var x,w,v,u,t,s,r=this,q=null,p=B.v(d).ax,o=B.aS(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.Z(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.c5(q,q,q,C.m3,q,q,q,new A.bhR(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.c5(q,q,q,B.c6(x?C.L9:C.yH,q,q,q),q,q,q,new A.bhS(r),q,q,q,s,q))
w=E.Nc(t,v,w)
if(r.y)v=C.hF
else if(r.d.length===0)v=D.ar6
else if(x){v=r.gaLE()
t=r.W7(p.b)
s=p.CW
v=new B.d8(C.b4,q,C.b9,C.B,B.b([B.jv(0,new A.PV(v,t,r.W7(s==null?p.y:s),r.W7(p.k3),o,r.z,new A.bhT(d),new A.bhU(r),q)),r.akW()],u),q)}else v=r.aGl(p)
return B.rL(w,v,q)}}
A.alA.prototype={
ak(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a4()
x=B.ax()
w=j.d
x.r=w.J(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.w)(v),++s){r=v[s]
d.ci(t[r.a].d,t[r.b].d,x)}$.a4()
q=B.ax()
q.r=j.e.J(0.18).gp()
q.b=C.ab
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.pQ(B.od(p,u*n,v*n),q)}v=B.C(t,y.o)
C.c.dQ(v,new A.bd6())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.w)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a4()
o=new B.cA(C.a9,C.T,C.aj,C.am,C.ae)
o.r=w.J(0.14).gp()
d.c_(r,l*2.2,o)
o=m.d
r=new B.cA(C.a9,C.T,C.aj,C.am,C.ae)
r.r=w.gp()
d.c_(o,l,r)
r=m.d
o=new B.cA(C.a9,C.T,C.aj,C.am,C.ae)
o.r=C.l.J(0.9).gp()
d.c_(r,l*0.45,o)
k=new B.eO(new B.cM(m.a.b,i,i,C.a7,i,i,i,i,i,i,new B.U(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.M,C.Q,new B.e6(1),"\u2026",i,1,i,C.a_,i,C.ag)
k.uZ(120)
r=m.d
k.ak(d,new B.l(r.a+(l+4),r.b+-6))
k.l()}},
dB(d){return!0}}
var z=a.updateTypes(["~(rZ)","j(nm)","E(nm)","i(nm,nm)"])
A.bBx.prototype={
$0(){var x=0,w=B.K(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.G(function(d,e){if(d===1)return B.H(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.aD($.aJ,t)
p=new B.bx(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.vW(o,"load",new A.bBs(p),!1,u)
B.vW(o,"error",new A.bBt(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.qm(C.rf,new A.bBu()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bJS=null
v=!1
x=1
break
case 1:return B.I(v,w)}})
return B.J($async$$0,w)},
$S:78}
A.bBs.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dT(b.G.YomuGarden3D!=null)},
$S:4}
A.bBt.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dT(!1)},
$S:4}
A.bBu.prototype={
$0(){return!1},
$S:47}
A.bd5.prototype={
$1(d){var x=B.bH8()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:123}
A.bd3.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bh0(d)},
$S:132}
A.bd4.prototype={
$1(d){return this.a.zd()},
$S:31}
A.bhI.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.bhL.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.L(x,0,4):""},
$S:z+1}
A.bhM.prototype={
$1(d){return d.length!==0},
$S:9}
A.bhN.prototype={
$1(d){var x=this.a
return x.E(new A.bhK(x))},
$S:7}
A.bhK.prototype={
$0(){return this.a.z=null},
$S:0}
A.bhO.prototype={
$1(d){var x=this.a
return x.E(new A.bhJ(x,this.b))},
$S:7}
A.bhJ.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.bhG.prototype={
$1(d){return this.a.x=1},
$S:279}
A.bhH.prototype={
$1(d){var x=this.a
x.E(new A.bhD(x,d))},
$S:278}
A.bhD.prototype={
$0(){var x,w=this.a,v=this.b,u=v.a
w.r=w.r+u.a*0.008
w.f=C.h.X(w.f+u.b*0.008,-1.2,1.2)
v=v.d
u=!1
if(v!==1)if(isFinite(v))if(v>0){u=w.x
u=isFinite(u)&&u>0}if(u){x=w.w*v/w.x
if(isFinite(x))w.w=C.h.X(x,0.5,2.6)
w.x=v}},
$S:0}
A.bhF.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.D(a2).h("aL<1>")
a2=B.C(new B.aL(a2,new A.bhE(a0),a1),a1.h("O.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.w)(a2),++v){u=a2[v]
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
u.d=new B.l(x+(s*p+q*o)*k*j*1.6,w+(r*n-l*m)*k*j*1.6)}e=B.t(y.o,y.q)
for(i=0;i<a2.length;++i)e.n(0,a2[i],i)
d=B.b([],y.n)
for(a1=a0.e,x=a1.length,v=0;v<a1.length;a1.length===x||(0,B.w)(a1),++v){w=a1[v]
h=w.a
g=w.b
if(e.aj(a0.d[h])&&e.aj(a0.d[g])){w=e.i(0,a0.d[h])
w.toString
t=e.i(0,a0.d[g])
t.toString
d.push(new B.a1(w,t))}}e=this.b
a1=e.CW
if(a1==null)a1=e.y
return new B.d8(C.b4,f,C.b9,C.B,B.b([B.jv(0,B.ey(f,f,f,new A.alA(a2,d,e.b,a1,e.k3,f),C.R)),a0.akW()],y.p),f)},
$S:965}
A.bhE.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.W(d.a.e,x)},
$S:z+2}
A.bhR.prototype={
$0(){return B.el(this.a).ec("/",null)},
$S:0}
A.bhS.prototype={
$0(){var x=this.a
return x.E(new A.bhQ(x))},
$S:0}
A.bhQ.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bhT.prototype={
$1(d){var x=B.dz(2,d,C.S,!1)
return B.el(this.a).ec("/journal/"+x+"/",null)},
$S:11}
A.bhU.prototype={
$0(){var x=this.a
if(x.c!=null)x.E(new A.bhP(x))},
$S:0}
A.bhP.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.bd6.prototype={
$2(d,e){return C.h.bD(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.Zt.prototype,"gaSm","aSn",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.L,[A.y4,A.nm])
x(B.qQ,[A.bBx,A.bBu,A.bhI,A.bhK,A.bhJ,A.bhD,A.bhR,A.bhS,A.bhQ,A.bhU,A.bhP])
x(B.lI,[A.bBs,A.bBt,A.bd5,A.bd3,A.bd4,A.bhL,A.bhM,A.bhN,A.bhO,A.bhG,A.bhH,A.bhE,A.bhT])
x(B.a_,[A.PV,A.xo])
x(B.a3,[A.alz,A.Zt])
x(B.tV,[A.bhF,A.bd6])
w(A.alA,B.Ge)})()
B.EQ(b.typeUniverse,JSON.parse('{"PV":{"a_":[],"k":[]},"alz":{"a3":["PV"]},"xo":{"a_":[],"k":[]},"Zt":{"a3":["xo"]},"alA":{"aB":[]}}'))
var y=(function rtii(){var x=B.a8
return{S:x("x<A<i>>"),J:x("x<p<j,L>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<nm>"),t:x("x<i>"),Q:x("A<L>"),w:x("kU"),K:x("L"),X:x("y4<V>"),N:x("j"),a:x("bx<E>"),h:x("Yr<bp>"),k:x("aD<E>"),o:x("nm"),y:x("E"),q:x("i"),O:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bUg=new B.at("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.aJ,null,null,null,null,null,null,null)
D.bBG=new B.ar(C.i0,D.bUg,null)
D.ar6=new B.fV(C.P,null,null,D.bBG,null)
D.b1B=x([],y.P)
D.b1D=x([],y.n)
D.bTL=new B.at("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bJS=null
$.bTo=0})()};
(a=>{a["xXaYY13ZAZIcXKB88fbmEOELsXw="]=a.current})($__dart_deferred_initializers__);