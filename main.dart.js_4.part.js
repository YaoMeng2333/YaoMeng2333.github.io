((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={x4:function x4(d,e,f){this.a=d
this.b=e
this.$ti=f},
c4_(){var x=$.bwX
return x==null?$.bwX=new A.bph().$0():x},
bph:function bph(){},
bpd:function bpd(d){this.a=d},
bpe:function bpe(d){this.a=d},
bpf:function bpf(){},
Nu:function Nu(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
agq:function agq(){var _=this
_.d=$
_.f=_.e=null
_.r=!1
_.c=_.a=null},
b44:function b44(d){this.a=d},
b42:function b42(d){this.a=d},
b43:function b43(d){this.a=d},
bVG(){return new A.wt(null)},
wt:function wt(d){this.a=d},
mO:function mO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=1},
W7:function W7(d,e){var _=this
_.d=d
_.e=e
_.f=0.45
_.r=0.3
_.x=_.w=1
_.y=!0
_.z=null
_.Q=!0
_.c=_.a=_.as=null},
b7Z:function b7Z(d,e,f){this.a=d
this.b=e
this.c=f},
b81:function b81(){},
b82:function b82(){},
b83:function b83(d){this.a=d},
b80:function b80(d){this.a=d},
b84:function b84(d,e){this.a=d
this.b=e},
b8_:function b8_(d,e){this.a=d
this.b=e},
b7X:function b7X(d){this.a=d},
b7Y:function b7Y(d){this.a=d},
b7U:function b7U(d,e){this.a=d
this.b=e},
b7W:function b7W(d,e){this.a=d
this.b=e},
b7V:function b7V(d){this.a=d},
b87:function b87(d){this.a=d},
b88:function b88(d){this.a=d},
b86:function b86(d){this.a=d},
b89:function b89(d){this.a=d},
b8a:function b8a(d){this.a=d},
b85:function b85(d){this.a=d},
agr:function agr(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
b45:function b45(){}},D
J=c[1]
B=c[0]
C=c[2]
E=c[7]
A=a.updateHolder(c[4],A)
D=c[10]
A.x4.prototype={
k(d){return"Point("+B.o(this.a)+", "+B.o(this.b)+")"},
j(d,e){if(e==null)return!1
return e instanceof A.x4&&this.a===e.a&&this.b===e.b},
gA(d){return B.bvB(C.f.gA(this.a),C.f.gA(this.b),0)},
a6(d,e){var x=this.$ti,w=x.c
return new A.x4(w.a(this.a+e.a),w.a(this.b+e.b),x)},
aa(d,e){var x=this.$ti,w=x.c
return new A.x4(w.a(this.a-e.a),w.a(this.b-e.b),x)},
am(d,e){var x=this.$ti,w=x.c
return new A.x4(w.a(this.a*e),w.a(this.b*e),x)}}
A.Nu.prototype={
a9(){return new A.agq()},
bcS(d){return this.x.$1(d)},
Ot(){return this.y.$0()}}
A.agq.prototype={
ga8M(){var x,w=this.d
if(w===$){x=$.bFC
$.bFC=x+1
w=this.d="yomu-garden3d-"+x}return w},
aC(){this.aN()
$.aqA()
var x=this.ga8M()
$.rE().AR(x,new A.b44(this),!0)},
IK(){var x=0,w=B.J(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$IK=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.r||r.f!=null||r.e==null){x=1
break}r.r=!0
u=4
x=7
return B.y(r.IL(),$async$IK)
case 7:s.push(6)
x=5
break
case 4:u=3
p=t.pop()
if(r.c!=null)r.a.Ot()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
r.r=!1
x=s.pop()
break
case 6:case 1:return B.H(v,w)
case 2:return B.G(t.at(-1),w)}})
return B.I($async$IK,w)},
IL(){var x=0,w=B.J(y.H),v,u=this,t,s,r,q,p
var $async$IL=B.F(function(d,e){if(d===1)return B.G(e,w)
for(;;)switch(x){case 0:x=3
return B.y(A.c4_(),$async$IL)
case 3:p=e
if(u.c==null){x=1
break}t=b.G.YomuGarden3D
if(!p||t==null||!t.supported()){u.a.Ot()
x=1
break}s=u.a
s=B.aE(B.q(["primary",s.d,"tertiary",s.e,"label",s.f,"reduceMotion",s.r,"onSelect",B.fg(new A.b42(u))],y.N,y.O))
s.toString
B.ff(s)
r=u.e
r.toString
q=t.mount(r,u.a.c,s)
if(q==null){u.a.Ot()
x=1
break}u.f=q
q.setYear(u.a.w)
case 1:return B.H(v,w)}})
return B.I($async$IL,w)},
aQ(d){var x,w,v,u=this
u.b4(d)
x=u.a.w
if(d.w!=x)try{w=u.f
if(w!=null)w.setYear(x)}catch(v){u.a.Ot()}},
m(){var x,w
try{x=this.f
if(x!=null)x.dispose()}catch(w){}this.f=null
this.aB()},
M(d){return new B.Fj(this.ga8M(),new A.b43(this),null,C.zx,null)}}
A.wt.prototype={
a9(){return new A.W7(D.aUR,D.aUS)}}
A.mO.prototype={}
A.W7.prototype={
U5(d){return"#"+C.b.lp(C.e.ig(d.v()&16777215,16),6,"0")},
gaI7(){var x,w,v,u,t,s,r,q,p,o=this,n=o.as
if(n==null){n=B.b([],y.J)
for(x=o.d,w=x.length,v=y.N,u=y.K,t=0;t<x.length;x.length===w||(0,B.v)(x),++t){s=x[t]
r=s.a
q=r.e
q=q.length>=4?C.b.H(q,0,4):""
p=s.b
n.push(B.q(["slug",r.a,"title",r.b,"year",q,"x",p.a,"y",p.b,"z",s.c],v,u))}x=B.b([],y.S)
for(w=o.e,u=w.length,r=y.t,t=0;t<w.length;w.length===u||(0,B.v)(w),++t){q=w[t]
x.push(B.b([q.a,q.b],r))}n=o.as=C.cn.wm(B.q(["nodes",n,"edges",x],v,y.Q),null)}return n},
aC(){this.aN()
this.Jl()},
Jl(){var x=0,w=B.J(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Jl=B.F(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:g=null
u=4
x=7
return B.y(B.FB(120,null),$async$Jl)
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
case 6:q=J.Dx(g,120).dZ(0)
p=B.b([],y.P)
for(o=y.X,n=0;m=q.length,n<m;++n){l=Math.acos(1-2*(m===1?0.5:n/(m-1)))
k=n*2.399963
p.push(new A.mO(q[n],new A.x4(Math.sin(l)*Math.cos(k),Math.cos(l),o),Math.sin(l)*Math.sin(k),C.j))}j=B.b([],y.n)
for(n=0;n<q.length;n=i)for(i=n+1,h=i;h<q.length;++h){o=q[n].r
o=o.fI(o)
m=q[h].r
m=o.nM(m.fI(m))
if(m.gcJ(m))j.push(new B.a0(n,h))}if(s.c==null){x=1
break}s.E(new A.b7Z(s,p,j))
case 1:return B.H(v,w)
case 2:return B.G(t.at(-1),w)}})
return B.I($async$Jl,w)},
aOM(d){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.d,w=x.length,v=d.b,u=v.a,v=v.b,t=null,s=36,r=0;r<x.length;x.length===w||(0,B.v)(x),++r){q=x[r]
p=q.d
o=p.a-u
p=p.b-v
n=Math.sqrt(o*o+p*p)
if(n<s){s=n
t=q}}if(t!=null){x=this.c
x.toString
w=t.a
B.iQ(x).iN("/journal/"+w.a,null)}},
ahB(){var x,w,v,u,t=this,s=null,r=t.d
r=new B.E(r,new A.b81(),B.C(r).h("E<1,i>")).pI(0,new A.b82())
r=B.dU(r,r.$ti.h("L.E"))
x=B.A(r,B.t(r).c)
C.c.kn(x)
r=B.b([B.a1u(s,D.bNH,new A.b83(t),t.z==null,s)],y.p)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.v)(x),++v){u=x[v]
r.push(B.a1u(s,B.a2(u+" \u65f6\u5149\u673a",s,s,s,s,s,s,s,s),new A.b84(t,u),t.z===u,s))}return B.kq(12,B.fr(C.as,r,C.bw,0,8),s,s,16,16,s,s)},
aD0(d){var x=this,w=null
return B.iP(w,B.jp(new A.b7W(x,d)),C.aK,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new A.b7X(x),new A.b7Y(x),w,w,w,w,w,w,w,x.gaOL(),w,w,w,w,w,w,!1,C.c7)},
M(d){var x,w,v,u,t,s,r=this,q=null,p=B.x(d).ax,o=B.bc(d,q,y.w).w.ax
if(r.Q)x=!o
else x=!1
w=B.a2(x?"\u771f 3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c":"3D \u6570\u5b57\u82b1\u56ed \xb7 \u5b9e\u9a8c",q,q,q,q,q,q,q,q)
v=B.cp(q,q,q,C.xh,q,q,q,new A.b87(d),q,q,q,q,q)
u=y.p
t=B.b([],u)
s=x?"\u5207\u6362\u517c\u5bb9\u6a21\u5f0f\uff08Canvas\uff09":"\u5207\u6362\u771f 3D\uff08WebGL\uff09"
t.push(B.cp(q,q,q,B.ca(x?C.Jc:C.II,q,q,q),q,q,q,new A.b88(r),q,q,q,s,q))
w=E.bti(t,v,w)
if(r.y)v=C.oy
else if(r.d.length===0)v=D.al2
else if(x){v=r.gaI7()
t=r.U5(p.b)
s=p.CW
v=new B.dP(C.bs,q,C.bA,C.G,B.b([B.my(0,new A.Nu(v,t,r.U5(s==null?p.y:s),r.U5(p.k3),o,r.z,new A.b89(d),new A.b8a(r),q)),r.ahB()],u),q)}else v=r.aD0(p)
return B.Bt(w,v)}}
A.agr.prototype={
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
d.oX(B.ny(p,u*n,v*n),q)}v=B.A(t,y.o)
C.c.e9(v,new A.b45())
for(u=v.length,t=j.f,s=0;s<v.length;v.length===u||(0,B.v)(v),++s){m=v[s]
l=5+m.e*5
r=m.d
$.a3()
o=new B.cN(C.af,C.U,C.am,C.ao,C.ah)
o.r=w.O(0.14).gp()
d.ct(r,l*2.2,o)
o=m.d
r=new B.cN(C.af,C.U,C.am,C.ao,C.ah)
r.r=w.gp()
d.ct(o,l,r)
r=m.d
o=new B.cN(C.af,C.U,C.am,C.ao,C.ah)
o.r=C.t.O(0.9).gp()
d.ct(r,l*0.45,o)
k=new B.eC(new B.cM(m.a.b,i,i,C.a9,i,i,i,i,i,i,new B.T(!0,t,i,i,i,i,11,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)),C.J,C.I,new B.dQ(1),"\u2026",i,1,i,C.S,i,C.ab)
k.wO(120)
r=m.d
k.ak(d,new B.l(r.a+(l+4),r.b+-6))}},
dI(d){return!0}}
var z=a.updateTypes(["~(r3)","i(mO)","D(mO)","h(mO,mO)"])
A.bph.prototype={
$0(){var x=0,w=B.J(y.y),v,u,t,s,r,q,p,o,n,m
var $async$$0=B.F(function(d,e){if(d===1)return B.G(e,w)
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
B.CE(o,"load",new A.bpd(p),!1,u)
B.CE(o,"error",new A.bpe(p),!1,u)
n=m.document.head
if(n!=null)n.appendChild(o)
x=6
return B.y(q.a1A(C.w1,new A.bpf()),$async$$0)
case 6:if(e){v=!0
x=1
break}case 4:++r
x=3
break
case 5:$.bwX=null
v=!1
x=1
break
case 1:return B.H(v,w)}})
return B.I($async$$0,w)},
$S:95}
A.bpd.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dU(b.G.YomuGarden3D!=null)},
$S:3}
A.bpe.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dU(!1)},
$S:3}
A.bpf.prototype={
$0(){return!1},
$S:47}
A.b44.prototype={
$1(d){var x=B.bBA()
x.style.width="100%"
x.style.height="100%"
return this.a.e=x},
$S:175}
A.b42.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.bcS(d)},
$S:139}
A.b43.prototype={
$1(d){return this.a.IK()},
$S:30}
A.b7Z.prototype={
$0(){var x=this.a
x.d=this.b
x.e=this.c
x.y=!1},
$S:0}
A.b81.prototype={
$1(d){var x=d.a.e
return x.length>=4?C.b.H(x,0,4):""},
$S:z+1}
A.b82.prototype={
$1(d){return d.length!==0},
$S:8}
A.b83.prototype={
$1(d){var x=this.a
return x.E(new A.b80(x))},
$S:7}
A.b80.prototype={
$0(){return this.a.z=null},
$S:0}
A.b84.prototype={
$1(d){var x=this.a
return x.E(new A.b8_(x,this.b))},
$S:7}
A.b8_.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.b7X.prototype={
$1(d){return this.a.x=1},
$S:238}
A.b7Y.prototype={
$1(d){var x=this.a
x.E(new A.b7U(x,d))},
$S:235}
A.b7U.prototype={
$0(){var x=this.a,w=this.b,v=w.a
x.r=x.r+v.a*0.008
x.f=C.f.X(x.f+v.b*0.008,-1.2,1.2)
w=w.d
if(w!==1){x.w=C.f.X(x.w*w/x.x,0.5,2.6)
x.x=w}},
$S:0}
A.b7W.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=a4.b,d=a4.d,a0=this.a,a1=a0.z,a2=a0.d
if(!(a1==null)){a1=B.C(a2).h("aS<1>")
a2=B.A(new B.aS(a2,new A.b7V(a0),a1),a1.h("L.E"))}for(a1=a2.length,x=e/2,w=d/2,v=0;v<a2.length;a2.length===a1||(0,B.v)(a2),++v){u=a2[v]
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
return new B.dP(C.bs,f,C.bA,C.G,B.b([B.my(0,B.fN(f,f,f,new A.agr(a2,d,e.b,a1,e.k3,f),C.R)),a0.ahB()],y.p),f)},
$S:893}
A.b7V.prototype={
$1(d){var x=this.a.z
x.toString
return C.b.V(d.a.e,x)},
$S:z+2}
A.b87.prototype={
$0(){return B.iQ(this.a).iN("/",null)},
$S:0}
A.b88.prototype={
$0(){var x=this.a
return x.E(new A.b86(x))},
$S:0}
A.b86.prototype={
$0(){var x=this.a
return x.Q=!x.Q},
$S:0}
A.b89.prototype={
$1(d){return B.iQ(this.a).iN("/journal/"+d,null)},
$S:13}
A.b8a.prototype={
$0(){var x=this.a
if(x.c!=null)x.E(new A.b85(x))},
$S:0}
A.b85.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.b45.prototype={
$2(d,e){return C.f.bD(d.e,e.e)},
$S:z+3};(function installTearOffs(){var x=a._instance_1u
x(A.W7.prototype,"gaOL","aOM",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.K,[A.x4,A.mO])
x(B.vQ,[A.bph,A.bpf,A.b7Z,A.b80,A.b8_,A.b7U,A.b87,A.b88,A.b86,A.b8a,A.b85])
x(B.m1,[A.bpd,A.bpe,A.b44,A.b42,A.b43,A.b81,A.b82,A.b83,A.b84,A.b7X,A.b7Y,A.b7V,A.b89])
x(B.a1,[A.Nu,A.wt])
x(B.a7,[A.agq,A.W7])
x(B.z9,[A.b7W,A.b45])
w(A.agr,B.Et)})()
B.Z5(b.typeUniverse,JSON.parse('{"Nu":{"a1":[],"j":[]},"agq":{"a7":["Nu"]},"wt":{"a1":[],"j":[]},"W7":{"a7":["wt"]},"agr":{"aB":[]}}'))
var y=(function rtii(){var x=B.ab
return{S:x("w<B<h>>"),J:x("w<p<i,K>>"),n:x("w<+(h,h)>"),p:x("w<j>"),P:x("w<mO>"),t:x("w<h>"),Q:x("B<K>"),w:x("kT"),K:x("K"),X:x("x4<W>"),N:x("i"),a:x("bw<D>"),h:x("Va<bi>"),k:x("au<D>"),o:x("mO"),y:x("D"),q:x("h"),O:x("K?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.bO7=new B.ay("\u661f\u56fe\u8fd8\u5728\u7b49\u5f85\u7b2c\u4e00\u9897\u661f\u3002\n\u53d1\u5e03\u7b2c\u4e00\u7bc7\u6587\u7ae0\u540e\uff0c\u5b83\u4f1a\u51fa\u73b0\u5728\u8fd9\u91cc\uff0c\u6807\u7b7e\u76f8\u8fde\u7684\u6587\u7ae0\u4f1a\u5f7c\u6b64\u7275\u5f15\u6210\u661f\u5ea7\u3002",null,null,null,C.bb,null,null,null,null,null,null,null)
D.btN=new B.as(C.hZ,D.bO7,null)
D.al2=new B.h2(C.T,null,null,D.btN,null)
D.aUR=x([],y.P)
D.aUS=x([],y.n)
D.bNH=new B.ay("\u5168\u90e8\u5e74\u4efd",null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bwX=null
$.bFC=0})()};
(a=>{a["KpaKYBPUCOXakJ7vmKhxrF5ZbPU="]=a.current})($__dart_deferred_initializers__);