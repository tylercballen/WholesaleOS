import React,{useState} from 'react';
const blank=()=>({address:'',price:'',sqft:''});
const positive=v=>v!==''&&Number.isFinite(Number(v))&&Number(v)>0;
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2});
export default function ComparableSales({sqft,onApply,onCompsChange}){
 const [comps,setComps]=useState(()=>[blank(),blank(),blank()]);
 React.useEffect(()=>{onCompsChange(comps)},[comps,onCompsChange]);
 const valid=comps.filter(c=>positive(c.price)&&positive(c.sqft));
 const avg=valid.length?valid.reduce((s,c)=>s+Number(c.price)/Number(c.sqft),0)/valid.length:null;
 const arv=avg!==null&&positive(sqft)?Math.round(avg*Number(sqft)):null;
 const change=(i,key,value)=>setComps(old=>old.map((c,j)=>i===j?{...c,[key]:value}:c));
 return <details style={{margin:'20px 0'}}><summary>Comparable Sales Analysis</summary><p>Enter verified sold properties with similar features and intended renovated condition. Prefer sales within 9 months; extend to 12 only if necessary.</p><p>Subject Property SQFT: {sqft||'Enter SQFT above'}</p>
 {comps.map((c,i)=><div key={i} style={{marginBottom:16}}><h4>Comp {i+1}</h4><div className="fields"><label>Address<input value={c.address} onChange={e=>change(i,'address',e.target.value)}/></label><label>Sold Price ($)<input type="number" min="0" value={c.price} onChange={e=>change(i,'price',e.target.value)}/></label><label>SQFT<input type="number" min="0" value={c.sqft} onChange={e=>change(i,'sqft',e.target.value)}/></label></div><p>PPSF: {positive(c.price)&&positive(c.sqft)?money(Number(c.price)/Number(c.sqft)):'—'}</p><button type="button" className="light" onClick={()=>setComps(old=>old.filter((_,j)=>i!==j))}>Remove comp</button></div>)}
 <button type="button" className="light" onClick={()=>setComps(old=>[...old,blank()])}>Add Comparable</button><p>Average PPSF: {avg===null?'—':money(avg)}</p><p>Estimated ARV: <b>{arv===null?'—':money(arv)}</b></p><p>{valid.length} complete comps. Incomplete or invalid rows are excluded. {valid.length<3?'Fewer than three comps; estimate may be unreliable.':''}</p><button type="button" disabled={arv===null||!Number.isFinite(arv)} onClick={()=>onApply(String(arv))}>Use Estimated ARV</button><p><small>Simple unadjusted average PPSF, not an appraisal. Verify comparability and adjust ARV as needed.</small></p><a href="https://www.zillow.com/" target="_blank" rel="noreferrer">Research on Zillow</a> · <a href="https://www.redfin.com/" target="_blank" rel="noreferrer">Research on Redfin</a></details>
}
