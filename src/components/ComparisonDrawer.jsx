import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Columns3, Trash2, X } from 'lucide-react'
import { clearCompare, closeCompare, removeFromCompare } from '../redux/slices/compareSlice'

export default function ComparisonDrawer() {
  const dispatch = useDispatch()
  const { items, isOpen, message } = useSelector(state => state.compare)

  useEffect(() => {
    localStorage.setItem('smartcart:compare', JSON.stringify(items))
  }, [items])

  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = event => { if (event.key === 'Escape') dispatch(closeCompare()) }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isOpen, dispatch])

  return <>
    {isOpen && <button className="compare-backdrop" aria-label="Close comparison" onClick={() => dispatch(closeCompare())}/>} 
    <aside className={`compare-drawer ${isOpen ? 'open' : ''}`} aria-label="Product comparison" aria-hidden={!isOpen}>
      <div className="compare-header">
        <div><span className="eyebrow">SIDE BY SIDE</span><h2>Compare products <span>{items.length}/3</span></h2></div>
        <button className="icon-btn" onClick={() => dispatch(closeCompare())} aria-label="Close comparison"><X/></button>
      </div>
      {message && <div className="compare-message" role="status">{message}</div>}
      {items.length === 0 ? <div className="compare-empty"><Columns3/><h3>No products selected</h3><p>Choose the Compare option on up to three product cards.</p></div> : <>
        <div className="compare-actions"><button className="text-link" onClick={() => dispatch(clearCompare())}><Trash2 size={14}/> Clear all</button></div>
        <div className="compare-grid" style={{ '--compare-count': items.length }}>
          {items.map(product => <article className="compare-item" key={product.id}>
            <button className="compare-remove" onClick={() => dispatch(removeFromCompare(product.id))} aria-label={`Remove ${product.name}`}><X size={15}/></button>
            <img src={product.image} alt={product.name} onError={e => { e.currentTarget.src='https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80' }}/>
            <span className="eyebrow">{product.category}</span>
            <h3>{product.name}</h3>
            <dl>
              <div><dt>Price</dt><dd>₹{product.price.toLocaleString('en-IN')}</dd></div>
              {product.originalPrice > product.price && <div><dt>Original</dt><dd><del>₹{product.originalPrice.toLocaleString('en-IN')}</del></dd></div>}
              {product.rating != null && <div><dt>Rating</dt><dd>★ {product.rating.toFixed(1)}</dd></div>}
              <div><dt>Description</dt><dd>{product.description}</dd></div>
              {product.badge && <div><dt>Highlight</dt><dd>{product.badge}</dd></div>}
            </dl>
          </article>)}
        </div>
      </>}
    </aside>
  </>
}
