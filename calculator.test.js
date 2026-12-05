import assert from 'node:assert/strict';
import {calculateCash} from './cashMath.js';
import {calculateSellerFinance} from './creativeMath.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<0.01, a+' != '+b);
const base={price:200000,down:20000,rate:0,years:30,balloonYears:5};
let x=calculateSellerFinance(base);near(x.payment,500);near(x.balloon,150000);near(x.interest,0);
x=calculateSellerFinance({...base,rate:4});near(x.payment,859.35);let balance=180000;for(let j=0;j<60;j++)balance=balance*(1+4/1200)-x.payment;near(x.balloon,balance);
x=calculateSellerFinance({...base,rate:4,interestOnly:true});near(x.payment,600);near(x.balloon,180000);near(x.interest,36000);
x=calculateSellerFinance({...base,balloonYears:30});near(x.balloon,0);
assert.equal(calculateSellerFinance({...base,down:200000}),null);assert.equal(calculateSellerFinance({...base,balloonYears:31}),null);
x=calculateSellerFinance({...base,price:250000-150000,down:20000});near(x.loan,80000);near(x.payment,80000/360);
assert.deepEqual(calculateCash({arv:230000,asking:180000,sqft:1600,rehabRate:15,costs:15000,profit:35000,fee:10000}),{rehab:24000,buyerMax:156000,sellerMax:146000,askingGap:34000});
for(const years of [48.1,48.2,48.3,48.7,48.27,30.5]){const x=calculateSellerFinance({price:325000,down:32500,rate:0,years,balloonYears:8});near(x.payment,292500/(years*12));near(x.balloon,292500-x.payment*96);}
x=calculateSellerFinance({price:325000,down:32500,rate:0,years:292500/505/12,balloonYears:8});near(x.payment,505);near(x.balloon,244020);
x=calculateSellerFinance({...base,years:2.3,balloonYears:2.3});near(x.balloon,0);
console.log('Financial calculation regression tests passed');
