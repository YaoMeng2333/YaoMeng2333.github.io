((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,E,A={yj:function yj(d,e,f){this.a=d
this.b=e
this.$ti=f},
cll(){var x=$.bLX
return x==null?$.bLX=new A.bDo().$0():x},
bDo:function bDo(){},
bDj:function bDj(d){this.a=d},
bDk:function bDk(d){this.a=d},
bDc:function bDc(){},
Q5:function Q5(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
alZ:function alZ(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
be1:function be1(d){this.a=d},
be_:function be_(d){this.a=d},
be0:function be0(d){this.a=d},
cbi(){return new A.xz(null)},
bCh:function bCh(){},
xz:function xz(d){this.a=d},
nv:function nv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
ZK:function ZK(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
biT:function biT(d,e,f){this.a=d
this.b=e
this.c=f},
biU:function biU(d,e){this.a=d
this.b=e},
biX:function biX(){},
biY:function biY(){},
biZ:function biZ(d){this.a=d},
biW:function biW(d){this.a=d},
bj_:function bj_(d,e){this.a=d
this.b=e},
biV:function biV(d,e){this.a=d
this.b=e},
biR:function biR(d){this.a=d},
biS:function biS(d){this.a=d},
biO:function biO(d,e){this.a=d
this.b=e},
biQ:function biQ(d,e){this.a=d
this.b=e},
biP:function biP(d){this.a=d},
bj2:function bj2(d){this.a=d},
bj3:function bj3(d){this.a=d},
bj1:function bj1(d){this.a=d},
bj4:function bj4(d){this.a=d},
bj5:function bj5(d){this.a=d},
bj0:function bj0(d){this.a=d},
am_:function am_(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
be2:function be2(){}},D
J=c[1]
B=c[0]
C=c[2]
F=c[10]
E=c[9]
A=a.updateHolder(c[4],A)
D=c[16]
A.yj.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.yj&&this.a===e.a&&this.b===e.b},
gv(d){return B.bKx(C.h.gv(this.a),C.h.gv(this.b),0)},
a2(d,e){var x=this.$ti,w=x.c
return new A.yj(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.yj(w.a(this.a-e.a),w.a(this.b-e.b),x)},
ao(d,e){var x=this.$ti,w=x.c
return new A.yj(w.a(this.a*e),w.a(this.b*e),x)}}
A.Q5.prototype={
Y(){return new A.alZ()},
bhL(d){return this.x.$1(d)},
Qz(){return this.y.$0()}}
A.alZ.prototype={
gac9(){var x,w=this.d
if(w===$){x=$.bVv
$.bVv=x+1
w=this.d="yomu-garden3d-"+x}return w},
aq(){this.aH()
$.a4k()
var x=this.gac9()
$.qR().y3(x,new A.be1(this),!0)},
zm(){var x=0,w=B.K(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zm=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
q=r.w
u=4
x=7
return B.z(r.Kw(q),$async$zm)
case 7:s.push(6)
x=5
break
case 4:u=3
o=t.pop()
if(r.c!=null&&J.e(q,r.w))r.a.Qz()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
r.r=!1
if(r.c!=null&&!J.e(q,r.w)&&r.f==null)r.zm()
x=s.pop()
break
case 6:case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$zm,w)},
Kw(d){return this.aUy(d)},
aUy(d){var x=0,w=B.K(y.H),v,u=this,t,s,r,q,p
var $async$Kw=B.F(function(e,f){if(e===1)return B.H(f,w)
for(;;)switch(x){case 0:x=3
return B.z(A.cll(),$async$Kw)
case 3:p=f
if(u.c==null||d!==u.w){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Qz()
x=1
break}s=u.a
s=B.aO(B.r(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fA(new A.be_(u))],y.N,y.O))
s.toString
B.fn(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.Qz()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.I(v,w)}})
return B.J($async$Kw,w)},
aI(d){var x,w,v,u=this
u.aQ(d)
x=u.a
if(d.c!==x.c||d.d!==x.d||d.f!==x.f||d.r!==x.r){++u.w
try{x=u.f
if(x!=null)x.dispose()}catch(w){}u.f=null
u.zm()
return}x=x.w
if(d.w!=x)try{v=u.f
if(v!=null)v.setYear(x)}catch(w){u.a.Qz()}},
l(){var x,w,v=this;++v.w
try{x=v.f
if(x!=null)x.dispose()}catch(w){}v.f=null
v.an()},
H(d){return new B.Bj(this.gac9(),new A.be0(this),null,C.uA,null)}}
A.xz.prototype={
Y(){return new A.ZK(D.b4f,D.b4g)}}
A.nv.prototype={}
A.ZK.prototype={
Wy(d){return"#"+C.b.im(C.e.i2(d.q()&16777215,16),6,"0")},
gaMc(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.w)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.L(q,0,4):""
p=s.b
n.push(B.r(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.w)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.cf.uR(B.r(["nodes",n,"edges",x],v,y.Q),null)}return n},
aq(){this.aH()
this.La()},
La(){var x=0,w=B.K(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$La=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.z(B.o2(120,null),$async$La)
case 7:g=e
u=2
x=6
break
case 4:u=3
f=t.pop()
g=C.j6
x=6
break
case 3:x=2
break
case 6:q=J.tI(g,120).em(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.nv(q[n],new A.yj(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.k))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.j8(o,B.D(o).c)
m=q[h].r
m=o.nl(B.j8(m,B.D(m).c))
if(m.gcR(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.D(new A.biT(s,p,j))
case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$La,w)},
aSY(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.w)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dp(2,t.a.a,C.T,!1)
B.em(x).ee("/journal/"+w+"/",null)}},
afo(d){return new B.hU(new A.biU(this,d),null,$.a4l(),null)},
b5T(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.G(r,new A.biX(),B.D(r).h("G<1,j>")).oZ(0,new A.biY())
r=B.dQ(r,r.$ti.h("N.E"))
x=B.A(r,B.u(r).c)
C.c.ki(x)
r=B.b([B.O_(s,D.bWV,new A.biZ(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.w)(x),++v){u=x[v]
r.push(B.O_(s,B.V(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.bj_(t,u),t.z===u,s))}return B.iI(12,B.eo(C.aq,r,C.bg,0,8),s,s,16,16,s,s)},
aGQ(d){var x=this,w=null
return B.fY(w,B.jx(new A.biQ(x,d)),C.aA,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.biR(x),new A.biS(x),w,w,w,w,w,w,w,x.gaSX(),w,w,w,w,w,w,!1,C.bu)},
H(d){var x,w,v,u,t,s=this,r=null,q=B.v(d).ax,p=B.aT(d,r,y.w).w.ax
if(s.Q)x=!p
else x=!1
w=B.V(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",r,r,r,r,r,r,r,r)
v=B.bP(r,r,r,C.mh,r,r,r,new A.bj2(d),r,r,r,r,r)
u=B.b([new E.n1($.a4l(),"\u82b1\u56ed\u9875\u5185\u90e8\u6a21\u5757",r),new E.n1($.wB(),"\u53d1\u73b0\u9875\u6a21\u5757",r)],y.p)
t=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
u.push(B.bP(r,r,r,B.c4(x?C.kv:C.of,r,r,r),r,r,r,new A.bj3(s),r,r,r,t,r))
w=F.Nm(u,v,w)
if(s.y)v=C.hG
else if(s.d.length===0)v=D.arU
else if(x){v=s.gaMc()
u=s.Wy(q.b)
t=q.CW
v=s.afo(new A.Q5(v,u,s.Wy(t==null?q.y:t),s.Wy(q.k3),p,s.z,new A.bj4(d),new A.bj5(s),r))}else v=s.aGQ(q)
return B.rX(w,v,r)}}
A.am_.prototype={
al(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a4()
x=B.ax()
w=j.d
x.r=w.G(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.w)(v),++s){r=v[s]
d.cj(t[r.a].d,t[r.b].d,x)}$.a4()
q=B.ax()
q.r=j.e.G(0.18).gp()
q.b=C.aa
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.pU(B.ng(p,u*n,v*n),q)}v=B.A(t,y.o)
C.c.dN(v,new A.be2())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.w)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a4()
o=new B.cx(C.a9,C.V,C.ah,C.ak,C.ae)
o.r=w.G(0.14).gp()
d.c1(r,l*2.2,o)
o=m.d
r=new B.cx(C.a9,C.V,C.ah,C.ak,C.ae)
r.r=w.gp()
d.c1(o,l,r)
r=m.d
o=new B.cx(C.a9,C.V,C.ah,C.ak,C.ae)
o.r=C.l.G(0.9).gp()
d.c1(r,l*0.45,o)
k=new B.eP(new B.cP(m.a.b,i,i,C.a5,i,i,i,i,i,i,new B.W(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.M,C.Q,new B.ea(1),"\u2026",i,1,i,C.a1,i,C.ag)
k.v6(120)
r=m.d
k.al(d,new B.l(r.a+(l+4),r.b+-6))
k.l()}},
dC(d){return!0}}
var z=a.updateTypes(["~(ta)","j(nv)","E(nv)","i(nv,nv)"])
A.bDo.prototype={
$0(){var x=0,w=B.K(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.F(function(d,e){if(d===1)return B.H(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.aE($.aL,t)
p=new B.bw(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.qE(o,"load",new A.bDj(p),!1,u)
B.qE(o,"error",new A.bDk(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.oL(C.rC,new A.bDc()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bLX=null
v=!1
x=1
break
case 1:return B.I(v,w)}})
return B.J($async$$0,w)},
$S:68}
A.bDj.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dK(b.G.YomuGarden3D!=null)},
$S:4}
A.bDk.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dK(!1)},
$S:4}
A.bDc.prototype={
$0(){return!1},
$S:44}
A.be1.prototype={
$1(d){var x=B.bJ8()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:129}
A.be_.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bhL(d)},
$S:128}
A.be0.prototype={
$1(d){return this.a.zm()},
$S:31}
A.bCh.prototype={
$0(){var x=B.aaq("discoveryPage.garden",D.b0n)
x.dM()
return x},
$S:178}
A.biT.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.biU.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.a,r=s.z==null?$.a4l().gtm():$.a4l().gAk(),q=B.b(r.slice(0),B.D(r))
r=B.b([],y.p)
for(x=q.length,w=this.b,v=0;v<q.length;q.length===x||(0,B.w)(q),++v){u=q[v]
if(u==="scene")r.push(new B.l0(0,0,0,0,t,t,new B.lu($.a4l(),u,w,t),t))
else r.push(s.b5T())}return new B.di(C.b0,t,C.b6,C.B,r,t)},
$S:168}
A.biX.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.L(x,0,4):""},
$S:z+1}
A.biY.prototype={
$1(d){return d.length!==0},
$S:9}
A.biZ.prototype={
$1(d){var x=this.a
return x.D(new A.biW(x))},
$S:7}
A.biW.prototype={
$0(){return this.a.z=null},
$S:0}
A.bj_.prototype={
$1(d){var x=this.a
return x.D(new A.biV(x,this.b))},
$S:7}
A.biV.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.biR.prototype={
$1(d){return this.a.x=1},
$S:196}
A.biS.prototype={
$1(d){var x=this.a
x.D(new A.biO(x,d))},
$S:279}
A.biO.prototype={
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
A.biQ.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.D(a2).h("ay<1>")
a2=B.A(new B.ay(a2,new A.biP(a0),a1),a1.h("N.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.w)(a2),++v){u=a2[v]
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
if(e.ak(a0.d[h])&&e.ak(a0.d[g])){w=e.i(0,a0.d[h])
w.toString
t=e.i(0,a0.d[g])
t.toString
d.push(new B.a0(w,t))}}e=this.b
a1=e.CW
if(a1==null)a1=e.y
return a0.afo(B.er(f,f,f,new A.am_(a2,d,e.b,a1,e.k3,f),C.S))},
$S:82}
A.biP.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.X(d.a.e,x)},
$S:z+2}
A.bj2.prototype={
$0(){return B.em(this.a).ee("/",null)},
$S:0}
A.bj3.prototype={
$0(){var x=this.a
return x.D(new A.bj1(x))},
$S:0}
A.bj1.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bj4.prototype={
$1(d){var x=B.dp(2,d,C.T,!1)
return B.em(this.a).ee("/journal/"+x+"/",null)},
$S:11}
A.bj5.prototype={
$0(){var x=this.a
if(x.c!=null)x.D(new A.bj0(x))},
$S:0}
A.bj0.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.be2.prototype={
$2(d,e){return C.h.bC(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.ZK.prototype,"gaSX","aSY",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.L,[A.yj,A.nv])
x(B.pn,[A.bDo,A.bDc,A.bCh,A.biT,A.biW,A.biV,A.biO,A.bj2,A.bj3,A.bj1,A.bj5,A.bj0])
x(B.lU,[A.bDj,A.bDk,A.be1,A.be_,A.be0,A.biX,A.biY,A.biZ,A.bj_,A.biR,A.biS,A.biP,A.bj4])
x(B.a_,[A.Q5,A.xz])
x(B.a3,[A.alZ,A.ZK])
x(B.u5,[A.biU,A.biQ,A.be2])
w(A.am_,B.Gr)})()
B.zF(b.typeUniverse,JSON.parse('{"Q5":{"a_":[],"k":[]},"alZ":{"a3":["Q5"]},"xz":{"a_":[],"k":[]},"ZK":{"a3":["xz"]},"am_":{"aD":[]}}'))
var y=(function rtii(){var x=B.a8
return{S:x("x<B<i>>"),J:x("x<p<j,L>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<nv>"),t:x("x<i>"),Q:x("B<L>"),w:x("kY"),K:x("L"),X:x("yj<X>"),N:x("j"),a:x("bw<E>"),h:x("YI<br>"),k:x("aE<E>"),o:x("nv"),y:x("E"),q:x("i"),O:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bXr=new B.av("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.aK,null,null,null,null,null,null,null)
D.bEy=new B.aq(C.i3,D.bXr,null)
D.arU=new B.fW(C.J,null,null,D.bEy,null)
D.aXy=new B.bj("scene","\u661f\u56fe\u573a\u666f",C.fR)
D.aXF=new B.bj("yearFilter","\u5e74\u4efd\u65f6\u5149\u673a\u7b5b\u9009",C.j3)
D.b0n=x([D.aXy,D.aXF],B.a8("x<bj>"))
D.b4f=x([],y.P)
D.b4g=x([],y.n)
D.bWV=new B.av("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bLX=null
$.bVv=0})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cxd","a4l",()=>new A.bCh().$0())})()};
(a=>{a["O+WQ+SMzSNkgRLFxYKotUfH0F/M="]=a.current})($__dart_deferred_initializers__);