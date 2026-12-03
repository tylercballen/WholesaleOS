import React,{useState} from 'react';
import {calculateCash} from './cashMath.js';
const initial={arv:'',asking:'',sqft:'',rehabRate:'25',costs:'',profit:'',fee:''};
const fields=[['arv','After repair value ($)'],['asking','Asking price ($)'],['sqft','Square footage'],['rehabRate','Rehab cost per sqft ($)'],['costs','Holding & transaction costs ($)'],['profit','Required profit margin ($)'],['fee','Assignment fee ($)']];
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2});
export default function DealCalculator(){
 const [values,setValues]=useState(initial);
 const result=calculateCash(values);
 return <section><div className="modalhead"><div><small>QUICK ANALYSIS</small><h2>Cash / Fix &amp; Flip</h2></div><button className="light" onClick={()=>setValues({...initial})}>Reset</button></div>
 <div className="fields">{fields.map(([key,label])=><label key={key}>{label}<input type="number" min="0" step="any" value={values[key]} onChange={e=>setValues(v=>({...v,[key]:e.target.value}))}/></label>)}</div>
 <p>Rehab presets · adjustable estimates</p><div className="checks">{[['Cosmetic',15],['Light',25],['Moderate',40],['Heavy',65],['Full gut',100]].map(([name,rate])=><button key={name} className={Number(values.rehabRate)===rate?'':'light'} aria-pressed={Number(values.rehabRate)===rate} onClick={()=>setValues(v=>({...v,rehabRate:String(rate)}))}>{name} · ${rate}/sqft</button>)}</div>
 {result?<div style={{marginTop:20}}><p>Estimated rehab <b>{money(result.rehab)}</b></p><p>Maximum buyer offer <b>{money(result.buyerMax)}</b></p><div style={{background:'#315740',color:'white',padding:20,borderRadius:10}}><div>Maximum seller offer</div><h2 style={{color:'white'}}>{money(result.sellerMax)}</h2><div>{money(Math.abs(result.askingGap))} {result.askingGap>=0?'below':'above'} asking price</div></div>{result.sellerMax<=0&&<p role="alert">These assumptions do not support a positive seller offer.</p>}</div>:<p>Enter all amounts (zero where applicable) to calculate an offer.</p>}
 <small>Preliminary estimates only. Verify market value, repair scope and all transaction costs independently.</small></section>
}
