((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
P3(d,e,f){var x=A.bTZ(d,e,f,0,0,0,0,0,!1)
return new B.dD(x==null?new A.aCZ(d,e,f,0,0,0,0,0).$0():x,0,!1)},
aCZ:function aCZ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
b2H:function b2H(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b2I:function b2I(){},
b2J:function b2J(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b2G:function b2G(){},
afJ:function afJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
JX:function JX(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.Bm$=d
_.ds$=e
_.au$=f
_.a=null},
aei:function aei(d,e,f,g,h,i,j){var _=this
_.ea=d
_.y1=e
_.y2=f
_.cE$=g
_.af$=h
_.cV$=i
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
bSR(d,e,f,g,h,i,j){var x=null,w=Math.max(0,g*2-1),v=e==null
v=v?C.EV:x
return new B.I7(new B.DI(new A.aP6(f,j),w,!0,!0,!0,0,new A.aP7(),x),i,C.a_,!1,e,x,v,x,!1,x,0,d,x,g,C.pC,C.aA,x,x,C.B,C.bs,h)},
bRZ(d,e,f,g,h){var x=null
return new A.a9b(d,new B.DI(e,f,!0,!0,!0,0,B.bHi(),x),x,C.a_,!1,x,x,g,x,!0,x,0,x,x,f,C.pC,C.aA,x,x,C.B,C.bs,x)},
aP6:function aP6(d,e){this.a=d
this.b=e},
aP7:function aP7(){},
a9b:function a9b(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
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
afI:function afI(d,e,f){this.f=d
this.d=e
this.a=f},
bTZ(d,e,f,g,h,i,j,k,l){var x,w,v,u=e-1
if(0<=d&&d<100){d+=400
u-=4800}x=C.e.bf(k,1000)
j+=C.e.cP(k-x,1000)
w=l?Date.UTC(d,u,f,g,h,i,j):new Date(d,u,f,g,h,i,j).valueOf()
v=!0
if(!isNaN(w))if(!(w<-864e13))if(!(w>864e13))v=w===864e13&&x!==0
if(v)return null
return w}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[8],A)
D=c[15]
A.b2H.prototype={
auR(d){var x=this.c
return d.NK(this.d,x,x)},
k(d){var x=this
return"SliverGridGeometry("+C.c.aF(B.b(["scrollOffset: "+B.o(x.a),"crossAxisOffset: "+B.o(x.b),"mainAxisExtent: "+B.o(x.c),"crossAxisExtent: "+B.o(x.d)],y.x),", ")+")"}}
A.b2I.prototype={}
A.b2J.prototype={
avb(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.h.j1(d/x)-1)
return 0},
aNa(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
S6(d){var x=this,w=x.a,v=C.e.bf(d,w)
return new A.b2H(C.e.m6(d,w)*x.b,x.aNa(v*x.c),x.d,x.e)},
ank(d){var x
if(d===0)return 0
x=this.b
return x*(C.e.m6(d-1,this.a)+1)-(x-this.d)}}
A.b2G.prototype={}
A.afJ.prototype={
a5J(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=u/x.d
return new A.b2J(v,t+x.b,u+w,t,u,B.p9(d.x))}}
A.JX.prototype={
k(d){return"crossAxisOffset="+B.o(this.w)+"; "+this.aA6(0)}}
A.aei.prototype={
fg(d){if(!(d.b instanceof A.JX))d.b=new A.JX(!1,null,null)},
savs(d){var x,w,v=this
if(v.ea===d)return
x=!0
if(B.M(d)===B.M(v.ea)){w=v.ea
if(w.a===d.a)if(w.b===d.b)if(w.c===d.c)x=w.d!==d.d}if(x)v.a9()
v.ea=d},
AI(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bV(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.V.prototype.gac.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.ea.a5J(a8)
t=u.b
s=t>1e-10?u.a*C.h.m6(w,t):0
r=isFinite(v)?u.avb(v):a7
if(a6.af$!=null){q=a6.b8i(s)
a6.Gt(q,r!=null?a6.b8l(r):0)}else a6.Gt(0,0)
p=u.S6(s)
if(a6.af$==null)if(!a6.alU(s,p.a)){o=u.ank(a9.gGq())
a6.dy=B.vG(a7,!1,a7,a7,o,0,0,o,a7)
a9.H4()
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
for(;k>=s;--k){i=u.S6(k)
h=i.c
g=a6.bfs(a8.NK(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.af$
h.toString
h.j8(p.auR(a8))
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
break}i=u.S6(k)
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
if(a1){g=a6.bfr(a0,j)
if(g==null){d=!0
break}}else g.j8(a0)
a1=g.b
a1.toString
t.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
m=Math.max(m,a2+e);++k
j=g}t=a6.cV$
t.toString
t=t.b
t.toString
t=l.a(t).b
t.toString
a3=d?m:a9.aoX(a8,s,t,n,m)
a4=a6.NZ(a8,Math.min(x,n),m)
a5=a6.a_t(a8,n,m)
a6.dy=B.vG(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.H4()}}
A.a9b.prototype={
amH(d){return new A.afI(this.to,this.x1,null)}}
A.afI.prototype={
aW(d){var x=new A.aei(this.f,y.v.a(d),B.t(y.e,y.g),0,null,null,B.aG(y.d))
x.aV()
return x},
b5(d,e){e.savs(this.f)},
a1s(d,e,f,g,h){var x
this.aA7(d,e,f,g,h)
x=this.f.a5J(d).ank(this.d.gBc())
return x}}
var z=a.updateTypes([])
A.aCZ.prototype={
$0(){var x=this
return B.ac(B.c0("("+x.a+", "+x.b+", "+x.c+", "+x.d+", "+x.e+", "+x.f+", "+x.r+", "+x.w+")",null))},
$S:983}
A.aP6.prototype={
$2(d,e){var x=C.e.cP(e,2)
if((e&1)===0)return this.a.$2(d,x)
return this.b.$2(d,x)},
$S:984}
A.aP7.prototype={
$2(d,e){return(e&1)===0?C.e.cP(e,2):null},
$S:985};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aCZ,B.px)
w(B.L,[A.b2H,A.b2I,A.b2G])
x(A.b2J,A.b2I)
x(A.afJ,A.b2G)
x(A.JX,B.l8)
x(A.aei,B.yE)
w(B.ud,[A.aP6,A.aP7])
x(A.a9b,B.O4)
x(A.afI,B.vJ)})()
B.zS(b.typeUniverse,JSON.parse('{"JX":{"l8":[],"vI":[],"fF":["R"],"pW":[],"ee":[]},"aei":{"yE":[],"fT":[],"aC":["R","l8"],"V":[],"aS":[],"aC.1":"l8","aC.0":"R"},"a9b":{"ar":[],"k":[]},"afI":{"vJ":[],"aM":[],"k":[]}}'))
var y={d:B.a7("ic"),x:B.a7("y<j>"),g:B.a7("R"),z:B.a7("td"),t:B.a7("JX"),v:B.a7("DJ"),c:B.a7("l8"),e:B.a7("i")};(function constants(){D.zA=new B.ah(983690,"MaterialIcons",null,!0)
D.M4=new B.ah(63428,"MaterialIcons",null,!1)})()};
(a=>{a["WeE3JK1IDfPpgcNiMePz/DxzGv4="]=a.current})($__dart_deferred_initializers__);