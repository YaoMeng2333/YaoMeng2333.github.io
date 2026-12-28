((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={y0:function y0(d,e,f){this.a=d
this.b=e
this.$ti=f},
ciF(){var x=$.bJw
return x==null?$.bJw=new A.bBe().$0():x},
bBe:function bBe(){},
bB9:function bB9(d){this.a=d},
bBa:function bBa(d){this.a=d},
bBb:function bBb(){},
PS:function PS(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
alq:function alq(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
bcR:function bcR(d){this.a=d},
bcP:function bcP(d){this.a=d},
bcQ:function bcQ(d){this.a=d},
c8E(){return new A.xk(null)},
xk:function xk(d){this.a=d},
nl:function nl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
Zq:function Zq(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
bht:function bht(d,e,f){this.a=d
this.b=e
this.c=f},
bhw:function bhw(){},
bhx:function bhx(){},
bhy:function bhy(d){this.a=d},
bhv:function bhv(d){this.a=d},
bhz:function bhz(d,e){this.a=d
this.b=e},
bhu:function bhu(d,e){this.a=d
this.b=e},
bhr:function bhr(d){this.a=d},
bhs:function bhs(d){this.a=d},
bho:function bho(d,e){this.a=d
this.b=e},
bhq:function bhq(d,e){this.a=d
this.b=e},
bhp:function bhp(d){this.a=d},
bhC:function bhC(d){this.a=d},
bhD:function bhD(d){this.a=d},
bhB:function bhB(d){this.a=d},
bhE:function bhE(d){this.a=d},
bhF:function bhF(d){this.a=d},
bhA:function bhA(d){this.a=d},
alr:function alr(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
bcS:function bcS(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[9]
A=a.updateHolder(c[4],A)
D=c[14]
A.y0.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.y0&&this.a===e.a&&this.b===e.b},
gv(d){return B.bI8(C.f.gv(this.a),C.f.gv(this.b),0)},
a3(d,e){var x=this.$ti,w=x.c
return new A.y0(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.y0(w.a(this.a-e.a),w.a(this.b-e.b),x)},
ao(d,e){var x=this.$ti,w=x.c
return new A.y0(w.a(this.a*e),w.a(this.b*e),x)}}
A.PS.prototype={
Z(){return new A.alq()},
bgR(d){return this.x.$1(d)},
Qa(){return this.y.$0()}}
A.alq.prototype={
gabD(){var x,w=this.d
if(w===$){x=$.bT3
$.bT3=x+1
w=this.d="yomu-garden3d-"+x}return w},
ap(){this.aH()
$.a3V()
var x=this.gabD()
$.qA().xU(x,new A.bcR(this),!0)},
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
if(r.c!=null&&J.e(q,r.w))r.a.Qa()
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
Kd(d){return this.aTS(d)},
aTS(d){var x=0,w=B.K(y.H),v,u=this,t,s,r,q,p
var $async$Kd=B.G(function(e,f){if(e===1)return B.H(f,w)
for(;;)switch(x){case 0:x=3
return B.z(A.ciF(),$async$Kd)
case 3:p=f
if(u.c==null||d!==u.w){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Qa()
x=1
break}s=u.a
s=B.aL(B.q(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fw(new A.bcP(u))],y.N,y.O))
s.toString
B.fl(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.Qa()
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
if(v!=null)v.setYear(x)}catch(w){u.a.Qa()}},
l(){var x,w,v=this;++v.w
try{x=v.f
if(x!=null)x.dispose()}catch(w){}v.f=null
v.an()},
G(d){return new B.B_(this.gabD(),new A.bcQ(this),null,C.ua,null)}}
A.xk.prototype={
Z(){return new A.Zq(D.b0S,D.b0U)}}
A.nl.prototype={}
A.Zq.prototype={
W5(d){return"#"+C.b.iD(C.e.io(d.q()&16777215,16),6,"0")},
gaLz(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.w)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.K(q,0,4):""
p=s.b
n.push(B.q(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.w)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.cx.xa(B.q(["nodes",n,"edges",x],v,y.Q),null)}return n},
ap(){this.aH()
this.KQ()},
KQ(){var x=0,w=B.K(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$KQ=B.G(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.z(B.nS(120,null),$async$KQ)
case 7:g=e
u=2
x=6
break
case 4:u=3
f=t.pop()
g=C.j1
x=6
break
case 3:x=2
break
case 6:q=J.tt(g,120).eh(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.nl(q[n],new A.y0(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.ko(o,B.D(o).c)
m=q[h].r
m=o.nj(B.ko(m,B.D(m).c))
if(m.gcO(m))j.push(new B.a1(n,h))}if(s.c==null){x=1
break}s.E(new A.bht(s,p,j))
case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$KQ,w)},
aSi(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.w)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dz(2,t.a.a,C.S,!1)
B.ek(x).ea("/journal/"+w+"/",null)}},
akR(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.F(r,new A.bhw(),B.D(r).h("F<1,j>")).oU(0,new A.bhx())
r=B.dL(r,r.$ti.h("O.E"))
x=B.C(r,B.u(r).c)
C.c.kM(x)
r=B.b([B.a5i(s,D.bSU,new A.bhy(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.w)(x),++v){u=x[v]
r.push(B.a5i(s,B.Z(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.bhz(t,u),t.z===u,s))}return B.jT(12,B.eN(C.ap,r,C.bk,0,8),s,s,16,16,s,s)},
aGe(d){var x=this,w=null
return B.h6(w,B.jn(new A.bhq(x,d)),C.az,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.bhr(x),new A.bhs(x),w,w,w,w,w,w,w,x.gaSh(),w,w,w,w,w,w,!1,C.bx)},
G(d){var x,w,v,u,t,s,r=this,q=null,p=B.v(d).ax,o=B.aV(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.Z(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.c5(q,q,q,C.m2,q,q,q,new A.bhC(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.c5(q,q,q,B.c6(x?C.L_:C.yD,q,q,q),q,q,q,new A.bhD(r),q,q,q,s,q))
w=E.N9(t,v,w)
if(r.y)v=C.hF
else if(r.d.length===0)v=D.aqS
else if(x){v=r.gaLz()
t=r.W5(p.b)
s=p.CW
v=new B.dv(C.ba,q,C.bh,C.B,B.b([B.jt(0,new A.PS(v,t,r.W5(s==null?p.y:s),r.W5(p.k3),o,r.z,new A.bhE(d),new A.bhF(r),q)),r.akR()],u),q)}else v=r.aGe(p)
return B.rH(w,v,q)}}
A.alr.prototype={
ak(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a4()
x=B.az()
w=j.d
x.r=w.L(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.w)(v),++s){r=v[s]
d.ci(t[r.a].d,t[r.b].d,x)}$.a4()
q=B.az()
q.r=j.e.L(0.18).gp()
q.b=C.ac
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.pQ(B.oc(p,u*n,v*n),q)}v=B.C(t,y.o)
C.c.dQ(v,new A.bcS())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.w)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a4()
o=new B.cW(C.aj,C.Z,C.at,C.av,C.am)
o.r=w.L(0.14).gp()
d.cg(r,l*2.2,o)
o=m.d
r=new B.cW(C.aj,C.Z,C.at,C.av,C.am)
r.r=w.gp()
d.cg(o,l,r)
r=m.d
o=new B.cW(C.aj,C.Z,C.at,C.av,C.am)
o.r=C.l.L(0.9).gp()
d.cg(r,l*0.45,o)
k=new B.eV(new B.cP(m.a.b,i,i,C.a8,i,i,i,i,i,i,new B.V(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.M,C.Q,new B.ea(1),"\u2026",i,1,i,C.a_,i,C.af)
k.xB(120)
r=m.d
k.ak(d,new B.l(r.a+(l+4),r.b+-6))
k.l()}},
dC(d){return!0}}
var z=a.updateTypes(["~(rV)","j(nl)","E(nl)","i(nl,nl)"])
A.bBe.prototype={
$0(){var x=0,w=B.K(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.G(function(d,e){if(d===1)return B.H(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.aC($.aI,t)
p=new B.bx(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.vS(o,"load",new A.bB9(p),!1,u)
B.vS(o,"error",new A.bBa(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.qm(C.re,new A.bBb()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bJw=null
v=!1
x=1
break
case 1:return B.I(v,w)}})
return B.J($async$$0,w)},
$S:82}
A.bB9.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dS(b.G.YomuGarden3D!=null)},
$S:4}
A.bBa.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dS(!1)},
$S:4}
A.bBb.prototype={
$0(){return!1},
$S:47}
A.bcR.prototype={
$1(d){var x=B.bGN()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:123}
A.bcP.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bgR(d)},
$S:132}
A.bcQ.prototype={
$1(d){return this.a.zd()},
$S:31}
A.bht.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.bhw.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.K(x,0,4):""},
$S:z+1}
A.bhx.prototype={
$1(d){return d.length!==0},
$S:9}
A.bhy.prototype={
$1(d){var x=this.a
return x.E(new A.bhv(x))},
$S:7}
A.bhv.prototype={
$0(){return this.a.z=null},
$S:0}
A.bhz.prototype={
$1(d){var x=this.a
return x.E(new A.bhu(x,this.b))},
$S:7}
A.bhu.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.bhr.prototype={
$1(d){return this.a.x=1},
$S:279}
A.bhs.prototype={
$1(d){var x=this.a
x.E(new A.bho(x,d))},
$S:278}
A.bho.prototype={
$0(){var x,w=this.a,v=this.b,u=v.a
w.r=w.r+u.a*0.008
w.f=C.f.X(w.f+u.b*0.008,-1.2,1.2)
v=v.d
u=!1
if(v!==1)if(isFinite(v))if(v>0){u=w.x
u=isFinite(u)&&u>0}if(u){x=w.w*v/w.x
if(isFinite(x))w.w=C.f.X(x,0.5,2.6)
w.x=v}},
$S:0}
A.bhq.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.D(a2).h("aK<1>")
a2=B.C(new B.aK(a2,new A.bhp(a0),a1),a1.h("O.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.w)(a2),++v){u=a2[v]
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
u.d=new B.l(x+(s*p+q*o)*k*j*1.6,w+(r*n-l*m)*k*j*1.6)}e=B.r(y.o,y.q)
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
return new B.dv(C.ba,f,C.bh,C.B,B.b([B.jt(0,B.eG(f,f,f,new A.alr(a2,d,e.b,a1,e.k3,f),C.R)),a0.akR()],y.p),f)},
$S:963}
A.bhp.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.W(d.a.e,x)},
$S:z+2}
A.bhC.prototype={
$0(){return B.ek(this.a).ea("/",null)},
$S:0}
A.bhD.prototype={
$0(){var x=this.a
return x.E(new A.bhB(x))},
$S:0}
A.bhB.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bhE.prototype={
$1(d){var x=B.dz(2,d,C.S,!1)
return B.ek(this.a).ea("/journal/"+x+"/",null)},
$S:11}
A.bhF.prototype={
$0(){var x=this.a
if(x.c!=null)x.E(new A.bhA(x))},
$S:0}
A.bhA.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.bcS.prototype={
$2(d,e){return C.f.bD(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.Zq.prototype,"gaSh","aSi",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.L,[A.y0,A.nl])
x(B.qO,[A.bBe,A.bBb,A.bht,A.bhv,A.bhu,A.bho,A.bhC,A.bhD,A.bhB,A.bhF,A.bhA])
x(B.lH,[A.bB9,A.bBa,A.bcR,A.bcP,A.bcQ,A.bhw,A.bhx,A.bhy,A.bhz,A.bhr,A.bhs,A.bhp,A.bhE])
x(B.a_,[A.PS,A.xk])
x(B.a3,[A.alq,A.Zq])
x(B.tR,[A.bhq,A.bcS])
w(A.alr,B.Gb)})()
B.EN(b.typeUniverse,JSON.parse('{"PS":{"a_":[],"k":[]},"alq":{"a3":["PS"]},"xk":{"a_":[],"k":[]},"Zq":{"a3":["xk"]},"alr":{"aB":[]}}'))
var y=(function rtii(){var x=B.a8
return{S:x("x<A<i>>"),J:x("x<p<j,L>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<nl>"),t:x("x<i>"),Q:x("A<L>"),w:x("kS"),K:x("L"),X:x("y0<U>"),N:x("j"),a:x("bx<E>"),h:x("Yo<bo>"),k:x("aC<E>"),o:x("nl"),y:x("E"),q:x("i"),O:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bTp=new B.aw("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.aP,null,null,null,null,null,null,null)
D.bAX=new B.ar(C.iX,D.bTp,null)
D.aqS=new B.fV(C.P,null,null,D.bAX,null)
D.b0S=x([],y.P)
D.b0U=x([],y.n)
D.bSU=new B.aw("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bJw=null
$.bT3=0})()};
(a=>{a["dYU77RezC2B8p8cCTLoCvdckSbc="]=a.current})($__dart_deferred_initializers__);