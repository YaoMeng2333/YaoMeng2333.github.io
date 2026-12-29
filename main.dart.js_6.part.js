((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={ya:function ya(d,e,f){this.a=d
this.b=e
this.$ti=f},
cjM(){var x=$.bKv
return x==null?$.bKv=new A.bC9().$0():x},
bC9:function bC9(){},
bC4:function bC4(d){this.a=d},
bC5:function bC5(d){this.a=d},
bBY:function bBY(){},
PY:function PY(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
alD:function alD(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
bdd:function bdd(d){this.a=d},
bdb:function bdb(d){this.a=d},
bdc:function bdc(d){this.a=d},
c9I(){return new A.xs(null)},
xs:function xs(d){this.a=d},
nn:function nn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
Zy:function Zy(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
bi0:function bi0(d,e,f){this.a=d
this.b=e
this.c=f},
bi3:function bi3(){},
bi4:function bi4(){},
bi5:function bi5(d){this.a=d},
bi2:function bi2(d){this.a=d},
bi6:function bi6(d,e){this.a=d
this.b=e},
bi1:function bi1(d,e){this.a=d
this.b=e},
bhZ:function bhZ(d){this.a=d},
bi_:function bi_(d){this.a=d},
bhW:function bhW(d,e){this.a=d
this.b=e},
bhY:function bhY(d,e){this.a=d
this.b=e},
bhX:function bhX(d){this.a=d},
bi9:function bi9(d){this.a=d},
bia:function bia(d){this.a=d},
bi8:function bi8(d){this.a=d},
bib:function bib(d){this.a=d},
bic:function bic(d){this.a=d},
bi7:function bi7(d){this.a=d},
alE:function alE(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
bde:function bde(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[9]
A=a.updateHolder(c[4],A)
D=c[14]
A.ya.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.ya&&this.a===e.a&&this.b===e.b},
gv(d){return B.bJ5(C.h.gv(this.a),C.h.gv(this.b),0)},
a4(d,e){var x=this.$ti,w=x.c
return new A.ya(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.ya(w.a(this.a-e.a),w.a(this.b-e.b),x)},
ao(d,e){var x=this.$ti,w=x.c
return new A.ya(w.a(this.a*e),w.a(this.b*e),x)}}
A.PY.prototype={
Y(){return new A.alD()},
bha(d){return this.x.$1(d)},
Qc(){return this.y.$0()}}
A.alD.prototype={
gabL(){var x,w=this.d
if(w===$){x=$.bU0
$.bU0=x+1
w=this.d="yomu-garden3d-"+x}return w},
ap(){this.aH()
$.a44()
var x=this.gabL()
$.qI().xV(x,new A.bdd(this),!0)},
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
Kd(d){return this.aU4(d)},
aU4(d){var x=0,w=B.K(y.H),v,u=this,t,s,r,q,p
var $async$Kd=B.G(function(e,f){if(e===1)return B.H(f,w)
for(;;)switch(x){case 0:x=3
return B.z(A.cjM(),$async$Kd)
case 3:p=f
if(u.c==null||d!==u.w){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Qc()
x=1
break}s=u.a
s=B.aM(B.r(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fw(new A.bdb(u))],y.N,y.O))
s.toString
B.fk(s)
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
G(d){return new B.B8(this.gabL(),new A.bdc(this),null,C.uh,null)}}
A.xs.prototype={
Y(){return new A.Zy(D.b29,D.b2b)}}
A.nn.prototype={}
A.Zy.prototype={
W9(d){return"#"+C.b.im(C.f.i2(d.q()&16777215,16),6,"0")},
gaLL(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.w)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.L(q,0,4):""
p=s.b
n.push(B.r(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.w)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.cy.xc(B.r(["nodes",n,"edges",x],v,y.Q),null)}return n},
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
g=C.j3
x=6
break
case 3:x=2
break
case 6:q=J.tD(g,120).ek(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.nn(q[n],new A.ya(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.k))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.ko(o,B.D(o).c)
m=q[h].r
m=o.nj(B.ko(m,B.D(m).c))
if(m.gcO(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.D(new A.bi0(s,p,j))
case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$KQ,w)},
aSu(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.w)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dB(2,t.a.a,C.U,!1)
B.el(x).ec("/journal/"+w+"/",null)}},
al1(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.F(r,new A.bi3(),B.D(r).h("F<1,j>")).oW(0,new A.bi4())
r=B.dN(r,r.$ti.h("O.E"))
x=B.B(r,B.u(r).c)
C.c.kO(x)
r=B.b([B.NS(s,D.bUB,new A.bi5(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.w)(x),++v){u=x[v]
r.push(B.NS(s,B.X(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.bi6(t,u),t.z===u,s))}return B.iE(12,B.eD(C.as,r,C.bg,0,8),s,s,16,16,s,s)},
aGs(d){var x=this,w=null
return B.fX(w,B.jt(new A.bhY(x,d)),C.aA,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.bhZ(x),new A.bi_(x),w,w,w,w,w,w,w,x.gaSt(),w,w,w,w,w,w,!1,C.bu)},
G(d){var x,w,v,u,t,s,r=this,q=null,p=B.v(d).ax,o=B.aQ(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.X(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.c5(q,q,q,C.m6,q,q,q,new A.bi9(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.c5(q,q,q,B.c4(x?C.z5:C.yP,q,q,q),q,q,q,new A.bia(r),q,q,q,s,q))
w=E.Ne(t,v,w)
if(r.y)v=C.hG
else if(r.d.length===0)v=D.arl
else if(x){v=r.gaLL()
t=r.W9(p.b)
s=p.CW
v=new B.d8(C.b0,q,C.b5,C.B,B.b([B.id(0,new A.PY(v,t,r.W9(s==null?p.y:s),r.W9(p.k3),o,r.z,new A.bib(d),new A.bic(r),q)),r.al1()],u),q)}else v=r.aGs(p)
return B.rR(w,v,q)}}
A.alE.prototype={
ak(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a4()
x=B.ax()
w=j.d
x.r=w.F(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.w)(v),++s){r=v[s]
d.cg(t[r.a].d,t[r.b].d,x)}$.a4()
q=B.ax()
q.r=j.e.F(0.18).gp()
q.b=C.a9
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.pR(B.oe(p,u*n,v*n),q)}v=B.B(t,y.o)
C.c.dR(v,new A.bde())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.w)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a4()
o=new B.cw(C.a8,C.T,C.ah,C.ak,C.ae)
o.r=w.F(0.14).gp()
d.c_(r,l*2.2,o)
o=m.d
r=new B.cw(C.a8,C.T,C.ah,C.ak,C.ae)
r.r=w.gp()
d.c_(o,l,r)
r=m.d
o=new B.cw(C.a8,C.T,C.ah,C.ak,C.ae)
o.r=C.l.F(0.9).gp()
d.c_(r,l*0.45,o)
k=new B.eO(new B.cN(m.a.b,i,i,C.a5,i,i,i,i,i,i,new B.U(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.N,C.Q,new B.e8(1),"\u2026",i,1,i,C.a_,i,C.ag)
k.uZ(120)
r=m.d
k.ak(d,new B.l(r.a+(l+4),r.b+-6))
k.l()}},
dC(d){return!0}}
var z=a.updateTypes(["~(t4)","j(nn)","E(nn)","i(nn,nn)"])
A.bC9.prototype={
$0(){var x=0,w=B.K(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.G(function(d,e){if(d===1)return B.H(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.aD($.aK,t)
p=new B.bv(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.qw(o,"load",new A.bC4(p),!1,u)
B.qw(o,"error",new A.bC5(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.oI(C.rm,new A.bBY()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bKv=null
v=!1
x=1
break
case 1:return B.I(v,w)}})
return B.J($async$$0,w)},
$S:71}
A.bC4.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dJ(b.G.YomuGarden3D!=null)},
$S:4}
A.bC5.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dJ(!1)},
$S:4}
A.bBY.prototype={
$0(){return!1},
$S:43}
A.bdd.prototype={
$1(d){var x=B.bHI()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:134}
A.bdb.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bha(d)},
$S:136}
A.bdc.prototype={
$1(d){return this.a.zd()},
$S:31}
A.bi0.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.bi3.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.L(x,0,4):""},
$S:z+1}
A.bi4.prototype={
$1(d){return d.length!==0},
$S:9}
A.bi5.prototype={
$1(d){var x=this.a
return x.D(new A.bi2(x))},
$S:7}
A.bi2.prototype={
$0(){return this.a.z=null},
$S:0}
A.bi6.prototype={
$1(d){var x=this.a
return x.D(new A.bi1(x,this.b))},
$S:7}
A.bi1.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.bhZ.prototype={
$1(d){return this.a.x=1},
$S:274}
A.bi_.prototype={
$1(d){var x=this.a
x.D(new A.bhW(x,d))},
$S:275}
A.bhW.prototype={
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
A.bhY.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.D(a2).h("aF<1>")
a2=B.B(new B.aF(a2,new A.bhX(a0),a1),a1.h("O.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.w)(a2),++v){u=a2[v]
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
if(e.ai(a0.d[h])&&e.ai(a0.d[g])){w=e.i(0,a0.d[h])
w.toString
t=e.i(0,a0.d[g])
t.toString
d.push(new B.a0(w,t))}}e=this.b
a1=e.CW
if(a1==null)a1=e.y
return new B.d8(C.b0,f,C.b5,C.B,B.b([B.id(0,B.ep(f,f,f,new A.alE(a2,d,e.b,a1,e.k3,f),C.S)),a0.al1()],y.p),f)},
$S:967}
A.bhX.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.X(d.a.e,x)},
$S:z+2}
A.bi9.prototype={
$0(){return B.el(this.a).ec("/",null)},
$S:0}
A.bia.prototype={
$0(){var x=this.a
return x.D(new A.bi8(x))},
$S:0}
A.bi8.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bib.prototype={
$1(d){var x=B.dB(2,d,C.U,!1)
return B.el(this.a).ec("/journal/"+x+"/",null)},
$S:11}
A.bic.prototype={
$0(){var x=this.a
if(x.c!=null)x.D(new A.bi7(x))},
$S:0}
A.bi7.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.bde.prototype={
$2(d,e){return C.h.bD(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.Zy.prototype,"gaSt","aSu",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.L,[A.ya,A.nn])
x(B.qW,[A.bC9,A.bBY,A.bi0,A.bi2,A.bi1,A.bhW,A.bi9,A.bia,A.bi8,A.bic,A.bi7])
x(B.lJ,[A.bC4,A.bC5,A.bdd,A.bdb,A.bdc,A.bi3,A.bi4,A.bi5,A.bi6,A.bhZ,A.bi_,A.bhX,A.bib])
x(B.a_,[A.PY,A.xs])
x(B.a3,[A.alD,A.Zy])
x(B.u0,[A.bhY,A.bde])
w(A.alE,B.Gj)})()
B.EU(b.typeUniverse,JSON.parse('{"PY":{"a_":[],"k":[]},"alD":{"a3":["PY"]},"xs":{"a_":[],"k":[]},"Zy":{"a3":["xs"]},"alE":{"aC":[]}}'))
var y=(function rtii(){var x=B.a8
return{S:x("x<A<i>>"),J:x("x<q<j,L>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<nn>"),t:x("x<i>"),Q:x("A<L>"),w:x("kV"),K:x("L"),X:x("ya<V>"),N:x("j"),a:x("bv<E>"),h:x("Yw<bp>"),k:x("aD<E>"),o:x("nn"),y:x("E"),q:x("i"),O:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bV6=new B.av("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.aJ,null,null,null,null,null,null,null)
D.bCf=new B.aq(C.i2,D.bV6,null)
D.arl=new B.fV(C.L,null,null,D.bCf,null)
D.b29=x([],y.P)
D.b2b=x([],y.n)
D.bUB=new B.av("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bKv=null
$.bU0=0})()};
(a=>{a["jnoYswGOaFI79QEn5ueC6tw1ycE="]=a.current})($__dart_deferred_initializers__);