((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={xD:function xD(d,e,f){this.a=d
this.b=e
this.$ti=f},
ce3(){var x=$.bF8
return x==null?$.bF8=new A.bx9().$0():x},
bx9:function bx9(){},
bx5:function bx5(d){this.a=d},
bx6:function bx6(d){this.a=d},
bx7:function bx7(){},
P8:function P8(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
akb:function akb(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.c=_.a=null},
baH:function baH(d){this.a=d},
baF:function baF(d){this.a=d},
baG:function baG(d){this.a=d},
c40(){return new A.wX(null)},
wX:function wX(d){this.a=d},
n7:function n7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
Yy:function Yy(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
beL:function beL(d,e,f){this.a=d
this.b=e
this.c=f},
beO:function beO(){},
beP:function beP(){},
beQ:function beQ(d){this.a=d},
beN:function beN(d){this.a=d},
beR:function beR(d,e){this.a=d
this.b=e},
beM:function beM(d,e){this.a=d
this.b=e},
beJ:function beJ(d){this.a=d},
beK:function beK(d){this.a=d},
beG:function beG(d,e){this.a=d
this.b=e},
beI:function beI(d,e){this.a=d
this.b=e},
beH:function beH(d){this.a=d},
beU:function beU(d){this.a=d},
beV:function beV(d){this.a=d},
beT:function beT(d){this.a=d},
beW:function beW(d){this.a=d},
beX:function beX(d){this.a=d},
beS:function beS(d){this.a=d},
akc:function akc(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
baI:function baI(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[9]
A=a.updateHolder(c[4],A)
D=c[14]
A.xD.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.xD&&this.a===e.a&&this.b===e.b},
gv(d){return B.bDJ(C.f.gv(this.a),C.f.gv(this.b),0)},
a1(d,e){var x=this.$ti,w=x.c
return new A.xD(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.xD(w.a(this.a-e.a),w.a(this.b-e.b),x)},
an(d,e){var x=this.$ti,w=x.c
return new A.xD(w.a(this.a*e),w.a(this.b*e),x)}}
A.P8.prototype={
a6(){return new A.akb()},
bf9(d){return this.x.$1(d)},
Pv(){return this.y.$0()}}
A.akb.prototype={
gaaz(){var x,w=this.d
if(w===$){x=$.bOA
$.bOA=x+1
w=this.d="yomu-garden3d-"+x}return w},
au(){this.aJ()
$.avk()
var x=this.gaaz()
$.t2().Bs(x,new A.baH(this),!0)},
Dy(){var x=0,w=B.M(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$Dy=B.H(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
u=4
x=7
return B.z(r.JL(),$async$Dy)
case 7:s.push(6)
x=5
break
case 4:u=3
p=t.pop()
if(r.c!=null)r.a.Pv()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
r.r=!1
x=s.pop()
break
case 6:case 1:return B.K(v,w)
case 2:return B.J(t.at(-1),w)}})
return B.L($async$Dy,w)},
JL(){var x=0,w=B.M(y.H),v,u=this,t,s,r,q,p
var $async$JL=B.H(function(d,e){if(d===1)return B.J(e,w)
for(;;)switch(x){case 0:x=3
return B.z(A.ce3(),$async$JL)
case 3:p=e
if(u.c==null){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Pv()
x=1
break}s=u.a
s=B.aJ(B.q(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fD(new A.baF(u))],y.N,y.O))
s.toString
B.fr(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.Pv()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.K(v,w)}})
return B.L($async$JL,w)},
aK(d){var x,w,v,u=this
u.aU(d)
x=u.a
if(d.c!==x.c||d.d!==x.d||d.f!==x.f||d.r!==x.r){try{x=u.f
if(x!=null)x.dispose()}catch(w){}u.f=null
u.Dy()
return}x=x.w
if(d.w!=x)try{v=u.f
if(v!=null)v.setYear(x)}catch(w){u.a.Pv()}},
l(){var x,w
try{x=this.f
if(x!=null)x.dispose()}catch(w){}this.f=null
this.av()},
I(d){return new B.Gs(this.gaaz(),new A.baG(this),null,C.AK,null)}}
A.wX.prototype={
a6(){return new A.Yy(D.b_y,D.b_z)}}
A.n7.prototype={}
A.Yy.prototype={
Vh(d){return"#"+C.b.lG(C.e.iw(d.u()&16777215,16),6,"0")},
gaKg(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.v)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.K(q,0,4):""
p=s.b
n.push(B.q(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.v)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.ct.wP(B.q(["nodes",n,"edges",x],v,y.Q),null)}return n},
au(){this.aJ()
this.Kn()},
Kn(){var x=0,w=B.M(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Kn=B.H(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.z(B.x_(120,null),$async$Kn)
case 7:g=e
u=2
x=6
break
case 4:u=3
f=t.pop()
g=C.o1
x=6
break
case 3:x=2
break
case 6:q=J.Ex(g,120).ef(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.n7(q[n],new A.xD(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.la(o,B.D(o).c)
m=q[h].r
m=o.ob(B.la(m,B.D(m).c))
if(m.gcP(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.E(new A.beL(s,p,j))
case 1:return B.K(v,w)
case 2:return B.J(t.at(-1),w)}})
return B.L($async$Kn,w)},
aR3(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.v)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dO(2,t.a.a,C.T,!1)
B.h2(x).fZ("/journal/"+w+"/",null)}},
ajE(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.G(r,new A.beO(),B.D(r).h("G<1,j>")).qg(0,new A.beP())
r=B.dJ(r,r.$ti.h("O.E"))
x=B.B(r,B.u(r).c)
C.c.kA(x)
r=B.b([B.a4e(s,D.bQN,new A.beQ(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.v)(x),++v){u=x[v]
r.push(B.a4e(s,B.a2(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.beR(t,u),t.z===u,s))}return B.kL(12,B.fC(C.ax,r,C.bB,0,8),s,s,16,16,s,s)},
aF2(d){var x=this,w=null
return B.hd(w,B.jf(new A.beI(x,d)),C.az,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.beJ(x),new A.beK(x),w,w,w,w,w,w,w,x.gaR2(),w,w,w,w,w,w,!1,C.bz)},
I(d){var x,w,v,u,t,s,r=this,q=null,p=B.y(d).ax,o=B.aY(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.a2(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.cm(q,q,q,C.nV,q,q,q,new A.beU(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.cm(q,q,q,B.ch(x?C.Ku:C.ya,q,q,q),q,q,q,new A.beV(r),q,q,q,s,q))
w=E.a3k(t,v,w)
if(r.y)v=C.ld
else if(r.d.length===0)v=D.aq8
else if(x){v=r.gaKg()
t=r.Vh(p.b)
s=p.CW
v=new B.dB(C.bd,q,C.bo,C.E,B.b([B.jk(0,new A.P8(v,t,r.Vh(s==null?p.y:s),r.Vh(p.k3),o,r.z,new A.beW(d),new A.beX(r),q)),r.ajE()],u),q)}else v=r.aF2(p)
return B.uN(w,v)}}
A.akc.prototype={
ak(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a3()
x=B.az()
w=j.d
x.r=w.M(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){r=v[s]
d.ce(t[r.a].d,t[r.b].d,x)}$.a3()
q=B.az()
q.r=j.e.M(0.18).gp()
q.b=C.ae
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.pw(B.nW(p,u*n,v*n),q)}v=B.B(t,y.o)
C.c.e8(v,new A.baI())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a3()
o=new B.cT(C.ah,C.Y,C.ap,C.at,C.aj)
o.r=w.M(0.14).gp()
d.cD(r,l*2.2,o)
o=m.d
r=new B.cT(C.ah,C.Y,C.ap,C.at,C.aj)
r.r=w.gp()
d.cD(o,l,r)
r=m.d
o=new B.cT(C.ah,C.Y,C.ap,C.at,C.aj)
o.r=C.l.M(0.9).gp()
d.cD(r,l*0.45,o)
k=new B.eQ(new B.cK(m.a.b,i,i,C.a4,i,i,i,i,i,i,new B.V(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.K,C.L,new B.e4(1),"\u2026",i,1,i,C.X,i,C.ac)
k.xk(120)
r=m.d
k.ak(d,new B.l(r.a+(l+4),r.b+-6))}},
dA(d){return!0}}
var z=a.updateTypes(["~(rv)","j(n7)","E(n7)","i(n7,n7)"])
A.bx9.prototype={
$0(){var x=0,w=B.M(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.H(function(d,e){if(d===1)return B.J(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.aB($.aI,t)
p=new B.bB(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.DA(o,"load",new A.bx5(p),!1,u)
B.DA(o,"error",new A.bx6(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.rL(C.xb,new A.bx7()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bF8=null
v=!1
x=1
break
case 1:return B.K(v,w)}})
return B.L($async$$0,w)},
$S:107}
A.bx5.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.eb(b.G.YomuGarden3D!=null)},
$S:4}
A.bx6.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.eb(!1)},
$S:4}
A.bx7.prototype={
$0(){return!1},
$S:49}
A.baH.prototype={
$1(d){var x=B.bKh()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:173}
A.baF.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bf9(d)},
$S:151}
A.baG.prototype={
$1(d){return this.a.Dy()},
$S:33}
A.beL.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.beO.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.K(x,0,4):""},
$S:z+1}
A.beP.prototype={
$1(d){return d.length!==0},
$S:8}
A.beQ.prototype={
$1(d){var x=this.a
return x.E(new A.beN(x))},
$S:7}
A.beN.prototype={
$0(){return this.a.z=null},
$S:0}
A.beR.prototype={
$1(d){var x=this.a
return x.E(new A.beM(x,this.b))},
$S:7}
A.beM.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.beJ.prototype={
$1(d){return this.a.x=1},
$S:270}
A.beK.prototype={
$1(d){var x=this.a
x.E(new A.beG(x,d))},
$S:271}
A.beG.prototype={
$0(){var x=this.a,w=this.b,v=w.a
x.r=x.r+v.a*0.008
x.f=C.f.Z(x.f+v.b*0.008,-1.2,1.2)
w=w.d
if(w!==1){x.w=C.f.Z(x.w*w/x.x,0.5,2.6)
x.x=w}},
$S:0}
A.beI.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.D(a2).h("aN<1>")
a2=B.B(new B.aN(a2,new A.beH(a0),a1),a1.h("O.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.v)(a2),++v){u=a2[v]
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
d.push(new B.a0(w,t))}}e=this.b
a1=e.CW
if(a1==null)a1=e.y
return new B.dB(C.bd,f,C.bo,C.E,B.b([B.jk(0,B.eW(f,f,f,new A.akc(a2,d,e.b,a1,e.k3,f),C.P)),a0.ajE()],y.p),f)},
$S:939}
A.beH.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.W(d.a.e,x)},
$S:z+2}
A.beU.prototype={
$0(){return B.h2(this.a).fZ("/",null)},
$S:0}
A.beV.prototype={
$0(){var x=this.a
return x.E(new A.beT(x))},
$S:0}
A.beT.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.beW.prototype={
$1(d){var x=B.dO(2,d,C.T,!1)
return B.h2(this.a).fZ("/journal/"+x+"/",null)},
$S:13}
A.beX.prototype={
$0(){var x=this.a
if(x.c!=null)x.E(new A.beS(x))},
$S:0}
A.beS.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.baI.prototype={
$2(d,e){return C.f.bG(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.Yy.prototype,"gaR2","aR3",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[A.xD,A.n7])
x(B.tt,[A.bx9,A.bx7,A.beL,A.beN,A.beM,A.beG,A.beU,A.beV,A.beT,A.beX,A.beS])
x(B.lx,[A.bx5,A.bx6,A.baH,A.baF,A.baG,A.beO,A.beP,A.beQ,A.beR,A.beJ,A.beK,A.beH,A.beW])
x(B.Z,[A.P8,A.wX])
x(B.a5,[A.akb,A.Yy])
x(B.tu,[A.beI,A.baI])
w(A.akc,B.Fz)})()
B.Ls(b.typeUniverse,JSON.parse('{"P8":{"Z":[],"k":[]},"akb":{"a5":["P8"]},"wX":{"Z":[],"k":[]},"Yy":{"a5":["wX"]},"akc":{"ay":[]}}'))
var y=(function rtii(){var x=B.aa
return{S:x("x<C<i>>"),J:x("x<p<j,F>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<n7>"),t:x("x<i>"),Q:x("C<F>"),w:x("kH"),K:x("F"),X:x("xD<W>"),N:x("j"),a:x("bB<E>"),h:x("Xy<bn>"),k:x("aB<E>"),o:x("n7"),y:x("E"),q:x("i"),O:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bRe=new B.aD("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.bb,null,null,null,null,null,null,null)
D.bzB=new B.au(C.iI,D.bRe,null)
D.aq8=new B.fY(C.Q,null,null,D.bzB,null)
D.b_y=x([],y.P)
D.b_z=x([],y.n)
D.bQN=new B.aD("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bF8=null
$.bOA=0})()};
(a=>{a["gU7CTI/bwP9BROBsngpp7eJpFb0="]=a.current})($__dart_deferred_initializers__);