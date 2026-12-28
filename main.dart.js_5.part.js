((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={xE:function xE(d,e,f){this.a=d
this.b=e
this.$ti=f},
ceI(){var x=$.bFQ
return x==null?$.bFQ=new A.bxQ().$0():x},
bxQ:function bxQ(){},
bxM:function bxM(d){this.a=d},
bxN:function bxN(d){this.a=d},
bxO:function bxO(){},
Pe:function Pe(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
akh:function akh(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.c=_.a=null},
bb3:function bb3(d){this.a=d},
bb1:function bb1(d){this.a=d},
bb2:function bb2(d){this.a=d},
c4K(){return new A.wY(null)},
wY:function wY(d){this.a=d},
n7:function n7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
YF:function YF(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
bfh:function bfh(d,e,f){this.a=d
this.b=e
this.c=f},
bfk:function bfk(){},
bfl:function bfl(){},
bfm:function bfm(d){this.a=d},
bfj:function bfj(d){this.a=d},
bfn:function bfn(d,e){this.a=d
this.b=e},
bfi:function bfi(d,e){this.a=d
this.b=e},
bff:function bff(d){this.a=d},
bfg:function bfg(d){this.a=d},
bfc:function bfc(d,e){this.a=d
this.b=e},
bfe:function bfe(d,e){this.a=d
this.b=e},
bfd:function bfd(d){this.a=d},
bfq:function bfq(d){this.a=d},
bfr:function bfr(d){this.a=d},
bfp:function bfp(d){this.a=d},
bfs:function bfs(d){this.a=d},
bft:function bft(d){this.a=d},
bfo:function bfo(d){this.a=d},
aki:function aki(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
bb4:function bb4(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[9]
A=a.updateHolder(c[4],A)
D=c[14]
A.xE.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.xE&&this.a===e.a&&this.b===e.b},
gv(d){return B.bEr(C.f.gv(this.a),C.f.gv(this.b),0)},
a1(d,e){var x=this.$ti,w=x.c
return new A.xE(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.xE(w.a(this.a-e.a),w.a(this.b-e.b),x)},
an(d,e){var x=this.$ti,w=x.c
return new A.xE(w.a(this.a*e),w.a(this.b*e),x)}}
A.Pe.prototype={
a3(){return new A.akh()},
bfc(d){return this.x.$1(d)},
Px(){return this.y.$0()}}
A.akh.prototype={
gaaB(){var x,w=this.d
if(w===$){x=$.bPj
$.bPj=x+1
w=this.d="yomu-garden3d-"+x}return w},
ar(){this.aJ()
$.avs()
var x=this.gaaB()
$.t5().Bs(x,new A.bb3(this),!0)},
Dy(){var x=0,w=B.M(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$Dy=B.I(function(d,e){if(d===1){t.push(e)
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
return B.L($async$Dy,w)},
JL(){var x=0,w=B.M(y.H),v,u=this,t,s,r,q,p
var $async$JL=B.I(function(d,e){if(d===1)return B.J(e,w)
for(;;)switch(x){case 0:x=3
return B.z(A.ceI(),$async$JL)
case 3:p=e
if(u.c==null){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Px()
x=1
break}s=u.a
s=B.aJ(B.q(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fE(new A.bb1(u))],y.N,y.O))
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
aK(d){var x,w,v,u=this
u.aU(d)
x=u.a
if(d.c!==x.c||d.d!==x.d||d.f!==x.f||d.r!==x.r){try{x=u.f
if(x!=null)x.dispose()}catch(w){}u.f=null
u.Dy()
return}x=x.w
if(d.w!=x)try{v=u.f
if(v!=null)v.setYear(x)}catch(w){u.a.Px()}},
l(){var x,w
try{x=this.f
if(x!=null)x.dispose()}catch(w){}this.f=null
this.av()},
I(d){return new B.GA(this.gaaB(),new A.bb2(this),null,C.AM,null)}}
A.wY.prototype={
a3(){return new A.YF(D.b_I,D.b_J)}}
A.n7.prototype={}
A.YF.prototype={
Vj(d){return"#"+C.b.jT(C.e.ix(d.u()&16777215,16),6,"0")},
gaKj(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.v)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.K(q,0,4):""
p=s.b
n.push(B.q(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.v)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.ct.wS(B.q(["nodes",n,"edges",x],v,y.Q),null)}return n},
ar(){this.aJ()
this.Kn()},
Kn(){var x=0,w=B.M(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Kn=B.I(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.z(B.x0(120,null),$async$Kn)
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
case 6:q=J.ED(g,120).ef(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.n7(q[n],new A.xE(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=B.la(o,B.D(o).c)
m=q[h].r
m=o.oc(B.la(m,B.D(m).c))
if(m.gcP(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.E(new A.bfh(s,p,j))
case 1:return B.K(v,w)
case 2:return B.J(t.at(-1),w)}})
return B.L($async$Kn,w)},
aR6(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.v)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=B.dP(2,t.a.a,C.U,!1)
B.fw(x).fi("/journal/"+w+"/",null)}},
ajG(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.G(r,new A.bfk(),B.D(r).h("G<1,j>")).qj(0,new A.bfl())
r=B.dK(r,r.$ti.h("O.E"))
x=B.B(r,B.u(r).c)
C.c.kB(x)
r=B.b([B.a4j(s,D.bR0,new A.bfm(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.v)(x),++v){u=x[v]
r.push(B.a4j(s,B.a2(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.bfn(t,u),t.z===u,s))}return B.kf(12,B.fr(C.ax,r,C.bx,0,8),s,s,16,16,s,s)},
aF5(d){var x=this,w=null
return B.h3(w,B.jf(new A.bfe(x,d)),C.az,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.bff(x),new A.bfg(x),w,w,w,w,w,w,w,x.gaR5(),w,w,w,w,w,w,!1,C.bw)},
I(d){var x,w,v,u,t,s,r=this,q=null,p=B.y(d).ax,o=B.aX(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.a2(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.cm(q,q,q,C.nW,q,q,q,new A.bfq(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.cm(q,q,q,B.cf(x?C.Ky:C.yd,q,q,q),q,q,q,new A.bfr(r),q,q,q,s,q))
w=E.a3p(t,v,w)
if(r.y)v=C.lc
else if(r.d.length===0)v=D.aqc
else if(x){v=r.gaKj()
t=r.Vj(p.b)
s=p.CW
v=new B.du(C.bd,q,C.bg,C.E,B.b([B.jk(0,new A.Pe(v,t,r.Vj(s==null?p.y:s),r.Vj(p.k3),o,r.z,new A.bfs(d),new A.bft(r),q)),r.ajG()],u),q)}else v=r.aF5(p)
return B.uQ(w,v)}}
A.aki.prototype={
al(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a3()
x=B.aA()
w=j.d
x.r=w.M(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){r=v[s]
d.ce(t[r.a].d,t[r.b].d,x)}$.a3()
q=B.aA()
q.r=j.e.M(0.18).gp()
q.b=C.ae
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.px(B.nX(p,u*n,v*n),q)}v=B.B(t,y.o)
C.c.e9(v,new A.bb4())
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
k.xn(120)
r=m.d
k.al(d,new B.l(r.a+(l+4),r.b+-6))}},
dA(d){return!0}}
var z=a.updateTypes(["~(ry)","j(n7)","E(n7)","i(n7,n7)"])
A.bxQ.prototype={
$0(){var x=0,w=B.M(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.I(function(d,e){if(d===1)return B.J(e,w)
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
B.DF(o,"load",new A.bxM(p),!1,u)
B.DF(o,"error",new A.bxN(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.rN(C.xe,new A.bxO()),$async$$0)
case 6:if(e){v=!0
x=1
break}o.remove()
case 4:++r
x=3
break
case 5:$.bFQ=null
v=!1
x=1
break
case 1:return B.K(v,w)}})
return B.L($async$$0,w)},
$S:120}
A.bxM.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.e1(b.G.YomuGarden3D!=null)},
$S:4}
A.bxN.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.e1(!1)},
$S:4}
A.bxO.prototype={
$0(){return!1},
$S:50}
A.bb3.prototype={
$1(d){var x=B.bKZ()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:175}
A.bb1.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bfc(d)},
$S:171}
A.bb2.prototype={
$1(d){return this.a.Dy()},
$S:32}
A.bfh.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.bfk.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.K(x,0,4):""},
$S:z+1}
A.bfl.prototype={
$1(d){return d.length!==0},
$S:8}
A.bfm.prototype={
$1(d){var x=this.a
return x.E(new A.bfj(x))},
$S:7}
A.bfj.prototype={
$0(){return this.a.z=null},
$S:0}
A.bfn.prototype={
$1(d){var x=this.a
return x.E(new A.bfi(x,this.b))},
$S:7}
A.bfi.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.bff.prototype={
$1(d){return this.a.x=1},
$S:272}
A.bfg.prototype={
$1(d){var x=this.a
x.E(new A.bfc(x,d))},
$S:273}
A.bfc.prototype={
$0(){var x=this.a,w=this.b,v=w.a
x.r=x.r+v.a*0.008
x.f=C.f.W(x.f+v.b*0.008,-1.2,1.2)
w=w.d
if(w!==1){x.w=C.f.W(x.w*w/x.x,0.5,2.6)
x.x=w}},
$S:0}
A.bfe.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.D(a2).h("aN<1>")
a2=B.B(new B.aN(a2,new A.bfd(a0),a1),a1.h("O.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.v)(a2),++v){u=a2[v]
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
return new B.du(C.bd,f,C.bg,C.E,B.b([B.jk(0,B.eW(f,f,f,new A.aki(a2,d,e.b,a1,e.k3,f),C.Q)),a0.ajG()],y.p),f)},
$S:943}
A.bfd.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.X(d.a.e,x)},
$S:z+2}
A.bfq.prototype={
$0(){return B.fw(this.a).fi("/",null)},
$S:0}
A.bfr.prototype={
$0(){var x=this.a
return x.E(new A.bfp(x))},
$S:0}
A.bfp.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.bfs.prototype={
$1(d){var x=B.dP(2,d,C.U,!1)
return B.fw(this.a).fi("/journal/"+x+"/",null)},
$S:11}
A.bft.prototype={
$0(){var x=this.a
if(x.c!=null)x.E(new A.bfo(x))},
$S:0}
A.bfo.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.bb4.prototype={
$2(d,e){return C.f.bG(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.YF.prototype,"gaR5","aR6",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.F,[A.xE,A.n7])
x(B.tw,[A.bxQ,A.bxO,A.bfh,A.bfj,A.bfi,A.bfc,A.bfq,A.bfr,A.bfp,A.bft,A.bfo])
x(B.lx,[A.bxM,A.bxN,A.bb3,A.bb1,A.bb2,A.bfk,A.bfl,A.bfm,A.bfn,A.bff,A.bfg,A.bfd,A.bfs])
x(B.Z,[A.Pe,A.wY])
x(B.a5,[A.akh,A.YF])
x(B.tx,[A.bfe,A.bb4])
w(A.aki,B.FG)})()
B.LA(b.typeUniverse,JSON.parse('{"Pe":{"Z":[],"k":[]},"akh":{"a5":["Pe"]},"wY":{"Z":[],"k":[]},"YF":{"a5":["wY"]},"aki":{"az":[]}}'))
var y=(function rtii(){var x=B.ab
return{S:x("x<C<i>>"),J:x("x<p<j,F>>"),n:x("x<+(i,i)>"),p:x("x<k>"),P:x("x<n7>"),t:x("x<i>"),Q:x("C<F>"),w:x("kL"),K:x("F"),X:x("xE<W>"),N:x("j"),a:x("by<E>"),h:x("XF<bn>"),k:x("ay<E>"),o:x("n7"),y:x("E"),q:x("i"),O:x("F?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bRs=new B.aC("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.bb,null,null,null,null,null,null,null)
D.bzM=new B.ar(C.iK,D.bRs,null)
D.aqc=new B.h0(C.P,null,null,D.bzM,null)
D.b_I=x([],y.P)
D.b_J=x([],y.n)
D.bR0=new B.aC("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bFQ=null
$.bPj=0})()};
(a=>{a["NVvBomQJ16QxIVyqbpbSirILzhM="]=a.current})($__dart_deferred_initializers__);