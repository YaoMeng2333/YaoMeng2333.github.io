((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={x9:function x9(d,e,f){this.a=d
this.b=e
this.$ti=f},
c4D(){var x=$.bxv
return x==null?$.bxv=new A.bpO().$0():x},
bpO:function bpO(){},
bpK:function bpK(d){this.a=d},
bpL:function bpL(d){this.a=d},
bpM:function bpM(){},
NB:function NB(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
agy:function agy(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.c=_.a=null},
b4o:function b4o(d){this.a=d},
b4m:function b4m(d){this.a=d},
b4n:function b4n(d){this.a=d},
bWf(){return new A.wv(null)},
wv:function wv(d){this.a=d},
mQ:function mQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
We:function We(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
b8i:function b8i(d,e,f){this.a=d
this.b=e
this.c=f},
b8l:function b8l(){},
b8m:function b8m(){},
b8n:function b8n(d){this.a=d},
b8k:function b8k(d){this.a=d},
b8o:function b8o(d,e){this.a=d
this.b=e},
b8j:function b8j(d,e){this.a=d
this.b=e},
b8g:function b8g(d){this.a=d},
b8h:function b8h(d){this.a=d},
b8d:function b8d(d,e){this.a=d
this.b=e},
b8f:function b8f(d,e){this.a=d
this.b=e},
b8e:function b8e(d){this.a=d},
b8r:function b8r(d){this.a=d},
b8s:function b8s(d){this.a=d},
b8q:function b8q(d){this.a=d},
b8t:function b8t(d){this.a=d},
b8u:function b8u(d){this.a=d},
b8p:function b8p(d){this.a=d},
agz:function agz(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
b4p:function b4p(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[9]
A=a.updateHolder(c[4],A)
D=c[14]
A.x9.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.x9&&this.a===e.a&&this.b===e.b},
gA(d){return B.bw9(C.f.gA(this.a),C.f.gA(this.b),0)},
a6(d,e){var x=this.$ti,w=x.c
return new A.x9(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.x9(w.a(this.a-e.a),w.a(this.b-e.b),x)},
am(d,e){var x=this.$ti,w=x.c
return new A.x9(w.a(this.a*e),w.a(this.b*e),x)}}
A.NB.prototype={
a9(){return new A.agy()},
bcV(d){return this.x.$1(d)},
Ou(){return this.y.$0()}}
A.agy.prototype={
ga8N(){var x,w=this.d
if(w===$){x=$.bGa
$.bGa=x+1
w=this.d="yomu-garden3d-"+x}return w},
aC(){this.aN()
$.aqK()
var x=this.ga8N()
$.rH().AR(x,new A.b4o(this),!0)},
IL(){var x=0,w=B.K(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$IL=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
u=4
x=7
return B.y(r.IM(),$async$IL)
case 7:s.push(6)
x=5
break
case 4:u=3
p=t.pop()
if(r.c!=null)r.a.Ou()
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
return B.J($async$IL,w)},
IM(){var x=0,w=B.K(y.H),v,u=this,t,s,r,q,p
var $async$IM=B.F(function(d,e){if(d===1)return B.H(e,w)
for(;;)switch(x){case 0:x=3
return B.y(A.c4D(),$async$IM)
case 3:p=e
if(u.c==null){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Ou()
x=1
break}s=u.a
s=B.aF(B.q(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fi(new A.b4m(u))],y.N,y.O))
s.toString
B.fh(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.Ou()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.I(v,w)}})
return B.J($async$IM,w)},
aQ(d){var x,w,v,u=this
u.b4(d)
x=u.a.w
if(d.w!=x)try{w=u.f
if(w!=null)w.setYear(x)}catch(v){u.a.Ou()}},
m(){var x,w
try{x=this.f
if(x!=null)x.dispose()}catch(w){}this.f=null
this.aB()},
L(d){return new B.Fo(this.ga8N(),new A.b4n(this),null,C.zz,null)}}
A.wv.prototype={
a9(){return new A.We(D.aUZ,D.aV_)}}
A.mQ.prototype={}
A.We.prototype={
U6(d){return"#"+C.b.lp(C.e.ih(d.v()&16777215,16),6,"0")},
gaI9(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.v)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.H(q,0,4):""
p=s.b
n.push(B.q(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.v)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.co.wm(B.q(["nodes",n,"edges",x],v,y.Q),null)}return n},
aC(){this.aN()
this.Jm()},
Jm(){var x=0,w=B.K(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Jm=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.y(B.wy(120,null),$async$Jm)
case 7:g=e
u=2
x=6
break
case 4:u=3
f=t.pop()
g=C.qs
x=6
break
case 3:x=2
break
case 6:q=J.DC(g,120).e_(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.mQ(q[n],new A.x9(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=o.fI(o)
m=q[h].r
m=o.nM(m.fI(m))
if(m.gcJ(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.E(new A.b8i(s,p,j))
case 1:return B.I(v,w)
case 2:return B.H(t.at(-1),w)}})
return B.J($async$Jm,w)},
aOO(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.v)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=t.a
B.h4(x).fY("/journal/"+w.a,null)}},
ahC(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.E(r,new A.b8l(),B.C(r).h("E<1,i>")).pI(0,new A.b8m())
r=B.dX(r,r.$ti.h("L.E"))
x=B.A(r,B.t(r).c)
C.c.kn(x)
r=B.b([B.a1B(s,D.bNQ,new A.b8n(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.v)(x),++v){u=x[v]
r.push(B.a1B(s,B.a1(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.b8o(t,u),t.z===u,s))}return B.kt(12,B.fu(C.as,r,C.bw,0,8),s,s,16,16,s,s)},
aD2(d){var x=this,w=null
return B.iR(w,B.jq(new A.b8f(x,d)),C.aK,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.b8g(x),new A.b8h(x),w,w,w,w,w,w,w,x.gaON(),w,w,w,w,w,w,!1,C.c7)},
L(d){var x,w,v,u,t,s,r=this,q=null,p=B.x(d).ax,o=B.ba(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.a1(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.ch(q,q,q,C.n5,q,q,q,new A.b8r(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.ch(q,q,q,B.cc(x?C.Je:C.IM,q,q,q),q,q,q,new A.b8s(r),q,q,q,s,q))
w=E.a0I(t,v,w)
if(r.y)v=C.kx
else if(r.d.length===0)v=D.al4
else if(x){v=r.gaI9()
t=r.U6(p.b)
s=p.CW
v=new B.dR(C.bs,q,C.bA,C.G,B.b([B.mA(0,new A.NB(v,t,r.U6(s==null?p.y:s),r.U6(p.k3),o,r.z,new A.b8t(d),new A.b8u(r),q)),r.ahC()],u),q)}else v=r.aD2(p)
return B.uq(w,v)}}
A.agz.prototype={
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
q.b=C.ag
v=e.a
u=e.b
p=new B.l(v/2,u/2)
for(r=[0.45,0.72,1],o=r.length,v*=0.82,u*=0.5,s=0;s<o;++s){n=r[s]
d.oX(B.nz(p,u*n,v*n),q)}v=B.A(t,y.o)
C.c.dS(v,new A.b4p())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a3()
o=new B.cN(C.af,C.U,C.am,C.ao,C.ai)
o.r=w.O(0.14).gp()
d.ct(r,l*2.2,o)
o=m.d
r=new B.cN(C.af,C.U,C.am,C.ao,C.ai)
r.r=w.gp()
d.ct(o,l,r)
r=m.d
o=new B.cN(C.af,C.U,C.am,C.ao,C.ai)
o.r=C.t.O(0.9).gp()
d.ct(r,l*0.45,o)
k=new B.eD(new B.cM(m.a.b,i,i,C.a9,i,i,i,i,i,i,new B.U(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.J,C.I,new B.dS(1),"\u2026",i,1,i,C.S,i,C.ab)
k.wO(120)
r=m.d
k.ak(d,new B.l(r.a+(l+4),r.b+-6))}},
dI(d){return!0}}
var z=a.updateTypes(["~(r6)","i(mQ)","D(mQ)","h(mQ,mQ)"])
A.bpO.prototype={
$0(){var x=0,w=B.K(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.F(function(d,e){if(d===1)return B.H(e,w)
for(;;)switch(x){case 0:m=b.G
if(m.YomuGarden3D!=null){v=!0
x=1
break}u=y.h.c,t=y.k,s=y.a,r=0
case 3:if(!(r<2)){x=5
break}q=new B.au($.aE,t)
p=new B.bw(q,s)
o=m.document.createElement("script")
o.type="module"
n=r===0?"/garden3d/garden3d.js":"/garden3d/garden3d.js?v="+Date.now()
o.src=n
B.CJ(o,"load",new A.bpK(p),!1,u)
B.CJ(o,"error",new A.bpL(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.y(q.a1B(C.w3,new A.bpM()),$async$$0)
case 6:if(e){v=!0
x=1
break}case 4:++r
x=3
break
case 5:$.bxv=null
v=!1
x=1
break
case 1:return B.I(v,w)}})
return B.J($async$$0,w)},
$S:105}
A.bpK.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dV(b.G.YomuGarden3D!=null)},
$S:3}
A.bpL.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dV(!1)},
$S:3}
A.bpM.prototype={
$0(){return!1},
$S:49}
A.b4o.prototype={
$1(d){var x=B.bC6()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:164}
A.b4m.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bcV(d)},
$S:179}
A.b4n.prototype={
$1(d){return this.a.IL()},
$S:29}
A.b8i.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.b8l.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.H(x,0,4):""},
$S:z+1}
A.b8m.prototype={
$1(d){return d.length!==0},
$S:8}
A.b8n.prototype={
$1(d){var x=this.a
return x.E(new A.b8k(x))},
$S:7}
A.b8k.prototype={
$0(){return this.a.z=null},
$S:0}
A.b8o.prototype={
$1(d){var x=this.a
return x.E(new A.b8j(x,this.b))},
$S:7}
A.b8j.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.b8g.prototype={
$1(d){return this.a.x=1},
$S:288}
A.b8h.prototype={
$1(d){var x=this.a
x.E(new A.b8d(x,d))},
$S:286}
A.b8d.prototype={
$0(){var x=this.a,w=this.b,v=w.a
x.r=x.r+v.a*0.008
x.f=C.f.X(x.f+v.b*0.008,-1.2,1.2)
w=w.d
if(w!==1){x.w=C.f.X(x.w*w/x.x,0.5,2.6)
x.x=w}},
$S:0}
A.b8f.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.C(a2).h("aS<1>")
a2=B.A(new B.aS(a2,new A.b8e(a0),a1),a1.h("L.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.v)(a2),++v){u=a2[v]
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
return new B.dR(C.bs,f,C.bA,C.G,B.b([B.mA(0,B.fO(f,f,f,new A.agz(a2,d,e.b,a1,e.k3,f),C.R)),a0.ahC()],y.p),f)},
$S:893}
A.b8e.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.V(d.a.e,x)},
$S:z+2}
A.b8r.prototype={
$0(){return B.h4(this.a).fY("/",null)},
$S:0}
A.b8s.prototype={
$0(){var x=this.a
return x.E(new A.b8q(x))},
$S:0}
A.b8q.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.b8t.prototype={
$1(d){return B.h4(this.a).fY("/journal/"+d,null)},
$S:11}
A.b8u.prototype={
$0(){var x=this.a
if(x.c!=null)x.E(new A.b8p(x))},
$S:0}
A.b8p.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.b4p.prototype={
$2(d,e){return C.f.by(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.We.prototype,"gaON","aOO",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.G,[A.x9,A.mQ])
x(B.t5,[A.bpO,A.bpM,A.b8i,A.b8k,A.b8j,A.b8d,A.b8r,A.b8s,A.b8q,A.b8u,A.b8p])
x(B.li,[A.bpK,A.bpL,A.b4o,A.b4m,A.b4n,A.b8l,A.b8m,A.b8n,A.b8o,A.b8g,A.b8h,A.b8e,A.b8t])
x(B.a2,[A.NB,A.wv])
x(B.a6,[A.agy,A.We])
x(B.t6,[A.b8f,A.b4p])
w(A.agz,B.Ey)})()
B.Kk(b.typeUniverse,JSON.parse('{"NB":{"a2":[],"j":[]},"agy":{"a6":["NB"]},"wv":{"a2":[],"j":[]},"We":{"a6":["wv"]},"agz":{"aB":[]}}'))
var y=(function rtii(){var x=B.aa
return{S:x("w<B<h>>"),J:x("w<p<i,G>>"),n:x("w<+(h,h)>"),p:x("w<j>"),P:x("w<mQ>"),t:x("w<h>"),Q:x("B<G>"),w:x("kp"),K:x("G"),X:x("x9<T>"),N:x("i"),a:x("bw<D>"),h:x("Vh<bi>"),k:x("au<D>"),o:x("mQ"),y:x("D"),q:x("h"),O:x("G?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bOg=new B.ax("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.b6,null,null,null,null,null,null,null)
D.btV=new B.aq(C.i_,D.bOg,null)
D.al4=new B.h2(C.T,null,null,D.btV,null)
D.aUZ=x([],y.P)
D.aV_=x([],y.n)
D.bNQ=new B.ax("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bxv=null
$.bGa=0})()};
(a=>{a["cCJGb88Ax1T6j3omDdFnEa0+utI="]=a.current})($__dart_deferred_initializers__);