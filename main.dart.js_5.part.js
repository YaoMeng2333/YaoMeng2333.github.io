((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={xC:function xC(d,e,f){this.a=d
this.b=e
this.$ti=f},
cdt(){var x=$.bEz
return x==null?$.bEz=new A.bwB().$0():x},
bwB:function bwB(){},
bwx:function bwx(d){this.a=d},
bwy:function bwy(d){this.a=d},
bwz:function bwz(){},
P3:function P3(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
ajY:function ajY(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.c=_.a=null},
bai:function bai(d){this.a=d},
bag:function bag(d){this.a=d},
bah:function bah(d){this.a=d},
c3q(){return new A.wV(null)},
wV:function wV(d){this.a=d},
n4:function n4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
Yr:function Yr(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
bek:function bek(d,e,f){this.a=d
this.b=e
this.c=f},
ben:function ben(){},
beo:function beo(){},
bep:function bep(d){this.a=d},
bem:function bem(d){this.a=d},
beq:function beq(d,e){this.a=d
this.b=e},
bel:function bel(d,e){this.a=d
this.b=e},
bei:function bei(d){this.a=d},
bej:function bej(d){this.a=d},
bef:function bef(d,e){this.a=d
this.b=e},
beh:function beh(d,e){this.a=d
this.b=e},
beg:function beg(d){this.a=d},
bet:function bet(d){this.a=d},
beu:function beu(d){this.a=d},
bes:function bes(d){this.a=d},
bev:function bev(d){this.a=d},
bew:function bew(d){this.a=d},
ber:function ber(d){this.a=d},
ajZ:function ajZ(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
baj:function baj(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[9]
A=a.updateHolder(c[4],A)
D=c[14]
A.xC.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.xC&&this.a===e.a&&this.b===e.b},
gv(d){return B.bD9(C.f.gv(this.a),C.f.gv(this.b),0)},
a1(d,e){var x=this.$ti,w=x.c
return new A.xC(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.xC(w.a(this.a-e.a),w.a(this.b-e.b),x)},
am(d,e){var x=this.$ti,w=x.c
return new A.xC(w.a(this.a*e),w.a(this.b*e),x)}}
A.P3.prototype={
a7(){return new A.ajY()},
beT(d){return this.x.$1(d)},
Pp(){return this.y.$0()}}
A.ajY.prototype={
gaar(){var x,w=this.d
if(w===$){x=$.bO0
$.bO0=x+1
w=this.d="yomu-garden3d-"+x}return w},
av(){this.aK()
$.av2()
var x=this.gaar()
$.t1().Bp(x,new A.bai(this),!0)},
Dw(){var x=0,w=B.M(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$Dw=B.I(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
u=4
x=7
return B.z(r.JG(),$async$Dw)
case 7:s.push(6)
x=5
break
case 4:u=3
p=t.pop()
if(r.c!=null)r.a.Pp()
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
return B.L($async$Dw,w)},
JG(){var x=0,w=B.M(y.H),v,u=this,t,s,r,q,p
var $async$JG=B.I(function(d,e){if(d===1)return B.J(e,w)
for(;;)switch(x){case 0:x=3
return B.z(A.cdt(),$async$JG)
case 3:p=e
if(u.c==null){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Pp()
x=1
break}s=u.a
s=B.aI(B.q(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fC(new A.bag(u))],y.N,y.O))
s.toString
B.fo(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.Pp()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.K(v,w)}})
return B.L($async$JG,w)},
aJ(d){var x,w,v,u=this
u.aU(d)
x=u.a
if(d.c!==x.c||d.d!==x.d||d.f!==x.f||d.r!==x.r){try{x=u.f
if(x!=null)x.dispose()}catch(w){}u.f=null
u.Dw()
return}x=x.w
if(d.w!=x)try{v=u.f
if(v!=null)v.setYear(x)}catch(w){u.a.Pp()}},
l(){var x,w
try{x=this.f
if(x!=null)x.dispose()}catch(w){}this.f=null
this.aw()},
I(d){return new B.Gq(this.gaar(),new A.bah(this),null,C.AG,null)}}
A.wV.prototype={
a7(){return new A.Yr(D.b_5,D.b_6)}}
A.n4.prototype={}
A.Yr.prototype={
Vb(d){return"#"+C.b.lG(C.e.iw(d.u()&16777215,16),6,"0")},
gaK6(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.v)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.K(q,0,4):""
p=s.b
n.push(B.q(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.v)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.ct.wL(B.q(["nodes",n,"edges",x],v,y.Q),null)}return n},
av(){this.aK()
this.Ki()},
Ki(){var x=0,w=B.M(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ki=B.I(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.z(B.wY(120,null),$async$Ki)
case 7:g=e
u=2
x=6
break
case 4:u=3
f=t.pop()
g=C.o0
x=6
break
case 3:x=2
break
case 6:q=J.Ev(g,120).ef(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.n4(q[n],new A.xC(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.l7(o,B.D(o).c)
m=q[h].r
m=o.o9(B.l7(m,B.D(m).c))
if(m.gcP(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.E(new A.bek(s,p,j))
case 1:return B.K(v,w)
case 2:return B.J(t.at(-1),w)}})
return B.L($async$Ki,w)},
aQU(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.v)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dV(2,t.a.a,C.U,!1)
B.hc(x).hc("/journal/"+w+"/",null)}},
aju(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.G(r,new A.ben(),B.D(r).h("G<1,j>")).qf(0,new A.beo())
r=B.dG(r,r.$ti.h("O.E"))
x=B.B(r,B.t(r).c)
C.c.kA(x)
r=B.b([B.a44(s,D.bQa,new A.bep(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.v)(x),++v){u=x[v]
r.push(B.a44(s,B.a2(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.beq(t,u),t.z===u,s))}return B.kJ(12,B.fB(C.aw,r,C.bz,0,8),s,s,16,16,s,s)},
aET(d){var x=this,w=null
return B.hH(w,B.jC(new A.beh(x,d)),C.aD,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.bei(x),new A.bej(x),w,w,w,w,w,w,w,x.gaQT(),w,w,w,w,w,w,!1,C.bI)},
I(d){var x,w,v,u,t,s,r=this,q=null,p=B.y(d).ax,o=B.b_(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.a2(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.cm(q,q,q,C.nU,q,q,q,new A.bet(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.cm(q,q,q,B.ch(x?C.Ks:C.K_,q,q,q),q,q,q,new A.beu(r),q,q,q,s,q))
w=E.a3a(t,v,w)
if(r.y)v=C.ld
else if(r.d.length===0)v=D.aq5
else if(x){v=r.gaK6()
t=r.Vb(p.b)
s=p.CW
v=new B.e1(C.bv,q,C.bB,C.E,B.b([B.mN(0,new A.P3(v,t,r.Vb(s==null?p.y:s),r.Vb(p.k3),o,r.z,new A.bev(d),new A.bew(r),q)),r.aju()],u),q)}else v=r.aET(p)
return B.uL(w,v)}}
A.ajZ.prototype={
al(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a3()
x=B.az()
w=j.d
x.r=w.O(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){r=v[s]
d.cd(t[r.a].d,t[r.b].d,x)}$.a3()
q=B.az()
q.r=j.e.O(0.18).gp()
q.b=C.ad
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.pv(B.nU(p,u*n,v*n),q)}v=B.B(t,y.o)
C.c.e6(v,new A.baj())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a3()
o=new B.cR(C.ah,C.X,C.ap,C.as,C.aj)
o.r=w.O(0.14).gp()
d.cD(r,l*2.2,o)
o=m.d
r=new B.cR(C.ah,C.X,C.ap,C.as,C.aj)
r.r=w.gp()
d.cD(o,l,r)
r=m.d
o=new B.cR(C.ah,C.X,C.ap,C.as,C.aj)
o.r=C.l.O(0.9).gp()
d.cD(r,l*0.45,o)
k=new B.eP(new B.cJ(m.a.b,i,i,C.a4,i,i,i,i,i,i,new B.U(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.K,C.L,new B.e3(1),"\u2026",i,1,i,C.W,i,C.ab)
k.xg(120)
r=m.d
k.al(d,new B.l(r.a+(l+4),r.b+-6))}},
dA(d){return!0}}
var z=a.updateTypes(["~(rt)","j(n4)","E(n4)","i(n4,n4)"])
A.bwB.prototype={
$0(){var x=0,w=B.M(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.I(function(d,e){if(d===1)return B.J(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.aB($.aH,t)
p=new B.bB(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.Dy(o,"load",new A.bwx(p),!1,u)
B.Dy(o,"error",new A.bwy(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.rI(C.x8,new A.bwz()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bEz=null
v=!1
x=1
break
case 1:return B.K(v,w)}})
return B.L($async$$0,w)},
$S:101}
A.bwx.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.ea(b.G.YomuGarden3D!=null)},
$S:4}
A.bwy.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.ea(!1)},
$S:4}
A.bwz.prototype={
$0(){return!1},
$S:47}
A.bai.prototype={
$1(d){var x=B.bJI()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:173}
A.bag.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.beT(d)},
$S:139}
A.bah.prototype={
$1(d){return this.a.Dw()},
$S:32}
A.bek.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.ben.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.K(x,0,4):""},
$S:z+1}
A.beo.prototype={
$1(d){return d.length!==0},
$S:8}
A.bep.prototype={
$1(d){var x=this.a
return x.E(new A.bem(x))},
$S:7}
A.bem.prototype={
$0(){return this.a.z=null},
$S:0}
A.beq.prototype={
$1(d){var x=this.a
return x.E(new A.bel(x,this.b))},
$S:7}
A.bel.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.bei.prototype={
$1(d){return this.a.x=1},
$S:233}
A.bej.prototype={
$1(d){var x=this.a
x.E(new A.bef(x,d))},
$S:234}
A.bef.prototype={
$0(){var x=this.a,w=this.b,v=w.a
x.r=x.r+v.a*0.008
x.f=C.f.a_(x.f+v.b*0.008,-1.2,1.2)
w=w.d
if(w!==1){x.w=C.f.a_(x.w*w/x.x,0.5,2.6)
x.x=w}},
$S:0}
A.beh.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.D(a2).h("aN<1>")
a2=B.B(new B.aN(a2,new A.beg(a0),a1),a1.h("O.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.v)(a2),++v){u=a2[v]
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
return new B.e1(C.bv,f,C.bB,C.E,B.b([B.mN(0,B.eV(f,f,f,new A.ajZ(a2,d,e.b,a1,e.k3,f),C.P)),a0.aju()],y.p),f)},
$S:936}
A.beg.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.W(d.a.e,x)},
$S:z+2}
A.bet.prototype={
$0(){return B.hc(this.a).hc("/",null)},
$S:0}
A.beu.prototype={
$0(){var x=this.a
return x.E(new A.bes(x))},
$S:0}
A.bes.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bev.prototype={
$1(d){var x=B.dV(2,d,C.U,!1)
return B.hc(this.a).hc("/journal/"+x+"/",null)},
$S:13}
A.bew.prototype={
$0(){var x=this.a
if(x.c!=null)x.E(new A.ber(x))},
$S:0}
A.ber.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.baj.prototype={
$2(d,e){return C.f.bG(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.Yr.prototype,"gaQT","aQU",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[A.xC,A.n4])
x(B.ts,[A.bwB,A.bwz,A.bek,A.bem,A.bel,A.bef,A.bet,A.beu,A.bes,A.bew,A.ber])
x(B.lu,[A.bwx,A.bwy,A.bai,A.bag,A.bah,A.ben,A.beo,A.bep,A.beq,A.bei,A.bej,A.beg,A.bev])
x(B.Z,[A.P3,A.wV])
x(B.a5,[A.ajY,A.Yr])
x(B.tt,[A.beh,A.baj])
w(A.ajZ,B.Fx)})()
B.Ln(b.typeUniverse,JSON.parse('{"P3":{"Z":[],"k":[]},"ajY":{"a5":["P3"]},"wV":{"Z":[],"k":[]},"Yr":{"a5":["wV"]},"ajZ":{"ay":[]}}'))
var y=(function rtii(){var x=B.ab
return{S:x("x<C<i>>"),J:x("x<p<j,F>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<n4>"),t:x("x<i>"),Q:x("C<F>"),w:x("kF"),K:x("F"),X:x("xC<V>"),N:x("j"),a:x("bB<E>"),h:x("Xr<bn>"),k:x("aB<E>"),o:x("n4"),y:x("E"),q:x("i"),O:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bQB=new B.aD("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.ba,null,null,null,null,null,null,null)
D.bz0=new B.at(C.iI,D.bQB,null)
D.aq5=new B.fY(C.S,null,null,D.bz0,null)
D.b_5=x([],y.P)
D.b_6=x([],y.n)
D.bQa=new B.aD("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bEz=null
$.bO0=0})()};
(a=>{a["xg2+aTjZ71t6cB/Mr+6nq/bbVcI="]=a.current})($__dart_deferred_initializers__);