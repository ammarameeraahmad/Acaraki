'use client'
import {useState} from 'react'
import {parts,sections,rubric,costs} from './data'
import Model from './model'
const money=n=>'Rp'+Math.round(n).toLocaleString('id-ID')
function Row({name,value}){return <div className="row"><span>{name}</span><strong>{value}</strong></div>}
function Budget(){
 const [inputs,set]=useState([18000,20,2000,2000,6000000,9500])
 const [price,cut,n,sold,fixed,hpp]=inputs
 const revenue=price*(1-cut/100)*sold, cost=n*hpp+fixed, margin=price*(1-cut/100)-hpp
 const subtotal=costs.reduce((a,[,q,p])=>a+q*p,0)
 return <>
 <h3>RAB prototipe · estimasi tanpa penawaran</h3>
 {costs.map(([name,q,p])=><Row key={name} name={name+' · '+q+' × '+money(p)} value={money(q*p)}/>)}
 <Row name="Cadangan 10%" value={money(subtotal*.1)}/><Row name="Total proyek kampus" value={money(subtotal*1.1)}/>
 <p>Asumsi kulkas, alat titrasi dan ruang lab dipinjam. Sampel stabilitas memakai produksi lanjutan, anggaran di atas hanya mencakup wadah dan skrining terbatas. Uji lengkap, produksi tambahan dan registrasi perlu penawaran tersendiri.</p>
 <h3>Simulasi maklon · per bulan</h3>
 <p>HPP dasar per botol terdiri dari jamu Rp2.500, kombucha Rp2.000, kemasan Rp2.200, jasa proses Rp1.200, logistik dingin Rp1.000 dan QC Rp600. Biaya tetap meliputi koordinasi Rp3 juta, promosi Rp2 juta dan penyimpanan Rp1 juta.</p>
 <div className="fields">{['Harga rak (Rp)','Potongan kanal (%)','Unit diproduksi','Unit terjual','Biaya tetap (Rp)','HPP per unit (Rp)'].map((l,i)=><label key={i}>{l}<input type="number" min="0" value={inputs[i]} onChange={e=>set(inputs.map((v,j)=>j===i?Math.max(0,Math.min(i===1?100:1e10,+e.target.value)):v))}/></label>)}</div>
 {sold>n?<p>Unit terjual melebihi produksi.</p>:<>
 <Row name="Omzet setelah potongan" value={money(revenue)}/><Row name="Modal operasi satu bulan" value={money(cost)}/><Row name="Hasil operasi sebelum pajak" value={money(revenue-cost)}/>
 <Row name="Impas jika seluruh produksi laku" value={margin>0?Math.ceil(fixed/margin)+' botol':'Tidak tercapai'}/>
 <Row name="Harus laku untuk menutup produksi ini" value={price*(100-cut)>0?Math.ceil(cost/(price*(1-cut/100)))+' botol':'Tidak tercapai'}/>
 </>}
 <p>Seluruh stok tersisa dianggap rugi. Pada kondisi dasar, 1.600 dari 2.000 botol terjual berarti rugi Rp1.960.000. Asumsi investasi praoperasi terpisah Rp10 juta (desain Rp2 juta, validasi Rp6 juta, administrasi Rp2 juta), sehingga dana awal skenario dasar Rp35 juta. Belum termasuk pajak, bunga dan piutang kanal.</p></>
}
function Machine(){
 const [part,pick]=useState(3),[open,toggle]=useState(false),[mass,change]=useState(700),[step,next]=useState(0)
 const target=step?1000:700,d=target-mass
 return <><div className="machine"><div><Model part={part} open={open}/><div className="tools"><button onClick={()=>toggle(!open)}>{open?'Rakit kembali':'Urai komponen'}</button> Seret untuk memutar · cubit untuk zoom</div></div>
 <aside>{parts.map(([name,size,desc],i)=><div key={i}><button aria-pressed={part===i} onClick={()=>pick(i)}>0{i+1}　{name}</button>{part===i&&<article><b>{size}</b><p>{desc}</p></article>}</div>)}</aside></div>
 <p>Dimensi nominal dalam mm. Visualisasi skala konsep, tanpa detail lubang, kabel dan pengikat. Konfirmasi komponen aktual sebelum fabrikasi.</p>
 <h3>Simulasi penakaran B</h3>
 <label>Massa bersih kumulatif (g)<input type="number" value={mass} onChange={e=>change(+e.target.value)}/></label>
 <Row name={step===2?'Selesai':step?'Teh hingga 1.000 g':'Basis hingga 700 g'} value={step===2?'Tahan untuk QC':d>2?'Tambah '+d+' g':d< -2?'Berlebih · tahan':'Dalam toleransi'}/>
 <button disabled={Math.abs(d)>2||step===2} onClick={()=>next(step+1)}>Konfirmasi</button> <button onClick={()=>{next(0);change(0)}}>Ulang</button>
 <h3>Daftar dimensi</h3>{parts.map(([n,s])=><Row key={n} name={n} value={s}/>)}</>
}
export default function Home(){
 const [tab,go]=useState(0)
 const names=['Produk & bukti','Formulasi & mutu','Alat 3D','Rekayasa','Matriks','Tim & peluncuran','RAB','Sumber & naskah']
 const section=sections.find(([name])=>name===names[tab])
 return <main><header><b>ACARAKI　/　STUDI PRODUK</b><span>HERBEYOND　2027</span></header>
 <div className="hero"><div><small>01　—　JAMU NEW WAVE</small><h1>Jaman Batu<br/><em>Brew</em></h1><p>Jamu keemasan bertemu kombucha teh.<br/>Rancangan minuman dingin siap minum · 250 mL</p></div>
 <div className="art" aria-label="Konsep botol amber berlabel krem dengan ilustrasi jeruk"><div className="fruit"/><div className="bottle"><div className="label">Jaman<br/>Batu<br/><i>Brew</i><div className="sun"/>250 mL</div></div></div></div>
 <nav>{names.map((n,i)=><button key={i} aria-pressed={tab===i} onClick={()=>go(i)}>{n}</button>)}</nav>
 <section><small>MODUL　0{tab+1}　/　08</small><h2>{names[tab]}</h2>
 {section?.[1].map(([name,desc,url])=><div className="entry" key={name}><h3>{name}</h3><div><p>{desc}</p>{url&&<a href={url}>{url}</a>}</div></div>)}
 {tab===2&&<Machine/>}{tab===6&&<Budget/>}
 {tab===4&&rubric.map(([name,weight,items],i)=><div key={i}><h3>{name} · {weight}%</h3>{items.map((line,j)=>{let [title,answer]=line.split('|');return <div className="entry" key={j}><b>{i+1}.{j+1}　{title}</b><p>{answer}</p></div>})}</div>)}
 </section><footer>HERBEYOND 2027　 /　 Konsep mahasiswa · Belum divalidasi untuk edar</footer></main>
}
