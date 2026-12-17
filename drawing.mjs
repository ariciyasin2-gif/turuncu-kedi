export const D='#17202B',B='#2C3A4B',C='#F3E8D2',O='#F28C28',H='#F7C47C',R='#D9573F',G='#4F9E7C',M='#A6CCB9',P='#FFF6E4',S='#42606A',L='#101822'
export const loop=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
export const rect=(x,y,w,h,c,r=0,k='none',b=6)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+k+'" stroke-width="'+b+'"/>'
export const line=(d,c=D,b=6,f='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+b+'" fill="'+f+'"/>'
export const wrap=(s,x=0,y=0,z=1,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+z+')">'+s+'</g>'
export const txt=(x,y,s,n=42,c=D,w=1000)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="Arial, sans-serif" font-weight="bold" font-size="'+Math.min(n,w/(String(s).length*.665))+'" text-anchor="middle">'+escapeText(s)+'</text>'
export const grid=(c=B)=>rect(0,0,1280,720,c)+loop(22,i=>line('M'+i*62+' 0v720','#FFFFFF0D',2))+loop(13,i=>line('M0 '+i*62+'h1280','#FFFFFF0D',2))
export const mat=(x,y,w,h)=>rect(x+9,y+16,w,h,'#10182266',24)+rect(x,y,w,h,C,24,D)

function escapeText(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}
