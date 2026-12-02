import{a as rt,b as Yt,d as Re,e as Pe}from"./c-PCZ75U3B.js";import{r as qt}from"./c-I7ULQJPK.js";import{$ as Pt,D as Ct,E as Fe,F as Ne,G as Mt,H as ve,J as Dt,R as Tt,S as Et,T as Ft,U as ze,V as Nt,W as et,X as _t,Y as Rt,Z as tt,_ as at,c as se,da as Lt,ea as Ot,s as Bt}from"./c-HMICKZE2.js";import{B as wt,Ba as I,C as ye,Ca as nt,Da as te,Ea as fe,Ha as V,I as me,Ka as Q,M as kt,Ma as st,Na as oe,Oa as U,P as At,Pa as _e,S as J,T as De,Ta as It,Ua as P,Va as Ae,W as Z,Xa as Gt,aa as he,b as F,ba as Te,c as ce,e as Me,f as r,i as mt,ka as we,la as ke,ma as Ee,pa as St,y as be,ya as xt}from"./c-ZHCB3BZ3.js";var Ht=function(){var e=function(A,v){var d=236,s=17,i=A,w=o[v],l=null,n=0,$=null,h=[],k={},N=function(g,b){n=i*4+17,l=function(f){for(var y=new Array(f),m=0;m<f;m+=1){y[m]=new Array(f);for(var x=0;x<f;x+=1)y[m][x]=null}return y}(n),_(0,0),_(n-7,0),_(0,n-7),W(),j(),ie(g,b),i>=7&&re(g),$==null&&($=ra(i,w,h)),le($,b)},_=function(g,b){for(var f=-1;f<=7;f+=1)if(!(g+f<=-1||n<=g+f))for(var y=-1;y<=7;y+=1)b+y<=-1||n<=b+y||(0<=f&&f<=6&&(y==0||y==6)||0<=y&&y<=6&&(f==0||f==6)||2<=f&&f<=4&&2<=y&&y<=4?l[g+f][b+y]=!0:l[g+f][b+y]=!1)},G=function(){for(var g=0,b=0,f=0;f<8;f+=1){N(!0,f);var y=c.getLostPoint(k);(f==0||g>y)&&(g=y,b=f)}return b},j=function(){for(var g=8;g<n-8;g+=1)l[g][6]==null&&(l[g][6]=g%2==0);for(var b=8;b<n-8;b+=1)l[6][b]==null&&(l[6][b]=b%2==0)},W=function(){for(var g=c.getPatternPosition(i),b=0;b<g.length;b+=1)for(var f=0;f<g.length;f+=1){var y=g[b],m=g[f];if(l[y][m]==null)for(var x=-2;x<=2;x+=1)for(var D=-2;D<=2;D+=1)x==-2||x==2||D==-2||D==2||x==0&&D==0?l[y+x][m+D]=!0:l[y+x][m+D]=!1}},re=function(g){for(var b=c.getBCHTypeNumber(i),f=0;f<18;f+=1){var y=!g&&(b>>f&1)==1;l[Math.floor(f/3)][f%3+n-8-3]=y}for(var f=0;f<18;f+=1){var y=!g&&(b>>f&1)==1;l[f%3+n-8-3][Math.floor(f/3)]=y}},ie=function(g,b){for(var f=w<<3|b,y=c.getBCHTypeInfo(f),m=0;m<15;m+=1){var x=!g&&(y>>m&1)==1;m<6?l[m][8]=x:m<8?l[m+1][8]=x:l[n-15+m][8]=x}for(var m=0;m<15;m+=1){var x=!g&&(y>>m&1)==1;m<8?l[8][n-m-1]=x:m<9?l[8][15-m-1+1]=x:l[8][15-m-1]=x}l[n-8][8]=!g},le=function(g,b){for(var f=-1,y=n-1,m=7,x=0,D=c.getMaskFunction(b),C=n-1;C>0;C-=2)for(C==6&&(C-=1);;){for(var H=0;H<2;H+=1)if(l[y][C-H]==null){var K=!1;x<g.length&&(K=(g[x]>>>m&1)==1);var T=D(y,C-H);T&&(K=!K),l[y][C-H]=K,m-=1,m==-1&&(x+=1,m=7)}if(y+=f,y<0||n<=y){y-=f,f=-f;break}}},pe=function(g,b){for(var f=0,y=0,m=0,x=new Array(b.length),D=new Array(b.length),C=0;C<b.length;C+=1){var H=b[C].dataCount,K=b[C].totalCount-H;y=Math.max(y,H),m=Math.max(m,K),x[C]=new Array(H);for(var T=0;T<x[C].length;T+=1)x[C][T]=255&g.getBuffer()[T+f];f+=H;var ae=c.getErrorCorrectPolynomial(K),ne=u(x[C],ae.getLength()-1),gt=ne.mod(ae);D[C]=new Array(ae.getLength()-1);for(var T=0;T<D[C].length;T+=1){var bt=T+gt.getLength()-D[C].length;D[C][T]=bt>=0?gt.getAt(bt):0}}for(var yt=0,T=0;T<b.length;T+=1)yt+=b[T].totalCount;for(var Xe=new Array(yt),Ce=0,T=0;T<y;T+=1)for(var C=0;C<b.length;C+=1)T<x[C].length&&(Xe[Ce]=x[C][T],Ce+=1);for(var T=0;T<m;T+=1)for(var C=0;C<b.length;C+=1)T<D[C].length&&(Xe[Ce]=D[C][T],Ce+=1);return Xe},ra=function(g,b,f){for(var y=S.getRSBlocks(g,b),m=B(),x=0;x<f.length;x+=1){var D=f[x];m.put(D.getMode(),4),m.put(D.getLength(),c.getLengthInBits(D.getMode(),g)),D.write(m)}for(var C=0,x=0;x<y.length;x+=1)C+=y[x].dataCount;if(m.getLengthInBits()>C*8)throw"code length overflow. ("+m.getLengthInBits()+">"+C*8+")";for(m.getLengthInBits()+4<=C*8&&m.put(0,4);m.getLengthInBits()%8!=0;)m.putBit(!1);for(;!(m.getLengthInBits()>=C*8||(m.put(d,8),m.getLengthInBits()>=C*8));)m.put(s,8);return pe(m,y)};k.addData=function(g,b){b=b||"Byte";var f=null;switch(b){case"Numeric":f=R(g);break;case"Alphanumeric":f=q(g);break;case"Byte":f=Y(g);break;case"Kanji":f=L(g);break;default:throw"mode:"+b}h.push(f),$=null},k.isDark=function(g,b){if(g<0||n<=g||b<0||n<=b)throw g+","+b;return l[g][b]},k.getModuleCount=function(){return n},k.make=function(){if(i<1){for(var g=1;g<40;g++){for(var b=S.getRSBlocks(g,w),f=B(),y=0;y<h.length;y++){var m=h[y];f.put(m.getMode(),4),f.put(m.getLength(),c.getLengthInBits(m.getMode(),g)),m.write(f)}for(var x=0,y=0;y<b.length;y++)x+=b[y].dataCount;if(f.getLengthInBits()<=x*8)break}i=g}N(!1,G())},k.createTableTag=function(g,b){g=g||2,b=typeof b>"u"?g*4:b;var f="";f+='<table style="',f+=" border-width: 0px; border-style: none;",f+=" border-collapse: collapse;",f+=" padding: 0px; margin: "+b+"px;",f+='">',f+="<tbody>";for(var y=0;y<k.getModuleCount();y+=1){f+="<tr>";for(var m=0;m<k.getModuleCount();m+=1)f+='<td style="',f+=" border-width: 0px; border-style: none;",f+=" border-collapse: collapse;",f+=" padding: 0px; margin: 0px;",f+=" width: "+g+"px;",f+=" height: "+g+"px;",f+=" background-color: ",f+=k.isDark(y,m)?"#000000":"#ffffff",f+=";",f+='"/>';f+="</tr>"}return f+="</tbody>",f+="</table>",f},k.createSvgTag=function(g,b,f,y){var m={};typeof arguments[0]=="object"&&(m=arguments[0],g=m.cellSize,b=m.margin,f=m.alt,y=m.title),g=g||2,b=typeof b>"u"?g*4:b,f=typeof f=="string"?{text:f}:f||{},f.text=f.text||null,f.id=f.text?f.id||"qrcode-description":null,y=typeof y=="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-title":null;var x=k.getModuleCount()*g+b*2,D,C,H,K,T="",ae;for(ae="l"+g+",0 0,"+g+" -"+g+",0 0,-"+g+"z ",T+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',T+=m.scalable?"":' width="'+x+'px" height="'+x+'px"',T+=' viewBox="0 0 '+x+" "+x+'" ',T+=' preserveAspectRatio="xMinYMin meet"',T+=y.text||f.text?' role="img" aria-labelledby="'+$e([y.id,f.id].join(" ").trim())+'"':"",T+=">",T+=y.text?'<title id="'+$e(y.id)+'">'+$e(y.text)+"</title>":"",T+=f.text?'<description id="'+$e(f.id)+'">'+$e(f.text)+"</description>":"",T+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',T+='<path d="',H=0;H<k.getModuleCount();H+=1)for(K=H*g+b,D=0;D<k.getModuleCount();D+=1)k.isDark(H,D)&&(C=D*g+b,T+="M"+C+","+K+ae);return T+='" stroke="transparent" fill="black"/>',T+="</svg>",T},k.createDataURL=function(g,b){g=g||2,b=typeof b>"u"?g*4:b;var f=k.getModuleCount()*g+b*2,y=b,m=f-b;return ee(f,f,function(x,D){if(y<=x&&x<m&&y<=D&&D<m){var C=Math.floor((x-y)/g),H=Math.floor((D-y)/g);return k.isDark(H,C)?0:1}else return 1})},k.createImgTag=function(g,b,f){g=g||2,b=typeof b>"u"?g*4:b;var y=k.getModuleCount()*g+b*2,m="";return m+="<img",m+=' src="',m+=k.createDataURL(g,b),m+='"',m+=' width="',m+=y,m+='"',m+=' height="',m+=y,m+='"',f&&(m+=' alt="',m+=$e(f),m+='"'),m+="/>",m};var $e=function(g){for(var b="",f=0;f<g.length;f+=1){var y=g.charAt(f);switch(y){case"<":b+="&lt;";break;case">":b+="&gt;";break;case"&":b+="&amp;";break;case'"':b+="&quot;";break;default:b+=y;break}}return b},oa=function(g){var b=1;g=typeof g>"u"?b*2:g;var f=k.getModuleCount()*b+g*2,y=g,m=f-g,x,D,C,H,K,T={"██":"█","█ ":"▀"," █":"▄","  ":" "},ae={"██":"▀","█ ":"▀"," █":" ","  ":" "},ne="";for(x=0;x<f;x+=2){for(C=Math.floor((x-y)/b),H=Math.floor((x+1-y)/b),D=0;D<f;D+=1)K="█",y<=D&&D<m&&y<=x&&x<m&&k.isDark(C,Math.floor((D-y)/b))&&(K=" "),y<=D&&D<m&&y<=x+1&&x+1<m&&k.isDark(H,Math.floor((D-y)/b))?K+=" ":K+="█",ne+=g<1&&x+1>=m?ae[K]:T[K];ne+=`
`}return f%2&&g>0?ne.substring(0,ne.length-f-1)+Array(f+1).join("▀"):ne.substring(0,ne.length-1)};return k.createASCII=function(g,b){if(g=g||1,g<2)return oa(b);g-=1,b=typeof b>"u"?g*2:b;var f=k.getModuleCount()*g+b*2,y=b,m=f-b,x,D,C,H,K=Array(g+1).join("██"),T=Array(g+1).join("  "),ae="",ne="";for(x=0;x<f;x+=1){for(C=Math.floor((x-y)/g),ne="",D=0;D<f;D+=1)H=1,y<=D&&D<m&&y<=x&&x<m&&k.isDark(C,Math.floor((D-y)/g))&&(H=0),ne+=H?K:T;for(C=0;C<g;C+=1)ae+=ne+`
`}return ae.substring(0,ae.length-1)},k.renderTo2dContext=function(g,b){b=b||2;for(var f=k.getModuleCount(),y=0;y<f;y++)for(var m=0;m<f;m++)g.fillStyle=k.isDark(y,m)?"black":"white",g.fillRect(y*b,m*b,b,b)},k};e.stringToBytesFuncs={default:function(A){for(var v=[],d=0;d<A.length;d+=1){var s=A.charCodeAt(d);v.push(s&255)}return v}},e.stringToBytes=e.stringToBytesFuncs.default,e.createStringToBytes=function(A,v){var d=function(){for(var i=E(A),w=function(){var j=i.read();if(j==-1)throw"eof";return j},l=0,n={};;){var $=i.read();if($==-1)break;var h=w(),k=w(),N=w(),_=String.fromCharCode($<<8|h),G=k<<8|N;n[_]=G,l+=1}if(l!=v)throw l+" != "+v;return n}(),s=63;return function(i){for(var w=[],l=0;l<i.length;l+=1){var n=i.charCodeAt(l);if(n<128)w.push(n);else{var $=d[i.charAt(l)];typeof $=="number"?($&255)==$?w.push($):(w.push($>>>8),w.push($&255)):w.push(s)}}return w}};var t={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},o={L:1,M:0,Q:3,H:2},a={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},c=function(){var A=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],v=1335,d=7973,s=21522,i={},w=function(l){for(var n=0;l!=0;)n+=1,l>>>=1;return n};return i.getBCHTypeInfo=function(l){for(var n=l<<10;w(n)-w(v)>=0;)n^=v<<w(n)-w(v);return(l<<10|n)^s},i.getBCHTypeNumber=function(l){for(var n=l<<12;w(n)-w(d)>=0;)n^=d<<w(n)-w(d);return l<<12|n},i.getPatternPosition=function(l){return A[l-1]},i.getMaskFunction=function(l){switch(l){case a.PATTERN000:return function(n,$){return(n+$)%2==0};case a.PATTERN001:return function(n,$){return n%2==0};case a.PATTERN010:return function(n,$){return $%3==0};case a.PATTERN011:return function(n,$){return(n+$)%3==0};case a.PATTERN100:return function(n,$){return(Math.floor(n/2)+Math.floor($/3))%2==0};case a.PATTERN101:return function(n,$){return n*$%2+n*$%3==0};case a.PATTERN110:return function(n,$){return(n*$%2+n*$%3)%2==0};case a.PATTERN111:return function(n,$){return(n*$%3+(n+$)%2)%2==0};default:throw"bad maskPattern:"+l}},i.getErrorCorrectPolynomial=function(l){for(var n=u([1],0),$=0;$<l;$+=1)n=n.multiply(u([1,p.gexp($)],0));return n},i.getLengthInBits=function(l,n){if(1<=n&&n<10)switch(l){case t.MODE_NUMBER:return 10;case t.MODE_ALPHA_NUM:return 9;case t.MODE_8BIT_BYTE:return 8;case t.MODE_KANJI:return 8;default:throw"mode:"+l}else if(n<27)switch(l){case t.MODE_NUMBER:return 12;case t.MODE_ALPHA_NUM:return 11;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 10;default:throw"mode:"+l}else if(n<41)switch(l){case t.MODE_NUMBER:return 14;case t.MODE_ALPHA_NUM:return 13;case t.MODE_8BIT_BYTE:return 16;case t.MODE_KANJI:return 12;default:throw"mode:"+l}else throw"type:"+n},i.getLostPoint=function(l){for(var n=l.getModuleCount(),$=0,h=0;h<n;h+=1)for(var k=0;k<n;k+=1){for(var N=0,_=l.isDark(h,k),G=-1;G<=1;G+=1)if(!(h+G<0||n<=h+G))for(var j=-1;j<=1;j+=1)k+j<0||n<=k+j||G==0&&j==0||_==l.isDark(h+G,k+j)&&(N+=1);N>5&&($+=3+N-5)}for(var h=0;h<n-1;h+=1)for(var k=0;k<n-1;k+=1){var W=0;l.isDark(h,k)&&(W+=1),l.isDark(h+1,k)&&(W+=1),l.isDark(h,k+1)&&(W+=1),l.isDark(h+1,k+1)&&(W+=1),(W==0||W==4)&&($+=3)}for(var h=0;h<n;h+=1)for(var k=0;k<n-6;k+=1)l.isDark(h,k)&&!l.isDark(h,k+1)&&l.isDark(h,k+2)&&l.isDark(h,k+3)&&l.isDark(h,k+4)&&!l.isDark(h,k+5)&&l.isDark(h,k+6)&&($+=40);for(var k=0;k<n;k+=1)for(var h=0;h<n-6;h+=1)l.isDark(h,k)&&!l.isDark(h+1,k)&&l.isDark(h+2,k)&&l.isDark(h+3,k)&&l.isDark(h+4,k)&&!l.isDark(h+5,k)&&l.isDark(h+6,k)&&($+=40);for(var re=0,k=0;k<n;k+=1)for(var h=0;h<n;h+=1)l.isDark(h,k)&&(re+=1);var ie=Math.abs(100*re/n/n-50)/5;return $+=ie*10,$},i}(),p=function(){for(var A=new Array(256),v=new Array(256),d=0;d<8;d+=1)A[d]=1<<d;for(var d=8;d<256;d+=1)A[d]=A[d-4]^A[d-5]^A[d-6]^A[d-8];for(var d=0;d<255;d+=1)v[A[d]]=d;var s={};return s.glog=function(i){if(i<1)throw"glog("+i+")";return v[i]},s.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return A[i]},s}();function u(A,v){if(typeof A.length>"u")throw A.length+"/"+v;var d=function(){for(var i=0;i<A.length&&A[i]==0;)i+=1;for(var w=new Array(A.length-i+v),l=0;l<A.length-i;l+=1)w[l]=A[l+i];return w}(),s={};return s.getAt=function(i){return d[i]},s.getLength=function(){return d.length},s.multiply=function(i){for(var w=new Array(s.getLength()+i.getLength()-1),l=0;l<s.getLength();l+=1)for(var n=0;n<i.getLength();n+=1)w[l+n]^=p.gexp(p.glog(s.getAt(l))+p.glog(i.getAt(n)));return u(w,0)},s.mod=function(i){if(s.getLength()-i.getLength()<0)return s;for(var w=p.glog(s.getAt(0))-p.glog(i.getAt(0)),l=new Array(s.getLength()),n=0;n<s.getLength();n+=1)l[n]=s.getAt(n);for(var n=0;n<i.getLength();n+=1)l[n]^=p.gexp(p.glog(i.getAt(n))+w);return u(l,0).mod(i)},s}var S=function(){var A=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],v=function(i,w){var l={};return l.totalCount=i,l.dataCount=w,l},d={},s=function(i,w){switch(w){case o.L:return A[(i-1)*4+0];case o.M:return A[(i-1)*4+1];case o.Q:return A[(i-1)*4+2];case o.H:return A[(i-1)*4+3];default:return}};return d.getRSBlocks=function(i,w){var l=s(i,w);if(typeof l>"u")throw"bad rs block @ typeNumber:"+i+"/errorCorrectionLevel:"+w;for(var n=l.length/3,$=[],h=0;h<n;h+=1)for(var k=l[h*3+0],N=l[h*3+1],_=l[h*3+2],G=0;G<k;G+=1)$.push(v(N,_));return $},d}(),B=function(){var A=[],v=0,d={};return d.getBuffer=function(){return A},d.getAt=function(s){var i=Math.floor(s/8);return(A[i]>>>7-s%8&1)==1},d.put=function(s,i){for(var w=0;w<i;w+=1)d.putBit((s>>>i-w-1&1)==1)},d.getLengthInBits=function(){return v},d.putBit=function(s){var i=Math.floor(v/8);A.length<=i&&A.push(0),s&&(A[i]|=128>>>v%8),v+=1},d},R=function(A){var v=t.MODE_NUMBER,d=A,s={};s.getMode=function(){return v},s.getLength=function(l){return d.length},s.write=function(l){for(var n=d,$=0;$+2<n.length;)l.put(i(n.substring($,$+3)),10),$+=3;$<n.length&&(n.length-$==1?l.put(i(n.substring($,$+1)),4):n.length-$==2&&l.put(i(n.substring($,$+2)),7))};var i=function(l){for(var n=0,$=0;$<l.length;$+=1)n=n*10+w(l.charAt($));return n},w=function(l){if("0"<=l&&l<="9")return l.charCodeAt(0)-48;throw"illegal char :"+l};return s},q=function(A){var v=t.MODE_ALPHA_NUM,d=A,s={};s.getMode=function(){return v},s.getLength=function(w){return d.length},s.write=function(w){for(var l=d,n=0;n+1<l.length;)w.put(i(l.charAt(n))*45+i(l.charAt(n+1)),11),n+=2;n<l.length&&w.put(i(l.charAt(n)),6)};var i=function(w){if("0"<=w&&w<="9")return w.charCodeAt(0)-48;if("A"<=w&&w<="Z")return w.charCodeAt(0)-65+10;switch(w){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+w}};return s},Y=function(A){var v=t.MODE_8BIT_BYTE,d=A,s=e.stringToBytes(A),i={};return i.getMode=function(){return v},i.getLength=function(w){return s.length},i.write=function(w){for(var l=0;l<s.length;l+=1)w.put(s[l],8)},i},L=function(A){var v=t.MODE_KANJI,d=A,s=e.stringToBytesFuncs.SJIS;if(!s)throw"sjis not supported.";(function(l,n){var $=s(l);if($.length!=2||($[0]<<8|$[1])!=n)throw"sjis not supported."})("友",38726);var i=s(A),w={};return w.getMode=function(){return v},w.getLength=function(l){return~~(i.length/2)},w.write=function(l){for(var n=i,$=0;$+1<n.length;){var h=(255&n[$])<<8|255&n[$+1];if(33088<=h&&h<=40956)h-=33088;else if(57408<=h&&h<=60351)h-=49472;else throw"illegal char at "+($+1)+"/"+h;h=(h>>>8&255)*192+(h&255),l.put(h,13),$+=2}if($<n.length)throw"illegal char at "+($+1)},w},M=function(){var A=[],v={};return v.writeByte=function(d){A.push(d&255)},v.writeShort=function(d){v.writeByte(d),v.writeByte(d>>>8)},v.writeBytes=function(d,s,i){s=s||0,i=i||d.length;for(var w=0;w<i;w+=1)v.writeByte(d[w+s])},v.writeString=function(d){for(var s=0;s<d.length;s+=1)v.writeByte(d.charCodeAt(s))},v.toByteArray=function(){return A},v.toString=function(){var d="";d+="[";for(var s=0;s<A.length;s+=1)s>0&&(d+=","),d+=A[s];return d+="]",d},v},O=function(){var A=0,v=0,d=0,s="",i={},w=function(n){s+=String.fromCharCode(l(n&63))},l=function(n){if(!(n<0)){if(n<26)return 65+n;if(n<52)return 97+(n-26);if(n<62)return 48+(n-52);if(n==62)return 43;if(n==63)return 47}throw"n:"+n};return i.writeByte=function(n){for(A=A<<8|n&255,v+=8,d+=1;v>=6;)w(A>>>v-6),v-=6},i.flush=function(){if(v>0&&(w(A<<6-v),A=0,v=0),d%3!=0)for(var n=3-d%3,$=0;$<n;$+=1)s+="="},i.toString=function(){return s},i},E=function(A){var v=A,d=0,s=0,i=0,w={};w.read=function(){for(;i<8;){if(d>=v.length){if(i==0)return-1;throw"unexpected end of file./"+i}var n=v.charAt(d);if(d+=1,n=="=")return i=0,-1;if(n.match(/^\s$/))continue;s=s<<6|l(n.charCodeAt(0)),i+=6}var $=s>>>i-8&255;return i-=8,$};var l=function(n){if(65<=n&&n<=90)return n-65;if(97<=n&&n<=122)return n-97+26;if(48<=n&&n<=57)return n-48+52;if(n==43)return 62;if(n==47)return 63;throw"c:"+n};return w},z=function(A,v){var d=A,s=v,i=new Array(A*v),w={};w.setPixel=function(h,k,N){i[k*d+h]=N},w.write=function(h){h.writeString("GIF87a"),h.writeShort(d),h.writeShort(s),h.writeByte(128),h.writeByte(0),h.writeByte(0),h.writeByte(0),h.writeByte(0),h.writeByte(0),h.writeByte(255),h.writeByte(255),h.writeByte(255),h.writeString(","),h.writeShort(0),h.writeShort(0),h.writeShort(d),h.writeShort(s),h.writeByte(0);var k=2,N=n(k);h.writeByte(k);for(var _=0;N.length-_>255;)h.writeByte(255),h.writeBytes(N,_,255),_+=255;h.writeByte(N.length-_),h.writeBytes(N,_,N.length-_),h.writeByte(0),h.writeString(";")};var l=function(h){var k=h,N=0,_=0,G={};return G.write=function(j,W){if(j>>>W)throw"length over";for(;N+W>=8;)k.writeByte(255&(j<<N|_)),W-=8-N,j>>>=8-N,_=0,N=0;_=j<<N|_,N=N+W},G.flush=function(){N>0&&k.writeByte(_)},G},n=function(h){for(var k=1<<h,N=(1<<h)+1,_=h+1,G=$(),j=0;j<k;j+=1)G.add(String.fromCharCode(j));G.add(String.fromCharCode(k)),G.add(String.fromCharCode(N));var W=M(),re=l(W);re.write(k,_);var ie=0,le=String.fromCharCode(i[ie]);for(ie+=1;ie<i.length;){var pe=String.fromCharCode(i[ie]);ie+=1,G.contains(le+pe)?le=le+pe:(re.write(G.indexOf(le),_),G.size()<4095&&(G.size()==1<<_&&(_+=1),G.add(le+pe)),le=pe)}return re.write(G.indexOf(le),_),re.write(N,_),re.flush(),W.toByteArray()},$=function(){var h={},k=0,N={};return N.add=function(_){if(N.contains(_))throw"dup key:"+_;h[_]=k,k+=1},N.size=function(){return k},N.indexOf=function(_){return h[_]},N.contains=function(_){return typeof h[_]<"u"},N};return w},ee=function(A,v,d){for(var s=z(A,v),i=0;i<v;i+=1)for(var w=0;w<A;w+=1)s.setPixel(w,i,d(w,i));var l=M();s.write(l);for(var n=O(),$=l.toByteArray(),h=0;h<$.length;h+=1)n.writeByte($[h]);return n.flush(),"data:image/gif;base64,"+n};return e}();(function(){Ht.stringToBytesFuncs["UTF-8"]=function(e){function t(o){for(var a=[],c=0;c<o.length;c++){var p=o.charCodeAt(c);p<128?a.push(p):p<2048?a.push(192|p>>6,128|p&63):p<55296||p>=57344?a.push(224|p>>12,128|p>>6&63,128|p&63):(c++,p=65536+((p&1023)<<10|o.charCodeAt(c)&1023),a.push(240|p>>18,128|p>>12&63,128|p>>6&63,128|p&63))}return a}return t(e)}})();var Ut=Ht;var jt=864e5;function Qt({s:e}){let t=ye(e.social?.status);return r`<button class="status-chip ${t?"set":""}" style=${t?`--c:${t.c}`:""} onClick=${ia}>
    ${t?r`<span>${t.e}</span>${t.l}`:r`<span>＋</span>Set today’s status`}
  </button>`}function ia(){I(),V(e=>r`<${la} close=${e} />`)}function la({close:e}){let t=ye(J().social?.status),o=async a=>{I(12);let c=J().social?.status||null;Z(p=>{p.social={...p.social,status:a?{kind:a,at:Date.now()}:null}}),e();try{await Ot(a),P(a?"Your buddies can see it for 24 hours":"Status cleared")}catch(p){Z(u=>{u.social={...u.social,status:c}}),P(p.offline?"You’re offline. Try again when you’re back.":p.message)}};return r`
    <${Q} title="Today’s status" right=${r`<button class="link" onClick=${e}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">How are you doing today? Your buddies see this for 24 hours, so they know when to send a cheer.</p>
      <div class="status-grid">
        ${wt.map(a=>r`<button key=${a.kind} class="status-opt ${t?.kind===a.kind?"on":""}" style=${`--c:${a.c}`} onClick=${()=>o(a.kind)}>
          <span class="so-e">${a.e}</span><b>${a.l}</b></button>`)}
      </div>
      ${t&&r`<button class="btn btn-plain block mt12" onClick=${()=>o(null)}>Clear My Status</button>`}
    </div>`}function Se({status:e,now:t}){let o=ye(e,t);return o?r`<span class="status-tag" style=${`--c:${o.c}`}>${o.e} ${o.l}</span>`:null}var Ie=(e,t)=>ye(e,t)?.kind==="tough";function ca(e,t,o=Date.now()){let a=e.quits.map(u=>he(u).getTime()).filter(u=>u<=o),c=(t?.card?.quits||[]).map(u=>u.startMs).filter(u=>u&&u<=o);if(!a.length||!c.length)return null;let p=Math.max(Math.max(...a),Math.max(...c),t.since||0);return Math.max(0,Math.floor((o-p)/jt))}function xe({s:e,buddy:t,now:o,long:a}){let c=ca(e,t,o);return c==null?null:r`<span class="together" title="Days you’ve both stayed quit">🔥 ${a?`You and ${t.firstName}: ${c} day${c===1?"":"s"} quit together`:`${c}d together`}</span>`}var ua=e=>`https://renuvia.app/#add=${encodeURIComponent(e)}`;function da({text:e,size:t=220}){let o=Ut(0,"M");o.addData(e),o.make();let a=o.getModuleCount(),c="";for(let p=0;p<a;p++)for(let u=0;u<a;u++)o.isDark(p,u)&&(c+=`M${u+4} ${p+4}h1v1h-1z`);return r`<svg class="qr" viewBox=${`0 0 ${a+8} ${a+8}`} width=${t} height=${t} role="img" aria-label="QR code to add you as a buddy" shape-rendering="crispEdges">
    <rect width="100%" height="100%" fill="#fff" /><path d=${c} fill="#0b0f19" />
  </svg>`}function Kt(){I(),V(e=>r`<${fa} close=${e} />`,{tall:!0})}function fa({close:e}){let t=se()?.user||{},o=ua(t.username),a=`Quit with me on Renuvia 💙 Tap to add me as a buddy: @${t.username}`,c=async()=>{I();try{if(navigator.share){await navigator.share({title:"Renuvia",text:a,url:o});return}}catch(u){if(u?.name==="AbortError")return}p()},p=async()=>{try{await navigator.clipboard.writeText(`${a}
${o}`),P("Link copied. Paste it to a friend")}catch{P(o)}};return r`
    <${Q} title="Add me on Renuvia" right=${r`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body share-me">
      <div class="qr-card">
        <${da} text=${o} />
        <b>@${t.username}</b>
        <span>${t.firstName} ${t.lastName||""}</span>
      </div>
      <p class="muted center">Ask a friend to scan this with their phone camera. It opens Renuvia and asks them to add you as a buddy.</p>
      <button class="btn btn-primary block" onClick=${c}>Share My Link</button>
      <button class="btn btn-plain block" onClick=${p}>Copy Link</button>
    </div>`}var ot="novum.pendingAdd";function Ja(){let e=location.hash.match(/^#add=([A-Za-z0-9_.]{3,20})$/);if(e){try{localStorage.setItem(ot,JSON.stringify({u:e[1],at:Date.now()}))}catch{}history.replaceState(null,"",location.pathname+location.search)}}function Va(){try{let e=JSON.parse(localStorage.getItem(ot)||"null");return e&&Date.now()-e.at<7*jt?e.u:null}catch{return null}}function Wa(){try{localStorage.removeItem(ot)}catch{}}var Ge=864e5,ge=[{id:"d1",n:"1",u:"DAY",e:"🌱",t:"First day",d:"24 hours free",c:"#30D158",days:1},{id:"d7",n:"7",u:"DAYS",e:"📅",t:"One week",d:"7 days free",c:"#30D158",days:7},{id:"d30",n:"30",u:"DAYS",e:"🗓️",t:"One month",d:"30 days free",c:"#30D158",days:30},{id:"d100",n:"100",u:"DAYS",e:"💯",t:"100 days",d:"100 days free",c:"#FF453A",days:100},{id:"d182",n:"6",u:"MONTHS",e:"🌗",t:"Six months",d:"Half a year free",c:"#BF5AF2",days:182},{id:"d365",n:"1",u:"YEAR",e:"🏆",t:"One year",d:"A full year free",c:"#FFD60A",days:365},{id:"m50",n:"£50",u:"SAVED",e:"💷",t:"£50 saved",d:"Money you didn’t spend",c:"#FFD60A",money:50},{id:"m100",n:"£100",u:"SAVED",e:"🪙",t:"£100 saved",d:"Money you didn’t spend",c:"#FFD60A",money:100},{id:"m500",n:"£500",u:"SAVED",e:"💰",t:"£500 saved",d:"Money you didn’t spend",c:"#FF9F0A",money:500},{id:"m1000",n:"£1K",u:"SAVED",e:"💎",t:"£1,000 saved",d:"Money you didn’t spend",c:"#5AC8FA",money:1e3},{id:"sos1",n:"1",u:"BEATEN",e:"🫁",t:"Rode it out",d:"Beat a craving with SOS",c:"#5AC8FA",sos:1},{id:"sos10",n:"10",u:"BEATEN",e:"🌊",t:"Wave rider",d:"Beat 10 cravings with SOS",c:"#3B9BFF",sos:10},{id:"ci7",n:"7",u:"STREAK",e:"✍️",t:"Week of check-ins",d:"Check in 7 days in a row",c:"#30D158",ci:7},{id:"ci30",n:"30",u:"STREAK",e:"📓",t:"Month of check-ins",d:"Check in 30 days in a row",c:"#BF5AF2",ci:30},{id:"goal1",n:"1",u:"GOAL",e:"🎯",t:"Goal getter",d:"Complete a goal",c:"#FF375F",goal:1},{id:"why3",n:"3",u:"REASONS",e:"💙",t:"Know your why",d:"Write 3 reasons for quitting",c:"#3B9BFF",reasons:3}],Vt=e=>ge.find(t=>t.id===e);function pa(e,t){let o=Object.keys(e.checkins).filter(p=>e.checkins[p]?.mood).sort(),a=0,c=null;for(let p of o)if(a=c&&kt(me(c),me(p))===1?a+1:1,c=p,a>=t)return me(p).getTime();return null}function Ye(e,t=Date.now()){let o=[],a=Math.max(0,...e.quits.map(u=>ke(u,t))),c=e.quits.reduce((u,S)=>u+we(S,t),0),p=e.cravings.filter(u=>u.beaten).sort((u,S)=>u.t-S.t);for(let u of ge){let S=!1,B=null;if(u.days){S=a>=u.days*Ge;let R=e.quits.filter(q=>Te(q,t)>=u.days*Ge).map(q=>he(q).getTime()+u.days*Ge);R.length&&(B=Math.min(...R))}else if(u.money)S=c>=u.money;else if(u.sos)S=p.length>=u.sos,S&&(B=p[u.sos-1].t);else if(u.ci)B=pa(e,u.ci),S=B!=null;else if(u.goal){let R=e.goals.filter(q=>xt(q,e));S=R.length>=u.goal,S&&R[0].doneDate&&(B=me(R[0].doneDate).getTime())}else u.reasons&&(S=e.reasons.length>=u.reasons);S&&o.push({id:u.id,at:B&&B<=t?B:null})}return o}function $a(e,t,o=Date.now()){if(e.days){let a=Math.max(0,...t.quits.map(c=>ke(c,o)))/Ge;return`${Math.max(1,Math.ceil(e.days-a))} days to go`}if(e.money){let a=t.quits.reduce((c,p)=>c+we(p,o),0);return`${At(Math.max(0,e.money-a),0)} to go`}return e.sos?`${e.sos-t.cravings.filter(a=>a.beaten).length} more to go`:e.ci?`Current streak ${Ee(t)} of ${e.ci}`:e.reasons?`${t.reasons.length} of ${e.reasons} written`:e.d}function en(e=Date.now()){let t=J(),o=Ye(t,e).map(u=>u.id),a=t.badgesSeen;if(!Array.isArray(a)){Z(u=>{u.badgesSeen=o});return}let c=o.filter(u=>!a.includes(u));if(!c.length)return;Z(u=>{u.badgesSeen=[...new Set([...u.badgesSeen||[],...c])]});let p=Vt(c[c.length-1]);I(20),P(`🏅 New badge: ${p.e} ${p.t}`)}var Wt=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),Jt={d:["#22D35E","#08702F"],m:["#FFC21A","#B05F00"],sos:["#22AAFF","#0F45C8"],ci:["#B04DFF","#5214A8"],goal:["#FF3D63","#A80B33"],why:["#4F7DFF","#2230B8"]},ha=e=>Jt[e.replace(/\d+$/,"")]||Jt.d;function qe({b:e,size:t=52,locked:o}){let[a,c]=o?["#3A4050","#262B36"]:ha(e.id),p=`bg-${e.id}${o?"-l":""}`,u=e.n.length<=2?34:e.n.length===3?28:23;return r`<svg class="medal ${o?"locked":""}" width=${t} height=${t} viewBox="0 0 100 100" aria-hidden="true">
    <defs><linearGradient id=${p} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color=${a} /><stop offset="1" stop-color=${c} /></linearGradient></defs>
    <path d="M50 5 89 27.5v45L50 95 11 72.5v-45z" fill=${`url(#${p})`} stroke=${o?"rgba(255,255,255,.12)":"rgba(255,255,255,.28)"} stroke-width="2.5" stroke-linejoin="round" />
    <path d="M50 14 81 32v36L50 86 19 68V32z" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.5" stroke-linejoin="round" />
    ${!o&&r`<path d="M50 5 89 27.5V50H11V27.5z" fill="#fff" opacity=".07" />`}
    <text x="50" y=${54+u*.12} text-anchor="middle" class="medal-n" font-size=${u}>${e.n}</text>
    <text x="50" y="71" text-anchor="middle" class="medal-u" font-size=${e.u.length>=6?8.6:10.5}>${e.u}</text>
  </svg>`}function Zt({earned:e,mine:t,s:o,name:a}){let c=e.map(u=>({...u,b:Vt(u.id)})).filter(u=>u.b);return!t&&!c.length?null:r`<button class="card badge-shelf tap" onClick=${()=>{I(),t?va():V(u=>r`<${ba} list=${c} name=${a} close=${u} />`,{tall:!0})}}>
    <div class="bs-top"><span class="bs-h">Badges</span><span class="bs-n">${c.length} of ${ge.length} ›</span></div>
    ${c.length?r`<div class="bs-row">${c.slice(-4).reverse().map(u=>r`<span class="bs-item" key=${u.id}><${qe} b=${u.b} size=${46} /><small>${u.b.t}</small></span>`)}</div>`:r`<p class="bs-empty">Your first one is ${o&&o.quits.length?"only a day away":"waiting"}. Badges for days free, money saved, cravings beaten and check-ins.</p>`}
  </button>`}function va(){V(e=>r`<${ga} close=${e} />`,{tall:!0})}function ga({close:e}){let t=J(),[o]=F(Date.now()),a=Object.fromEntries(Ye(t,o).map(u=>[u.id,u])),c=ge.filter(u=>a[u.id]),p=ge.filter(u=>!a[u.id]);return r`
    <${Q} title="Badges" right=${r`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">${c.length} of ${ge.length} earned. Once you’ve earned one it stays, even after a slip.</p>
      ${c.length>0&&r`<h3 class="act-gh">Earned</h3><div class="badge-grid">
        ${c.map(u=>r`<div class="bg-item" key=${u.id}><${qe} b=${u} size=${60} /><b>${u.t}</b><small>${a[u.id].at?Wt(a[u.id].at):u.d}</small></div>`)}
      </div>`}
      ${p.length>0&&r`<h3 class="act-gh">Still to earn</h3><div class="badge-grid">
        ${p.map(u=>r`<div class="bg-item" key=${u.id}><${qe} b=${u} size=${60} locked /><b>${u.t}</b><small>${$a(u,t,o)}</small></div>`)}
      </div>`}
    </div>`}function ba({list:e,name:t,close:o}){return r`
    <${Q} title=${`${t}’s badges`} right=${r`<button class="link b" onClick=${o}>Done</button>`} />
    <div class="sheet-body"><div class="badge-grid mt12">
      ${e.map(a=>r`<div class="bg-item" key=${a.id}><${qe} b=${a.b} size=${60} /><b>${a.b.t}</b><small>${a.at?Wt(a.at):a.b.d}</small></div>`)}
    </div></div>`}function He({who:e,small:t,onSent:o,class:a=""}){let[c,p]=F(null),u=Me();ce(()=>()=>clearTimeout(u.current),[]);let S=async B=>{if(!c){I(12),p(B.kind);try{await ve(e.username,B.kind),P(`Sent ${B.e} to ${e.firstName}`),o?.(B)}catch(R){if(P(R.message),!R.queued){p(null);return}o?.(B,!0)}clearTimeout(u.current),u.current=setTimeout(()=>p(null),2500)}};return r`<div class="cheer-bar ${t?"sm":""} ${a}" role="group" aria-label=${`Send ${e.firstName} a cheer`}>
    ${be.map(B=>r`<button key=${B.kind} class="cheer-pill ${c===B.kind?"sent":""}" disabled=${!!c&&c!==B.kind}
      aria-label=${`Send ${B.l}`} onClick=${()=>S(B)}>
      <span class="cp-e" aria-hidden="true">${c===B.kind?"✓":B.e}</span><span class="cp-l">${c===B.kind?"Sent":B.l}</span>
    </button>`)}
  </div>`}function it({card:e,now:t}){if(!e)return r`<span class="schips muted">Not sharing streaks</span>`;let a=e.quits||[];return a.length?r`<span class="schips">${a.map(c=>{let p=c.startMs>t?null:Math.floor((t-c.startMs)/864e5);return r`<span class="schip" key=${c.label} style="--c:${c.color||"#3B9BFF"}" title=${c.label}>${c.emoji} ${p==null?"soon":`${p}d`}</span>`})}</span>`:r`<span class="schips muted">${e.checkinStreak?`✍️ ${e.checkinStreak}-day check-in streak`:"Nothing tracked yet"}</span>`}var ya=864e5,ue={buddies:[],incoming:[],outgoing:[],sharing:!1,loaded:!1},Qe=0,lt=new Set,Xt=()=>lt.forEach(e=>e(ue));async function de(){try{ue={...await Ct(),loaded:!0,error:""},Qe=Date.now()}catch(e){ue={...ue,loaded:ue.loaded,error:e.offline?"You’re offline.":"Couldn’t load buddies right now."}}return Xt(),ue}function Be(){let[e,t]=F(ue);return ce(()=>{lt.add(t),Date.now()-Qe>6e4&&de();let o=()=>{document.visibilityState==="visible"&&Date.now()-Qe>3e4&&de()};return document.addEventListener("visibilitychange",o),()=>{lt.delete(t),document.removeEventListener("visibilitychange",o)}},[]),e}function hn(){ue={buddies:[],incoming:[],outgoing:[],sharing:!1,loaded:!1},Qe=0,Xt()}function ma(e){return{quits:e.quits.map(t=>({label:t.label,emoji:t.emoji,color:t.color,startMs:he(t).getTime(),bestMs:t.best||0})),checkinStreak:Ee(e),badges:Ye(e)}}var Ue=null,je=null,ct=null;function vn(){wa();let e=async()=>{let t=J();if(!se()||!navigator.onLine)return;let o=t.shareStreaks?JSON.stringify(ma(t)):"off";if(o!==ct)try{await Dt(t.shareStreaks?JSON.parse(o):null),ct=o}catch{}};Ue=De(()=>{clearTimeout(je),je=setTimeout(e,2e3)}),je=setTimeout(e,3e3)}function wa(){Ue&&Ue(),Ue=null,clearTimeout(je),ct=null}async function ka(e,t){I(12);let o=be.find(a=>a.kind===t)||be[0];try{await ve(e.username,o.kind),P(`Sent ${o.e} to ${e.firstName}`)}catch(a){P(a.message)}}async function Ke(e,t){I();try{await Ne(e.username,t),P(t?`You and ${e.firstName} are buddies 🤝`:"Request declined")}catch(o){P(o.message)}de()}function gn(){let e=Be(),t=nt(6e4);if(!e.loaded)return null;let o=!e.buddies.length&&!e.incoming.length;return r`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Buddies</h2>${!o&&r`<button class="link sm" onClick=${Je}>See all</button>`}</div>
    ${e.incoming.map(a=>r`<div class="card buddy-req" key=${"in"+a.username}>
      <${X} a=${a.avatar} name=${a.firstName} size=${36} />
      <span class="row-main"><span class="row-title">${a.firstName} wants to be buddies</span><span class="row-sub">@${a.username}</span></span>
      <button class="btn btn-tinted sm" onClick=${()=>Ke(a,!0)}>Accept</button>
      <button class="icon-btn muted" aria-label="Decline" onClick=${()=>Ke(a,!1)}>×</button>
    </div>`)}
    ${o?r`<button class="card buddy-empty tap" onClick=${Je}>
        <span class="buddy-e">🤝</span>
        <span class="row-main"><span class="row-title">Quit with a mate</span><span class="row-sub">Add friends and cheer each other on</span></span>
        <span class="row-chev">${te.chevron()}</span>
      </button>`:e.buddies.length>0&&r`<div class="card list">
        ${e.buddies.slice(0,4).map(a=>r`<div class="row buddy-row" key=${a.username}>
          <button class="buddy-who" onClick=${()=>Ve(a.username)}>
            <${X} a=${a.avatar} name=${a.firstName} size=${40} />
            <span class="row-main"><span class="row-title">${a.firstName} <${Se} status=${a.status} now=${t} /></span>
              <span class="row-sub"><span class="schips-row"><${it} card=${a.card} now=${t} /><${xe} s=${J()} buddy=${a} now=${t} /></span></span></span>
          </button>
          <button class="cheer-btn ${Ie(a.status,t)?"hot":""}" aria-label=${`Send ${a.firstName} a cheer`} onClick=${()=>ka(a,Ie(a.status,t)?"heart":"keepgoing")}>${Ie(a.status,t)?"💙":"💪"}</button>
        </div>`)}
      </div>`}
  </section>`}function Je(){V(e=>r`<${Aa} close=${e} />`,{tall:!0})}function Aa({close:e}){let t=Be(),o=nt(6e4),a=J(),[c,p]=F(""),[u,S]=F(!1),[B,R]=F(""),[q,Y]=F(a.shareStreaks),[L,M]=F(!!a.social?.shareMilestones),[O,E]=F(!!a.social?.shareMoney),z=s=>{E(s),Z(i=>{i.social={...i.social,shareMoney:s}}),P(s?"Buddies will hear when you hit £50, £100, £250…":"Money milestones stay private")},ee=s=>{M(s),Z(i=>{i.social={...i.social,shareMilestones:s}}),P(s?"Buddies will hear about your milestones":"Milestones stay private")},A=async()=>{let s=c.trim().replace(/^@/,"");if(!(!s||u)){S(!0),R("");try{let i=await Fe(s);I(15),p(""),P(i.status==="accepted"?"You’re buddies now 🤝":`Request sent to @${s}`),de()}catch(i){R(i.message)}S(!1)}},v=s=>{Y(s),Z(i=>{i.shareStreaks=s}),P(s?"Buddies can see your streaks":"Your streaks are hidden")},d=async(s,i)=>{I();try{await Mt(s.username),P(i?"Request cancelled":`Removed ${s.firstName}`)}catch(w){P(w.message)}de()};return r`
    <${Q} title="Buddies" right=${r`<button class="link b" onClick=${e}>Done</button>`} />
    <div class="sheet-body">
      <${U} footer="Buddies (and anyone who can see your profile) see each quit’s name, emoji and how long it’s been. Never your check-ins, notes or weight, and money only if you switch that on.">
        <div class="row">
          <span class="row-ic" style="background:#3B9BFF">👀</span>
          <span class="row-main"><span class="row-title">Share my streaks with buddies</span></span>
          <${oe} on=${q} label="Share my streaks" onChange=${v} />
        </div>
        <div class="row">
          <span class="row-ic" style="background:#FFD60A">🎉</span>
          <span class="row-main"><span class="row-title">Tell buddies about my milestones</span><span class="row-sub">1 week, 1 month, 100 days… with a button to cheer</span></span>
          <${oe} on=${L} label="Tell buddies about milestones" onChange=${ee} />
        </div>
        <div class="row">
          <span class="row-ic" style="background:#30D158">💷</span>
          <span class="row-main"><span class="row-title">Tell buddies about money saved</span><span class="row-sub">Only the round numbers: £50, £100, £250, £500…</span></span>
          <${oe} on=${O} label="Tell buddies about money saved" onChange=${z} />
        </div>
      <//>

      <${U} header="Add a buddy" footer=${B?r`<span class="err">${B}</span>`:`Ask your friend for their Renuvia username. Yours is @${se()?.user?.username||""}.`}>
        <div class="entry-add plain">
          <input placeholder="@username" autocapitalize="none" autocorrect="off" spellcheck="false" value=${c}
            onInput=${s=>{R(""),p(s.target.value)}} onKeyDown=${s=>s.key==="Enter"&&A()} />
          <button class="btn btn-primary sm" disabled=${!c.trim()||u} onClick=${A}>${u?"…":"Add"}</button>
        </div>
      <//>

      ${t.incoming.length>0&&r`<${U} header="Requests">
        ${t.incoming.map(s=>r`<div class="row" key=${s.username}>
          <${X} a=${s.avatar} name=${s.firstName} size=${36} />
          <span class="row-main"><span class="row-title">${s.firstName}</span><span class="row-sub">@${s.username}</span></span>
          <button class="btn btn-tinted sm" onClick=${()=>Ke(s,!0)}>Accept</button>
          <button class="icon-btn muted" aria-label="Decline" onClick=${()=>Ke(s,!1)}>×</button>
        </div>`)}
      <//>`}

      ${t.buddies.length>0&&r`<${U} header="Your buddies" footer="Cheers arrive as a notification. You can send each buddy up to five a day.">
        ${t.buddies.map(s=>r`<div class="buddy-card" key=${s.username}>
          <div class="bc-top">
            <button class="buddy-who" onClick=${()=>Ve(s.username)}>
              <${X} a=${s.avatar} name=${s.firstName} size=${44} />
              <span class="bc-main">
                <span class="bc-name">${s.firstName} <span class="bc-user">@${s.username}</span></span>
                <${Se} status=${s.status} now=${o} />
                <span class="schips-row"><${it} card=${s.card} now=${o} /><${xe} s=${a} buddy=${s} now=${o} /></span>
                ${s.card&&s.card.quits.some(i=>i.bestMs>0)&&r`<span class="bc-best">Best run ${s.card.quits.filter(i=>i.bestMs>0).map(i=>`${i.emoji} ${Math.floor(Math.max(i.bestMs,o-i.startMs)/ya)} days`).join(" · ")}</span>`}
              </span>
            </button>
            <button class="icon-btn muted" aria-label=${`Remove ${s.firstName}`} onClick=${()=>d(s)}>${te.trash()}</button>
          </div>
          <${He} who=${s} class="bc-cheers" />
        </div>`)}
      <//>`}

      ${t.outgoing.length>0&&r`<${U} header="Waiting for them">
        ${t.outgoing.map(s=>r`<div class="row" key=${s.username}>
          <${X} a=${s.avatar} name=${s.firstName} size=${36} />
          <span class="row-main"><span class="row-title">${s.firstName}</span><span class="row-sub">@${s.username} · request sent</span></span>
          <button class="link sm" onClick=${()=>d(s,!0)}>Cancel</button>
        </div>`)}
      <//>`}

      ${!t.loaded&&!t.error&&r`<${Ae} rows=${2} avatar />`}
      ${!t.loaded&&t.error&&r`<div class="act-empty"><b>${t.error}</b><button class="btn btn-tinted sm mt12" onClick=${()=>de()}>Try Again</button></div>`}
      ${t.loaded&&!t.buddies.length&&!t.incoming.length&&!t.outgoing.length&&r`<${It} icon=${te.users()} color="#FF9F0A" title="No buddies yet" text="Quitting is easier with someone in your corner. Add a friend by their username above." />`}
    </div>`}var zt=864e5;function ut(e,t=Date.now()){let o=Math.max(0,...e.quits.map(p=>ke(p,t))),a=Math.max(0,...e.quits.map(p=>Te(p,t))),c=e.quits.reduce((p,u)=>p+we(u,t),0);return{days:Math.floor(a/zt),flowers:e.cravings.filter(p=>p.beaten).length,trees:mt.filter(p=>p.days>=7&&o>=p.days*zt).map(p=>p.days),pond:c>=100}}function Sa(e){let t=2166136261;for(let o of String(e))t^=o.charCodeAt(0),t=Math.imul(t,16777619);return()=>{t+=1831565813;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var ea=["#5AC8FA","#7FA2FF","#A26BFF","#D07CFF","#7CF0E0"],xa={7:.62,14:.7,30:.8,90:.92,100:1,182:1.1,365:1.25};function dt({g:e,seed:t="novum",watered:o=!1,height:a=170}){let c=Sa(t),p=360,u=180,S=132,B=e.days>0,R=Math.min(90,10+Math.round(e.days*.8)),q=Math.min(80,Math.round(e.days*1.4)),Y=Math.min(60,e.flowers),L=Array.from({length:160},()=>({x:10+c()*(p-20),y:S+6+c()*(u-S-10)})).sort((v,d)=>v.y-d.y),M=`n${String(t).replace(/\W/g,"")}${o?"w":""}${B?"d":""}`,O=v=>`url(#${M}${v})`,E=e.trees.map((v,d)=>40+(d+.5)/Math.max(1,e.trees.length)*(p-80)+(c()-.5)*14),z=(v,d)=>{let s=xa[v]||1,i=E[d],w=S+2,l=44*s,n=w-l,$=c()<.35;return r`<g key=${"t"+v} class="n-tree" style=${`animation-delay:${(d*.6).toFixed(1)}s`}>
      <path d=${`M${i} ${w} Q ${i-1} ${w-l*.5} ${i} ${n+6*s}`} stroke="#9fb4ff" stroke-opacity="0.55" stroke-width=${1.4*s} fill="none" stroke-linecap="round" />
      <g filter=${O("blur")} opacity="0.7">
        ${$?r`<ellipse cx=${i} cy=${n-4*s} rx=${11*s} ry=${22*s} fill=${O("leaf")} />`:r`<circle cx=${i} cy=${n-4*s} r=${17*s} fill=${O("leaf")} />`}
      </g>
      ${$?r`<ellipse cx=${i} cy=${n-4*s} rx=${8*s} ry=${18*s} fill=${O("leaf")} opacity="0.9" />`:r`<circle cx=${i-6*s} cy=${n} r=${9*s} fill=${O("leaf")} opacity="0.85" /><circle cx=${i+6*s} cy=${n-1*s} r=${10*s} fill=${O("leaf")} opacity="0.85" /><circle cx=${i} cy=${n-9*s} r=${11*s} fill=${O("leaf")} opacity="0.9" />`}
      ${v>=100&&[0,1,2,3].map(h=>r`<circle key=${h} class="n-orb" cx=${i+(c()-.5)*22*s} cy=${n-6*s+(c()-.5)*18*s} r="1.6" fill="#fff" style=${`animation-delay:${(c()*3).toFixed(2)}s`} />`)}
    </g>`},ee=v=>{let d=v.x+(c()-.5)*6,s=5+c()*7,i=d+(c()-.5)*4;return r`<path d=${`M${d} ${v.y} Q ${d} ${v.y-s*.6} ${i} ${v.y-s}`} stroke=${c()>.5?"#5AC8FA":"#7CF0E0"} stroke-opacity=${.25+c()*.3} stroke-width="0.9" fill="none" stroke-linecap="round" />`},A=v=>{let d=L[(v*13+5)%L.length],s=ea[Math.floor(c()*ea.length)],i=d.y-7-c()*4;return r`<g key=${"f"+v} class="g-flower" style=${`animation-delay:${v%10*.07}s`}>
      <path d=${`M${d.x} ${d.y} Q ${d.x+1} ${(d.y+i)/2} ${d.x} ${i}`} stroke="#7FA2FF" stroke-opacity="0.35" stroke-width="0.8" fill="none" />
      <circle cx=${d.x} cy=${i} r="4.2" fill=${s} opacity="0.28" filter=${O("blur")} />
      <circle class="n-bloom" cx=${d.x} cy=${i} r="1.7" fill=${s} style=${`animation-delay:${(c()*4).toFixed(2)}s`} />
    </g>`};return r`<svg class=${`garden night-garden ${o?"watered":""}`} viewBox=${`0 0 ${p} ${u}`} width="100%" height=${a} preserveAspectRatio="xMidYMid slice" role="img"
    aria-label=${`A night garden with ${e.trees.length} tree${e.trees.length===1?"":"s"}, ${Y} flower${Y===1?"":"s"}${e.pond?" and a pond":""}`}>
    <defs>
      <linearGradient id=${M+"s"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050816" /><stop offset="0.6" stop-color="#0c1430" /><stop offset="1" stop-color="#151a3d" /></linearGradient>
      <radialGradient id=${M+"a1"}><stop offset="0" stop-color="#3B9BFF" stop-opacity="0.45" /><stop offset="1" stop-color="#3B9BFF" stop-opacity="0" /></radialGradient>
      <radialGradient id=${M+"a2"}><stop offset="0" stop-color="#A26BFF" stop-opacity="0.4" /><stop offset="1" stop-color="#A26BFF" stop-opacity="0" /></radialGradient>
      <radialGradient id=${M+"moonglow"}><stop offset="0" stop-color="#dfe6ff" stop-opacity="0.55" /><stop offset="1" stop-color="#dfe6ff" stop-opacity="0" /></radialGradient>
      <linearGradient id=${M+"hill"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2250" /><stop offset="1" stop-color="#070a1a" /></linearGradient>
      <linearGradient id=${M+"rim"} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5AC8FA" stop-opacity="0.1" /><stop offset="0.5" stop-color="#A26BFF" stop-opacity="0.7" /><stop offset="1" stop-color="#5AC8FA" stop-opacity="0.1" /></linearGradient>
      <radialGradient id=${M+"leaf"} cx="0.4" cy="0.35" r="0.75"><stop offset="0" stop-color="#bfe9ff" /><stop offset="0.45" stop-color="#6aa8ff" /><stop offset="1" stop-color="#8a5cff" /></radialGradient>
      <radialGradient id=${M+"pond"} cx="0.5" cy="0.4" r="0.7"><stop offset="0" stop-color="#3b4f9e" /><stop offset="1" stop-color="#0f1638" /></radialGradient>
      <filter id=${M+"blur"} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
      <filter id=${M+"soft"} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
      <mask id=${M+"moon"}><rect width=${p} height=${u} fill="#fff" /><circle cx="300" cy="30" r="10" fill="#000" /></mask>
    </defs>
    <rect width=${p} height=${u} fill=${O("s")} />
    <g class="n-aurora" filter=${O("soft")}><ellipse cx="90" cy="60" rx="110" ry="40" fill=${O("a1")} /><ellipse cx="250" cy="80" rx="120" ry="44" fill=${O("a2")} /></g>
    ${Array.from({length:R},(v,d)=>r`<circle key=${"st"+d} class="g-star" cx=${c()*p} cy=${c()*(S-30)} r=${.4+c()*.9} fill="#fff" opacity=${.3+c()*.6} style=${`animation-delay:${(c()*4).toFixed(2)}s`} />`)}
    <circle cx="294" cy="34" r="34" fill=${O("moonglow")} />
    <circle cx="294" cy="34" r="11" fill="#eef1ff" mask=${O("moon")} />
    <path d=${`M0 ${S-16} C 70 ${S-34} 130 ${S-6} 200 ${S-18} S 320 ${S-30} 360 ${S-14} V ${u} H 0 Z`} fill=${O("hill")} opacity="0.8" />
    ${e.trees.map(z)}
    <path d=${`M0 ${S} C 80 ${S-10} 170 ${S+8} 250 ${S-2} S 340 ${S-6} 360 ${S} V ${u} H 0 Z`} fill="#070a1a" />
    <path d=${`M0 ${S} C 80 ${S-10} 170 ${S+8} 250 ${S-2} S 340 ${S-6} 360 ${S}`} stroke=${O("rim")} stroke-width="1.2" fill="none" />
    ${e.pond&&r`<g><ellipse cx="80" cy=${S+26} rx="44" ry="9" fill=${O("pond")} /><ellipse cx="80" cy=${S+26} rx="44" ry="9" fill="none" stroke="#9fb4ff" stroke-opacity="0.35" stroke-width="0.8" />
      <ellipse cx="92" cy=${S+25} rx="5" ry="1.6" fill="#eef1ff" opacity="0.6" /></g>`}
    <g class="g-sway s0">${Array.from({length:q},(v,d)=>ee(L[d*7%L.length]))}</g>
    ${Array.from({length:Y},(v,d)=>A(d))}
    ${!B&&r`<g class="g-flower"><path d=${`M180 ${S+22} q -1 -8 0 -14`} stroke="#7CF0E0" stroke-width="1.4" fill="none" stroke-linecap="round" />
      <circle cx="180" cy=${S+7} r="5" fill="#7CF0E0" opacity="0.3" filter=${O("blur")} /><circle cx="180" cy=${S+7} r="2" fill="#bff7ef" /></g>`}
    ${e.days>=14&&Array.from({length:6},(v,d)=>r`<circle key=${"ff"+d} class="g-firefly" cx=${20+c()*(p-40)} cy=${S-30+c()*40} r="1.4" fill="#cfe0ff" style=${`animation-delay:${(c()*3).toFixed(2)}s`} />`)}
    ${o&&Array.from({length:8},(v,d)=>r`<path key=${"dr"+d} class="g-drop" d=${`M${20+c()*(p-40)} ${10+c()*60} q -3 5 0 7 q 3 -2 0 -7`} fill="#9fd8ff" style=${`animation-delay:${(c()*1.5).toFixed(2)}s`} />`)}
  </svg>`}var ta=e=>[e.days?`${e.days} day${e.days===1?"":"s"} of growth: the stars`:"Just planted",`${e.flowers} flower${e.flowers===1?"":"s"}: cravings beaten`,`${e.trees.length} tree${e.trees.length===1?"":"s"}: milestones`,e.pond?"A pond, from £100 saved":null].filter(Boolean);function kn({s:e,waterers:t=[]}){let o=ut(e),a=se()?.user||{},c=e.social?.showGarden!==!1;return r`<button class="card garden-card tap" onClick=${()=>Ba(o,a.username,t)}>
    <${dt} g=${o} seed=${a.username} watered=${t.length>0} height=${150} />
    <div class="gc-foot"><b>Your garden <small class="gc-vis"><span class="vis">${c?te.eye():te.lock()}${c?"On your profile":"Hidden"}</span></small></b><span>${t.length?`Watered by ${t.slice(0,2).join(" and ")}${t.length>2?` and ${t.length-2} more`:""}`:`${o.flowers} flower${o.flowers===1?"":"s"} · ${o.trees.length} tree${o.trees.length===1?"":"s"}`}</span></div>
  </button>`}function Ba(e,t,o){I(),V(a=>r`
    <${Q} title="Your garden" right=${r`<button class="link b" onClick=${a}>Done</button>`} />
    <div class="sheet-body">
      <div class="card garden-big"><${dt} g=${e} seed=${t} watered=${o.length>0} height=${240} /></div>
      <ul class="garden-legend">${ta(e).map(c=>r`<li key=${c}>${c}</li>`)}</ul>
      <${Ca} />
      <p class="muted center tiny">It grows every day you stay quit. A slip doesn’t take anything away. Buddies can water it from your profile.</p>
    </div>`,{tall:!0})}function Ca(){let[e,t]=F(J().social?.showGarden!==!1),o=a=>{t(a),Z(c=>{c.social={...c.social,showGarden:a}}),P(a?"Your garden is on your profile":"Garden hidden from your profile")};return r`<div class="card list"><div class="row">
    <span class="row-ic ai-ic">${te.eye()}</span>
    <span class="row-main"><span class="row-title">Show on my profile</span><span class="row-sub">Anyone who opens your profile can see it, even if it’s private: flowers for cravings beaten, trees for milestones.</span></span>
    <${oe} on=${e} label="Show my garden on my profile" onChange=${o} />
  </div></div>`}function aa({g:e,person:t}){let[o,a]=F(!1);if(!e)return null;let c=async()=>{if(!o){I(15),a(!0);try{await ve(t.username,"water"),P(`You watered ${t.firstName}’s garden`)}catch(p){P(p.message),p.queued||a(!1)}}};return r`<section class="group">
    <h2 class="group-h">${t.firstName}’s garden</h2>
    <div class="card garden-card">
      <${dt} g=${e} seed=${t.username} watered=${o} height=${150} />
      <div class="gc-foot"><span>${ta(e).slice(1,3).join(" · ")}</span>
        ${t.relation?.buddy&&r`<button class="btn sm gc-water" disabled=${o} onClick=${c}>${te.droplet()} ${o?"Watered":"Water It"}</button>`}</div>
    </div>
  </section>`}var Ma=Gt(()=>import("./c-GV27S5YI.js"),"openCredits"),na=864e5,Da=[{id:"adventurer",l:"Adventurer"},{id:"avataaars",l:"Cartoon"},{id:"big-smile",l:"Big smile"},{id:"lorelei",l:"Lorelei"},{id:"notionists",l:"Sketch"},{id:"micah",l:"Micah"},{id:"open-peeps",l:"Peeps"},{id:"toon-head",l:"Toon"},{id:"personas",l:"Personas"},{id:"miniavs",l:"Mini"},{id:"big-ears",l:"Big ears"},{id:"dylan",l:"Dylan"},{id:"croodles",l:"Doodle"},{id:"pixel-art",l:"Pixel"},{id:"fun-emoji",l:"Emoji"},{id:"thumbs",l:"Thumbs"},{id:"bottts",l:"Robot"}],Ta=["b6e3f4","c0aede","d1d4f9","ffd5dc","ffdfbf","c1f4c5","fde68a","a7f3d0","fbcfe8","fecaca","93c5fd","3b9bff","1e293b",""],ft=()=>Math.random().toString(36).slice(2,10),Ea=e=>e&&`https://api.dicebear.com/9.x/${e.style}/svg?seed=${encodeURIComponent(e.seed)}${e.bg?`&backgroundColor=${e.bg}`:""}&radius=50`;function X({a:e,name:t="?",size:o=36,className:a=""}){let[c,p]=F(!1),u=`width:${o}px;height:${o}px;font-size:${Math.round(o*.44)}px`;return e&&!c?r`<img class="av ${a}" style=${u} src=${Ea(e)} alt="" loading="lazy" onError=${()=>p(!0)} />`:r`<span class="av av-txt ${a}" style=${u}>${(t||"?")[0].toUpperCase()}</span>`}function $t(e,t){V(o=>r`<${Fa} current=${e} onPick=${t} close=${o} />`,{tall:!0})}function Fa({current:e,onPick:t,close:o}){let[a,c]=F(e?.style||"adventurer"),[p,u]=F(e?.bg??"b6e3f4"),[S,B]=F(()=>[e?.seed||ft(),...Array.from({length:11},ft)]),[R,q]=F(e?.seed||S[0]),Y={style:a,seed:R,bg:p},L=()=>{I();let M=Array.from({length:12},ft);B(M),q(M[0])};return r`
    <${Q} title="Choose your avatar" left=${r`<button class="link" onClick=${o}>Cancel</button>`}
      right=${r`<button class="link b" onClick=${()=>{I(12),t(Y),o()}}>Done</button>`} />
    <div class="sheet-body">
      <div class="avp-hero"><${X} a=${Y} size=${120} /></div>
      <div class="chip-row avp-styles">${Da.map(M=>r`<button class="chip big ${a===M.id?"on":""}" onClick=${()=>{I(),c(M.id)}}>${M.l}</button>`)}</div>
      <div class="avp-grid">
        ${S.map(M=>r`<button key=${a+M} class="avp-opt ${R===M?"on":""}" aria-label="Avatar option" onClick=${()=>{I(6),q(M)}}>
          <${X} a=${{style:a,seed:M,bg:p}} size=${64} /></button>`)}
      </div>
      <button class="btn btn-tinted block" onClick=${L}>🎲 Shuffle</button>
      <${U} header="Background">
        <div class="swatches wrap">${Ta.map(M=>r`<button class="sw ${p===M?"on":""} ${M?"":"none"}" style=${M?`--c:#${M}`:""} aria-label=${M?`#${M}`:"No background"} onClick=${()=>{I(),u(M)}}></button>`)}</div>
      <//>
      <p class="muted center tiny">Avatars drawn by DiceBear from artists’ styles (<button class="link tiny" onClick=${Ma}>credits</button>). Only a random code for your picture is stored, never a photo.</p>
    </div>`}function Na(e){return{avatar:e.social.avatar||null,banner:e.social.banner||null,bio:e.social.bio||"",visibility:e.social.visibility==="public"?"public":"buddies",stories:e.quits.filter(t=>t.storyShared&&(t.story||"").trim()).map(t=>({label:t.label,emoji:t.emoji,text:t.story.trim()}))}}var We=null,Ze=null,ht=null;function Nn(){_a();let e=async()=>{if(!se()||!navigator.onLine)return;let t=JSON.stringify(Na(J()));if(t===ht)return;try{await Tt(JSON.parse(t)),ht=t}catch{}let o=J(),a=JSON.stringify(o.social?.showGarden===!1?null:ut(o));if(a!==vt)try{await Lt(JSON.parse(a)),vt=a}catch{}};We=De(()=>{clearTimeout(Ze),Ze=setTimeout(e,1500)}),Ze=setTimeout(e,2500)}var vt=null;function _a(){We&&We(),We=null,clearTimeout(Ze),ht=null,vt=null}function sa({text:e,banner:t,className:o=""}){let[,a,c]=rt[t?.palette]||rt[Yt.palette],p=String(e).split(/(#[\p{L}\p{N}_]+)/u);return r`<div class="bio-card ${o}" style=${`--b1:${a};--b2:${c}`}>
    <span class="bio-q" aria-hidden="true">“</span>
    <p class="bio-text">${p.map((u,S)=>S%2?r`<span class="bio-tag" key=${S}>${u}</span>`:u)}</p>
  </div>`}function _n({s:e}){let t=se()?.user||{},[o,a]=F(null),c=Be();ce(()=>{ze().then(u=>a({followers:u.followers.length,following:u.following.length,requests:u.requests.length})).catch(()=>{})},[]);let p=u=>u??"·";return r`<div class="card ph">
    <button class="ph-banner" aria-label="Change banner" onClick=${()=>Pe(e.social.banner,u=>Z(S=>{S.social.banner=u}))}>
      <${Re} b=${e.social.banner} /><span class="ph-banner-edit">${te.pencil()}</span>
    </button>
    <div class="ph-top">
      <button class="ph-av" aria-label="Change avatar" onClick=${()=>$t(e.social.avatar,u=>Z(S=>{S.social.avatar=u}))}>
        <${X} a=${e.social.avatar} name=${t.firstName} size=${76} />
        <span class="ph-av-edit">${te.plus()}</span>
      </button>
      <div class="ph-main">
        <div class="pc-name">${t.firstName} ${t.lastName}</div>
        <div class="ph-handle">@${t.username} <span class="ph-vis"><${fe} pub=${e.social.visibility==="public"} /></span>${t.isAdmin&&r`<span class="owner-badge inline" title="Renuvia’s owner">👑 Owner</span>`}</div>
      </div>
    </div>
    <${Qt} s=${e} />
    ${e.social.bio&&r`<${sa} text=${e.social.bio} banner=${e.social.banner} className="ph-bio" />`}
    <div class="ph-nums">
      <button onClick=${()=>pt("followers")}><b>${p(o?.followers)}</b><span>Followers</span></button>
      <button onClick=${()=>pt("following")}><b>${p(o?.following)}</b><span>Following</span></button>
      <button onClick=${Je}><b>${c.loaded?c.buddies.length:"·"}</b><span>Buddies</span></button>
    </div>
    ${o?.requests>0&&r`<button class="ph-req" onClick=${()=>pt("followers")}>👤 ${o.requests} follow request${o.requests===1?"":"s"} waiting</button>`}
    <div class="ph-actions">
      <button class="btn btn-plain sm" onClick=${Ra}>Edit Profile</button>
      <button class="btn btn-plain sm" onClick=${Kt}>Share</button>
    </div>
  </div>`}function Ra(){V(e=>r`<${Pa} close=${e} />`,{tall:!0})}function Pa({close:e}){let t=J(),o=se()?.user||{},[a,c]=F(t.social.avatar),[p,u]=F(t.social.banner||null),[S,B]=F(t.social.bio||""),R=o.adult!==!1,[q,Y]=F(R&&t.social.visibility||"buddies"),[L,M]=F(t.shareStreaks),[O,E]=F(()=>Object.fromEntries(t.quits.map($=>[$.id,{text:$.story||"",shared:!!$.storyShared}]))),z=($,h)=>E({...O,[$]:{...O[$],...h}}),ee=o.dob||t.profile.dob||"",[A,v]=F(ee),[d,s]=F(!1),i=/^\d{4}-\d{2}-\d{2}$/.test(A),w=i?St({dob:A}):null,l=A!==ee&&(i?w<16?"Renuvia is for people aged 16 and over.":"":"Pick a day, month and year."),n=async()=>{if(!(d||l)){if(A!==ee){s(!0);try{await Bt({dob:A})}catch($){s(!1),P($.message);return}s(!1)}I(15),Z($=>{$.profile.dob=A||$.profile.dob,$.social={...$.social,avatar:a,banner:p,bio:S.trim().slice(0,150),visibility:w!=null&&w<18?"buddies":q},$.shareStreaks=L,$.quits.forEach(h=>{let k=O[h.id];k&&(h.story=k.text.slice(0,1e3),h.storyShared=k.shared)})}),P("Profile saved"),e()}};return r`
    <${Q} title="Edit profile" left=${r`<button class="link" onClick=${e}>Cancel</button>`} right=${r`<button class="link b" disabled=${d||!!l} onClick=${n}>${d?"Saving…":"Save"}</button>`} />
    <div class="sheet-body">
      <div class="ep-top">
        <button class="ep-banner" aria-label="Change banner" onClick=${()=>Pe(p,u)}><${Re} b=${p} /><span class="ph-banner-edit">🎨</span></button>
        <button class="ep-av" aria-label="Change avatar" onClick=${()=>$t(a,c)}><${X} a=${a} name=${o.firstName} size=${92} /></button>
        <div class="ep-links"><button class="link sm" onClick=${()=>$t(a,c)}>Change avatar</button><button class="link sm" onClick=${()=>Pe(p,u)}>Change banner</button></div>
      </div>
      <${U} header="Bio" footer=${`${S.length}/150`}>
        <div class="note-wrap"><textarea class="note" rows="3" maxlength="150" placeholder="e.g. Quitting vapes for good. Gym 3× a week. Here for the long run 💙" value=${S} onInput=${$=>B($.target.value)}></textarea></div>
      <//>
      <${U} header="Birthday" footer=${l?r`<span class="err">${l}</span>`:"Only you see this. It sets your age, and under-18 profiles always stay private."}>
        <div class="pad ep-dob"><${qt} value=${A} onChange=${v} /></div>
      <//>
      <${U} header="Who can see my profile" footer=${q==="public"?"Anyone on Renuvia can find you in Discover and follow you straight away.":"Only your buddies and people you’ve approved to follow you. Others just see your name and avatar."}>
        ${R?r`<div class="pad"><${st} options=${[{value:"buddies",label:r`<${fe} pub=${!1} />`},{value:"public",label:r`<${fe} pub />`}]} value=${q} onChange=${Y} /></div>`:r`<div class="row"><span class="row-main"><span class="row-title"><${fe} pub=${!1} /></span><span class="row-sub">Under-18 profiles always stay private. Only your buddies can see them.</span></span></div>`}
        <div class="row">
          <span class="row-main"><span class="row-title">Show my streaks</span><span class="row-sub">How long you’ve been free of each thing</span></span>
          <${oe} on=${L} label="Show my streaks" onChange=${M} />
        </div>
      <//>
      ${t.quits.length>0&&r`<${U} header="My story" footer="Your story is private until you switch on “Show on profile”. Share only what you’re comfortable with.">
        ${t.quits.map($=>r`<div class="story-ed" key=${$.id}>
          <div class="story-h"><span class="row-ic tint-ic" style="--c:${$.color}">${$.emoji}</span><b>${$.label}</b>
            <span class="story-sw"><span>Show on profile</span><${oe} on=${O[$.id]?.shared} label=${`Show ${$.label} story on profile`} onChange=${h=>z($.id,{shared:h})} /></span></div>
          <textarea class="note" rows="3" maxlength="1000" placeholder=${`How did ${$.label.toLowerCase()} start for you, and why are you stopping?`}
            value=${O[$.id]?.text||""} onInput=${h=>z($.id,{text:h.target.value})}></textarea>
        </div>`)}
      <//>`}
    </div>`}function pt(e="discover"){V(t=>r`<${La} tab0=${e} close=${t} />`,{tall:!0})}function La({tab0:e,close:t}){let[o,a]=F(e),[c,p]=F(""),[u,S]=F(null),[B,R]=F(null),q=Me(),Y=()=>ze().then(R).catch(()=>{});ce(()=>{Y()},[]),ce(()=>{if(o==="discover")return clearTimeout(q.current),q.current=setTimeout(()=>{Et(c.trim()).then(E=>S(E.people)).catch(()=>S([]))},c?300:0),()=>clearTimeout(q.current)},[c,o]);let L=async(E,z)=>{I();try{await _t(E.username,z),P(z?`${E.firstName} can now see your profile`:"Request declined")}catch(ee){P(ee.message)}Y()},M=o==="discover"?u:o==="following"?B?.following:B?.followers;return se()?.user?.adult===!1?r`
    <${Q} title="People" right=${r`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body"><div class="card pad pp-private">🔒 <b>Discover and following are for over-18s.</b><br />To keep you safe, strangers can’t find or follow you. Add friends as buddies with their @username instead.</div></div>`:r`
    <${Q} title="People" right=${r`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body">
      <div class="pad-x"><${st} options=${[{value:"discover",label:"Discover"},{value:"following",label:`Following${B?` ${B.following.length}`:""}`},{value:"followers",label:`Followers${B?` ${B.followers.length}`:""}`}]} value=${o} onChange=${a} /></div>
      ${o==="discover"&&r`<div class="card search"><span>🔎</span><input placeholder="Search by name or @username" autocapitalize="none" autocorrect="off" spellcheck="false" value=${c} onInput=${E=>p(E.target.value)} /></div>`}
      ${o==="followers"&&B?.requests.length>0&&r`<${U} header="Follow requests">
        ${B.requests.map(E=>r`<div class="row" key=${E.username}>
          <${X} a=${E.avatar} name=${E.firstName} size=${36} />
          <span class="row-main"><span class="row-title">${E.firstName}</span><span class="row-sub">@${E.username}</span></span>
          <button class="btn btn-tinted sm" onClick=${()=>L(E,!0)}>Accept</button>
          <button class="icon-btn muted" aria-label="Decline" onClick=${()=>L(E,!1)}>×</button>
        </div>`)}
      <//>`}
      <${U} header=${o==="discover"?c.trim().length>=2?"Results":"Public profiles":""}
        footer=${o==="discover"&&!c?"Only people who’ve made their profile public show here. Search to find a friend.":""}>
        ${M==null?r`<${Ae} rows=${3} avatar />`:M.length===0?r`<div class="row"><span class="row-main"><span class="row-sub">${o==="discover"?c?"No one found.":"No public profiles yet.":o==="following"?"You’re not following anyone yet.":"No followers yet."}</span></span></div>`:M.map(E=>r`<button class="row tap" key=${E.username} onClick=${()=>Ve(E.username,Y)}>
              <${X} a=${E.avatar} name=${E.firstName} size=${40} />
              <span class="row-main"><span class="row-title">${E.firstName}${E.buddy?" 🤝":""}</span><span class="row-sub">@${E.username} · <${fe} pub=${E.public} /></span></span>
              <span class="row-chev">${te.chevron()}</span>
            </button>`)}
      <//>
      ${B?.blocked.length>0&&o!=="discover"&&r`<${U} header="Blocked">
        ${B.blocked.map(E=>r`<div class="row" key=${E.username}>
          <${X} a=${E.avatar} name=${E.firstName} size=${36} />
          <span class="row-main"><span class="row-title">${E.firstName}</span><span class="row-sub">@${E.username}</span></span>
          <button class="link sm" onClick=${async()=>{await at(E.username).catch(()=>{}),P(`Unblocked ${E.firstName}`),Y()}}>Unblock</button>
        </div>`)}
      <//>`}
    </div>`}function Ve(e,t){V(o=>r`<${Oa} username=${e} close=${o} onChange=${t} />`,{tall:!0})}function Oa({username:e,close:t,onChange:o}){let[a,c]=F(null),[p,u]=F(""),[S,B]=F(!1),R=Be(),q=()=>Ft(e).then(c).catch(v=>u(v.message));ce(()=>{q()},[]);let Y=async(v,d)=>{if(!S){B(!0),I(10);try{await v(),d&&P(d)}catch(s){P(s.message)}B(!1),q(),de(),o?.()}};if(p)return r`<${Q} right=${r`<button class="link b" onClick=${t}>Done</button>`} /><div class="sheet-body"><p class="muted center sheet-intro">${p}</p></div>`;if(!a)return r`<${Q} right=${r`<button class="link b" onClick=${t}>Done</button>`} /><div class="sheet-body"><div class="sk sk-banner"></div><div class="pp-top"><i class="sk sk-av big"></i><i class="sk sk-l" style="width:40%"></i><i class="sk sk-s" style="width:30%"></i></div><${Ae} rows=${2} /></div>`;let L=a.relation,M=Date.now(),O=J(),E=L.buddy?R.buddies.find(v=>v.username===a.username):null,z=L.following==="accepted"?r`<button class="btn btn-plain sm" disabled=${S} onClick=${()=>Y(()=>et(a.username),`Unfollowed ${a.firstName}`)}>Following ✓</button>`:L.following==="pending"?r`<button class="btn btn-plain sm" disabled=${S} onClick=${()=>Y(()=>et(a.username),"Request cancelled")}>Requested</button>`:r`<button class="btn btn-primary sm" disabled=${S} onClick=${()=>Y(()=>Nt(a.username),a.public?`Following ${a.firstName}`:"Follow request sent")}>Follow</button>`,ee=L.buddy?r`<span class="pill ok">🤝 Buddies</span>`:L.buddyRequest==="sent"?r`<span class="pill">Buddy request sent</span>`:L.buddyRequest==="received"?r`<button class="btn btn-tinted sm" disabled=${S} onClick=${()=>Y(()=>Ne(a.username,!0),`You and ${a.firstName} are buddies 🤝`)}>Accept Buddy</button>`:r`<button class="btn btn-tinted sm" disabled=${S} onClick=${()=>Y(()=>Fe(a.username),"Buddy request sent")}>Add Buddy</button>`;return r`
    <${Q} left=${r`<button class="link" onClick=${()=>V(v=>r`
    <${Q} title=${`@${a.username}`} right=${r`<button class="link b" onClick=${v}>Close</button>`} />
    <div class="sheet-body">
      <${U}>
        ${L.followsMe==="accepted"&&r`<${_e} icon="👤" iconBg="#8E8E93" title="Remove as follower" onClick=${()=>{v(),Y(()=>Rt(a.username),"Follower removed")}} />`}
        <${_e} icon="🚩" iconBg="#FF9F0A" title="Report" chevron onClick=${()=>{v(),setTimeout(()=>Ga(a),300)}} />
        <${_e} icon="⛔" iconBg="#FF453A" title=${L.blockedByMe?"Unblock":"Block"} danger onClick=${()=>{v(),Y(()=>L.blockedByMe?at(a.username):tt(a.username),L.blockedByMe?"Unblocked":`Blocked ${a.firstName}. They can’t find or follow you.`)}} />
      <//>
    </div>`)}>•••</button>`} right=${r`<button class="link b" onClick=${t}>Done</button>`} />
    <div class="sheet-body person">
      <${Re} b=${a.banner} className="pp-banner" />
      <div class="pp-top">
        <div class="pp-av-wrap">
          <${X} a=${a.avatar} name=${a.firstName} size=${96} className="pp-av" />
          ${a.owner&&r`<span class="owner-badge" title="Renuvia’s owner">👑 Owner</span>`}
        </div>
        <h2 class="auth-title center">${a.firstName}</h2>
        <div class="row-sub center">@${a.username} · <${fe} pub=${a.public} />${L.followsMe==="accepted"?" · Follows you":""}</div>
        <div class="ph-counts center"><span><b>${a.counts.followers}</b> followers</span><span><b>${a.counts.following}</b> following</span></div>
        ${(a.status||E)&&r`<div class="pp-tags"><${Se} status=${a.status} now=${M} />${E&&r`<${xe} s=${O} buddy=${E} now=${M} long />`}</div>`}
        ${!L.blockedByMe&&r`<div class="pp-actions">${a.canFollow!==!1&&z}${ee}</div>`}
      </div>
      ${!L.blockedByMe&&!a.private&&a.bio&&r`<${sa} text=${a.bio} banner=${a.banner} className="pp-bio" />`}
      ${!L.blockedByMe&&a.garden&&r`<${aa} g=${a.garden} person=${a} />`}
      ${L.blockedByMe?r`<p class="muted center">You’ve blocked ${a.firstName}. Tap ••• to unblock.</p>`:a.private?r`<div class="card pad pp-private">🔒 <b>${a.firstName}’s profile is private.</b><br />Follow to send a request, or become buddies to see their streaks and story.</div>`:r`
        ${a.streaks?.quits?.length>0&&r`<${U} header="Streaks">
          ${a.streaks.quits.map(v=>{let d=v.startMs>M?null:Math.floor((M-v.startMs)/na);return r`<div class="row" key=${v.label}>
              <span class="row-ic tint-ic" style="--c:${v.color}">${v.emoji}</span>
              <span class="row-main"><span class="row-title">${d==null?"Quit day coming up":`${d} day${d===1?"":"s"} ${v.label} free`}</span>
                ${v.bestMs>0&&r`<span class="row-sub">Best run ${Math.floor(Math.max(v.bestMs,M-v.startMs)/na)} days</span>`}</span>
            </div>`})}
        <//>`}
        ${a.streaks?.badges?.length>0&&r`<section class="group"><${Zt} earned=${a.streaks.badges} name=${a.firstName} /></section>`}
        ${a.stories?.length>0&&r`<${U} header="Their story">
          ${a.stories.map(v=>r`<div class="story" key=${v.label}><b>${v.emoji} ${v.label}</b><p>${v.text}</p></div>`)}
        <//>`}
        ${L.buddy&&r`<${U} header="Send a cheer" footer=${a.status?.kind==="tough"?`${a.firstName}’s having a tough day. A cheer now really helps.`:""}>
          <div class="pad-y"><${He} who=${a} class="pp-cheers" /></div>
        <//>`}
        ${!a.bio&&!a.streaks&&!a.stories?.length&&r`<p class="muted center">${a.firstName} hasn’t shared anything yet.</p>`}`}
    </div>`}var Ia=["Inappropriate profile","Harassment or bullying","Spam or fake account","Encouraging use","Something else"];function Ga(e){V(t=>r`<${qa} p=${e} close=${t} />`)}function qa({p:e,close:t}){let[o,a]=F(""),[c,p]=F(""),[u,S]=F(!0),B=async()=>{I(12);try{await Pt(e.username,o,c.trim()),u&&await tt(e.username),P("Thanks. The person who runs Renuvia will look at it."),t()}catch(R){P(R.message)}};return r`
    <${Q} title=${`Report @${e.username}`} left=${r`<button class="link" onClick=${t}>Cancel</button>`} right=${r`<button class="link b" disabled=${!o} onClick=${B}>Send</button>`} />
    <div class="sheet-body">
      <${U} header="What’s wrong?">
        ${Ia.map(R=>r`<button class="row tap" key=${R} onClick=${()=>{I(6),a(R)}}>
          <span class="row-main"><span class="row-title">${R}</span></span>${o===R&&r`<span class="row-detail accent">✓</span>`}</button>`)}
      <//>
      <${U} header="Anything to add? (optional)">
        <div class="note-wrap"><textarea class="note" rows="2" maxlength="500" value=${c} onInput=${R=>p(R.target.value)}></textarea></div>
      <//>
      <${U}><div class="row"><span class="row-main"><span class="row-title">Also block them</span></span><${oe} on=${u} label="Also block" onChange=${S} /></div><//>
    </div>`}export{He as a,Ja as b,Va as c,Wa as d,Ye as e,en as f,Zt as g,kn as h,X as i,$t as j,Nn as k,_a as l,_n as m,pt as n,Ve as o,de as p,Be as q,hn as r,vn as s,wa as t,gn as u,Je as v};
