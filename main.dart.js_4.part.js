((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={x_:function x_(d,e,f){this.a=d
this.b=e
this.$ti=f},
c3o(){var x=$.bwl
return x==null?$.bwl=new A.boK().$0():x},
boK:function boK(){},
boG:function boG(d){this.a=d},
boH:function boH(d){this.a=d},
boI:function boI(){},
Np:function Np(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
agf:function agf(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.c=_.a=null},
b3O:function b3O(d){this.a=d},
b3M:function b3M(d){this.a=d},
b3N:function b3N(d){this.a=d},
bV4(){return new A.wo(null)},
wo:function wo(d){this.a=d},
mN:function mN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
VZ:function VZ(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
b7I:function b7I(d,e,f){this.a=d
this.b=e
this.c=f},
b7L:function b7L(){},
b7M:function b7M(){},
b7N:function b7N(d){this.a=d},
b7K:function b7K(d){this.a=d},
b7O:function b7O(d,e){this.a=d
this.b=e},
b7J:function b7J(d,e){this.a=d
this.b=e},
b7G:function b7G(d){this.a=d},
b7H:function b7H(d){this.a=d},
b7D:function b7D(d,e){this.a=d
this.b=e},
b7F:function b7F(d,e){this.a=d
this.b=e},
b7E:function b7E(d){this.a=d},
b7R:function b7R(d){this.a=d},
b7S:function b7S(d){this.a=d},
b7Q:function b7Q(d){this.a=d},
b7T:function b7T(d){this.a=d},
b7U:function b7U(d){this.a=d},
b7P:function b7P(d){this.a=d},
agg:function agg(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
b3P:function b3P(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[7]
A=a.updateHolder(c[4],A)
D=c[10]
A.x_.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.x_&&this.a===e.a&&this.b===e.b},
gA(d){return B.bv_(C.f.gA(this.a),C.f.gA(this.b),0)},
a6(d,e){var x=this.$ti,w=x.c
return new A.x_(w.a(this.a+e.a),w.a(this.b+e.b),x)},
a9(d,e){var x=this.$ti,w=x.c
return new A.x_(w.a(this.a-e.a),w.a(this.b-e.b),x)},
am(d,e){var x=this.$ti,w=x.c
return new A.x_(w.a(this.a*e),w.a(this.b*e),x)}}
A.Np.prototype={
ab(){return new A.agf()},
bcI(d){return this.x.$1(d)},
Op(){return this.y.$0()}}
A.agf.prototype={
ga8H(){var x,w=this.d
if(w===$){x=$.bF0
$.bF0=x+1
w=this.d="yomu-garden3d-"+x}return w},
aB(){this.aN()
$.aqi()
var x=this.ga8H()
$.rA().AM(x,new A.b3O(this),!0)},
IG(){var x=0,w=B.K(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$IG=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
u=4
x=7
return B.z(r.IH(),$async$IG)
case 7:s.push(6)
x=5
break
case 4:u=3
p=t.pop()
if(r.c!=null)r.a.Op()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
r.r=!1
x=s.pop()
break
case 6:case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$IG,w)},
IH(){var x=0,w=B.K(y.H),v,u=this,t,s,r,q,p
var $async$IH=B.F(function(d,e){if(d===1)return B.H(e,w)
for(;;)switch(x){case 0:x=3
return B.z(A.c3o(),$async$IH)
case 3:p=e
if(u.c==null){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Op()
x=1
break}s=u.a
s=B.aE(B.q(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fg(new A.b3M(u))],y.N,y.O))
s.toString
B.ff(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.Op()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.I(v,w)}})
return B.J($async$IH,w)},
aQ(d){var x,w,v,u=this
u.b4(d)
x=u.a.w
if(d.w!=x)try{w=u.f
if(w!=null)w.setYear(x)}catch(v){u.a.Op()}},
m(){var x,w
try{x=this.f
if(x!=null)x.dispose()}catch(w){}this.f=null
this.aC()},
M(d){return new B.Fe(this.ga8H(),new A.b3N(this),null,C.zy,null)}}
A.wo.prototype={
ab(){return new A.VZ(D.aUE,D.aUF)}}
A.mN.prototype={}
A.VZ.prototype={
U1(d){return"#"+C.b.lW(C.e.iK(d.v()&16777215,16),6,"0")},
gaHY(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.v)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.H(q,0,4):""
p=s.b
n.push(B.q(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.v)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.cn.wj(B.q(["nodes",n,"edges",x],v,y.Q),null)}return n},
aB(){this.aN()
this.Jh()},
Jh(){var x=0,w=B.K(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Jh=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.z(B.Fv(120,null),$async$Jh)
case 7:g=e
u=2
x=6
break
case 4:u=3
f=t.pop()
g=C.qq
x=6
break
case 3:x=2
break
case 6:q=J.Ds(g,120).dZ(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.mN(q[n],new A.x_(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=o.fI(o)
m=q[h].r
m=o.nK(m.fI(m))
if(m.gcI(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.F(new A.b7I(s,p,j))
case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$Jh,w)},
aOC(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.v)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=t.a
B.iP(x).iN("/journal/"+w.a,null)}},
ahw(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.E(r,new A.b7L(),B.C(r).h("E<1,i>")).pH(0,new A.b7M())
r=B.dT(r,r.$ti.h("L.E"))
x=B.A(r,B.t(r).c)
C.c.kn(x)
r=B.b([B.a1j(s,D.bNm,new A.b7N(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.v)(x),++v){u=x[v]
r.push(B.a1j(s,B.a1(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.b7O(t,u),t.z===u,s))}return B.ko(12,B.fq(C.ap,r,C.bv,0,8),s,s,16,16,s,s)},
aCR(d){var x=this,w=null
return B.iO(w,B.jn(new A.b7F(x,d)),C.aK,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.b7G(x),new A.b7H(x),w,w,w,w,w,w,w,x.gaOB(),w,w,w,w,w,w,!1,C.c7)},
M(d){var x,w,v,u,t,s,r=this,q=null,p=B.x(d).ax,o=B.bp(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.a1(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.cp(q,q,q,C.xg,q,q,q,new A.b7R(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.cp(q,q,q,B.ca(x?D.aLq:C.IH,q,q,q),q,q,q,new A.b7S(r),q,q,q,s,q))
w=E.bsH(t,v,w)
if(r.y)v=C.ox
else if(r.d.length===0)v=D.akY
else if(x){v=r.gaHY()
t=r.U1(p.b)
s=p.CW
v=new B.dU(C.bB,q,C.bQ,C.G,B.b([B.nv(0,new A.Np(v,t,r.U1(s==null?p.y:s),r.U1(p.k3),o,r.z,new A.b7T(d),new A.b7U(r),q)),r.ahw()],u),q)}else v=r.aCR(p)
return B.Bq(w,v)}}
A.agg.prototype={
ak(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
$.a3()
x=B.az()
w=j.d
x.r=w.O(0.28).gp()
x.c=1
for(v=j.c,u=v.length,t=j.b,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){r=v[s]
d.cg(t[r.a].d,t[r.b].d,x)}$.a3()
q=B.az()
q.r=j.e.O(0.18).gp()
q.b=C.af
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.oW(B.nx(p,u*n,v*n),q)}v=B.A(t,y.o)
C.c.e8(v,new A.b3P())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a3()
o=new B.d0(C.ag,C.W,C.ar,C.as,C.am)
o.r=w.O(0.14).gp()
d.cM(r,l*2.2,o)
o=m.d
r=new B.d0(C.ag,C.W,C.ar,C.as,C.am)
r.r=w.gp()
d.cM(o,l,r)
r=m.d
o=new B.d0(C.ag,C.W,C.ar,C.as,C.am)
o.r=C.t.O(0.9).gp()
d.cM(r,l*0.45,o)
k=new B.ez(new B.cM(m.a.b,i,i,C.ae,i,i,i,i,i,i,new B.T(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.J,C.I,new B.dP(1),"\u2026",i,1,i,C.S,i,C.aa)
k.wL(120)
r=m.d
k.ak(d,new B.l(r.a+(l+4),r.b+-6))}},
dQ(d){return!0}}
var z=a.updateTypes(["~(r0)","i(mN)","D(mN)","h(mN,mN)"])
A.boK.prototype={
$0(){var x=0,w=B.K(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.F(function(d,e){if(d===1)return B.H(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.au($.aD,t)
p=new B.bw(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.Cz(o,"load",new A.boG(p),!1,u)
B.Cz(o,"error",new A.boH(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.z(q.a1v(C.w0,new A.boI()),$async$$0)
case 6:if(e){v=!0
x=1
break}case 4:++r
x=3
break
case 5:$.bwl=null
v=!1
x=1
break
case 1:return B.I(v,w)}})
return B.J($async$$0,w)},
$S:109}
A.boG.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dT(b.G.YomuGarden3D!=null)},
$S:3}
A.boH.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dT(!1)},
$S:3}
A.boI.prototype={
$0(){return!1},
$S:47}
A.b3O.prototype={
$1(d){var x=B.bAZ()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:161}
A.b3M.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bcI(d)},
$S:129}
A.b3N.prototype={
$1(d){return this.a.IG()},
$S:31}
A.b7I.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.b7L.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.H(x,0,4):""},
$S:z+1}
A.b7M.prototype={
$1(d){return d.length!==0},
$S:8}
A.b7N.prototype={
$1(d){var x=this.a
return x.F(new A.b7K(x))},
$S:7}
A.b7K.prototype={
$0(){return this.a.z=null},
$S:0}
A.b7O.prototype={
$1(d){var x=this.a
return x.F(new A.b7J(x,this.b))},
$S:7}
A.b7J.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.b7G.prototype={
$1(d){return this.a.x=1},
$S:278}
A.b7H.prototype={
$1(d){var x=this.a
x.F(new A.b7D(x,d))},
$S:277}
A.b7D.prototype={
$0(){var x=this.a,w=this.b,v=w.a
x.r=x.r+v.a*0.008
x.f=C.f.Y(x.f+v.b*0.008,-1.2,1.2)
w=w.d
if(w!==1){x.w=C.f.Y(x.w*w/x.x,0.5,2.6)
x.x=w}},
$S:0}
A.b7F.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.C(a2).h("aS<1>")
a2=B.A(new B.aS(a2,new A.b7E(a0),a1),a1.h("L.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.v)(a2),++v){u=a2[v]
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
if(e.ae(a0.d[h])&&e.ae(a0.d[g])){w=e.i(0,a0.d[h])
w.toString
t=e.i(0,a0.d[g])
t.toString
d.push(new B.a0(w,t))}}e=this.b
a1=e.CW
if(a1==null)a1=e.y
return new B.dU(C.bB,f,C.bQ,C.G,B.b([B.nv(0,B.h0(f,f,f,new A.agg(a2,d,e.b,a1,e.k3,f),C.R)),a0.ahw()],y.p),f)},
$S:892}
A.b7E.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.V(d.a.e,x)},
$S:z+2}
A.b7R.prototype={
$0(){return B.iP(this.a).iN("/",null)},
$S:0}
A.b7S.prototype={
$0(){var x=this.a
return x.F(new A.b7Q(x))},
$S:0}
A.b7Q.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.b7T.prototype={
$1(d){return B.iP(this.a).iN("/journal/"+d,null)},
$S:13}
A.b7U.prototype={
$0(){var x=this.a
if(x.c!=null)x.F(new A.b7P(x))},
$S:0}
A.b7P.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.b3P.prototype={
$2(d,e){return C.f.bC(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.VZ.prototype,"gaOB","aOC",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[A.x_,A.mN])
x(B.vL,[A.boK,A.boI,A.b7I,A.b7K,A.b7J,A.b7D,A.b7R,A.b7S,A.b7Q,A.b7U,A.b7P])
x(B.m0,[A.boG,A.boH,A.b3O,A.b3M,A.b3N,A.b7L,A.b7M,A.b7N,A.b7O,A.b7G,A.b7H,A.b7E,A.b7T])
x(B.a2,[A.Np,A.wo])
x(B.a8,[A.agf,A.VZ])
x(B.z6,[A.b7F,A.b3P])
w(A.agg,B.Eo)})()
B.YX(b.typeUniverse,JSON.parse('{"Np":{"a2":[],"k":[]},"agf":{"a8":["Np"]},"wo":{"a2":[],"k":[]},"VZ":{"a8":["wo"]},"agg":{"aA":[]}}'))
var y=(function rtii(){var x=B.ab
return{S:x("w<B<h>>"),J:x("w<p<i,G>>"),n:x("w<+(h,h)>"),p:x("w<k>"),P:x("w<mN>"),t:x("w<h>"),Q:x("B<G>"),w:x("kP"),K:x("G"),X:x("x_<W>"),N:x("i"),a:x("bw<D>"),h:x("V1<bg>"),k:x("au<D>"),o:x("mN"),y:x("D"),q:x("h"),O:x("G?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bNM=new B.aC("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.bb,null,null,null,null,null,null,null)
D.btz=new B.ar(C.hZ,D.bNM,null)
D.akY=new B.ht(C.X,null,null,D.btz,null)
D.aLq=new B.an(983689,"MaterialIcons",null,!1)
D.aUE=x([],y.P)
D.aUF=x([],y.n)
D.bNm=new B.aC("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bwl=null
$.bF0=0})()};
(a=>{a["dr7Itq0OkDgsUYLYl4O3cx0X4Y4="]=a.current})($__dart_deferred_initializers__);