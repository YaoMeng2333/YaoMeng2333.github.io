((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
OK(d,e,f){var x=A.bT3(d,e,f,0,0,0,0,0,!1)
return new B.dB(x==null?new A.aCK(d,e,f,0,0,0,0,0).$0():x,0,!1)},
aCK:function aCK(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
b21:function b21(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b22:function b22(){},
b23:function b23(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b20:function b20(){},
aft:function aft(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
JG:function JG(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.B8$=d
_.dr$=e
_.au$=f
_.a=null},
ae2:function ae2(d,e,f,g,h,i,j){var _=this
_.e9=d
_.y1=e
_.y2=f
_.cE$=g
_.af$=h
_.cU$=i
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
bRW(d,e,f,g,h,i,j){var x=null,w=Math.max(0,g*2-1),v=e==null
v=v?C.EI:x
return new B.HR(new B.Du(new A.aOs(f,j),w,!0,!0,!0,0,new A.aOt(),x),i,C.a_,!1,e,x,v,x,!1,x,0,d,x,g,C.pv,C.aA,x,x,C.B,C.bs,h)},
bR6(d,e,f,g,h){var x=null
return new A.a8U(d,new B.Du(e,f,!0,!0,!0,0,B.bGx(),x),x,C.a_,!1,x,x,g,x,!0,x,0,x,x,f,C.pv,C.aA,x,x,C.B,C.bs,x)},
aOs:function aOs(d,e){this.a=d
this.b=e},
aOt:function aOt(){},
a8U:function a8U(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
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
afs:function afs(d,e,f){this.f=d
this.d=e
this.a=f},
bT3(d,e,f,g,h,i,j,k,l){var x,w,v,u=e-1
if(0<=d&&d<100){d+=400
u-=4800}x=C.e.bh(k,1000)
j+=C.e.dm(k-x,1000)
w=l?Date.UTC(d,u,f,g,h,i,j):new Date(d,u,f,g,h,i,j).valueOf()
v=!0
if(!isNaN(w))if(!(w<-864e13))if(!(w>864e13))v=w===864e13&&x!==0
if(v)return null
return w}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[8],A)
D=c[15]
A.b21.prototype={
auB(d){var x=this.c
return d.Ny(this.d,x,x)},
k(d){var x=this
return"SliverGridGeometry("+C.c.aF(B.b(["scrollOffset: "+B.o(x.a),"crossAxisOffset: "+B.o(x.b),"mainAxisExtent: "+B.o(x.c),"crossAxisExtent: "+B.o(x.d)],y.x),", ")+")"}}
A.b22.prototype={}
A.b23.prototype={
auW(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.h.j2(d/x)-1)
return 0},
aMQ(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
RU(d){var x=this,w=x.a,v=C.e.bh(d,w)
return new A.b21(C.e.m6(d,w)*x.b,x.aMQ(v*x.c),x.d,x.e)},
an3(d){var x
if(d===0)return 0
x=this.b
return x*(C.e.m6(d-1,this.a)+1)-(x-this.d)}}
A.b20.prototype={}
A.aft.prototype={
a5v(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=u/x.d
return new A.b23(v,t+x.b,u+w,t,u,B.p_(d.x))}}
A.JG.prototype={
k(d){return"crossAxisOffset="+B.o(this.w)+"; "+this.azM(0)}}
A.ae2.prototype={
ff(d){if(!(d.b instanceof A.JG))d.b=new A.JG(!1,null,null)},
savb(d){var x,w,v=this
if(v.e9===d)return
x=!0
if(B.M(d)===B.M(v.e9)){w=v.e9
if(w.a===d.a)if(w.b===d.b)if(w.c===d.c)x=w.d!==d.d}if(x)v.a9()
v.e9=d},
Av(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bS(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.U.prototype.gac.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.e9.a5v(a8)
t=u.b
s=t>1e-10?u.a*C.h.m6(w,t):0
r=isFinite(v)?u.auW(v):a7
if(a6.af$!=null){q=a6.b8_(s)
a6.Gg(q,r!=null?a6.b82(r):0)}else a6.Gg(0,0)
p=u.RU(s)
if(a6.af$==null)if(!a6.alE(s,p.a)){o=u.an3(a9.gGd())
a6.dy=B.vw(a7,!1,a7,a7,o,0,0,o,a7)
a9.GT()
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
for(;k>=s;--k){i=u.RU(k)
h=i.c
g=a6.bf7(a8.Ny(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.af$
h.toString
h.ja(p.auB(a8))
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
break}i=u.RU(k)
e=i.c
a0=a8.Ny(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).au$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.bf6(a0,j)
if(g==null){d=!0
break}}else g.ja(a0)
a1=g.b
a1.toString
t.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
m=Math.max(m,a2+e);++k
j=g}t=a6.cU$
t.toString
t=t.b
t.toString
t=l.a(t).b
t.toString
a3=d?m:a9.aoF(a8,s,t,n,m)
a4=a6.NP(a8,Math.min(x,n),m)
a5=a6.a_e(a8,n,m)
a6.dy=B.vw(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.GT()}}
A.a8U.prototype={
amq(d){return new A.afs(this.to,this.x1,null)}}
A.afs.prototype={
aV(d){var x=new A.ae2(this.f,y.v.a(d),B.t(y.e,y.g),0,null,null,B.aG(y.d))
x.aU()
return x},
b5(d,e){e.savb(this.f)},
a1d(d,e,f,g,h){var x
this.azN(d,e,f,g,h)
x=this.f.a5v(d).an3(this.d.gAZ())
return x}}
var z=a.updateTypes([])
A.aCK.prototype={
$0(){var x=this
return B.ac(B.c2("("+x.a+", "+x.b+", "+x.c+", "+x.d+", "+x.e+", "+x.f+", "+x.r+", "+x.w+")",null))},
$S:977}
A.aOs.prototype={
$2(d,e){var x=C.e.dm(e,2)
if((e&1)===0)return this.a.$2(d,x)
return this.b.$2(d,x)},
$S:978}
A.aOt.prototype={
$2(d,e){return(e&1)===0?C.e.dm(e,2):null},
$S:979};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aCK,B.pn)
w(B.L,[A.b21,A.b22,A.b20])
x(A.b23,A.b22)
x(A.aft,A.b20)
x(A.JG,B.l4)
x(A.ae2,B.yt)
w(B.u5,[A.aOs,A.aOt])
x(A.a8U,B.NK)
x(A.afs,B.vz)})()
B.zF(b.typeUniverse,JSON.parse('{"JG":{"l4":[],"vy":[],"fD":["R"],"pN":[],"ec":[]},"ae2":{"yt":[],"fR":[],"aC":["R","l4"],"U":[],"aS":[],"aC.1":"l4","aC.0":"R"},"a8U":{"ar":[],"k":[]},"afs":{"vz":[],"aM":[],"k":[]}}'))
var y={d:B.a8("ib"),x:B.a8("x<j>"),g:B.a8("R"),z:B.a8("t2"),t:B.a8("JG"),v:B.a8("Dv"),c:B.a8("l4"),e:B.a8("i")};(function constants(){D.zq=new B.ah(983690,"MaterialIcons",null,!0)
D.LG=new B.ah(63428,"MaterialIcons",null,!1)})()};
(a=>{a["5E8tska8tgzossXlnrP/Uwyoo9o="]=a.current})($__dart_deferred_initializers__);