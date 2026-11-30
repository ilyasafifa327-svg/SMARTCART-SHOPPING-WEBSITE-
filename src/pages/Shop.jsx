import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import Loading from '../components/Loading'
import { useProducts } from '../hooks/useProducts'
import { SlidersHorizontal } from 'lucide-react'

export default function Shop(){
 const {products,loading,error,apiStatus}=useProducts()
 const location=useLocation(), navigate=useNavigate()
 const params=new URLSearchParams(location.search)
 const [query,setQuery]=useState(params.get('q')||'')
 const category=params.get('category')||'All'
 const sort=params.get('sort')||'featured'
 useEffect(()=>{setQuery(params.get('q')||'')},[location.search])
 const update=(key,value)=>{const next=new URLSearchParams(location.search);value&&value!=='All'&&value!=='featured'?next.set(key,value):next.delete(key);navigate({pathname:'/shop',search:next.toString()?`?${next}`:''},{replace:true})}
 const filtered=useMemo(()=>{
  let list=products.filter(p=>(category==='All'||p.category===category)&&(!query||`${p.name} ${p.category} ${p.keywords}`.toLowerCase().includes(query.toLowerCase())))
  if(sort==='price-low')list=[...list].sort((a,b)=>a.price-b.price)
  if(sort==='price-high')list=[...list].sort((a,b)=>b.price-a.price)
  if(sort==='popular')list=[...list].sort((a,b)=>b.rating-a.rating)
  if(sort==='new')list=[...list].sort((a,b)=>Number(b.isNew)-Number(a.isNew))
  return list
 },[products,category,query,sort])
 return <main className="page-shell container"><div className="page-intro"><span className="eyebrow">THE SMARTCART COLLECTION</span><h1>Find your next <em>favourite.</em></h1><p>Thoughtful everyday finds across seven considered collections.</p></div>
  <div className="shop-toolbar"><SearchBar value={query} onChange={v=>{setQuery(v);update('q',v)}}/><label className="select-label"><SlidersHorizontal size={16}/><select value={sort} onChange={e=>update('sort',e.target.value)}><option value="featured">Sort: Featured</option><option value="popular">Most popular</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="new">New arrivals</option></select></label></div>
  <div className="filter-row">{['All','Electronics','Fashion','Accessories','Cooking','Kitchen','Home & Living','Beauty'].map(c=><button key={c} className={`filter-chip ${category===c?'selected':''}`} onClick={()=>update('category',c)}>{c}</button>)}</div>
  <div className="results-line"><span>{filtered.length} thoughtfully selected products</span><span>{apiStatus}</span></div>
  {loading&&<Loading/>}{error&&<p className="api-note">{error}</p>}
  {!loading&&filtered.length>0?<div className="product-grid shop-grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div>:!loading&&<div className="empty-state"><span>⌕</span><h2>No finds just yet.</h2><p>Try another keyword or choose a different collection.</p><button className="btn btn-dark" onClick={()=>navigate('/shop')}>Clear filters</button></div>}
 </main>
}
