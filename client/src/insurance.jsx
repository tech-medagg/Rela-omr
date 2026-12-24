import React,{useState} from 'react';
import {Link} from 'react-router-dom';
const names=['Universal Sompo','Aditya Birla Health','Bajaj Allianz','Bharti AXA','Future Generali','HDFC ERGO Health','Heritage Health','IFFCO Tokio','Niva Bupa','Reliance Health Insurance','Religare Health Insurance','SBI General','Star Health','Tata AIG','Chola MS'];
const tpas=['FHPL','Good Health TPA','Health Insurance TPA of India','MDIndia','Medi Assist','MedSave','Paramount Health','Raksha TPA','UnitedHealthcare Parekh','Vidal Health','Vipuul MedCorp'];
export default function Insurance(){
 const [tab,setTab]=useState('insurers');
 return <><div className="refcrumb"><div className="wrap"><Link to="/">Home</Link> / Insurance</div></div><section className="refintro"><div className="wrap"><div className="eyebrow">PATIENT SERVICES</div><h1>Insurance & Cashless Care</h1><p>Explore insurance partners and contact our care desk to confirm coverage and cashless eligibility.</p></div></section>
 <section className="refcontent insurance-page"><div className="wrap"><div className="insurance-tabs" role="tablist">{[['insurers','Insurance Companies'],['tpa','TPA Companies']].map(([id,label])=><button role="tab" aria-selected={tab===id} className={tab===id?'active':''} key={id} onClick={()=>setTab(id)}>{label}</button>)}</div>
 <div className="insurance-grid" key={tab}>{(tab==='insurers'?names:tpas).map((name,i)=><article key={name}><Link className="insurance-logo-link" to={'/contact?subject='+encodeURIComponent(name+' coverage')} aria-label={'Enquire about '+name}><div className="insurance-logo"><img src={'/images/'+(tab==='insurers'?'insurance':'tpa')+'-'+i+'.png'} alt={name}/></div></Link></article>)}</div>
 <div className="refcall"><div><h2>Need help with your claim?</h2><p>Confirm policy coverage with the care desk before admission.</p></div><Link className="btn" to="/contact">Make an Enquiry</Link></div></div></section></>
}
