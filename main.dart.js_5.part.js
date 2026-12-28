((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={xD:function xD(d,e,f){this.a=d
this.b=e
this.$ti=f},
cf8(){var x=$.bGd
return x==null?$.bGd=new A.bya().$0():x},
bya:function bya(){},
by6:function by6(d){this.a=d},
by7:function by7(d){this.a=d},
by8:function by8(){},
Pf:function Pf(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
akj:function akj(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.c=_.a=null},
bbi:function bbi(d){this.a=d},
bbg:function bbg(d){this.a=d},
bbh:function bbh(d){this.a=d},
c5a(){return new A.wY(null)},
wY:function wY(d){this.a=d},
n7:function n7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
YG:function YG(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
bfw:function bfw(d,e,f){this.a=d
this.b=e
this.c=f},
bfz:function bfz(){},
bfA:function bfA(){},
bfB:function bfB(d){this.a=d},
bfy:function bfy(d){this.a=d},
bfC:function bfC(d,e){this.a=d
this.b=e},
bfx:function bfx(d,e){this.a=d
this.b=e},
bfu:function bfu(d){this.a=d},
bfv:function bfv(d){this.a=d},
bfr:function bfr(d,e){this.a=d
this.b=e},
bft:function bft(d,e){this.a=d
this.b=e},
bfs:function bfs(d){this.a=d},
bfF:function bfF(d){this.a=d},
bfG:function bfG(d){this.a=d},
bfE:function bfE(d){this.a=d},
bfH:function bfH(d){this.a=d},
bfI:function bfI(d){this.a=d},
bfD:function bfD(d){this.a=d},
akk:function akk(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
bbj:function bbj(){}},D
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
gv(d){return B.bEP(C.f.gv(this.a),C.f.gv(this.b),0)},
a2(d,e){var x=this.$ti,w=x.c
return new A.xD(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.xD(w.a(this.a-e.a),w.a(this.b-e.b),x)},
an(d,e){var x=this.$ti,w=x.c
return new A.xD(w.a(this.a*e),w.a(this.b*e),x)}}
A.Pf.prototype={
a3(){return new A.akj()},
bfg(d){return this.x.$1(d)},
Px(){return this.y.$0()}}
A.akj.prototype={
gaaB(){var x,w=this.d
if(w===$){x=$.bPH
$.bPH=x+1
w=this.d="yomu-garden3d-"+x}return w},
au(){this.aK()
$.avw()
var x=this.gaaB()
$.t5().Bt(x,new A.bbi(this),!0)},
Dz(){var x=0,w=B.M(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$Dz=B.H(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
u=4
x=7
return B.z(r.JL(),$async$Dz)
case 7:s.push(6)
x=5
break
case 4:u=3
p=t.pop()
if(r.c!=null)r.a.Px()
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
return B.L($async$Dz,w)},
JL(){var x=0,w=B.M(y.H),v,u=this,t,s,r,q,p
var $async$JL=B.H(function(d,e){if(d===1)return B.J(e,w)
for(;;)switch(x){case 0:x=3
return B.z(A.cf8(),$async$JL)
case 3:p=e
if(u.c==null){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Px()
x=1
break}s=u.a
s=B.aJ(B.q(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fE(new A.bbg(u))],y.N,y.O))
s.toString
B.fs(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.Px()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.K(v,w)}})
return B.L($async$JL,w)},
aJ(d){var x,w,v,u=this
u.aQ(d)
x=u.a
if(d.c!==x.c||d.d!==x.d||d.f!==x.f||d.r!==x.r){try{x=u.f
if(x!=null)x.dispose()}catch(w){}u.f=null
u.Dz()
return}x=x.w
if(d.w!=x)try{v=u.f
if(v!=null)v.setYear(x)}catch(w){u.a.Px()}},
l(){var x,w
try{x=this.f
if(x!=null)x.dispose()}catch(w){}this.f=null
this.aq()},
I(d){return new B.GB(this.gaaB(),new A.bbh(this),null,C.AN,null)}}
A.wY.prototype={
a3(){return new A.YG(D.b_J,D.b_K)}}
A.n7.prototype={}
A.YG.prototype={
Vj(d){return"#"+C.b.jU(C.e.iA(d.u()&16777215,16),6,"0")},
gaKn(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.v)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.K(q,0,4):""
p=s.b
n.push(B.q(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.v)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.ct.wQ(B.q(["nodes",n,"edges",x],v,y.Q),null)}return n},
au(){this.aK()
this.Kn()},
Kn(){var x=0,w=B.M(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Kn=B.H(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.z(B.uh(120,null),$async$Kn)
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
case 6:q=J.EE(g,120).ef(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.n7(q[n],new A.xD(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.lb(o,B.E(o).c)
m=q[h].r
m=o.oc(B.lb(m,B.E(m).c))
if(m.gcP(m))j.push(new B.a1(n,h))}if(s.c==null){x=1
break}s.E(new A.bfw(s,p,j))
case 1:return B.K(v,w)
case 2:return B.J(t.at(-1),w)}})
return B.L($async$Kn,w)},
aRa(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.v)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dQ(2,t.a.a,C.S,!1)
B.fw(x).fj("/journal/"+w+"/",null)}},
ajJ(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.G(r,new A.bfz(),B.E(r).h("G<1,j>")).qj(0,new A.bfA())
r=B.dL(r,r.$ti.h("O.E"))
x=B.B(r,B.u(r).c)
C.c.kD(x)
r=B.b([B.a4k(s,D.bR1,new A.bfB(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.v)(x),++v){u=x[v]
r.push(B.a4k(s,B.a2(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.bfC(t,u),t.z===u,s))}return B.kf(12,B.fr(C.ax,r,C.bx,0,8),s,s,16,16,s,s)},
aF9(d){var x=this,w=null
return B.h3(w,B.jf(new A.bft(x,d)),C.az,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.bfu(x),new A.bfv(x),w,w,w,w,w,w,w,x.gaR9(),w,w,w,w,w,w,!1,C.bw)},
I(d){var x,w,v,u,t,s,r=this,q=null,p=B.y(d).ax,o=B.aX(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.a2(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.cm(q,q,q,C.nW,q,q,q,new A.bfF(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.cm(q,q,q,B.cf(x?C.Kz:C.ye,q,q,q),q,q,q,new A.bfG(r),q,q,q,s,q))
w=E.a3q(t,v,w)
if(r.y)v=C.lc
else if(r.d.length===0)v=D.aqd
else if(x){v=r.gaKn()
t=r.Vj(p.b)
s=p.CW
v=new B.du(C.bd,q,C.bg,C.E,B.b([B.jk(0,new A.Pf(v,t,r.Vj(s==null?p.y:s),r.Vj(p.k3),o,r.z,new A.bfH(d),new A.bfI(r),q)),r.ajJ()],u),q)}else v=r.aF9(p)
return B.uQ(w,v)}}
A.akk.prototype={
ak(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a3()
x=B.aB()
w=j.d
x.r=w.M(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){r=v[s]
d.ce(t[r.a].d,t[r.b].d,x)}$.a3()
q=B.aB()
q.r=j.e.M(0.18).gp()
q.b=C.ae
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.px(B.nY(p,u*n,v*n),q)}v=B.B(t,y.o)
C.c.e9(v,new A.bbj())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a3()
o=new B.cT(C.ah,C.Z,C.aq,C.at,C.ak)
o.r=w.M(0.14).gp()
d.cD(r,l*2.2,o)
o=m.d
r=new B.cT(C.ah,C.Z,C.aq,C.at,C.ak)
r.r=w.gp()
d.cD(o,l,r)
r=m.d
o=new B.cT(C.ah,C.Z,C.aq,C.at,C.ak)
o.r=C.l.M(0.9).gp()
d.cD(r,l*0.45,o)
k=new B.eQ(new B.cL(m.a.b,i,i,C.a4,i,i,i,i,i,i,new B.U(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.K,C.M,new B.e6(1),"\u2026",i,1,i,C.X,i,C.ac)
k.xl(120)
r=m.d
k.ak(d,new B.l(r.a+(l+4),r.b+-6))
k.l()}},
dA(d){return!0}}
var z=a.updateTypes(["~(ry)","j(n7)","D(n7)","i(n7,n7)"])
A.bya.prototype={
$0(){var x=0,w=B.M(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.H(function(d,e){if(d===1)return B.J(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.ay($.aI,t)
p=new B.by(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.DE(o,"load",new A.by6(p),!1,u)
B.DE(o,"error",new A.by7(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.rN(C.xf,new A.by8()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bGd=null
v=!1
x=1
break
case 1:return B.K(v,w)}})
return B.L($async$$0,w)},
$S:86}
A.by6.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.e1(b.G.YomuGarden3D!=null)},
$S:4}
A.by7.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.e1(!1)},
$S:4}
A.by8.prototype={
$0(){return!1},
$S:54}
A.bbi.prototype={
$1(d){var x=B.bLm()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:177}
A.bbg.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bfg(d)},
$S:190}
A.bbh.prototype={
$1(d){return this.a.Dz()},
$S:32}
A.bfw.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.bfz.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.K(x,0,4):""},
$S:z+1}
A.bfA.prototype={
$1(d){return d.length!==0},
$S:9}
A.bfB.prototype={
$1(d){var x=this.a
return x.E(new A.bfy(x))},
$S:7}
A.bfy.prototype={
$0(){return this.a.z=null},
$S:0}
A.bfC.prototype={
$1(d){var x=this.a
return x.E(new A.bfx(x,this.b))},
$S:7}
A.bfx.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.bfu.prototype={
$1(d){return this.a.x=1},
$S:234}
A.bfv.prototype={
$1(d){var x=this.a
x.E(new A.bfr(x,d))},
$S:235}
A.bfr.prototype={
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
A.bft.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.E(a2).h("aQ<1>")
a2=B.B(new B.aQ(a2,new A.bfs(a0),a1),a1.h("O.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.v)(a2),++v){u=a2[v]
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
return new B.du(C.bd,f,C.bg,C.E,B.b([B.jk(0,B.eW(f,f,f,new A.akk(a2,d,e.b,a1,e.k3,f),C.Q)),a0.ajJ()],y.p),f)},
$S:944}
A.bfs.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.W(d.a.e,x)},
$S:z+2}
A.bfF.prototype={
$0(){return B.fw(this.a).fj("/",null)},
$S:0}
A.bfG.prototype={
$0(){var x=this.a
return x.E(new A.bfE(x))},
$S:0}
A.bfE.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bfH.prototype={
$1(d){var x=B.dQ(2,d,C.S,!1)
return B.fw(this.a).fj("/journal/"+x+"/",null)},
$S:13}
A.bfI.prototype={
$0(){var x=this.a
if(x.c!=null)x.E(new A.bfD(x))},
$S:0}
A.bfD.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.bbj.prototype={
$2(d,e){return C.f.bG(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.YG.prototype,"gaR9","aRa",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[A.xD,A.n7])
x(B.tv,[A.bya,A.by8,A.bfw,A.bfy,A.bfx,A.bfr,A.bfF,A.bfG,A.bfE,A.bfI,A.bfD])
x(B.lx,[A.by6,A.by7,A.bbi,A.bbg,A.bbh,A.bfz,A.bfA,A.bfB,A.bfC,A.bfu,A.bfv,A.bfs,A.bfH])
x(B.Z,[A.Pf,A.wY])
x(B.a5,[A.akj,A.YG])
x(B.tw,[A.bft,A.bbj])
w(A.akk,B.FH)})()
B.LB(b.typeUniverse,JSON.parse('{"Pf":{"Z":[],"k":[]},"akj":{"a5":["Pf"]},"wY":{"Z":[],"k":[]},"YG":{"a5":["wY"]},"akk":{"aA":[]}}'))
var y=(function rtii(){var x=B.ab
return{S:x("x<C<i>>"),J:x("x<p<j,F>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<n7>"),t:x("x<i>"),Q:x("C<F>"),w:x("kL"),K:x("F"),X:x("xD<W>"),N:x("j"),a:x("by<D>"),h:x("XG<bn>"),k:x("ay<D>"),o:x("n7"),y:x("D"),q:x("i"),O:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bRt=new B.aD("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.bb,null,null,null,null,null,null,null)
D.bzN=new B.ar(C.iK,D.bRt,null)
D.aqd=new B.h0(C.P,null,null,D.bzN,null)
D.b_J=x([],y.P)
D.b_K=x([],y.n)
D.bR1=new B.aD("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bGd=null
$.bPH=0})()};
(a=>{a["ESajUc9I4iTz5c3P+outSwwIWNU="]=a.current})($__dart_deferred_initializers__);