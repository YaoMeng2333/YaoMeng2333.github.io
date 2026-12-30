((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={yE:function yE(d,e,f){this.a=d
this.b=e
this.$ti=f},
cmT(){var x=$.bNc
return x==null?$.bNc=new A.bEx().$0():x},
bEx:function bEx(){},
bEs:function bEs(d){this.a=d},
bEt:function bEt(d){this.a=d},
bEl:function bEl(){},
Qy:function Qy(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
amp:function amp(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
beT:function beT(d){this.a=d},
beR:function beR(d){this.a=d},
beS:function beS(d){this.a=d},
ccE(){return new A.xX(null)},
bDq:function bDq(){},
xX:function xX(d){this.a=d},
nJ:function nJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
a_e:function a_e(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
bjO:function bjO(d,e,f){this.a=d
this.b=e
this.c=f},
bjP:function bjP(d,e){this.a=d
this.b=e},
bjS:function bjS(){},
bjT:function bjT(){},
bjU:function bjU(d){this.a=d},
bjR:function bjR(d){this.a=d},
bjV:function bjV(d,e){this.a=d
this.b=e},
bjQ:function bjQ(d,e){this.a=d
this.b=e},
bjM:function bjM(d){this.a=d},
bjN:function bjN(d){this.a=d},
bjJ:function bjJ(d,e){this.a=d
this.b=e},
bjL:function bjL(d,e){this.a=d
this.b=e},
bjK:function bjK(d){this.a=d},
bjY:function bjY(d){this.a=d},
bjZ:function bjZ(d){this.a=d},
bjX:function bjX(d){this.a=d},
bk_:function bk_(d){this.a=d},
bk0:function bk0(d){this.a=d},
bjW:function bjW(d){this.a=d},
amq:function amq(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
beU:function beU(){}},D,G,H,E,F,I
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[4],A)
D=c[32]
G=c[30]
H=c[33]
E=c[18]
F=c[15]
I=c[20]
A.yE.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.yE&&this.a===e.a&&this.b===e.b},
gv(d){return B.bLL(C.h.gv(this.a),C.h.gv(this.b),0)},
a3(d,e){var x=this.$ti,w=x.c
return new A.yE(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.yE(w.a(this.a-e.a),w.a(this.b-e.b),x)},
ap(d,e){var x=this.$ti,w=x.c
return new A.yE(w.a(this.a*e),w.a(this.b*e),x)}}
A.Qy.prototype={
Z(){return new A.amp()},
bie(d){return this.x.$1(d)},
QM(){return this.y.$0()}}
A.amp.prototype={
gact(){var x,w=this.d
if(w===$){x=$.bWP
$.bWP=x+1
w=this.d="yomu-garden3d-"+x}return w},
ar(){this.aF()
$.a4P()
var x=this.gact()
$.r3().y5(x,new A.beT(this),!0)},
zu(){var x=0,w=B.J(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zu=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
q=r.w
u=4
x=7
return B.w(r.KJ(q),$async$zu)
case 7:s.push(6)
x=5
break
case 4:u=3
o=t.pop()
if(r.c!=null&&J.e(q,r.w))r.a.QM()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
r.r=!1
if(r.c!=null&&!J.e(q,r.w)&&r.f==null)r.zu()
x=s.pop()
break
case 6:case 1:return B.H(v,w)
case 2:return B.G(t.at(-1),w)}})
return B.I($async$zu,w)},
KJ(d){return this.aUY(d)},
aUY(d){var x=0,w=B.J(y.H),v,u=this,t,s,r,q,p
var $async$KJ=B.F(function(e,f){if(e===1)return B.G(f,w)
for(;;)switch(x){case 0:x=3
return B.w(A.cmT(),$async$KJ)
case 3:p=f
if(u.c==null||d!==u.w){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.QM()
x=1
break}s=u.a
s=B.aO(B.r(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fD(new A.beR(u))],y.N,y.O))
s.toString
B.eL(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.QM()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.H(v,w)}})
return B.I($async$KJ,w)},
aG(d){var x,w,v,u=this
u.aP(d)
x=u.a
if(d.c!==x.c||d.d!==x.d||d.f!==x.f||d.r!==x.r){++u.w
try{x=u.f
if(x!=null)x.dispose()}catch(w){}u.f=null
u.zu()
return}x=x.w
if(d.w!=x)try{v=u.f
if(v!=null)v.setYear(x)}catch(w){u.a.QM()}},
l(){var x,w,v=this;++v.w
try{x=v.f
if(x!=null)x.dispose()}catch(w){}v.f=null
v.an()},
H(d){return new B.BM(this.gact(),new A.beS(this),null,C.uJ,null)}}
A.xX.prototype={
Z(){return new A.a_e(D.b4P,D.b4Q)}}
A.nJ.prototype={}
A.a_e.prototype={
WO(d){return"#"+C.b.im(C.e.hN(d.t()&16777215,16),6,"0")},
gaME(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.y)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.L(q,0,4):""
p=s.b
n.push(B.r(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.y)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.cf.uT(B.r(["nodes",n,"edges",x],v,y.Q),null)}return n},
ar(){this.aF()
this.Ln()},
Ln(){var x=0,w=B.J(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ln=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.w(B.of(120,null),$async$Ln)
case 7:g=e
u=2
x=6
break
case 4:u=3
f=t.pop()
g=C.ja
x=6
break
case 3:x=2
break
case 6:q=J.u7(g,120).ek(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.nJ(q[n],new A.yE(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.k))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.j9(o,B.E(o).c)
m=q[h].r
m=o.nm(B.j9(m,B.E(m).c))
if(m.gcS(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.D(new A.bjO(s,p,j))
case 1:return B.H(v,w)
case 2:return B.G(t.at(-1),w)}})
return B.I($async$Ln,w)},
aTn(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.y)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dr(2,t.a.a,C.S,!1)
B.eo(x).ec("/journal/"+w+"/",null)}},
afI(d){return new B.hG(new A.bjP(this,d),null,$.a4Q(),null)},
b6k(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.L(r,new A.bjS(),B.E(r).h("L<1,j>")).p5(0,new A.bjT())
r=B.dV(r,r.$ti.h("O.E"))
x=B.A(r,B.u(r).c)
C.c.kk(x)
r=B.b([B.rf(s,D.bXI,new A.bjU(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.y)(x),++v){u=x[v]
r.push(B.rf(s,B.W(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.bjV(t,u),t.z===u,s))}return B.iN(12,B.ec(C.ao,r,C.b6,0,8),s,s,16,16,s,s)},
aHi(d){var x=this,w=null
return B.h_(w,B.k4(new A.bjL(x,d)),C.ax,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.bjM(x),new A.bjN(x),w,w,w,w,w,w,w,x.gaTm(),w,w,w,w,w,w,!1,C.bu)},
H(d){var x,w,v,u,t,s=this,r=null,q=B.v(d).ax,p=B.aT(d,r,y.w).w.ax
if(s.Q)x=!p
else x=!1
w=B.W(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",r,r,r,r,r,r,r,r)
v=B.bQ(r,r,r,C.mk,r,r,r,new A.bjY(d),r,r,r,r,r)
u=B.b([new F.nc($.a4Q(),"\u82b1\u56ed\u9875\u5185\u90e8\u6a21\u5757",r),new F.nc($.x_(),"\u53d1\u73b0\u9875\u6a21\u5757",r)],y.p)
t=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
u.push(B.bQ(r,r,r,B.c5(x?G.kB:H.op,r,r,r),r,r,r,new A.bjZ(s),r,r,r,t,r))
w=E.NQ(u,v,w)
if(s.y)v=C.hH
else if(s.d.length===0)v=D.ask
else if(x){v=s.gaME()
u=s.WO(q.b)
t=q.CW
v=s.afI(new A.Qy(v,u,s.WO(t==null?q.y:t),s.WO(q.k3),p,s.z,new A.bk_(d),new A.bk0(s),r))}else v=s.aHi(q)
return B.th(w,new E.vg(v,r),r)}}
A.amq.prototype={
al(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a4()
x=B.ax()
w=j.d
x.r=w.F(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.y)(v),++s){r=v[s]
d.cj(t[r.a].d,t[r.b].d,x)}$.a4()
q=B.ax()
q.r=j.e.F(0.18).gp()
q.b=C.ac
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.pX(B.nr(p,u*n,v*n),q)}v=B.A(t,y.o)
C.c.dN(v,new A.beU())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.y)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a4()
o=new B.cx(C.a8,C.X,C.ah,C.ak,C.ad)
o.r=w.F(0.14).gp()
d.c1(r,l*2.2,o)
o=m.d
r=new B.cx(C.a8,C.X,C.ah,C.ak,C.ad)
r.r=w.gp()
d.c1(o,l,r)
r=m.d
o=new B.cx(C.a8,C.X,C.ah,C.ak,C.ad)
o.r=C.l.F(0.9).gp()
d.c1(r,l*0.45,o)
k=new B.eU(new B.cR(m.a.b,i,i,C.a5,i,i,i,i,i,i,new B.X(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.N,C.Q,new B.ed(1),"\u2026",i,1,i,C.a2,i,C.aj)
k.v7(120)
r=m.d
k.al(d,new B.l(r.a+(l+4),r.b+-6))
k.l()}},
dD(d){return!0}}
var z=a.updateTypes(["~(oL)","j(nJ)","C(nJ)","i(nJ,nJ)"])
A.bEx.prototype={
$0(){var x=0,w=B.J(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.F(function(d,e){if(d===1)return B.G(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.aE($.aM,t)
p=new B.by(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.qR(o,"load",new A.bEs(p),!1,u)
B.qR(o,"error",new A.bEt(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.w(q.oN(C.rK,new A.bEl()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bNc=null
v=!1
x=1
break
case 1:return B.H(v,w)}})
return B.I($async$$0,w)},
$S:71}
A.bEs.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dL(b.G.YomuGarden3D!=null)},
$S:4}
A.bEt.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dL(!1)},
$S:4}
A.bEl.prototype={
$0(){return!1},
$S:43}
A.beT.prototype={
$1(d){var x=B.bKm()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:131}
A.beR.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bie(d)},
$S:125}
A.beS.prototype={
$1(d){return this.a.zu()},
$S:29}
A.bDq.prototype={
$0(){var x=I.aaN("discoveryPage.garden",D.b0U)
x.dk()
return x},
$S:187}
A.bjO.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.bjP.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.a,r=s.z==null?$.a4Q().gtl():$.a4Q().gAt(),q=B.b(r.slice(0),B.E(r))
r=B.b([],y.p)
for(x=q.length,w=this.b,v=0;v<q.length;q.length===x||(0,B.y)(q),++v){u=q[v]
if(u==="scene")r.push(new B.l9(0,0,0,0,t,t,new B.lB($.a4Q(),u,w,t),t))
else r.push(s.b6k())}return new B.d1(C.aY,t,C.b7,C.B,r,t)},
$S:216}
A.bjS.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.L(x,0,4):""},
$S:z+1}
A.bjT.prototype={
$1(d){return d.length!==0},
$S:9}
A.bjU.prototype={
$1(d){var x=this.a
return x.D(new A.bjR(x))},
$S:6}
A.bjR.prototype={
$0(){return this.a.z=null},
$S:0}
A.bjV.prototype={
$1(d){var x=this.a
return x.D(new A.bjQ(x,this.b))},
$S:6}
A.bjQ.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.bjM.prototype={
$1(d){return this.a.x=1},
$S:321}
A.bjN.prototype={
$1(d){var x=this.a
x.D(new A.bjJ(x,d))},
$S:319}
A.bjJ.prototype={
$0(){var x,w=this.a,v=this.b,u=v.a
w.r=w.r+u.a*0.008
w.f=C.h.U(w.f+u.b*0.008,-1.2,1.2)
v=v.d
u=!1
if(v!==1)if(isFinite(v))if(v>0){u=w.x
u=isFinite(u)&&u>0}if(u){x=w.w*v/w.x
if(isFinite(x))w.w=C.h.U(x,0.5,2.6)
w.x=v}},
$S:0}
A.bjL.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.E(a2).h("az<1>")
a2=B.A(new B.az(a2,new A.bjK(a0),a1),a1.h("O.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.y)(a2),++v){u=a2[v]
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
for(a1=a0.e,x=a1.length,v=0;v<a1.length;a1.length===x||(0,B.y)(a1),++v){w=a1[v]
h=w.a
g=w.b
if(e.ak(a0.d[h])&&e.ak(a0.d[g])){w=e.i(0,a0.d[h])
w.toString
t=e.i(0,a0.d[g])
t.toString
d.push(new B.a0(w,t))}}e=this.b
a1=e.CW
if(a1==null)a1=e.y
return a0.afI(B.eu(f,f,f,new A.amq(a2,d,e.b,a1,e.k3,f),C.T))},
$S:83}
A.bjK.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.Y(d.a.e,x)},
$S:z+2}
A.bjY.prototype={
$0(){return B.eo(this.a).ec("/",null)},
$S:0}
A.bjZ.prototype={
$0(){var x=this.a
return x.D(new A.bjX(x))},
$S:0}
A.bjX.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bk_.prototype={
$1(d){var x=B.dr(2,d,C.S,!1)
return B.eo(this.a).ec("/journal/"+x+"/",null)},
$S:11}
A.bk0.prototype={
$0(){var x=this.a
if(x.c!=null)x.D(new A.bjW(x))},
$S:0}
A.bjW.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.beU.prototype={
$2(d,e){return C.h.bE(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.a_e.prototype,"gaTm","aTn",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.K,[A.yE,A.nJ])
x(B.jW,[A.bEx,A.bEl,A.bDq,A.bjO,A.bjR,A.bjQ,A.bjJ,A.bjY,A.bjZ,A.bjX,A.bk0,A.bjW])
x(B.jq,[A.bEs,A.bEt,A.beT,A.beR,A.beS,A.bjS,A.bjT,A.bjU,A.bjV,A.bjM,A.bjN,A.bjK,A.bk_])
x(B.a_,[A.Qy,A.xX])
x(B.a2,[A.amp,A.a_e])
x(B.mT,[A.bjP,A.bjL,A.beU])
w(A.amq,B.B4)})()
B.mE(b.typeUniverse,JSON.parse('{"Qy":{"a_":[],"k":[]},"amp":{"a2":["Qy"]},"xX":{"a_":[],"k":[]},"a_e":{"a2":["xX"]},"amq":{"aC":[]}}'))
var y=(function rtii(){var x=B.a5
return{S:x("x<B<i>>"),J:x("x<q<j,K>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<nJ>"),t:x("x<i>"),Q:x("B<K>"),w:x("jb"),K:x("K"),X:x("yE<T>"),N:x("j"),a:x("by<C>"),h:x("Zc<bs>"),k:x("aE<C>"),o:x("nJ"),y:x("C"),q:x("i"),O:x("K?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bYe=new B.at("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.aL,null,null,null,null,null,null,null)
D.bF8=new B.ar(C.i3,D.bYe,null)
D.ask=new B.fG(C.I,null,null,D.bF8,null)
D.aY2=new B.bi("scene","\u661f\u56fe\u573a\u666f",C.fU)
D.aY9=new B.bi("yearFilter","\u5e74\u4efd\u65f6\u5149\u673a\u7b5b\u9009",C.j7)
D.b0U=x([D.aY2,D.aY9],B.a5("x<bi>"))
D.b4P=x([],y.P)
D.b4Q=x([],y.n)
D.bXI=new B.at("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bNc=null
$.bWP=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cyR","a4Q",()=>new A.bDq().$0())})()};
(a=>{a["Aj26jDlYxpm9c0Ity6WJ08fpHJc="]=a.current})($__dart_deferred_initializers__);