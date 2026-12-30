((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,F,A={yw:function yw(d,e,f){this.a=d
this.b=e
this.$ti=f},
cmB(){var x=$.bN1
return x==null?$.bN1=new A.bEk().$0():x},
bEk:function bEk(){},
bEf:function bEf(d){this.a=d},
bEg:function bEg(d){this.a=d},
bE8:function bE8(){},
Qq:function Qq(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
amh:function amh(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
beN:function beN(d){this.a=d},
beL:function beL(d){this.a=d},
beM:function beM(d){this.a=d},
ccr(){return new A.xO(null)},
bDd:function bDd(){},
xO:function xO(d){this.a=d},
nF:function nF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
a_7:function a_7(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
bjF:function bjF(d,e,f){this.a=d
this.b=e
this.c=f},
bjG:function bjG(d,e){this.a=d
this.b=e},
bjJ:function bjJ(){},
bjK:function bjK(){},
bjL:function bjL(d){this.a=d},
bjI:function bjI(d){this.a=d},
bjM:function bjM(d,e){this.a=d
this.b=e},
bjH:function bjH(d,e){this.a=d
this.b=e},
bjD:function bjD(d){this.a=d},
bjE:function bjE(d){this.a=d},
bjA:function bjA(d,e){this.a=d
this.b=e},
bjC:function bjC(d,e){this.a=d
this.b=e},
bjB:function bjB(d){this.a=d},
bjP:function bjP(d){this.a=d},
bjQ:function bjQ(d){this.a=d},
bjO:function bjO(d){this.a=d},
bjR:function bjR(d){this.a=d},
bjS:function bjS(d){this.a=d},
bjN:function bjN(d){this.a=d},
ami:function ami(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
beO:function beO(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[10]
F=c[9]
A=a.updateHolder(c[4],A)
D=c[16]
A.yw.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.yw&&this.a===e.a&&this.b===e.b},
gv(d){return B.bLA(C.h.gv(this.a),C.h.gv(this.b),0)},
a3(d,e){var x=this.$ti,w=x.c
return new A.yw(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.yw(w.a(this.a-e.a),w.a(this.b-e.b),x)},
ap(d,e){var x=this.$ti,w=x.c
return new A.yw(w.a(this.a*e),w.a(this.b*e),x)}}
A.Qq.prototype={
Z(){return new A.amh()},
bia(d){return this.x.$1(d)},
QM(){return this.y.$0()}}
A.amh.prototype={
gaco(){var x,w=this.d
if(w===$){x=$.bWC
$.bWC=x+1
w=this.d="yomu-garden3d-"+x}return w},
ar(){this.aF()
$.a4I()
var x=this.gaco()
$.qY().y6(x,new A.beN(this),!0)},
zv(){var x=0,w=B.J(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zv=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
q=r.w
u=4
x=7
return B.w(r.KI(q),$async$zv)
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
if(r.c!=null&&!J.e(q,r.w)&&r.f==null)r.zv()
x=s.pop()
break
case 6:case 1:return B.H(v,w)
case 2:return B.G(t.at(-1),w)}})
return B.I($async$zv,w)},
KI(d){return this.aUT(d)},
aUT(d){var x=0,w=B.J(y.H),v,u=this,t,s,r,q,p
var $async$KI=B.F(function(e,f){if(e===1)return B.G(f,w)
for(;;)switch(x){case 0:x=3
return B.w(A.cmB(),$async$KI)
case 3:p=f
if(u.c==null||d!==u.w){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.QM()
x=1
break}s=u.a
s=B.aO(B.r(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fD(new A.beL(u))],y.N,y.O))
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
u.zv()
return}x=x.w
if(d.w!=x)try{v=u.f
if(v!=null)v.setYear(x)}catch(w){u.a.QM()}},
l(){var x,w,v=this;++v.w
try{x=v.f
if(x!=null)x.dispose()}catch(w){}v.f=null
v.an()},
H(d){return new B.Bz(this.gaco(),new A.beM(this),null,C.uJ,null)}}
A.xO.prototype={
Z(){return new A.a_7(D.b4R,D.b4S)}}
A.nF.prototype={}
A.a_7.prototype={
WO(d){return"#"+C.b.im(C.e.hN(d.t()&16777215,16),6,"0")},
gaMz(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.x)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.L(q,0,4):""
p=s.b
n.push(B.r(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.x)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.cf.uU(B.r(["nodes",n,"edges",x],v,y.Q),null)}return n},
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
g=C.ja
x=6
break
case 3:x=2
break
case 6:q=J.tX(g,120).ek(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.nF(q[n],new A.yw(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.k))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.j9(o,B.D(o).c)
m=q[h].r
m=o.nm(B.j9(m,B.D(m).c))
if(m.gcS(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.C(new A.bjF(s,p,j))
case 1:return B.H(v,w)
case 2:return B.G(t.at(-1),w)}})
return B.I($async$Lm,w)},
aTi(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.x)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dr(2,t.a.a,C.S,!1)
B.en(x).ec("/journal/"+w+"/",null)}},
afD(d){return new B.hF(new A.bjG(this,d),null,$.a4J(),null)},
b6e(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.K(r,new A.bjJ(),B.D(r).h("K<1,j>")).p0(0,new A.bjK())
r=B.dU(r,r.$ti.h("N.E"))
x=B.A(r,B.u(r).c)
C.c.kk(x)
r=B.b([B.ra(s,D.bXJ,new A.bjL(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.x)(x),++v){u=x[v]
r.push(B.ra(s,B.V(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.bjM(t,u),t.z===u,s))}return B.iK(12,B.eb(C.ao,r,C.b6,0,8),s,s,16,16,s,s)},
aHd(d){var x=this,w=null
return B.h_(w,B.jY(new A.bjC(x,d)),C.ax,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.bjD(x),new A.bjE(x),w,w,w,w,w,w,w,x.gaTh(),w,w,w,w,w,w,!1,C.bu)},
H(d){var x,w,v,u,t,s=this,r=null,q=B.v(d).ax,p=B.aT(d,r,y.w).w.ax
if(s.Q)x=!p
else x=!1
w=B.V(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",r,r,r,r,r,r,r,r)
v=B.bP(r,r,r,C.mk,r,r,r,new A.bjP(d),r,r,r,r,r)
u=B.b([new F.n7($.a4J(),"\u82b1\u56ed\u9875\u5185\u90e8\u6a21\u5757",r),new F.n7($.wN(),"\u53d1\u73b0\u9875\u6a21\u5757",r)],y.p)
t=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
u.push(B.bP(r,r,r,B.c4(x?C.kB:C.oo,r,r,r),r,r,r,new A.bjQ(s),r,r,r,t,r))
w=E.NJ(u,v,w)
if(s.y)v=C.hH
else if(s.d.length===0)v=D.asl
else if(x){v=s.gaMz()
u=s.WO(q.b)
t=q.CW
v=s.afD(new A.Qq(v,u,s.WO(t==null?q.y:t),s.WO(q.k3),p,s.z,new A.bjR(d),new A.bjS(s),r))}else v=s.aHd(q)
return B.t7(w,new E.v3(v,r),r)}}
A.ami.prototype={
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
d.pW(B.nn(p,u*n,v*n),q)}v=B.A(t,y.o)
C.c.dN(v,new A.beO())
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
k=new B.eV(new B.cQ(m.a.b,i,i,C.a5,i,i,i,i,i,i,new B.W(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.N,C.Q,new B.ec(1),"\u2026",i,1,i,C.a2,i,C.ai)
k.v8(120)
r=m.d
k.al(d,new B.l(r.a+(l+4),r.b+-6))
k.l()}},
dG(d){return!0}}
var z=a.updateTypes(["~(tn)","j(nF)","E(nF)","i(nF,nF)"])
A.bEk.prototype={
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
B.qL(o,"load",new A.bEf(p),!1,u)
B.qL(o,"error",new A.bEg(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.w(q.oM(C.rK,new A.bE8()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bN1=null
v=!1
x=1
break
case 1:return B.H(v,w)}})
return B.I($async$$0,w)},
$S:75}
A.bEf.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dL(b.G.YomuGarden3D!=null)},
$S:4}
A.bEg.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dL(!1)},
$S:4}
A.bE8.prototype={
$0(){return!1},
$S:45}
A.beN.prototype={
$1(d){var x=B.bKa()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:131}
A.beL.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bia(d)},
$S:137}
A.beM.prototype={
$1(d){return this.a.zv()},
$S:31}
A.bDd.prototype={
$0(){var x=B.aaH("discoveryPage.garden",D.b0W)
x.dj()
return x},
$S:179}
A.bjF.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.bjG.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.a,r=s.z==null?$.a4J().gtl():$.a4J().gAt(),q=B.b(r.slice(0),B.D(r))
r=B.b([],y.p)
for(x=q.length,w=this.b,v=0;v<q.length;q.length===x||(0,B.x)(q),++v){u=q[v]
if(u==="scene")r.push(new B.l7(0,0,0,0,t,t,new B.ly($.a4J(),u,w,t),t))
else r.push(s.b6e())}return new B.dc(C.b_,t,C.ba,C.B,r,t)},
$S:167}
A.bjJ.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.L(x,0,4):""},
$S:z+1}
A.bjK.prototype={
$1(d){return d.length!==0},
$S:9}
A.bjL.prototype={
$1(d){var x=this.a
return x.C(new A.bjI(x))},
$S:5}
A.bjI.prototype={
$0(){return this.a.z=null},
$S:0}
A.bjM.prototype={
$1(d){var x=this.a
return x.C(new A.bjH(x,this.b))},
$S:5}
A.bjH.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.bjD.prototype={
$1(d){return this.a.x=1},
$S:235}
A.bjE.prototype={
$1(d){var x=this.a
x.C(new A.bjA(x,d))},
$S:236}
A.bjA.prototype={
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
A.bjC.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.D(a2).h("az<1>")
a2=B.A(new B.az(a2,new A.bjB(a0),a1),a1.h("N.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.x)(a2),++v){u=a2[v]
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
return a0.afD(B.eD(f,f,f,new A.ami(a2,d,e.b,a1,e.k3,f),C.U))},
$S:78}
A.bjB.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.Y(d.a.e,x)},
$S:z+2}
A.bjP.prototype={
$0(){return B.en(this.a).ec("/",null)},
$S:0}
A.bjQ.prototype={
$0(){var x=this.a
return x.C(new A.bjO(x))},
$S:0}
A.bjO.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bjR.prototype={
$1(d){var x=B.dr(2,d,C.S,!1)
return B.en(this.a).ec("/journal/"+x+"/",null)},
$S:11}
A.bjS.prototype={
$0(){var x=this.a
if(x.c!=null)x.C(new A.bjN(x))},
$S:0}
A.bjN.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.beO.prototype={
$2(d,e){return C.h.bE(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.a_7.prototype,"gaTh","aTi",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.L,[A.yw,A.nF])
x(B.py,[A.bEk,A.bE8,A.bDd,A.bjF,A.bjI,A.bjH,A.bjA,A.bjP,A.bjQ,A.bjO,A.bjS,A.bjN])
x(B.lY,[A.bEf,A.bEg,A.beN,A.beL,A.beM,A.bjJ,A.bjK,A.bjL,A.bjM,A.bjD,A.bjE,A.bjB,A.bjR])
x(B.a_,[A.Qq,A.xO])
x(B.a3,[A.amh,A.a_7])
x(B.ug,[A.bjG,A.bjC,A.beO])
w(A.ami,B.GI)})()
B.zU(b.typeUniverse,JSON.parse('{"Qq":{"a_":[],"k":[]},"amh":{"a3":["Qq"]},"xO":{"a_":[],"k":[]},"a_7":{"a3":["xO"]},"ami":{"aD":[]}}'))
var y=(function rtii(){var x=B.a7
return{S:x("y<B<i>>"),J:x("y<q<j,L>>"),n:x("y<+(i,i)>"),p:x("y<k>"),P:x("y<nF>"),t:x("y<i>"),Q:x("B<L>"),w:x("l4"),K:x("L"),X:x("yw<X>"),N:x("j"),a:x("bx<E>"),h:x("Z5<br>"),k:x("aE<E>"),o:x("nF"),y:x("E"),q:x("i"),O:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bYf=new B.at("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.aL,null,null,null,null,null,null,null)
D.bFa=new B.aq(C.i3,D.bYf,null)
D.asl=new B.fG(C.I,null,null,D.bFa,null)
D.aY4=new B.bk("scene","\u661f\u56fe\u573a\u666f",C.fU)
D.aYb=new B.bk("yearFilter","\u5e74\u4efd\u65f6\u5149\u673a\u7b5b\u9009",C.j7)
D.b0W=x([D.aY4,D.aYb],B.a7("y<bk>"))
D.b4R=x([],y.P)
D.b4S=x([],y.n)
D.bXJ=new B.at("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bN1=null
$.bWC=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cyw","a4J",()=>new A.bDd().$0())})()};
(a=>{a["W+Jaemb8f9Ic2SkVhNq71WOpeRk="]=a.current})($__dart_deferred_initializers__);