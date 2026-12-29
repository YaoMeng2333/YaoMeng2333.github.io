((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
Oz(d,e,f){var x=A.bR2(d,e,f,0,0,0,0,0,!1)
return new B.dQ(x==null?new A.aC9(d,e,f,0,0,0,0,0).$0():x,0,!1)},
aC9:function aC9(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
b18:function b18(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b19:function b19(){},
b1a:function b1a(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b17:function b17(){},
af7:function af7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Jw:function Jw(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.AZ$=d
_.dq$=e
_.au$=f
_.a=null},
adH:function adH(d,e,f,g,h,i,j){var _=this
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
bPW(d,e,f,g,h,i,j){var x=null,w=Math.max(0,g*2-1),v=e==null
v=v?C.Ed:x
return new B.HH(new B.Dg(new A.aNy(f,j),w,!0,!0,!0,0,new A.aNz(),x),i,C.Z,!1,e,x,v,x,!1,x,0,d,x,g,C.pa,C.aA,x,x,C.B,C.br,h)},
bP5(d,e,f,g,h){var x=null
return new A.a8A(d,new B.Dg(e,f,!0,!0,!0,0,B.bEL(),x),x,C.Z,!1,x,x,g,x,!0,x,0,x,x,f,C.pa,C.aA,x,x,C.B,C.br,x)},
aNy:function aNy(d,e){this.a=d
this.b=e},
aNz:function aNz(){},
a8A:function a8A(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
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
af6:function af6(d,e,f){this.f=d
this.d=e
this.a=f},
bR2(d,e,f,g,h,i,j,k,l){var x,w,v,u=e-1
if(0<=d&&d<100){d+=400
u-=4800}x=C.e.bg(k,1000)
j+=C.e.dC(k-x,1000)
w=l?Date.UTC(d,u,f,g,h,i,j):new Date(d,u,f,g,h,i,j).valueOf()
v=!0
if(!isNaN(w))if(!(w<-864e13))if(!(w>864e13))v=w===864e13&&x!==0
if(v)return null
return w}}
B=c[0]
C=c[2]
A=a.updateHolder(c[8],A)
A.b18.prototype={
aub(d){var x=this.c
return d.Ne(this.d,x,x)},
k(d){var x=this
return"SliverGridGeometry("+C.c.aF(B.b(["scrollOffset: "+B.o(x.a),"crossAxisOffset: "+B.o(x.b),"mainAxisExtent: "+B.o(x.c),"crossAxisExtent: "+B.o(x.d)],y.x),", ")+")"}}
A.b19.prototype={}
A.b1a.prototype={
auw(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.h.j_(d/x)-1)
return 0},
aMk(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
Rw(d){var x=this,w=x.a,v=C.e.bg(d,w)
return new A.b18(C.e.m3(d,w)*x.b,x.aMk(v*x.c),x.d,x.e)},
amC(d){var x
if(d===0)return 0
x=this.b
return x*(C.e.m3(d-1,this.a)+1)-(x-this.d)}}
A.b17.prototype={}
A.af7.prototype={
a57(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=u/x.d
return new A.b1a(v,t+x.b,u+w,t,u,B.oR(d.x))}}
A.Jw.prototype={
k(d){return"crossAxisOffset="+B.o(this.w)+"; "+this.azi(0)}}
A.adH.prototype={
fd(d){if(!(d.b instanceof A.Jw))d.b=new A.Jw(!1,null,null)},
sauM(d){var x,w,v=this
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
bX(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.W.prototype.gaf.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.e8.a57(a8)
t=u.b
s=t>1e-10?u.a*C.h.m3(w,t):0
r=isFinite(v)?u.auw(v):a7
if(a6.ae$!=null){q=a6.b7p(s)
a6.G_(q,r!=null?a6.b7s(r):0)}else a6.G_(0,0)
p=u.Rw(s)
if(a6.ae$==null)if(!a6.al9(s,p.a)){o=u.amC(a9.gFX())
a6.dy=B.vp(a7,!1,a7,a7,o,0,0,o,a7)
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
g=a6.beu(a8.Ne(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.ae$
h.toString
h.j7(p.aub(a8))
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
h=B.u(a6).h("aA.1")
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
if(a1){g=a6.bet(a0,j)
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
a3=d?m:a9.aoe(a8,s,t,n,m)
a4=a6.Nv(a8,Math.min(x,n),m)
a5=a6.ZU(a8,n,m)
a6.dy=B.vp(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.GB()}}
A.a8A.prototype={
alZ(d){return new A.af6(this.to,this.x1,null)}}
A.af6.prototype={
b_(d){var x=new A.adH(this.f,y.v.a(d),B.t(y.e,y.g),0,null,null,B.aF(y.d))
x.aZ()
return x},
b8(d,e){e.sauM(this.f)},
a0T(d,e,f,g,h){var x
this.azj(d,e,f,g,h)
x=this.f.a57(d).amC(this.d.gAP())
return x}}
var z=a.updateTypes([])
A.aC9.prototype={
$0(){var x=this
return B.ac(B.c0("("+x.a+", "+x.b+", "+x.c+", "+x.d+", "+x.e+", "+x.f+", "+x.r+", "+x.w+")",null))},
$S:962}
A.aNy.prototype={
$2(d,e){var x=C.e.dC(e,2)
if((e&1)===0)return this.a.$2(d,x)
return this.b.$2(d,x)},
$S:963}
A.aNz.prototype={
$2(d,e){return(e&1)===0?C.e.dC(e,2):null},
$S:964};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aC9,B.qQ)
w(B.L,[A.b18,A.b19,A.b17])
x(A.b1a,A.b19)
x(A.af7,A.b17)
x(A.Jw,B.kZ)
x(A.adH,B.yf)
w(B.tV,[A.aNy,A.aNz])
x(A.a8A,B.NA)
x(A.af6,B.vs)})()
B.ER(b.typeUniverse,JSON.parse('{"Jw":{"kZ":[],"vr":[],"fA":["S"],"pA":[],"eb":[]},"adH":{"yf":[],"fP":[],"aA":["S","kZ"],"W":[],"aR":[],"aA.1":"kZ","aA.0":"S"},"a8A":{"au":[],"k":[]},"af6":{"vs":[],"aO":[],"k":[]}}'))
var y={d:B.a8("i6"),x:B.a8("x<j>"),g:B.a8("S"),z:B.a8("rR"),t:B.a8("Jw"),v:B.a8("Dh"),c:B.a8("kZ"),e:B.a8("i")}};
(a=>{a["LpsAl3urYCKTIKck1WCSC6DXcqg="]=a.current})($__dart_deferred_initializers__);