((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
P4(d,e,f){var x=A.bU3(d,e,f,0,0,0,0,0,!1)
return new B.dD(x==null?new A.aD5(d,e,f,0,0,0,0,0).$0():x,0,!1)},
aD5:function aD5(d,e,f,g,h,i,j,k){var _=this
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
afN:function afN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
JX:function JX(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.Bk$=d
_.ds$=e
_.au$=f
_.a=null},
aem:function aem(d,e,f,g,h,i,j){var _=this
_.ea=d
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
bSV(d,e,f,g,h,i,j){var x=null,w=Math.max(0,g*2-1),v=e==null
v=v?C.EV:x
return new B.I8(new B.DJ(new A.aPe(f,j),w,!0,!0,!0,0,new A.aPf(),x),i,C.a_,!1,e,x,v,x,!1,x,0,d,x,g,C.pC,C.aA,x,x,C.B,C.bs,h)},
bS4(d,e,f,g,h){var x=null
return new A.a9f(d,new B.DJ(e,f,!0,!0,!0,0,B.bHo(),x),x,C.a_,!1,x,x,g,x,!0,x,0,x,x,f,C.pC,C.aA,x,x,C.B,C.bs,x)},
aPe:function aPe(d,e){this.a=d
this.b=e},
aPf:function aPf(){},
a9f:function a9f(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0){var _=this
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
afM:function afM(d,e,f){this.f=d
this.d=e
this.a=f},
bU3(d,e,f,g,h,i,j,k,l){var x,w,v,u=e-1
if(0<=d&&d<100){d+=400
u-=4800}x=C.e.bg(k,1000)
j+=C.e.dn(k-x,1000)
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
auO(d){var x=this.c
return d.NI(this.d,x,x)},
k(d){var x=this
return"SliverGridGeometry("+C.c.aF(B.b(["scrollOffset: "+B.o(x.a),"crossAxisOffset: "+B.o(x.b),"mainAxisExtent: "+B.o(x.c),"crossAxisExtent: "+B.o(x.d)],y.x),", ")+")"}}
A.b2Q.prototype={}
A.b2R.prototype={
av8(d){var x=this.b
if(x>0)return Math.max(0,this.a*C.h.j3(d/x)-1)
return 0},
aN7(d){var x,w,v=this
if(v.f){x=v.c
w=v.e
return v.a*x-d-w-(x-w)}return d},
S3(d){var x=this,w=x.a,v=C.e.bg(d,w)
return new A.b2P(C.e.m7(d,w)*x.b,x.aN7(v*x.c),x.d,x.e)},
anh(d){var x
if(d===0)return 0
x=this.b
return x*(C.e.m7(d-1,this.a)+1)-(x-this.d)}}
A.b2O.prototype={}
A.afN.prototype={
a5G(d){var x=this,w=x.c,v=x.a,u=Math.max(0,d.w-w*(v-1))/v,t=u/x.d
return new A.b2R(v,t+x.b,u+w,t,u,B.pb(d.x))}}
A.JX.prototype={
k(d){return"crossAxisOffset="+B.o(this.w)+"; "+this.aA3(0)}}
A.aem.prototype={
fg(d){if(!(d.b instanceof A.JX))d.b=new A.JX(!1,null,null)},
savp(d){var x,w,v=this
if(v.ea===d)return
x=!0
if(B.M(d)===B.M(v.ea)){w=v.ea
if(w.a===d.a)if(w.b===d.b)if(w.c===d.c)x=w.d!==d.d}if(x)v.a9()
v.ea=d},
AG(d){var x=d.b
x.toString
x=y.t.a(x).w
x.toString
return x},
bT(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.z.a(B.V.prototype.gac.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.ea.a5G(a8)
t=u.b
s=t>1e-10?u.a*C.h.m7(w,t):0
r=isFinite(v)?u.av8(v):a7
if(a6.af$!=null){q=a6.b8k(s)
a6.Gr(q,r!=null?a6.b8n(r):0)}else a6.Gr(0,0)
p=u.S3(s)
if(a6.af$==null)if(!a6.alR(s,p.a)){o=u.anh(a9.gGo())
a6.dy=B.vF(a7,!1,a7,a7,o,0,0,o,a7)
a9.H2()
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
for(;k>=s;--k){i=u.S3(k)
h=i.c
g=a6.bfu(a8.NI(i.d,h,h))
f=g.b
f.toString
t.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
m=Math.max(m,e+h)}if(j==null){h=a6.af$
h.toString
h.ja(p.auO(a8))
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
break}i=u.S3(k)
e=i.c
a0=a8.NI(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).au$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.bft(a0,j)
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
a3=d?m:a9.aoU(a8,s,t,n,m)
a4=a6.NX(a8,Math.min(x,n),m)
a5=a6.a_p(a8,n,m)
a6.dy=B.vF(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,a4,0,a3,a7)
if(a3===m)a9.R8=!0
a9.H2()}}
A.a9f.prototype={
amE(d){return new A.afM(this.to,this.x1,null)}}
A.afM.prototype={
aW(d){var x=new A.aem(this.f,y.v.a(d),B.t(y.e,y.g),0,null,null,B.aG(y.d))
x.aV()
return x},
b5(d,e){e.savp(this.f)},
a1o(d,e,f,g,h){var x
this.aA4(d,e,f,g,h)
x=this.f.a5G(d).anh(this.d.gBa())
return x}}
var z=a.updateTypes([])
A.aD5.prototype={
$0(){var x=this
return B.ac(B.c0("("+x.a+", "+x.b+", "+x.c+", "+x.d+", "+x.e+", "+x.f+", "+x.r+", "+x.w+")",null))},
$S:984}
A.aPe.prototype={
$2(d,e){var x=C.e.dn(e,2)
if((e&1)===0)return this.a.$2(d,x)
return this.b.$2(d,x)},
$S:985}
A.aPf.prototype={
$2(d,e){return(e&1)===0?C.e.dn(e,2):null},
$S:986};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aD5,B.pz)
w(B.L,[A.b2P,A.b2Q,A.b2O])
x(A.b2R,A.b2Q)
x(A.afN,A.b2O)
x(A.JX,B.l9)
x(A.aem,B.yF)
w(B.ud,[A.aPe,A.aPf])
x(A.a9f,B.O4)
x(A.afM,B.vI)})()
B.zT(b.typeUniverse,JSON.parse('{"JX":{"l9":[],"vH":[],"fF":["R"],"pZ":[],"ee":[]},"aem":{"yF":[],"fT":[],"aC":["R","l9"],"V":[],"aS":[],"aC.1":"l9","aC.0":"R"},"a9f":{"ar":[],"k":[]},"afM":{"vI":[],"aM":[],"k":[]}}'))
var y={d:B.a7("ic"),x:B.a7("y<j>"),g:B.a7("R"),z:B.a7("td"),t:B.a7("JX"),v:B.a7("DK"),c:B.a7("l9"),e:B.a7("i")};(function constants(){D.zA=new B.ah(983690,"MaterialIcons",null,!0)
D.M4=new B.ah(63428,"MaterialIcons",null,!1)})()};
(a=>{a["29v4Nb03apaWZJtAm5m/fCfIKXg="]=a.current})($__dart_deferred_initializers__);