((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={xM:function xM(d,e,f){this.a=d
this.b=e
this.$ti=f},
cg7(){var x=$.bHa
return x==null?$.bHa=new A.bz1().$0():x},
bz1:function bz1(){},
byX:function byX(d){this.a=d},
byY:function byY(d){this.a=d},
byZ:function byZ(){},
Po:function Po(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
akL:function akL(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
bbW:function bbW(d){this.a=d},
bbU:function bbU(d){this.a=d},
bbV:function bbV(d){this.a=d},
c67(){return new A.x5(null)},
x5:function x5(d){this.a=d},
n8:function n8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
YV:function YV(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
bgb:function bgb(d,e,f){this.a=d
this.b=e
this.c=f},
bge:function bge(){},
bgf:function bgf(){},
bgg:function bgg(d){this.a=d},
bgd:function bgd(d){this.a=d},
bgh:function bgh(d,e){this.a=d
this.b=e},
bgc:function bgc(d,e){this.a=d
this.b=e},
bg9:function bg9(d){this.a=d},
bga:function bga(d){this.a=d},
bg6:function bg6(d,e){this.a=d
this.b=e},
bg8:function bg8(d,e){this.a=d
this.b=e},
bg7:function bg7(d){this.a=d},
bgk:function bgk(d){this.a=d},
bgl:function bgl(d){this.a=d},
bgj:function bgj(d){this.a=d},
bgm:function bgm(d){this.a=d},
bgn:function bgn(d){this.a=d},
bgi:function bgi(d){this.a=d},
akM:function akM(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
bbX:function bbX(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[9]
A=a.updateHolder(c[4],A)
D=c[14]
A.xM.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.xM&&this.a===e.a&&this.b===e.b},
gv(d){return B.bFM(C.f.gv(this.a),C.f.gv(this.b),0)},
a3(d,e){var x=this.$ti,w=x.c
return new A.xM(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.xM(w.a(this.a-e.a),w.a(this.b-e.b),x)},
an(d,e){var x=this.$ti,w=x.c
return new A.xM(w.a(this.a*e),w.a(this.b*e),x)}}
A.Po.prototype={
a0(){return new A.akL()},
bfG(d){return this.x.$1(d)},
PP(){return this.y.$0()}}
A.akL.prototype={
gab0(){var x,w=this.d
if(w===$){x=$.bQB
$.bQB=x+1
w=this.d="yomu-garden3d-"+x}return w},
aq(){this.aJ()
$.a3j()
var x=this.gab0()
$.ql().xL(x,new A.bbW(this),!0)},
z3(){var x=0,w=B.L(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$z3=B.H(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
q=r.w
u=4
x=7
return B.z(r.K_(q),$async$z3)
case 7:s.push(6)
x=5
break
case 4:u=3
o=t.pop()
if(r.c!=null&&J.e(q,r.w))r.a.PP()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
r.r=!1
if(r.c!=null&&!J.e(q,r.w)&&r.f==null)r.z3()
x=s.pop()
break
case 6:case 1:return B.J(v,w)
case 2:return B.I(t.at(-1),w)}})
return B.K($async$z3,w)},
K_(d){return this.aT1(d)},
aT1(d){var x=0,w=B.L(y.H),v,u=this,t,s,r,q,p
var $async$K_=B.H(function(e,f){if(e===1)return B.I(f,w)
for(;;)switch(x){case 0:x=3
return B.z(A.cg7(),$async$K_)
case 3:p=f
if(u.c==null||d!==u.w){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.PP()
x=1
break}s=u.a
s=B.aJ(B.q(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fu(new A.bbU(u))],y.N,y.O))
s.toString
B.fh(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.PP()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.J(v,w)}})
return B.K($async$K_,w)},
aG(d){var x,w,v,u=this
u.aQ(d)
x=u.a
if(d.c!==x.c||d.d!==x.d||d.f!==x.f||d.r!==x.r){++u.w
try{x=u.f
if(x!=null)x.dispose()}catch(w){}u.f=null
u.z3()
return}x=x.w
if(d.w!=x)try{v=u.f
if(v!=null)v.setYear(x)}catch(w){u.a.PP()}},
l(){var x,w,v=this;++v.w
try{x=v.f
if(x!=null)x.dispose()}catch(w){}v.f=null
v.ar()},
H(d){return new B.AJ(this.gab0(),new A.bbV(this),null,C.tZ,null)}}
A.x5.prototype={
a0(){return new A.YV(D.b01,D.b02)}}
A.n8.prototype={}
A.YV.prototype={
VI(d){return"#"+C.b.js(C.e.ij(d.u()&16777215,16),6,"0")},
gaKL(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.v)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.K(q,0,4):""
p=s.b
n.push(B.q(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.v)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.cv.wW(B.q(["nodes",n,"edges",x],v,y.Q),null)}return n},
aq(){this.aJ()
this.KC()},
KC(){var x=0,w=B.L(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$KC=B.H(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.z(B.un(120,null),$async$KC)
case 7:g=e
u=2
x=6
break
case 4:u=3
f=t.pop()
g=C.o4
x=6
break
case 3:x=2
break
case 6:q=J.EH(g,120).ef(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.n8(q[n],new A.xM(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.kf(o,B.D(o).c)
m=q[h].r
m=o.na(B.kf(m,B.D(m).c))
if(m.gcP(m))j.push(new B.a1(n,h))}if(s.c==null){x=1
break}s.D(new A.bgb(s,p,j))
case 1:return B.J(v,w)
case 2:return B.I(t.at(-1),w)}})
return B.K($async$KC,w)},
aRs(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.v)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dG(2,t.a.a,C.S,!1)
B.fl(x).f9("/journal/"+w+"/",null)}},
ak8(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.F(r,new A.bge(),B.D(r).h("F<1,j>")).qo(0,new A.bgf())
r=B.dN(r,r.$ti.h("O.E"))
x=B.C(r,B.u(r).c)
C.c.kI(x)
r=B.b([B.a4H(s,D.bRp,new A.bgg(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.v)(x),++v){u=x[v]
r.push(B.a4H(s,B.a2(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.bgh(t,u),t.z===u,s))}return B.jL(12,B.ff(C.au,r,C.bu,0,8),s,s,16,16,s,s)},
aFw(d){var x=this,w=null
return B.h3(w,B.jh(new A.bg8(x,d)),C.az,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.bg9(x),new A.bga(x),w,w,w,w,w,w,w,x.gaRr(),w,w,w,w,w,w,!1,C.bx)},
H(d){var x,w,v,u,t,s,r=this,q=null,p=B.y(d).ax,o=B.aV(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.a2(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.ck(q,q,q,C.nY,q,q,q,new A.bgk(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.ck(q,q,q,B.c5(x?C.KI:C.yr,q,q,q),q,q,q,new A.bgl(r),q,q,q,s,q))
w=E.a3N(t,v,w)
if(r.y)v=C.lg
else if(r.d.length===0)v=D.aqt
else if(x){v=r.gaKL()
t=r.VI(p.b)
s=p.CW
v=new B.ds(C.b9,q,C.bg,C.E,B.b([B.jn(0,new A.Po(v,t,r.VI(s==null?p.y:s),r.VI(p.k3),o,r.z,new A.bgm(d),new A.bgn(r),q)),r.ak8()],u),q)}else v=r.aFw(p)
return B.uW(w,v,q)}}
A.akM.prototype={
ak(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a4()
x=B.aC()
w=j.d
x.r=w.L(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){r=v[s]
d.ce(t[r.a].d,t[r.b].d,x)}$.a4()
q=B.aC()
q.r=j.e.L(0.18).gp()
q.b=C.ae
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.pB(B.o0(p,u*n,v*n),q)}v=B.C(t,y.o)
C.c.e0(v,new A.bbX())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a4()
o=new B.cU(C.ai,C.Z,C.ar,C.at,C.al)
o.r=w.L(0.14).gp()
d.cE(r,l*2.2,o)
o=m.d
r=new B.cU(C.ai,C.Z,C.ar,C.at,C.al)
r.r=w.gp()
d.cE(o,l,r)
r=m.d
o=new B.cU(C.ai,C.Z,C.ar,C.at,C.al)
o.r=C.l.L(0.9).gp()
d.cE(r,l*0.45,o)
k=new B.eQ(new B.cM(m.a.b,i,i,C.a6,i,i,i,i,i,i,new B.V(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.J,C.N,new B.e7(1),"\u2026",i,1,i,C.Y,i,C.ac)
k.xt(120)
r=m.d
k.ak(d,new B.l(r.a+(l+4),r.b+-6))
k.l()}},
dA(d){return!0}}
var z=a.updateTypes(["~(rB)","j(n8)","E(n8)","i(n8,n8)"])
A.bz1.prototype={
$0(){var x=0,w=B.L(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.H(function(d,e){if(d===1)return B.I(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.az($.aH,t)
p=new B.bw(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.vD(o,"load",new A.byX(p),!1,u)
B.vD(o,"error",new A.byY(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.q8(C.r4,new A.byZ()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bHa=null
v=!1
x=1
break
case 1:return B.J(v,w)}})
return B.K($async$$0,w)},
$S:70}
A.byX.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dR(b.G.YomuGarden3D!=null)},
$S:4}
A.byY.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dR(!1)},
$S:4}
A.byZ.prototype={
$0(){return!1},
$S:46}
A.bbW.prototype={
$1(d){var x=B.bEp()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:105}
A.bbU.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bfG(d)},
$S:131}
A.bbV.prototype={
$1(d){return this.a.z3()},
$S:31}
A.bgb.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.bge.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.K(x,0,4):""},
$S:z+1}
A.bgf.prototype={
$1(d){return d.length!==0},
$S:9}
A.bgg.prototype={
$1(d){var x=this.a
return x.D(new A.bgd(x))},
$S:7}
A.bgd.prototype={
$0(){return this.a.z=null},
$S:0}
A.bgh.prototype={
$1(d){var x=this.a
return x.D(new A.bgc(x,this.b))},
$S:7}
A.bgc.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.bg9.prototype={
$1(d){return this.a.x=1},
$S:310}
A.bga.prototype={
$1(d){var x=this.a
x.D(new A.bg6(x,d))},
$S:308}
A.bg6.prototype={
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
A.bg8.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.D(a2).h("aP<1>")
a2=B.C(new B.aP(a2,new A.bg7(a0),a1),a1.h("O.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.v)(a2),++v){u=a2[v]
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
return new B.ds(C.b9,f,C.bg,C.E,B.b([B.jn(0,B.eX(f,f,f,new A.akM(a2,d,e.b,a1,e.k3,f),C.P)),a0.ak8()],y.p),f)},
$S:950}
A.bg7.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.X(d.a.e,x)},
$S:z+2}
A.bgk.prototype={
$0(){return B.fl(this.a).f9("/",null)},
$S:0}
A.bgl.prototype={
$0(){var x=this.a
return x.D(new A.bgj(x))},
$S:0}
A.bgj.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bgm.prototype={
$1(d){var x=B.dG(2,d,C.S,!1)
return B.fl(this.a).f9("/journal/"+x+"/",null)},
$S:14}
A.bgn.prototype={
$0(){var x=this.a
if(x.c!=null)x.D(new A.bgi(x))},
$S:0}
A.bgi.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.bbX.prototype={
$2(d,e){return C.f.bE(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.YV.prototype,"gaRr","aRs",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[A.xM,A.n8])
x(B.ty,[A.bz1,A.byZ,A.bgb,A.bgd,A.bgc,A.bg6,A.bgk,A.bgl,A.bgj,A.bgn,A.bgi])
x(B.lz,[A.byX,A.byY,A.bbW,A.bbU,A.bbV,A.bge,A.bgf,A.bgg,A.bgh,A.bg9,A.bga,A.bg7,A.bgm])
x(B.Z,[A.Po,A.x5])
x(B.a3,[A.akL,A.YV])
x(B.tz,[A.bg8,A.bbX])
w(A.akM,B.FK)})()
B.LK(b.typeUniverse,JSON.parse('{"Po":{"Z":[],"k":[]},"akL":{"a3":["Po"]},"x5":{"Z":[],"k":[]},"YV":{"a3":["x5"]},"akM":{"aB":[]}}'))
var y=(function rtii(){var x=B.ab
return{S:x("x<A<i>>"),J:x("x<p<j,G>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<n8>"),t:x("x<i>"),Q:x("A<G>"),w:x("kO"),K:x("G"),X:x("xM<U>"),N:x("j"),a:x("bw<E>"),h:x("XT<bo>"),k:x("az<E>"),o:x("n8"),y:x("E"),q:x("i"),O:x("G?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bRS=new B.aA("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.b5,null,null,null,null,null,null,null)
D.bA5=new B.aq(C.iL,D.bRS,null)
D.aqt=new B.h0(C.O,null,null,D.bA5,null)
D.b01=x([],y.P)
D.b02=x([],y.n)
D.bRp=new B.aA("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bHa=null
$.bQB=0})()};
(a=>{a["NXFvP85C0faCWEUd7jsVhvnL1mE="]=a.current})($__dart_deferred_initializers__);