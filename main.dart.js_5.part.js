((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={xJ:function xJ(d,e,f){this.a=d
this.b=e
this.$ti=f},
cfE(){var x=$.bGG
return x==null?$.bGG=new A.byB().$0():x},
byB:function byB(){},
byw:function byw(d){this.a=d},
byx:function byx(d){this.a=d},
byy:function byy(){},
Pl:function Pl(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
akA:function akA(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
bbz:function bbz(d){this.a=d},
bbx:function bbx(d){this.a=d},
bby:function bby(d){this.a=d},
c5D(){return new A.x3(null)},
x3:function x3(d){this.a=d},
n8:function n8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
YS:function YS(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
bfN:function bfN(d,e,f){this.a=d
this.b=e
this.c=f},
bfQ:function bfQ(){},
bfR:function bfR(){},
bfS:function bfS(d){this.a=d},
bfP:function bfP(d){this.a=d},
bfT:function bfT(d,e){this.a=d
this.b=e},
bfO:function bfO(d,e){this.a=d
this.b=e},
bfL:function bfL(d){this.a=d},
bfM:function bfM(d){this.a=d},
bfI:function bfI(d,e){this.a=d
this.b=e},
bfK:function bfK(d,e){this.a=d
this.b=e},
bfJ:function bfJ(d){this.a=d},
bfW:function bfW(d){this.a=d},
bfX:function bfX(d){this.a=d},
bfV:function bfV(d){this.a=d},
bfY:function bfY(d){this.a=d},
bfZ:function bfZ(d){this.a=d},
bfU:function bfU(d){this.a=d},
akB:function akB(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
bbA:function bbA(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[9]
A=a.updateHolder(c[4],A)
D=c[14]
A.xJ.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.xJ&&this.a===e.a&&this.b===e.b},
gv(d){return B.bFh(C.f.gv(this.a),C.f.gv(this.b),0)},
a3(d,e){var x=this.$ti,w=x.c
return new A.xJ(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.xJ(w.a(this.a-e.a),w.a(this.b-e.b),x)},
an(d,e){var x=this.$ti,w=x.c
return new A.xJ(w.a(this.a*e),w.a(this.b*e),x)}}
A.Pl.prototype={
a0(){return new A.akA()},
bfs(d){return this.x.$1(d)},
PG(){return this.y.$0()}}
A.akA.prototype={
gaaR(){var x,w=this.d
if(w===$){x=$.bQ7
$.bQ7=x+1
w=this.d="yomu-garden3d-"+x}return w},
ar(){this.aK()
$.a3d()
var x=this.gaaR()
$.qk().xI(x,new A.bbz(this),!0)},
z0(){var x=0,w=B.L(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$z0=B.G(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
q=r.w
u=4
x=7
return B.z(r.JS(q),$async$z0)
case 7:s.push(6)
x=5
break
case 4:u=3
o=t.pop()
if(r.c!=null&&J.e(q,r.w))r.a.PG()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
r.r=!1
if(r.c!=null&&!J.e(q,r.w)&&r.f==null)r.z0()
x=s.pop()
break
case 6:case 1:return B.J(v,w)
case 2:return B.I(t.at(-1),w)}})
return B.K($async$z0,w)},
JS(d){return this.aSR(d)},
aSR(d){var x=0,w=B.L(y.H),v,u=this,t,s,r,q,p
var $async$JS=B.G(function(e,f){if(e===1)return B.I(f,w)
for(;;)switch(x){case 0:x=3
return B.z(A.cfE(),$async$JS)
case 3:p=f
if(u.c==null||d!==u.w){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.PG()
x=1
break}s=u.a
s=B.aJ(B.q(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.ft(new A.bbx(u))],y.N,y.O))
s.toString
B.fe(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.PG()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.J(v,w)}})
return B.K($async$JS,w)},
aJ(d){var x,w,v,u=this
u.aQ(d)
x=u.a
if(d.c!==x.c||d.d!==x.d||d.f!==x.f||d.r!==x.r){++u.w
try{x=u.f
if(x!=null)x.dispose()}catch(w){}u.f=null
u.z0()
return}x=x.w
if(d.w!=x)try{v=u.f
if(v!=null)v.setYear(x)}catch(w){u.a.PG()}},
l(){var x,w,v=this;++v.w
try{x=v.f
if(x!=null)x.dispose()}catch(w){}v.f=null
v.aq()},
H(d){return new B.AG(this.gaaR(),new A.bby(this),null,C.tS,null)}}
A.x3.prototype={
a0(){return new A.YS(D.b_P,D.b_Q)}}
A.n8.prototype={}
A.YS.prototype={
Vz(d){return"#"+C.b.js(C.e.ih(d.u()&16777215,16),6,"0")},
gaKA(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.v)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.K(q,0,4):""
p=s.b
n.push(B.q(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.v)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.ct.wT(B.q(["nodes",n,"edges",x],v,y.Q),null)}return n},
ar(){this.aK()
this.Ku()},
Ku(){var x=0,w=B.L(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ku=B.G(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.z(B.uj(120,null),$async$Ku)
case 7:g=e
u=2
x=6
break
case 4:u=3
f=t.pop()
g=C.o2
x=6
break
case 3:x=2
break
case 6:q=J.EH(g,120).ef(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.n8(q[n],new A.xJ(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.ld(o,B.E(o).c)
m=q[h].r
m=o.od(B.ld(m,B.E(m).c))
if(m.gcP(m))j.push(new B.a1(n,h))}if(s.c==null){x=1
break}s.E(new A.bfN(s,p,j))
case 1:return B.J(v,w)
case 2:return B.I(t.at(-1),w)}})
return B.K($async$Ku,w)},
aRh(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.v)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dQ(2,t.a.a,C.S,!1)
B.fx(x).fj("/journal/"+w+"/",null)}},
ajZ(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.H(r,new A.bfQ(),B.E(r).h("H<1,j>")).qo(0,new A.bfR())
r=B.dM(r,r.$ti.h("O.E"))
x=B.C(r,B.u(r).c)
C.c.kH(x)
r=B.b([B.a4B(s,D.bRd,new A.bfS(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.v)(x),++v){u=x[v]
r.push(B.a4B(s,B.a2(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.bfT(t,u),t.z===u,s))}return B.jL(12,B.fs(C.ax,r,C.bx,0,8),s,s,16,16,s,s)},
aFm(d){var x=this,w=null
return B.h3(w,B.jg(new A.bfK(x,d)),C.az,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.bfL(x),new A.bfM(x),w,w,w,w,w,w,w,x.gaRg(),w,w,w,w,w,w,!1,C.bw)},
H(d){var x,w,v,u,t,s,r=this,q=null,p=B.y(d).ax,o=B.aV(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.a2(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.cm(q,q,q,C.nW,q,q,q,new A.bfW(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.cm(q,q,q,B.ca(x?C.KD:C.yj,q,q,q),q,q,q,new A.bfX(r),q,q,q,s,q))
w=E.a3H(t,v,w)
if(r.y)v=C.ld
else if(r.d.length===0)v=D.aqi
else if(x){v=r.gaKA()
t=r.Vz(p.b)
s=p.CW
v=new B.dp(C.b7,q,C.bg,C.E,B.b([B.jl(0,new A.Pl(v,t,r.Vz(s==null?p.y:s),r.Vz(p.k3),o,r.z,new A.bfY(d),new A.bfZ(r),q)),r.ajZ()],u),q)}else v=r.aFm(p)
return B.uS(w,v)}}
A.akB.prototype={
ak(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a3()
x=B.aC()
w=j.d
x.r=w.M(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){r=v[s]
d.ce(t[r.a].d,t[r.b].d,x)}$.a3()
q=B.aC()
q.r=j.e.M(0.18).gp()
q.b=C.ae
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.pB(B.o_(p,u*n,v*n),q)}v=B.C(t,y.o)
C.c.e9(v,new A.bbA())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a3()
o=new B.cT(C.ah,C.Z,C.ar,C.at,C.ak)
o.r=w.M(0.14).gp()
d.cD(r,l*2.2,o)
o=m.d
r=new B.cT(C.ah,C.Z,C.ar,C.at,C.ak)
r.r=w.gp()
d.cD(o,l,r)
r=m.d
o=new B.cT(C.ah,C.Z,C.ar,C.at,C.ak)
o.r=C.l.M(0.9).gp()
d.cD(r,l*0.45,o)
k=new B.eQ(new B.cL(m.a.b,i,i,C.a4,i,i,i,i,i,i,new B.U(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.K,C.M,new B.e6(1),"\u2026",i,1,i,C.Y,i,C.ac)
k.xp(120)
r=m.d
k.ak(d,new B.l(r.a+(l+4),r.b+-6))
k.l()}},
dA(d){return!0}}
var z=a.updateTypes(["~(rA)","j(n8)","D(n8)","i(n8,n8)"])
A.byB.prototype={
$0(){var x=0,w=B.L(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.G(function(d,e){if(d===1)return B.I(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.ay($.aH,t)
p=new B.bw(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.vA(o,"load",new A.byw(p),!1,u)
B.vA(o,"error",new A.byx(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.q8(C.r1,new A.byy()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bGG=null
v=!1
x=1
break
case 1:return B.J(v,w)}})
return B.K($async$$0,w)},
$S:70}
A.byw.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dQ(b.G.YomuGarden3D!=null)},
$S:4}
A.byx.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dQ(!1)},
$S:4}
A.byy.prototype={
$0(){return!1},
$S:46}
A.bbz.prototype={
$1(d){var x=B.bDV()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:130}
A.bbx.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bfs(d)},
$S:129}
A.bby.prototype={
$1(d){return this.a.z0()},
$S:31}
A.bfN.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.bfQ.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.K(x,0,4):""},
$S:z+1}
A.bfR.prototype={
$1(d){return d.length!==0},
$S:9}
A.bfS.prototype={
$1(d){var x=this.a
return x.E(new A.bfP(x))},
$S:7}
A.bfP.prototype={
$0(){return this.a.z=null},
$S:0}
A.bfT.prototype={
$1(d){var x=this.a
return x.E(new A.bfO(x,this.b))},
$S:7}
A.bfO.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.bfL.prototype={
$1(d){return this.a.x=1},
$S:273}
A.bfM.prototype={
$1(d){var x=this.a
x.E(new A.bfI(x,d))},
$S:274}
A.bfI.prototype={
$0(){var x,w=this.a,v=this.b,u=v.a
w.r=w.r+u.a*0.008
w.f=C.f.Y(w.f+u.b*0.008,-1.2,1.2)
v=v.d
u=!1
if(v!==1)if(isFinite(v))if(v>0){u=w.x
u=isFinite(u)&&u>0}if(u){x=w.w*v/w.x
if(isFinite(x))w.w=C.f.Y(x,0.5,2.6)
w.x=v}},
$S:0}
A.bfK.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.E(a2).h("aQ<1>")
a2=B.C(new B.aQ(a2,new A.bfJ(a0),a1),a1.h("O.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.v)(a2),++v){u=a2[v]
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
u.d=new B.l(x+(s*p+q*o)*k*j*1.6,w+(r*n-l*m)*k*j*1.6)}e=B.r(y.o,y.q)
for(i=0;i<a2.length;++i)e.n(0,a2[i],i)
d=B.b([],y.n)
for(a1=a0.e,x=a1.length,v=0;v<a1.length;a1.length===x||(0,B.v)(a1),++v){w=a1[v]
h=w.a
g=w.b
if(e.ah(a0.d[h])&&e.ah(a0.d[g])){w=e.i(0,a0.d[h])
w.toString
t=e.i(0,a0.d[g])
t.toString
d.push(new B.a1(w,t))}}e=this.b
a1=e.CW
if(a1==null)a1=e.y
return new B.dp(C.b7,f,C.bg,C.E,B.b([B.jl(0,B.eW(f,f,f,new A.akB(a2,d,e.b,a1,e.k3,f),C.Q)),a0.ajZ()],y.p),f)},
$S:946}
A.bfJ.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.W(d.a.e,x)},
$S:z+2}
A.bfW.prototype={
$0(){return B.fx(this.a).fj("/",null)},
$S:0}
A.bfX.prototype={
$0(){var x=this.a
return x.E(new A.bfV(x))},
$S:0}
A.bfV.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bfY.prototype={
$1(d){var x=B.dQ(2,d,C.S,!1)
return B.fx(this.a).fj("/journal/"+x+"/",null)},
$S:12}
A.bfZ.prototype={
$0(){var x=this.a
if(x.c!=null)x.E(new A.bfU(x))},
$S:0}
A.bfU.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.bbA.prototype={
$2(d,e){return C.f.bG(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.YS.prototype,"gaRg","aRh",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[A.xJ,A.n8])
x(B.tx,[A.byB,A.byy,A.bfN,A.bfP,A.bfO,A.bfI,A.bfW,A.bfX,A.bfV,A.bfZ,A.bfU])
x(B.ly,[A.byw,A.byx,A.bbz,A.bbx,A.bby,A.bfQ,A.bfR,A.bfS,A.bfT,A.bfL,A.bfM,A.bfJ,A.bfY])
x(B.Z,[A.Pl,A.x3])
x(B.a4,[A.akA,A.YS])
x(B.ty,[A.bfK,A.bbA])
w(A.akB,B.FK)})()
B.LG(b.typeUniverse,JSON.parse('{"Pl":{"Z":[],"k":[]},"akA":{"a4":["Pl"]},"x3":{"Z":[],"k":[]},"YS":{"a4":["x3"]},"akB":{"aB":[]}}'))
var y=(function rtii(){var x=B.ab
return{S:x("x<B<i>>"),J:x("x<p<j,F>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<n8>"),t:x("x<i>"),Q:x("B<F>"),w:x("kM"),K:x("F"),X:x("xJ<W>"),N:x("j"),a:x("bw<D>"),h:x("XQ<bn>"),k:x("ay<D>"),o:x("n8"),y:x("D"),q:x("i"),O:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bRG=new B.az("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.b4,null,null,null,null,null,null,null)
D.bzU=new B.ar(C.iK,D.bRG,null)
D.aqi=new B.h0(C.P,null,null,D.bzU,null)
D.b_P=x([],y.P)
D.b_Q=x([],y.n)
D.bRd=new B.az("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bGG=null
$.bQ7=0})()};
(a=>{a["/VhY/PlA+u0YK9c10TumGQfKbxs="]=a.current})($__dart_deferred_initializers__);