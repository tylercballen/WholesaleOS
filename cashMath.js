// All amounts are dollars. Costs exclude the assignment fee and target profit.
export function calculateCash({arv,asking,sqft,rehabRate,costs,profit,fee}){
 const inputs=[arv,asking,sqft,rehabRate,costs,profit,fee];
 if(inputs.some(v=>v===''||v==null||!Number.isFinite(Number(v))||Number(v)<0))return null;
 const [a,ask,s,r,c,p,f]=inputs.map(Number);
 const rehab=s*r, buyerMax=a-rehab-c-p, sellerMax=buyerMax-f;
 return {rehab,buyerMax,sellerMax,askingGap:ask-sellerMax};
}
