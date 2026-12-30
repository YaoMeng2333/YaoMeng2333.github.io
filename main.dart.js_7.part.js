((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,F,A={yy:function yy(d,e,f){this.a=d
this.b=e
this.$ti=f},
cmH(){var x=$.bN7
return x==null?$.bN7=new A.bEq().$0():x},
bEq:function bEq(){},
bEl:function bEl(d){this.a=d},
bEm:function bEm(d){this.a=d},
bEe:function bEe(){},
Qr:function Qr(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
amj:function amj(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
beP:function beP(d){this.a=d},
beN:function beN(d){this.a=d},
beO:function beO(d){this.a=d},
ccx(){return new A.xQ(null)},
bDj:function bDj(){},
xQ:function xQ(d){this.a=d},
nE:function nE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
a_9:function a_9(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
bjK:function bjK(d,e,f){this.a=d
this.b=e
this.c=f},
bjL:function bjL(d,e){this.a=d
this.b=e},
bjO:function bjO(){},
bjP:function bjP(){},
bjQ:function bjQ(d){this.a=d},
bjN:function bjN(d){this.a=d},
bjR:function bjR(d,e){this.a=d
this.b=e},
bjM:function bjM(d,e){this.a=d
this.b=e},
bjI:function bjI(d){this.a=d},
bjJ:function bjJ(d){this.a=d},
bjF:function bjF(d,e){this.a=d
this.b=e},
bjH:function bjH(d,e){this.a=d
this.b=e},
bjG:function bjG(d){this.a=d},
bjU:function bjU(d){this.a=d},
bjV:function bjV(d){this.a=d},
bjT:function bjT(d){this.a=d},
bjW:function bjW(d){this.a=d},
bjX:function bjX(d){this.a=d},
bjS:function bjS(d){this.a=d},
amk:function amk(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
beQ:function beQ(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[10]
F=c[9]
A=a.updateHolder(c[4],A)
D=c[16]
A.yy.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.yy&&this.a===e.a&&this.b===e.b},
gv(d){return B.bLG(C.h.gv(this.a),C.h.gv(this.b),0)},
a3(d,e){var x=this.$ti,w=x.c
return new A.yy(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.yy(w.a(this.a-e.a),w.a(this.b-e.b),x)},
ap(d,e){var x=this.$ti,w=x.c
return new A.yy(w.a(this.a*e),w.a(this.b*e),x)}}
A.Qr.prototype={
Z(){return new A.amj()},
bie(d){return this.x.$1(d)},
QM(){return this.y.$0()}}
A.amj.prototype={
gacs(){var x,w=this.d
if(w===$){x=$.bWI
$.bWI=x+1
w=this.d="yomu-garden3d-"+x}return w},
ar(){this.aF()
$.a4K()
var x=this.gacs()
$.qY().y5(x,new A.beP(this),!0)},
zu(){var x=0,w=B.J(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zu=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
q=r.w
u=4
x=7
return B.w(r.KI(q),$async$zu)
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
KI(d){return this.aUX(d)},
aUX(d){var x=0,w=B.J(y.H),v,u=this,t,s,r,q,p
var $async$KI=B.F(function(e,f){if(e===1)return B.G(f,w)
for(;;)switch(x){case 0:x=3
return B.w(A.cmH(),$async$KI)
case 3:p=f
if(u.c==null||d!==u.w){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.QM()
x=1
break}s=u.a
s=B.aO(B.r(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fD(new A.beN(u))],y.N,y.O))
s.toString
B.eJ(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.QM()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.H(v,w)}})
return B.I($async$KI,w)},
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
H(d){return new B.BB(this.gacs(),new A.beO(this),null,C.uJ,null)}}
A.xQ.prototype={
Z(){return new A.a_9(D.b4R,D.b4S)}}
A.nE.prototype={}
A.a_9.prototype={
WO(d){return"#"+C.b.im(C.e.hN(d.t()&16777215,16),6,"0")},
gaMD(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.x)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.L(q,0,4):""
p=s.b
n.push(B.r(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.x)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.cf.uT(B.r(["nodes",n,"edges",x],v,y.Q),null)}return n},
ar(){this.aF()
this.Lm()},
Lm(){var x=0,w=B.J(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Lm=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.w(B.oc(120,null),$async$Lm)
case 7:g=e
u=2
x=6
break
case 4:u=3
f=t.pop()
g=C.j9
x=6
break
case 3:x=2
break
case 6:q=J.tY(g,120).ek(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.nE(q[n],new A.yy(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.k))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.j9(o,B.D(o).c)
m=q[h].r
m=o.nm(B.j9(m,B.D(m).c))
if(m.gcS(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.D(new A.bjK(s,p,j))
case 1:return B.H(v,w)
case 2:return B.G(t.at(-1),w)}})
return B.I($async$Lm,w)},
aTm(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.x)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dr(2,t.a.a,C.S,!1)
B.eo(x).ec("/journal/"+w+"/",null)}},
afH(d){return new B.hF(new A.bjL(this,d),null,$.a4L(),null)},
b6j(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.K(r,new A.bjO(),B.D(r).h("K<1,j>")).p0(0,new A.bjP())
r=B.dU(r,r.$ti.h("O.E"))
x=B.A(r,B.u(r).c)
C.c.kk(x)
r=B.b([B.ra(s,D.bXJ,new A.bjQ(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.x)(x),++v){u=x[v]
r.push(B.ra(s,B.W(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.bjR(t,u),t.z===u,s))}return B.iK(12,B.ec(C.ao,r,C.b6,0,8),s,s,16,16,s,s)},
aHh(d){var x=this,w=null
return B.h_(w,B.jY(new A.bjH(x,d)),C.ax,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.bjI(x),new A.bjJ(x),w,w,w,w,w,w,w,x.gaTl(),w,w,w,w,w,w,!1,C.bu)},
H(d){var x,w,v,u,t,s=this,r=null,q=B.v(d).ax,p=B.aT(d,r,y.w).w.ax
if(s.Q)x=!p
else x=!1
w=B.W(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",r,r,r,r,r,r,r,r)
v=B.bP(r,r,r,C.mk,r,r,r,new A.bjU(d),r,r,r,r,r)
u=B.b([new F.n6($.a4L(),"\u82b1\u56ed\u9875\u5185\u90e8\u6a21\u5757",r),new F.n6($.wP(),"\u53d1\u73b0\u9875\u6a21\u5757",r)],y.p)
t=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
u.push(B.bP(r,r,r,B.c4(x?C.kB:C.op,r,r,r),r,r,r,new A.bjV(s),r,r,r,t,r))
w=E.NK(u,v,w)
if(s.y)v=C.hH
else if(s.d.length===0)v=D.ask
else if(x){v=s.gaMD()
u=s.WO(q.b)
t=q.CW
v=s.afH(new A.Qr(v,u,s.WO(t==null?q.y:t),s.WO(q.k3),p,s.z,new A.bjW(d),new A.bjX(s),r))}else v=s.aHh(q)
return B.t8(w,new E.v5(v,r),r)}}
A.amk.prototype={
al(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a4()
x=B.ax()
w=j.d
x.r=w.F(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.x)(v),++s){r=v[s]
d.cj(t[r.a].d,t[r.b].d,x)}$.a4()
q=B.ax()
q.r=j.e.F(0.18).gp()
q.b=C.ac
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.pW(B.nm(p,u*n,v*n),q)}v=B.A(t,y.o)
C.c.dN(v,new A.beQ())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.x)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a4()
o=new B.cz(C.aa,C.Y,C.aj,C.al,C.af)
o.r=w.F(0.14).gp()
d.c1(r,l*2.2,o)
o=m.d
r=new B.cz(C.aa,C.Y,C.aj,C.al,C.af)
r.r=w.gp()
d.c1(o,l,r)
r=m.d
o=new B.cz(C.aa,C.Y,C.aj,C.al,C.af)
o.r=C.l.F(0.9).gp()
d.c1(r,l*0.45,o)
k=new B.eU(new B.cQ(m.a.b,i,i,C.a5,i,i,i,i,i,i,new B.X(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.N,C.Q,new B.ed(1),"\u2026",i,1,i,C.a2,i,C.ai)
k.v7(120)
r=m.d
k.al(d,new B.l(r.a+(l+4),r.b+-6))
k.l()}},
dG(d){return!0}}
var z=a.updateTypes(["~(to)","j(nE)","E(nE)","i(nE,nE)"])
A.bEq.prototype={
$0(){var x=0,w=B.J(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.F(function(d,e){if(d===1)return B.G(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.aE($.aM,t)
p=new B.bx(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.qL(o,"load",new A.bEl(p),!1,u)
B.qL(o,"error",new A.bEm(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.w(q.oM(C.rK,new A.bEe()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bN7=null
v=!1
x=1
break
case 1:return B.H(v,w)}})
return B.I($async$$0,w)},
$S:76}
A.bEl.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dL(b.G.YomuGarden3D!=null)},
$S:4}
A.bEm.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dL(!1)},
$S:4}
A.bEe.prototype={
$0(){return!1},
$S:43}
A.beP.prototype={
$1(d){var x=B.bKg()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:110}
A.beN.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bie(d)},
$S:136}
A.beO.prototype={
$1(d){return this.a.zu()},
$S:32}
A.bDj.prototype={
$0(){var x=B.aaJ("discoveryPage.garden",D.b0W)
x.dj()
return x},
$S:178}
A.bjK.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.bjL.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.a,r=s.z==null?$.a4L().gtl():$.a4L().gAt(),q=B.b(r.slice(0),B.D(r))
r=B.b([],y.p)
for(x=q.length,w=this.b,v=0;v<q.length;q.length===x||(0,B.x)(q),++v){u=q[v]
if(u==="scene")r.push(new B.l7(0,0,0,0,t,t,new B.ly($.a4L(),u,w,t),t))
else r.push(s.b6j())}return new B.d8(C.b_,t,C.ba,C.B,r,t)},
$S:328}
A.bjO.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.L(x,0,4):""},
$S:z+1}
A.bjP.prototype={
$1(d){return d.length!==0},
$S:9}
A.bjQ.prototype={
$1(d){var x=this.a
return x.D(new A.bjN(x))},
$S:5}
A.bjN.prototype={
$0(){return this.a.z=null},
$S:0}
A.bjR.prototype={
$1(d){var x=this.a
return x.D(new A.bjM(x,this.b))},
$S:5}
A.bjM.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.bjI.prototype={
$1(d){return this.a.x=1},
$S:234}
A.bjJ.prototype={
$1(d){var x=this.a
x.D(new A.bjF(x,d))},
$S:235}
A.bjF.prototype={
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
A.bjH.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.D(a2).h("az<1>")
a2=B.A(new B.az(a2,new A.bjG(a0),a1),a1.h("O.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.x)(a2),++v){u=a2[v]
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
for(a1=a0.e,x=a1.length,v=0;v<a1.length;a1.length===x||(0,B.x)(a1),++v){w=a1[v]
h=w.a
g=w.b
if(e.ak(a0.d[h])&&e.ak(a0.d[g])){w=e.i(0,a0.d[h])
w.toString
t=e.i(0,a0.d[g])
t.toString
d.push(new B.a0(w,t))}}e=this.b
a1=e.CW
if(a1==null)a1=e.y
return a0.afH(B.eD(f,f,f,new A.amk(a2,d,e.b,a1,e.k3,f),C.U))},
$S:79}
A.bjG.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.Y(d.a.e,x)},
$S:z+2}
A.bjU.prototype={
$0(){return B.eo(this.a).ec("/",null)},
$S:0}
A.bjV.prototype={
$0(){var x=this.a
return x.D(new A.bjT(x))},
$S:0}
A.bjT.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bjW.prototype={
$1(d){var x=B.dr(2,d,C.S,!1)
return B.eo(this.a).ec("/journal/"+x+"/",null)},
$S:11}
A.bjX.prototype={
$0(){var x=this.a
if(x.c!=null)x.D(new A.bjS(x))},
$S:0}
A.bjS.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.beQ.prototype={
$2(d,e){return C.h.bE(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.a_9.prototype,"gaTl","aTm",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.L,[A.yy,A.nE])
x(B.pz,[A.bEq,A.bEe,A.bDj,A.bjK,A.bjN,A.bjM,A.bjF,A.bjU,A.bjV,A.bjT,A.bjX,A.bjS])
x(B.lY,[A.bEl,A.bEm,A.beP,A.beN,A.beO,A.bjO,A.bjP,A.bjQ,A.bjR,A.bjI,A.bjJ,A.bjG,A.bjW])
x(B.a_,[A.Qr,A.xQ])
x(B.a3,[A.amj,A.a_9])
x(B.uh,[A.bjL,A.bjH,A.beQ])
w(A.amk,B.GJ)})()
B.zW(b.typeUniverse,JSON.parse('{"Qr":{"a_":[],"k":[]},"amj":{"a3":["Qr"]},"xQ":{"a_":[],"k":[]},"a_9":{"a3":["xQ"]},"amk":{"aD":[]}}'))
var y=(function rtii(){var x=B.a7
return{S:x("y<B<i>>"),J:x("y<q<j,L>>"),n:x("y<+(i,i)>"),p:x("y<k>"),P:x("y<nE>"),t:x("y<i>"),Q:x("B<L>"),w:x("l4"),K:x("L"),X:x("yy<T>"),N:x("j"),a:x("bx<E>"),h:x("Z6<br>"),k:x("aE<E>"),o:x("nE"),y:x("E"),q:x("i"),O:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bYf=new B.at("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.aL,null,null,null,null,null,null,null)
D.bFa=new B.aq(C.i3,D.bYf,null)
D.ask=new B.fG(C.I,null,null,D.bFa,null)
D.aY4=new B.bk("scene","\u661f\u56fe\u573a\u666f",C.fU)
D.aYb=new B.bk("yearFilter","\u5e74\u4efd\u65f6\u5149\u673a\u7b5b\u9009",C.j6)
D.b0W=x([D.aY4,D.aYb],B.a7("y<bk>"))
D.b4R=x([],y.P)
D.b4S=x([],y.n)
D.bXJ=new B.at("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bN7=null
$.bWI=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cyD","a4L",()=>new A.bDj().$0())})()};
(a=>{a["qrP44f0kjs0a0dbxjDVBscxRwbA="]=a.current})($__dart_deferred_initializers__);