((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={y7:function y7(d,e,f){this.a=d
this.b=e
this.$ti=f},
cjk(){var x=$.bK6
return x==null?$.bK6=new A.bBM().$0():x},
bBM:function bBM(){},
bBH:function bBH(d){this.a=d},
bBI:function bBI(d){this.a=d},
bBA:function bBA(){},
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
alB:function alB(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
bda:function bda(d){this.a=d},
bd8:function bd8(d){this.a=d},
bd9:function bd9(d){this.a=d},
c9h(){return new A.xr(null)},
xr:function xr(d){this.a=d},
nn:function nn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
Zv:function Zv(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
bhT:function bhT(d,e,f){this.a=d
this.b=e
this.c=f},
bhW:function bhW(){},
bhX:function bhX(){},
bhY:function bhY(d){this.a=d},
bhV:function bhV(d){this.a=d},
bhZ:function bhZ(d,e){this.a=d
this.b=e},
bhU:function bhU(d,e){this.a=d
this.b=e},
bhR:function bhR(d){this.a=d},
bhS:function bhS(d){this.a=d},
bhO:function bhO(d,e){this.a=d
this.b=e},
bhQ:function bhQ(d,e){this.a=d
this.b=e},
bhP:function bhP(d){this.a=d},
bi1:function bi1(d){this.a=d},
bi2:function bi2(d){this.a=d},
bi0:function bi0(d){this.a=d},
bi3:function bi3(d){this.a=d},
bi4:function bi4(d){this.a=d},
bi_:function bi_(d){this.a=d},
alC:function alC(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
bdb:function bdb(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[9]
A=a.updateHolder(c[4],A)
D=c[14]
A.y7.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.y7&&this.a===e.a&&this.b===e.b},
gv(d){return B.bIH(C.h.gv(this.a),C.h.gv(this.b),0)},
a4(d,e){var x=this.$ti,w=x.c
return new A.y7(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.y7(w.a(this.a-e.a),w.a(this.b-e.b),x)},
ao(d,e){var x=this.$ti,w=x.c
return new A.y7(w.a(this.a*e),w.a(this.b*e),x)}}
A.PV.prototype={
Y(){return new A.alB()},
bh4(d){return this.x.$1(d)},
Qc(){return this.y.$0()}}
A.alB.prototype={
gabK(){var x,w=this.d
if(w===$){x=$.bTD
$.bTD=x+1
w=this.d="yomu-garden3d-"+x}return w},
ap(){this.aH()
$.a42()
var x=this.gabK()
$.qC().xV(x,new A.bda(this),!0)},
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
if(r.c!=null&&J.e(q,r.w))r.a.Qc()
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
Kd(d){return this.aU0(d)},
aU0(d){var x=0,w=B.K(y.H),v,u=this,t,s,r,q,p
var $async$Kd=B.G(function(e,f){if(e===1)return B.H(f,w)
for(;;)switch(x){case 0:x=3
return B.z(A.cjk(),$async$Kd)
case 3:p=f
if(u.c==null||d!==u.w){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Qc()
x=1
break}s=u.a
s=B.aM(B.r(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fx(new A.bd8(u))],y.N,y.O))
s.toString
B.fl(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.Qc()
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
if(v!=null)v.setYear(x)}catch(w){u.a.Qc()}},
l(){var x,w,v=this;++v.w
try{x=v.f
if(x!=null)x.dispose()}catch(w){}v.f=null
v.an()},
F(d){return new B.B4(this.gabK(),new A.bd9(this),null,C.ud,null)}}
A.xr.prototype={
Y(){return new A.Zv(D.b1G,D.b1I)}}
A.nn.prototype={}
A.Zv.prototype={
W8(d){return"#"+C.b.im(C.e.i0(d.q()&16777215,16),6,"0")},
gaLH(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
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
return B.z(B.nV(120,null),$async$KQ)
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
case 6:q=J.ty(g,120).ek(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.nn(q[n],new A.y7(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.ko(o,B.D(o).c)
m=q[h].r
m=o.nj(B.ko(m,B.D(m).c))
if(m.gcO(m))j.push(new B.a1(n,h))}if(s.c==null){x=1
break}s.E(new A.bhT(s,p,j))
case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$KQ,w)},
aSq(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.w)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dz(2,t.a.a,C.T,!1)
B.el(x).ec("/journal/"+w+"/",null)}},
akZ(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.F(r,new A.bhW(),B.D(r).h("F<1,j>")).oW(0,new A.bhX())
r=B.dM(r,r.$ti.h("O.E"))
x=B.C(r,B.u(r).c)
C.c.kN(x)
r=B.b([B.a5q(s,D.bTR,new A.bhY(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.w)(x),++v){u=x[v]
r.push(B.a5q(s,B.Y(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.bhZ(t,u),t.z===u,s))}return B.iD(12,B.eD(C.ar,r,C.bg,0,8),s,s,16,16,s,s)},
aGo(d){var x=this,w=null
return B.fX(w,B.jr(new A.bhQ(x,d)),C.aA,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.bhR(x),new A.bhS(x),w,w,w,w,w,w,w,x.gaSp(),w,w,w,w,w,w,!1,C.bu)},
F(d){var x,w,v,u,t,s,r=this,q=null,p=B.v(d).ax,o=B.aS(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.Y(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.c6(q,q,q,C.m4,q,q,q,new A.bi1(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.c6(q,q,q,B.c5(x?C.Lb:C.yJ,q,q,q),q,q,q,new A.bi2(r),q,q,q,s,q))
w=E.Nc(t,v,w)
if(r.y)v=C.hF
else if(r.d.length===0)v=D.ar8
else if(x){v=r.gaLH()
t=r.W8(p.b)
s=p.CW
v=new B.d8(C.b0,q,C.b5,C.B,B.b([B.hU(0,new A.PV(v,t,r.W8(s==null?p.y:s),r.W8(p.k3),o,r.z,new A.bi3(d),new A.bi4(r),q)),r.akZ()],u),q)}else v=r.aGo(p)
return B.rM(w,v,q)}}
A.alC.prototype={
ak(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a4()
x=B.ax()
w=j.d
x.r=w.I(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.w)(v),++s){r=v[s]
d.cg(t[r.a].d,t[r.b].d,x)}$.a4()
q=B.ax()
q.r=j.e.I(0.18).gp()
q.b=C.a9
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.od(B.n6(p,u*n,v*n),q)}v=B.C(t,y.o)
C.c.dR(v,new A.bdb())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.w)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a4()
o=new B.cw(C.a7,C.S,C.ah,C.ak,C.ae)
o.r=w.I(0.14).gp()
d.c2(r,l*2.2,o)
o=m.d
r=new B.cw(C.a7,C.S,C.ah,C.ak,C.ae)
r.r=w.gp()
d.c2(o,l,r)
r=m.d
o=new B.cw(C.a7,C.S,C.ah,C.ak,C.ae)
o.r=C.l.I(0.9).gp()
d.c2(r,l*0.45,o)
k=new B.eO(new B.cM(m.a.b,i,i,C.a8,i,i,i,i,i,i,new B.U(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.M,C.Q,new B.e7(1),"\u2026",i,1,i,C.a_,i,C.ag)
k.uZ(120)
r=m.d
k.ak(d,new B.l(r.a+(l+4),r.b+-6))
k.l()}},
dB(d){return!0}}
var z=a.updateTypes(["~(t_)","j(nn)","E(nn)","i(nn,nn)"])
A.bBM.prototype={
$0(){var x=0,w=B.K(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.G(function(d,e){if(d===1)return B.H(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.aC($.aJ,t)
p=new B.bu(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.qq(o,"load",new A.bBH(p),!1,u)
B.qq(o,"error",new A.bBI(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.oI(C.rh,new A.bBA()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bK6=null
v=!1
x=1
break
case 1:return B.I(v,w)}})
return B.J($async$$0,w)},
$S:68}
A.bBH.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dJ(b.G.YomuGarden3D!=null)},
$S:4}
A.bBI.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dJ(!1)},
$S:4}
A.bBA.prototype={
$0(){return!1},
$S:43}
A.bda.prototype={
$1(d){var x=B.bHl()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:124}
A.bd8.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bh4(d)},
$S:133}
A.bd9.prototype={
$1(d){return this.a.zd()},
$S:30}
A.bhT.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.bhW.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.L(x,0,4):""},
$S:z+1}
A.bhX.prototype={
$1(d){return d.length!==0},
$S:9}
A.bhY.prototype={
$1(d){var x=this.a
return x.E(new A.bhV(x))},
$S:7}
A.bhV.prototype={
$0(){return this.a.z=null},
$S:0}
A.bhZ.prototype={
$1(d){var x=this.a
return x.E(new A.bhU(x,this.b))},
$S:7}
A.bhU.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.bhR.prototype={
$1(d){return this.a.x=1},
$S:282}
A.bhS.prototype={
$1(d){var x=this.a
x.E(new A.bhO(x,d))},
$S:281}
A.bhO.prototype={
$0(){var x,w=this.a,v=this.b,u=v.a
w.r=w.r+u.a*0.008
w.f=C.h.W(w.f+u.b*0.008,-1.2,1.2)
v=v.d
u=!1
if(v!==1)if(isFinite(v))if(v>0){u=w.x
u=isFinite(u)&&u>0}if(u){x=w.w*v/w.x
if(isFinite(x))w.w=C.h.W(x,0.5,2.6)
w.x=v}},
$S:0}
A.bhQ.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.D(a2).h("aL<1>")
a2=B.C(new B.aL(a2,new A.bhP(a0),a1),a1.h("O.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.w)(a2),++v){u=a2[v]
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
return new B.d8(C.b0,f,C.b5,C.B,B.b([B.hU(0,B.ep(f,f,f,new A.alC(a2,d,e.b,a1,e.k3,f),C.R)),a0.akZ()],y.p),f)},
$S:966}
A.bhP.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.X(d.a.e,x)},
$S:z+2}
A.bi1.prototype={
$0(){return B.el(this.a).ec("/",null)},
$S:0}
A.bi2.prototype={
$0(){var x=this.a
return x.E(new A.bi0(x))},
$S:0}
A.bi0.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bi3.prototype={
$1(d){var x=B.dz(2,d,C.T,!1)
return B.el(this.a).ec("/journal/"+x+"/",null)},
$S:11}
A.bi4.prototype={
$0(){var x=this.a
if(x.c!=null)x.E(new A.bi_(x))},
$S:0}
A.bi_.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.bdb.prototype={
$2(d,e){return C.h.bD(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.Zv.prototype,"gaSp","aSq",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.L,[A.y7,A.nn])
x(B.qR,[A.bBM,A.bBA,A.bhT,A.bhV,A.bhU,A.bhO,A.bi1,A.bi2,A.bi0,A.bi4,A.bi_])
x(B.lI,[A.bBH,A.bBI,A.bda,A.bd8,A.bd9,A.bhW,A.bhX,A.bhY,A.bhZ,A.bhR,A.bhS,A.bhP,A.bi3])
x(B.a_,[A.PV,A.xr])
x(B.a3,[A.alB,A.Zv])
x(B.tW,[A.bhQ,A.bdb])
w(A.alC,B.Gg)})()
B.ES(b.typeUniverse,JSON.parse('{"PV":{"a_":[],"k":[]},"alB":{"a3":["PV"]},"xr":{"a_":[],"k":[]},"Zv":{"a3":["xr"]},"alC":{"aB":[]}}'))
var y=(function rtii(){var x=B.a8
return{S:x("x<A<i>>"),J:x("x<p<j,L>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<nn>"),t:x("x<i>"),Q:x("A<L>"),w:x("kU"),K:x("L"),X:x("y7<V>"),N:x("j"),a:x("bu<E>"),h:x("Yt<bp>"),k:x("aC<E>"),o:x("nn"),y:x("E"),q:x("i"),O:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bUm=new B.as("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.aJ,null,null,null,null,null,null,null)
D.bBM=new B.ar(C.i1,D.bUm,null)
D.ar8=new B.fV(C.O,null,null,D.bBM,null)
D.b1G=x([],y.P)
D.b1I=x([],y.n)
D.bTR=new B.as("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bK6=null
$.bTD=0})()};
(a=>{a["eCcX/aNRwB4WVZXavNGA2qFoEDA="]=a.current})($__dart_deferred_initializers__);