((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
OI(d,e,f){var x=A.bSC(d,e,f,0,0,0,0,0,!1)
return new B.dA(x==null?new A.aCD(d,e,f,0,0,0,0,0).$0():x,0,!1)},
aCD:function aCD(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
b1S:function b1S(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b1T:function b1T(){},
b1U:function b1U(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b1R:function b1R(){},
afo:function afo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
JD:function JD(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.B5$=d
_.dr$=e
_.au$=f
_.a=null},
adY:function adY(d,e,f,g,h,i,j){var _=this
_.e8=d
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
bRu(d,e,f,g,h,i,j){var x=null,w=Math.max(0,g*2-1),v=e==null
v=v?C.Ez:x
return new B.HO(new B.Dq(new A.aOi(f,j),w,!0,!0,!0,0,new A.aOj(),x),i,C.Y,!1,e,x,v,x,!1,x,0,d,x,g,C.pn,C.aA,x,x,C.B,C.bs,h)},
bQF(d,e,f,g,h){var x=null
return new A.a8P(d,new B.Dq(e,f,!0,!0,!0,0,B.bGd(),x),x,C.Y,!1,x,x,g,x,!0,x,0,x,x,f,C.pn,C.aA,x,x,C.B,C.bs,x)},
aOi:function aOi(d,e){this.a=d
this.b=e},
aOj:function aOj(){},
a8P:function a8P(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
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
afn:function afn(d,e,f){this.f=d
this.d=e
this.a=f},
bSC(d,e,f,g,h,i,j,k,l){var x,w,v,u=e-1
if(0<=d&&d<100){d+=400
u-=4800}x=C.e.bh(k,1000)
j+=C.e.dm(k-x,1000)
w=l?Date.UTC(d,u,f,g,h,i,j):new Date(d,u,f,g,h,i,j).valueOf()
v=!0
if(!isNaN(w))if(!(w<-864e13))if(!(w>864e13))v=w===864e13&&x!==0
if(v)return null
return w}}
B=c[0]
C=c[2]
A=a.updateHolder(c[9],A)
A.b1S.prototype={
auC(d){var x=this.c
return d.Nt(this.d,x,x)},
k(d){var x=this
return"SliverGridGeometry("+C.c.aF(B.b(["scrollOffset: "+B.o(x.a),"crossAxisOffset: "+B.o(x.b),"mainAxisExtent: "+B.o(x.c),"crossAxisExtent: "+B.o(x.d)],y.x),", ")+")"}}
A.b1T.prototype={}
A.b1U.prototype={
auX(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.h.j2(d/x)-1)
return 0},
aMQ(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
RO(d){var x=this,w=x.a,v=C.e.bh(d,w)
return new A.b1S(C.e.m6(d,w)*x.b,x.aMQ(v*x.c),x.d,x.e)},
an3(d){var x
if(d===0)return 0
x=this.b
return x*(C.e.m6(d-1,this.a)+1)-(x-this.d)}}
A.b1R.prototype={}
A.afo.prototype={
a5t(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=u/x.d
return new A.b1U(v,t+x.b,u+w,t,u,B.oW(d.x))}}
A.JD.prototype={
k(d){return"crossAxisOffset="+B.o(this.w)+"; "+this.azN(0)}}
A.adY.prototype={
ff(d){if(!(d.b instanceof A.JD))d.b=new A.JD(!1,null,null)},
savc(d){var x,w,v=this
if(v.e8===d)return
x=!0
if(B.M(d)===B.M(v.e8)){w=v.e8
if(w.a===d.a)if(w.b===d.b)if(w.c===d.c)x=w.d!==d.d}if(x)v.a9()
v.e8=d},
As(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bS(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.U.prototype.gac.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.e8.a5t(a8)
t=u.b
s=t>1e-10?u.a*C.h.m6(w,t):0
r=isFinite(v)?u.auX(v):a7
if(a6.af$!=null){q=a6.b7Y(s)
a6.Gc(q,r!=null?a6.b80(r):0)}else a6.Gc(0,0)
p=u.RO(s)
if(a6.af$==null)if(!a6.alE(s,p.a)){o=u.an3(a9.gG9())
a6.dy=B.vv(a7,!1,a7,a7,o,0,0,o,a7)
a9.GP()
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
for(;k>=s;--k){i=u.RO(k)
h=i.c
g=a6.bf5(a8.Nt(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.af$
h.toString
h.ja(p.auC(a8))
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
break}i=u.RO(k)
e=i.c
a0=a8.Nt(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).au$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.bf4(a0,j)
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
a3=d?m:a9.aoG(a8,s,t,n,m)
a4=a6.NK(a8,Math.min(x,n),m)
a5=a6.a_b(a8,n,m)
a6.dy=B.vv(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.GP()}}
A.a8P.prototype={
amq(d){return new A.afn(this.to,this.x1,null)}}
A.afn.prototype={
aV(d){var x=new A.adY(this.f,y.v.a(d),B.t(y.e,y.g),0,null,null,B.aH(y.d))
x.aU()
return x},
b5(d,e){e.savc(this.f)},
a1a(d,e,f,g,h){var x
this.azO(d,e,f,g,h)
x=this.f.a5t(d).an3(this.d.gAW())
return x}}
var z=a.updateTypes([])
A.aCD.prototype={
$0(){var x=this
return B.ab(B.c1("("+x.a+", "+x.b+", "+x.c+", "+x.d+", "+x.e+", "+x.f+", "+x.r+", "+x.w+")",null))},
$S:974}
A.aOi.prototype={
$2(d,e){var x=C.e.dm(e,2)
if((e&1)===0)return this.a.$2(d,x)
return this.b.$2(d,x)},
$S:975}
A.aOj.prototype={
$2(d,e){return(e&1)===0?C.e.dm(e,2):null},
$S:976};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aCD,B.pj)
w(B.L,[A.b1S,A.b1T,A.b1R])
x(A.b1U,A.b1T)
x(A.afo,A.b1R)
x(A.JD,B.l3)
x(A.adY,B.yo)
w(B.u3,[A.aOi,A.aOj])
x(A.a8P,B.NI)
x(A.afn,B.vy)})()
B.zA(b.typeUniverse,JSON.parse('{"JD":{"l3":[],"vx":[],"fC":["R"],"pJ":[],"ec":[]},"adY":{"yo":[],"fQ":[],"aC":["R","l3"],"U":[],"aS":[],"aC.1":"l3","aC.0":"R"},"a8P":{"as":[],"k":[]},"afn":{"vy":[],"aM":[],"k":[]}}'))
var y={d:B.a8("ib"),x:B.a8("x<j>"),g:B.a8("R"),z:B.a8("rZ"),t:B.a8("JD"),v:B.a8("Dr"),c:B.a8("l3"),e:B.a8("i")}};
(a=>{a["RkkckF/akHRzdBmh5ybweclDvLg="]=a.current})($__dart_deferred_initializers__);