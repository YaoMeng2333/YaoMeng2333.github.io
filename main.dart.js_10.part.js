((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
P6(d,e,f){var x=A.bUi(d,e,f,0,0,0,0,0,!1)
return new B.dD(x==null?new A.aD7(d,e,f,0,0,0,0,0).$0():x,0,!1)},
aD7:function aD7(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
b2P:function b2P(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b2Q:function b2Q(){},
b2R:function b2R(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b2O:function b2O(){},
afP:function afP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
K0:function K0(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.Bm$=d
_.dt$=e
_.au$=f
_.a=null},
ael:function ael(d,e,f,g,h,i,j){var _=this
_.e8=d
_.y1=e
_.y2=f
_.cE$=g
_.af$=h
_.cW$=i
_.b=_.dy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=j
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
bTa(d,e,f,g,h,i,j){var x=null,w=Math.max(0,g*2-1),v=e==null
v=v?C.wv:x
return new B.Ib(new B.z1(new A.aPf(f,j),w,!0,!0,!0,0,new A.aPg(),x),i,C.Z,!1,e,x,v,x,!1,x,0,d,x,g,C.pE,C.ax,x,x,C.B,C.bs,h)},
bSi(d,e,f,g,h){var x=null
return new A.a9e(d,new B.z1(e,f,!0,!0,!0,0,B.axH(),x),x,C.Z,!1,x,x,g,x,!0,x,0,x,x,f,C.pE,C.ax,x,x,C.B,C.bs,x)},
aPf:function aPf(d,e){this.a=d
this.b=e},
aPg:function aPg(){},
a9e:function a9e(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
_.to=d
_.x1=e
_.dx=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k
_.w=l
_.x=m
_.y=n
_.z=o
_.Q=p
_.as=q
_.at=r
_.ax=s
_.ay=t
_.ch=u
_.CW=v
_.cx=w
_.cy=x
_.a=a0},
afO:function afO(d,e,f){this.f=d
this.d=e
this.a=f},
bUi(d,e,f,g,h,i,j,k,l){var x,w,v,u=e-1
if(0<=d&&d<100){d+=400
u-=4800}x=C.e.bg(k,1000)
j+=C.e.cO(k-x,1000)
w=l?Date.UTC(d,u,f,g,h,i,j):new Date(d,u,f,g,h,i,j).valueOf()
v=!0
if(!isNaN(w))if(!(w<-864e13))if(!(w>864e13))v=w===864e13&&x!==0
if(v)return null
return w}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[8],A)
D=c[15]
A.b2P.prototype={
auX(d){var x=this.c
return d.NK(this.d,x,x)},
k(d){var x=this
return"SliverGridGeometry("+C.c.aE(B.b(["scrollOffset: "+B.o(x.a),"crossAxisOffset: "+B.o(x.b),"mainAxisExtent: "+B.o(x.c),"crossAxisExtent: "+B.o(x.d)],y.x),", ")+")"}}
A.b2Q.prototype={}
A.b2R.prototype={
avi(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.h.j1(d/x)-1)
return 0},
aNg(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
S8(d){var x=this,w=x.a,v=C.e.bg(d,w)
return new A.b2P(C.e.m7(d,w)*x.b,x.aNg(v*x.c),x.d,x.e)},
anp(d){var x
if(d===0)return 0
x=this.b
return x*(C.e.m7(d-1,this.a)+1)-(x-this.d)}}
A.b2O.prototype={}
A.afP.prototype={
a5N(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=u/x.d
return new A.b2R(v,t+x.b,u+w,t,u,B.pb(d.x))}}
A.K0.prototype={
k(d){return"crossAxisOffset="+B.o(this.w)+"; "+this.aAd(0)}}
A.ael.prototype={
fb(d){if(!(d.b instanceof A.K0))d.b=new A.K0(!1,null,null)},
savy(d){var x,w,v=this
if(v.e8===d)return
x=!0
if(B.M(d)===B.M(v.e8)){w=v.e8
if(w.a===d.a)if(w.b===d.b)if(w.c===d.c)x=w.d!==d.d}if(x)v.a8()
v.e8=d},
AG(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bR(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.U.prototype.gac.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.e8.a5N(a8)
t=u.b
s=t>1e-10?u.a*C.h.m7(w,t):0
r=isFinite(v)?u.avi(v):a7
if(a6.af$!=null){q=a6.b8o(s)
a6.Gu(q,r!=null?a6.b8r(r):0)}else a6.Gu(0,0)
p=u.S8(s)
if(a6.af$==null)if(!a6.alZ(s,p.a)){o=u.anp(a9.gGr())
a6.dy=B.tf(a7,!1,a7,a7,o,0,0,o,a7)
a9.H5()
return}n=p.a
m=n+p.c
t=a6.af$
t.toString
t=t.b
t.toString
l=y.c
t=l.a(t).b
t.toString
k=t-1
t=y.t
j=a7
for(;k>=s;--k){i=u.S8(k)
h=i.c
g=a6.bfv(a8.NK(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.af$
h.toString
h.j8(p.auX(a8))
j=a6.af$
h=j.b
h.toString
t.a(h)
h.a=n
h.w=p.b}h=j.b
h.toString
h=l.a(h).b
h.toString
k=h+1
h=B.u(a6).h("aC.1")
f=r!=null
for(;;){if(!(!f||k<=r)){d=!1
break}i=u.S8(k)
e=i.c
a0=a8.NK(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).au$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.bfu(a0,j)
if(g==null){d=!0
break}}else g.j8(a0)
a1=g.b
a1.toString
t.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
m=Math.max(m,a2+e);++k
j=g}t=a6.cW$
t.toString
t=t.b
t.toString
t=l.a(t).b
t.toString
a3=d?m:a9.ap2(a8,s,t,n,m)
a4=a6.Gn(a8,Math.min(x,n),m)
a5=a6.NZ(a8,n,m)
a6.dy=B.tf(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.H5()}}
A.a9e.prototype={
amM(d){return new A.afO(this.to,this.x1,null)}}
A.afO.prototype={
aU(d){var x=new A.ael(this.f,y.v.a(d),B.t(y.e,y.g),0,null,null,B.aG(y.d))
x.aS()
return x},
b4(d,e){e.savy(this.f)},
a1w(d,e,f,g,h){var x
this.aAe(d,e,f,g,h)
x=this.f.a5N(d).anp(this.d.gBa())
return x}}
var z=a.updateTypes([])
A.aD7.prototype={
$0(){var x=this
return B.ac(B.c0("("+x.a+", "+x.b+", "+x.c+", "+x.d+", "+x.e+", "+x.f+", "+x.r+", "+x.w+")",null))},
$S:995}
A.aPf.prototype={
$2(d,e){var x=C.e.cO(e,2)
if((e&1)===0)return this.a.$2(d,x)
return this.b.$2(d,x)},
$S:996}
A.aPg.prototype={
$2(d,e){return(e&1)===0?C.e.cO(e,2):null},
$S:997};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aD7,B.pz)
w(B.L,[A.b2P,A.b2Q,A.b2O])
x(A.b2R,A.b2Q)
x(A.afP,A.b2O)
x(A.K0,B.la)
x(A.ael,B.yI)
w(B.uh,[A.aPf,A.aPg])
x(A.a9e,B.O7)
x(A.afO,B.vN)})()
B.zW(b.typeUniverse,JSON.parse('{"K0":{"la":[],"vM":[],"fH":["Q"],"pY":[],"ef":[]},"ael":{"yI":[],"fA":[],"aC":["Q","la"],"U":[],"aQ":[],"aC.1":"la","aC.0":"Q"},"a9e":{"ar":[],"k":[]},"afO":{"vN":[],"aL":[],"k":[]}}'))
var y={d:B.a7("ic"),x:B.a7("y<j>"),g:B.a7("Q"),z:B.a7("te"),t:B.a7("K0"),v:B.a7("DN"),c:B.a7("la"),e:B.a7("i")};(function constants(){D.zB=new B.ah(983690,"MaterialIcons",null,!0)
D.M3=new B.ah(63428,"MaterialIcons",null,!1)})()};
(a=>{a["qd/6dvHwYotmACnkplFKOOAWnIc="]=a.current})($__dart_deferred_initializers__);