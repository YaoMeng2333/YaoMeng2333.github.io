((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
Ow(d,e,f){var x=A.bQL(d,e,f,0,0,0,0,0,!1)
return new B.dZ(x==null?new A.aBX(d,e,f,0,0,0,0,0).$0():x,0,!1)},
aBX:function aBX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
b0S:function b0S(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b0T:function b0T(){},
b0U:function b0U(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b0R:function b0R(){},
aeZ:function aeZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Js:function Js(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.AX$=d
_.dn$=e
_.au$=f
_.a=null},
ady:function ady(d,e,f,g,h,i,j){var _=this
_.e6=d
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
bPE(d,e,f,g,h,i,j){var x=null,w=Math.max(0,g*2-1),v=e==null
v=v?C.Ea:x
return new B.HD(new B.Dd(new A.aNh(f,j),w,!0,!0,!0,0,new A.aNi(),x),i,C.Y,!1,e,x,v,x,!1,x,0,d,x,g,C.p7,C.az,x,x,C.B,C.bv,h)},
bOO(d,e,f,g,h){var x=null
return new A.a8s(d,new B.Dd(e,f,!0,!0,!0,0,B.bEu(),x),x,C.Y,!1,x,x,g,x,!0,x,0,x,x,f,C.p7,C.az,x,x,C.B,C.bv,x)},
aNh:function aNh(d,e){this.a=d
this.b=e},
aNi:function aNi(){},
a8s:function a8s(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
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
aeY:function aeY(d,e,f){this.f=d
this.d=e
this.a=f},
bQL(d,e,f,g,h,i,j,k,l){var x,w,v,u=e-1
if(0<=d&&d<100){d+=400
u-=4800}x=C.e.bk(k,1000)
j+=C.e.dE(k-x,1000)
w=l?Date.UTC(d,u,f,g,h,i,j):new Date(d,u,f,g,h,i,j).valueOf()
v=!0
if(!isNaN(w))if(!(w<-864e13))if(!(w>864e13))v=w===864e13&&x!==0
if(v)return null
return w}}
B=c[0]
C=c[2]
A=a.updateHolder(c[8],A)
A.b0S.prototype={
au3(d){var x=this.c
return d.Nc(this.d,x,x)},
k(d){var x=this
return"SliverGridGeometry("+C.c.aF(B.b(["scrollOffset: "+B.o(x.a),"crossAxisOffset: "+B.o(x.b),"mainAxisExtent: "+B.o(x.c),"crossAxisExtent: "+B.o(x.d)],y.x),", ")+")"}}
A.b0T.prototype={}
A.b0U.prototype={
auo(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.f.iZ(d/x)-1)
return 0},
aMc(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
Ru(d){var x=this,w=x.a,v=C.e.bk(d,w)
return new A.b0S(C.e.m3(d,w)*x.b,x.aMc(v*x.c),x.d,x.e)},
amu(d){var x
if(d===0)return 0
x=this.b
return x*(C.e.m3(d-1,this.a)+1)-(x-this.d)}}
A.b0R.prototype={}
A.aeZ.prototype={
a54(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=u/x.d
return new A.b0U(v,t+x.b,u+w,t,u,B.oO(d.x))}}
A.Js.prototype={
k(d){return"crossAxisOffset="+B.o(this.w)+"; "+this.az9(0)}}
A.ady.prototype={
fc(d){if(!(d.b instanceof A.Js))d.b=new A.Js(!1,null,null)},
sauE(d){var x,w,v=this
if(v.e6===d)return
x=!0
if(B.M(d)===B.M(v.e6)){w=v.e6
if(w.a===d.a)if(w.b===d.b)if(w.c===d.c)x=w.d!==d.d}if(x)v.a9()
v.e6=d},
Ak(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bX(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.W.prototype.gaf.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.e6.a54(a8)
t=u.b
s=t>1e-10?u.a*C.f.m3(w,t):0
r=isFinite(v)?u.auo(v):a7
if(a6.ae$!=null){q=a6.b7e(s)
a6.FY(q,r!=null?a6.b7h(r):0)}else a6.FY(0,0)
p=u.Ru(s)
if(a6.ae$==null)if(!a6.al1(s,p.a)){o=u.amu(a9.gFU())
a6.dy=B.vm(a7,!1,a7,a7,o,0,0,o,a7)
a9.Gz()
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
for(;k>=s;--k){i=u.Ru(k)
h=i.c
g=a6.beg(a8.Nc(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.ae$
h.toString
h.j5(p.au3(a8))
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
break}i=u.Ru(k)
e=i.c
a0=a8.Nc(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).au$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.bef(a0,j)
if(g==null){d=!0
break}}else g.j5(a0)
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
a3=d?m:a9.ao6(a8,s,t,n,m)
a4=a6.Nt(a8,Math.min(x,n),m)
a5=a6.ZR(a8,n,m)
a6.dy=B.vm(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.Gz()}}
A.a8s.prototype={
alR(d){return new A.aeY(this.to,this.x1,null)}}
A.aeY.prototype={
aZ(d){var x=new A.ady(this.f,y.v.a(d),B.r(y.e,y.g),0,null,null,B.aF(y.d))
x.aY()
return x},
b8(d,e){e.sauE(this.f)},
a0Q(d,e,f,g,h){var x
this.aza(d,e,f,g,h)
x=this.f.a54(d).amu(this.d.gAN())
return x}}
var z=a.updateTypes([])
A.aBX.prototype={
$0(){var x=this
return B.ac(B.c0("("+x.a+", "+x.b+", "+x.c+", "+x.d+", "+x.e+", "+x.f+", "+x.r+", "+x.w+")",null))},
$S:960}
A.aNh.prototype={
$2(d,e){var x=C.e.dE(e,2)
if((e&1)===0)return this.a.$2(d,x)
return this.b.$2(d,x)},
$S:961}
A.aNi.prototype={
$2(d,e){return(e&1)===0?C.e.dE(e,2):null},
$S:962};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aBX,B.qO)
w(B.L,[A.b0S,A.b0T,A.b0R])
x(A.b0U,A.b0T)
x(A.aeZ,A.b0R)
x(A.Js,B.kY)
x(A.ady,B.yc)
w(B.tS,[A.aNh,A.aNi])
x(A.a8s,B.Nx)
x(A.aeY,B.vp)})()
B.EN(b.typeUniverse,JSON.parse('{"Js":{"kY":[],"vo":[],"fA":["S"],"px":[],"e9":[]},"ady":{"yc":[],"fP":[],"aA":["S","kY"],"W":[],"aR":[],"aA.1":"kY","aA.0":"S"},"a8s":{"av":[],"k":[]},"aeY":{"vp":[],"aN":[],"k":[]}}'))
var y={d:B.a8("i5"),x:B.a8("x<j>"),g:B.a8("S"),z:B.a8("rN"),t:B.a8("Js"),v:B.a8("De"),c:B.a8("kY"),e:B.a8("i")}};
(a=>{a["OFyTj+XOp3n79YAhGYjwh9zGWU0="]=a.current})($__dart_deferred_initializers__);