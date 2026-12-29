((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={ye:function ye(d,e,f){this.a=d
this.b=e
this.$ti=f},
ckQ(){var x=$.bLz
return x==null?$.bLz=new A.bD4().$0():x},
bD4:function bD4(){},
bD_:function bD_(d){this.a=d},
bD0:function bD0(d){this.a=d},
bCT:function bCT(){},
Q3:function Q3(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
alT:function alT(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
bdT:function bdT(d){this.a=d},
bdR:function bdR(d){this.a=d},
bdS:function bdS(d){this.a=d},
caN(){return new A.xw(null)},
xw:function xw(d){this.a=d},
nr:function nr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
ZI:function ZI(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
biK:function biK(d,e,f){this.a=d
this.b=e
this.c=f},
biN:function biN(){},
biO:function biO(){},
biP:function biP(d){this.a=d},
biM:function biM(d){this.a=d},
biQ:function biQ(d,e){this.a=d
this.b=e},
biL:function biL(d,e){this.a=d
this.b=e},
biI:function biI(d){this.a=d},
biJ:function biJ(d){this.a=d},
biF:function biF(d,e){this.a=d
this.b=e},
biH:function biH(d,e){this.a=d
this.b=e},
biG:function biG(d){this.a=d},
biT:function biT(d){this.a=d},
biU:function biU(d){this.a=d},
biS:function biS(d){this.a=d},
biV:function biV(d){this.a=d},
biW:function biW(d){this.a=d},
biR:function biR(d){this.a=d},
alU:function alU(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
bdU:function bdU(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[10]
A=a.updateHolder(c[4],A)
D=c[15]
A.ye.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.ye&&this.a===e.a&&this.b===e.b},
gv(d){return B.bK9(C.h.gv(this.a),C.h.gv(this.b),0)},
a2(d,e){var x=this.$ti,w=x.c
return new A.ye(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.ye(w.a(this.a-e.a),w.a(this.b-e.b),x)},
ao(d,e){var x=this.$ti,w=x.c
return new A.ye(w.a(this.a*e),w.a(this.b*e),x)}}
A.Q3.prototype={
Y(){return new A.alT()},
bhJ(d){return this.x.$1(d)},
Qs(){return this.y.$0()}}
A.alT.prototype={
gac8(){var x,w=this.d
if(w===$){x=$.bV3
$.bV3=x+1
w=this.d="yomu-garden3d-"+x}return w},
aq(){this.aH()
$.a4g()
var x=this.gac8()
$.qN().y0(x,new A.bdT(this),!0)},
zk(){var x=0,w=B.K(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$zk=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
q=r.w
u=4
x=7
return B.z(r.Kr(q),$async$zk)
case 7:s.push(6)
x=5
break
case 4:u=3
o=t.pop()
if(r.c!=null&&J.e(q,r.w))r.a.Qs()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
r.r=!1
if(r.c!=null&&!J.e(q,r.w)&&r.f==null)r.zk()
x=s.pop()
break
case 6:case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$zk,w)},
Kr(d){return this.aUy(d)},
aUy(d){var x=0,w=B.K(y.H),v,u=this,t,s,r,q,p
var $async$Kr=B.F(function(e,f){if(e===1)return B.H(f,w)
for(;;)switch(x){case 0:x=3
return B.z(A.ckQ(),$async$Kr)
case 3:p=f
if(u.c==null||d!==u.w){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Qs()
x=1
break}s=u.a
s=B.aO(B.r(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fz(new A.bdR(u))],y.N,y.O))
s.toString
B.fm(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.Qs()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.I(v,w)}})
return B.J($async$Kr,w)},
aI(d){var x,w,v,u=this
u.aQ(d)
x=u.a
if(d.c!==x.c||d.d!==x.d||d.f!==x.f||d.r!==x.r){++u.w
try{x=u.f
if(x!=null)x.dispose()}catch(w){}u.f=null
u.zk()
return}x=x.w
if(d.w!=x)try{v=u.f
if(v!=null)v.setYear(x)}catch(w){u.a.Qs()}},
l(){var x,w,v=this;++v.w
try{x=v.f
if(x!=null)x.dispose()}catch(w){}v.f=null
v.an()},
H(d){return new B.Be(this.gac8(),new A.bdS(this),null,C.ur,null)}}
A.xw.prototype={
Y(){return new A.ZI(D.b31,D.b33)}}
A.nr.prototype={}
A.ZI.prototype={
Wu(d){return"#"+C.b.im(C.e.i2(d.q()&16777215,16),6,"0")},
gaMc(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.w)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.L(q,0,4):""
p=s.b
n.push(B.r(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.w)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.ce.uQ(B.r(["nodes",n,"edges",x],v,y.Q),null)}return n},
aq(){this.aH()
this.L5()},
L5(){var x=0,w=B.K(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$L5=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.z(B.nZ(120,null),$async$L5)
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
case 6:q=J.tG(g,120).el(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.nr(q[n],new A.ye(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.k))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.j7(o,B.D(o).c)
m=q[h].r
m=o.nl(B.j7(m,B.D(m).c))
if(m.gcR(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.D(new A.biK(s,p,j))
case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$L5,w)},
aSY(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.w)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dn(2,t.a.a,C.U,!1)
B.em(x).ed("/journal/"+w+"/",null)}},
als(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.G(r,new A.biN(),B.D(r).h("G<1,j>")).oZ(0,new A.biO())
r=B.dQ(r,r.$ti.h("N.E"))
x=B.A(r,B.u(r).c)
C.c.ki(x)
r=B.b([B.NY(s,D.bVB,new A.biP(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.w)(x),++v){u=x[v]
r.push(B.NY(s,B.X(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.biQ(t,u),t.z===u,s))}return B.iI(12,B.ex(C.ar,r,C.bg,0,8),s,s,16,16,s,s)},
aGR(d){var x=this,w=null
return B.fY(w,B.jv(new A.biH(x,d)),C.aA,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.biI(x),new A.biJ(x),w,w,w,w,w,w,w,x.gaSX(),w,w,w,w,w,w,!1,C.bu)},
H(d){var x,w,v,u,t,s,r=this,q=null,p=B.v(d).ax,o=B.aT(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.X(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.bW(q,q,q,C.ma,q,q,q,new A.biT(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.bW(q,q,q,B.c3(x?C.od:C.yZ,q,q,q),q,q,q,new A.biU(r),q,q,q,s,q))
w=E.Nk(t,v,w)
if(r.y)v=C.hG
else if(r.d.length===0)v=D.aru
else if(x){v=r.gaMc()
t=r.Wu(p.b)
s=p.CW
v=new B.d6(C.aZ,q,C.b4,C.B,B.b([B.hW(0,new A.Q3(v,t,r.Wu(s==null?p.y:s),r.Wu(p.k3),o,r.z,new A.biV(d),new A.biW(r),q)),r.als()],u),q)}else v=r.aGR(p)
return B.rT(w,v,q)}}
A.alU.prototype={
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
d.pU(B.nb(p,u*n,v*n),q)}v=B.A(t,y.o)
C.c.dM(v,new A.bdU())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.w)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a4()
o=new B.cw(C.a9,C.V,C.ah,C.ak,C.ae)
o.r=w.G(0.14).gp()
d.c1(r,l*2.2,o)
o=m.d
r=new B.cw(C.a9,C.V,C.ah,C.ak,C.ae)
r.r=w.gp()
d.c1(o,l,r)
r=m.d
o=new B.cw(C.a9,C.V,C.ah,C.ak,C.ae)
o.r=C.l.G(0.9).gp()
d.c1(r,l*0.45,o)
k=new B.eP(new B.cO(m.a.b,i,i,C.a5,i,i,i,i,i,i,new B.V(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.M,C.Q,new B.ea(1),"\u2026",i,1,i,C.a1,i,C.ag)
k.v5(120)
r=m.d
k.al(d,new B.l(r.a+(l+4),r.b+-6))
k.l()}},
dC(d){return!0}}
var z=a.updateTypes(["~(t6)","j(nr)","E(nr)","i(nr,nr)"])
A.bD4.prototype={
$0(){var x=0,w=B.K(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.F(function(d,e){if(d===1)return B.H(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.aE($.aL,t)
p=new B.bv(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.qB(o,"load",new A.bD_(p),!1,u)
B.qB(o,"error",new A.bD0(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.oL(C.ru,new A.bCT()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bLz=null
v=!1
x=1
break
case 1:return B.I(v,w)}})
return B.J($async$$0,w)},
$S:72}
A.bD_.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dK(b.G.YomuGarden3D!=null)},
$S:4}
A.bD0.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dK(!1)},
$S:4}
A.bCT.prototype={
$0(){return!1},
$S:44}
A.bdT.prototype={
$1(d){var x=B.bIL()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:136}
A.bdR.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bhJ(d)},
$S:138}
A.bdS.prototype={
$1(d){return this.a.zk()},
$S:33}
A.biK.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.biN.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.L(x,0,4):""},
$S:z+1}
A.biO.prototype={
$1(d){return d.length!==0},
$S:9}
A.biP.prototype={
$1(d){var x=this.a
return x.D(new A.biM(x))},
$S:7}
A.biM.prototype={
$0(){return this.a.z=null},
$S:0}
A.biQ.prototype={
$1(d){var x=this.a
return x.D(new A.biL(x,this.b))},
$S:7}
A.biL.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.biI.prototype={
$1(d){return this.a.x=1},
$S:325}
A.biJ.prototype={
$1(d){var x=this.a
x.D(new A.biF(x,d))},
$S:324}
A.biF.prototype={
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
A.biH.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.D(a2).h("aA<1>")
a2=B.A(new B.aA(a2,new A.biG(a0),a1),a1.h("N.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.w)(a2),++v){u=a2[v]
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
return new B.d6(C.aZ,f,C.b4,C.B,B.b([B.hW(0,B.eq(f,f,f,new A.alU(a2,d,e.b,a1,e.k3,f),C.T)),a0.als()],y.p),f)},
$S:977}
A.biG.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.X(d.a.e,x)},
$S:z+2}
A.biT.prototype={
$0(){return B.em(this.a).ed("/",null)},
$S:0}
A.biU.prototype={
$0(){var x=this.a
return x.D(new A.biS(x))},
$S:0}
A.biS.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.biV.prototype={
$1(d){var x=B.dn(2,d,C.U,!1)
return B.em(this.a).ed("/journal/"+x+"/",null)},
$S:11}
A.biW.prototype={
$0(){var x=this.a
if(x.c!=null)x.D(new A.biR(x))},
$S:0}
A.biR.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.bdU.prototype={
$2(d,e){return C.h.bC(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.ZI.prototype,"gaSX","aSY",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.L,[A.ye,A.nr])
x(B.pj,[A.bD4,A.bCT,A.biK,A.biM,A.biL,A.biF,A.biT,A.biU,A.biS,A.biW,A.biR])
x(B.lQ,[A.bD_,A.bD0,A.bdT,A.bdR,A.bdS,A.biN,A.biO,A.biP,A.biQ,A.biI,A.biJ,A.biG,A.biV])
x(B.a_,[A.Q3,A.xw])
x(B.a3,[A.alT,A.ZI])
x(B.u3,[A.biH,A.bdU])
w(A.alU,B.Go)})()
B.zA(b.typeUniverse,JSON.parse('{"Q3":{"a_":[],"k":[]},"alT":{"a3":["Q3"]},"xw":{"a_":[],"k":[]},"ZI":{"a3":["xw"]},"alU":{"aD":[]}}'))
var y=(function rtii(){var x=B.a8
return{S:x("x<B<i>>"),J:x("x<p<j,L>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<nr>"),t:x("x<i>"),Q:x("B<L>"),w:x("kY"),K:x("L"),X:x("ye<W>"),N:x("j"),a:x("bv<E>"),h:x("YG<bq>"),k:x("aE<E>"),o:x("nr"),y:x("E"),q:x("i"),O:x("L?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bW7=new B.av("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.aJ,null,null,null,null,null,null,null)
D.bDe=new B.aq(C.i3,D.bW7,null)
D.aru=new B.fW(C.J,null,null,D.bDe,null)
D.b31=x([],y.P)
D.b33=x([],y.n)
D.bVB=new B.av("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bLz=null
$.bV3=0})()};
(a=>{a["qMd3uM3vDKYLimAkTyTbdY4wApk="]=a.current})($__dart_deferred_initializers__);