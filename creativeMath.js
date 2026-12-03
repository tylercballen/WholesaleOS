export function calculateSellerFinance({price,down,rate,years,balloonYears,interestOnly=false}){
 const inputs=[price,down,rate,years,balloonYears];if(inputs.some(v=>v===''||v==null||!Number.isFinite(Number(v))||Number(v)<0))return null;
 const [p,d,a,y,t]=inputs.map(Number),n=y*12,k=t*12,L=p-d,i=a/1200;
 if(p<=0||L<=0||!Number.isInteger(n)||!Number.isInteger(k)||n<1||k<1||k>n)return null;
 const payment=interestOnly?L*i:i===0?L/n:L*i/(-Math.expm1(-n*Math.log1p(i)));
 const balance=interestOnly?L:k===n?0:i===0?L*(1-k/n):payment*(-Math.expm1(-(n-k)*Math.log1p(i)))/i;
 const interest=payment*k-(L-balance);
 return [payment,balance,interest].every(Number.isFinite)?{loan:L,payment,balloon:Math.max(0,balance),interest:Math.max(0,interest),total:d+payment*k+balance,months:k}:null;
}
