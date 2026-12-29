((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
OC(d,e,f){var x=A.bRz(d,e,f,0,0,0,0,0,!1)
return new B.dz(x==null?new A.aCd(d,e,f,0,0,0,0,0).$0():x,0,!1)},
aCd:function aCd(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
b1e:function b1e(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b1f:function b1f(){},
b1g:function b1g(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b1d:function b1d(){},
af9:function af9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Jy:function Jy(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.AZ$=d
_.dr$=e
_.au$=f
_.a=null},
adJ:function adJ(d,e,f,g,h,i,j){var _=this
_.e8=d
_.y1=e
_.y2=f
_.cD$=g
_.ae$=h
_.cT$=i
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
bQs(d,e,f,g,h,i,j){var x=null,w=Math.max(0,g*2-1),v=e==null
v=v?C.Ep:x
return new B.HJ(new B.Dj(new A.aNE(f,j),w,!0,!0,!0,0,new A.aNF(),x),i,C.Z,!1,e,x,v,x,!1,x,0,d,x,g,C.pg,C.aA,x,x,C.B,C.br,h)},
bPD(d,e,f,g,h){var x=null
return new A.a8B(d,new B.Dj(e,f,!0,!0,!0,0,B.bFh(),x),x,C.Z,!1,x,x,g,x,!0,x,0,x,x,f,C.pg,C.aA,x,x,C.B,C.br,x)},
aNE:function aNE(d,e){this.a=d
this.b=e},
aNF:function aNF(){},
a8B:function a8B(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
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
af8:function af8(d,e,f){this.f=d
this.d=e
this.a=f},
bRz(d,e,f,g,h,i,j,k,l){var x,w,v,u=e-1
if(0<=d&&d<100){d+=400
u-=4800}x=C.f.bg(k,1000)
j+=C.f.dm(k-x,1000)
w=l?Date.UTC(d,u,f,g,h,i,j):new Date(d,u,f,g,h,i,j).valueOf()
v=!0
if(!isNaN(w))if(!(w<-864e13))if(!(w>864e13))v=w===864e13&&x!==0
if(v)return null
return w}}
B=c[0]
C=c[2]
A=a.updateHolder(c[8],A)
A.b1e.prototype={
auf(d){var x=this.c
return d.Ne(this.d,x,x)},
k(d){var x=this
return"SliverGridGeometry("+C.c.aF(B.b(["scrollOffset: "+B.o(x.a),"crossAxisOffset: "+B.o(x.b),"mainAxisExtent: "+B.o(x.c),"crossAxisExtent: "+B.o(x.d)],y.x),", ")+")"}}
A.b1f.prototype={}
A.b1g.prototype={
auA(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.h.j_(d/x)-1)
return 0},
aMo(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
Rw(d){var x=this,w=x.a,v=C.f.bg(d,w)
return new A.b1e(C.f.m4(d,w)*x.b,x.aMo(v*x.c),x.d,x.e)},
amF(d){var x
if(d===0)return 0
x=this.b
return x*(C.f.m4(d-1,this.a)+1)-(x-this.d)}}
A.b1d.prototype={}
A.af9.prototype={
a58(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=u/x.d
return new A.b1g(v,t+x.b,u+w,t,u,B.oT(d.x))}}
A.Jy.prototype={
k(d){return"crossAxisOffset="+B.o(this.w)+"; "+this.azm(0)}}
A.adJ.prototype={
fd(d){if(!(d.b instanceof A.Jy))d.b=new A.Jy(!1,null,null)},
sauQ(d){var x,w,v=this
if(v.e8===d)return
x=!0
if(B.M(d)===B.M(v.e8)){w=v.e8
if(w.a===d.a)if(w.b===d.b)if(w.c===d.c)x=w.d!==d.d}if(x)v.a9()
v.e8=d},
Al(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bY(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.W.prototype.gaf.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.e8.a58(a8)
t=u.b
s=t>1e-10?u.a*C.h.m4(w,t):0
r=isFinite(v)?u.auA(v):a7
if(a6.ae$!=null){q=a6.b7u(s)
a6.G_(q,r!=null?a6.b7x(r):0)}else a6.G_(0,0)
p=u.Rw(s)
if(a6.ae$==null)if(!a6.alc(s,p.a)){o=u.amF(a9.gFX())
a6.dy=B.vr(a7,!1,a7,a7,o,0,0,o,a7)
a9.GB()
return}n=p.a
m=n+p.c
t=a6.ae$
t.toString
t=t.b
t.toString
l=y.c
t=l.a(t).b
t.toString
k=t-1
t=y.t
j=a7
for(;k>=s;--k){i=u.Rw(k)
h=i.c
g=a6.bez(a8.Ne(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.ae$
h.toString
h.j7(p.auf(a8))
j=a6.ae$
h=j.b
h.toString
t.a(h)
h.a=n
h.w=p.b}h=j.b
h.toString
h=l.a(h).b
h.toString
k=h+1
h=B.u(a6).h("aB.1")
f=r!=null
for(;;){if(!(!f||k<=r)){d=!1
break}i=u.Rw(k)
e=i.c
a0=a8.Ne(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).au$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.bey(a0,j)
if(g==null){d=!0
break}}else g.j7(a0)
a1=g.b
a1.toString
t.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
m=Math.max(m,a2+e);++k
j=g}t=a6.cT$
t.toString
t=t.b
t.toString
t=l.a(t).b
t.toString
a3=d?m:a9.aoh(a8,s,t,n,m)
a4=a6.Nv(a8,Math.min(x,n),m)
a5=a6.ZV(a8,n,m)
a6.dy=B.vr(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.GB()}}
A.a8B.prototype={
am1(d){return new A.af8(this.to,this.x1,null)}}
A.af8.prototype={
b_(d){var x=new A.adJ(this.f,y.v.a(d),B.t(y.e,y.g),0,null,null,B.aG(y.d))
x.aZ()
return x},
b8(d,e){e.sauQ(this.f)},
a0U(d,e,f,g,h){var x
this.azn(d,e,f,g,h)
x=this.f.a58(d).amF(this.d.gAP())
return x}}
var z=a.updateTypes([])
A.aCd.prototype={
$0(){var x=this
return B.ab(B.c0("("+x.a+", "+x.b+", "+x.c+", "+x.d+", "+x.e+", "+x.f+", "+x.r+", "+x.w+")",null))},
$S:964}
A.aNE.prototype={
$2(d,e){var x=C.f.dm(e,2)
if((e&1)===0)return this.a.$2(d,x)
return this.b.$2(d,x)},
$S:965}
A.aNF.prototype={
$2(d,e){return(e&1)===0?C.f.dm(e,2):null},
$S:966};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aCd,B.qX)
w(B.L,[A.b1e,A.b1f,A.b1d])
x(A.b1g,A.b1f)
x(A.af9,A.b1d)
x(A.Jy,B.l_)
x(A.adJ,B.yk)
w(B.u0,[A.aNE,A.aNF])
x(A.a8B,B.NC)
x(A.af8,B.vu)})()
B.EU(b.typeUniverse,JSON.parse('{"Jy":{"l_":[],"vt":[],"fz":["S"],"pG":[],"eb":[]},"adJ":{"yk":[],"fO":[],"aB":["S","l_"],"W":[],"aS":[],"aB.1":"l_","aB.0":"S"},"a8B":{"au":[],"k":[]},"af8":{"vu":[],"aP":[],"k":[]}}'))
var y={d:B.a8("i7"),x:B.a8("x<j>"),g:B.a8("S"),z:B.a8("rX"),t:B.a8("Jy"),v:B.a8("Dk"),c:B.a8("l_"),e:B.a8("i")}};
(a=>{a["UYXCivtG+gNc6UtQhcwQTlaPFGQ="]=a.current})($__dart_deferred_initializers__);