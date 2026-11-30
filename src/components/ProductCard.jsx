import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Check, Columns3 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { CartContext } from '../context/CartContext'
import { addToCompare, openCompare, removeFromCompare } from '../redux/slices/compareSlice'

export default function ProductCard({product}) {
  const {addToCart,toggleWishlist,isWishlisted} = useContext(CartContext)
  const dispatch = useDispatch()
  const compareItems = useSelector(state => state.compare.items)
  const [added,setAdded] = useState(false)
  const saved = isWishlisted(product.id)
  const selected = compareItems.some(item => item.id === product.id)
  const add = () => { addToCart(product); setAdded(true); setTimeout(()=>setAdded(false),1100) }
  const toggleCompare = () => {
    if (selected) dispatch(removeFromCompare(product.id))
    else dispatch(addToCompare(product))
    dispatch(openCompare())
  }
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} loading="lazy" onError={e=>{e.currentTarget.src='https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80'}}/></Link>
      {product.badge && <span className="product-badge">{product.badge}</span>}
      {product.originalPrice>product.price && <span className="discount-badge">{Math.round((1-product.price/product.originalPrice)*100)}% OFF</span>}
      <button className={`heart-btn ${saved?'saved':''}`} onClick={()=>toggleWishlist(product)} aria-label="Toggle wishlist"><Heart fill={saved?'currentColor':'none'}/></button>
    </div>
    <div className="product-info">
      <span className="eyebrow">{product.category}</span>
      <Link to={`/product/${product.id}`} className="product-title">{product.name}</Link>
      <div className="rating">★ <span>{product.rating.toFixed(1)}</span></div>
      <div className="price-row"><strong>₹{product.price.toLocaleString('en-IN')}</strong>{product.originalPrice>product.price&&<del>₹{product.originalPrice.toLocaleString('en-IN')}</del>}</div>
      <button className={`add-btn ${added?'added':''}`} onClick={add}>{added?<><Check size={16}/> Added to bag</>:<><ShoppingBag size={16}/> Add to Bag</>}</button>
      <button className={`compare-btn ${selected?'selected':''}`} onClick={toggleCompare} aria-label="Compare product"><Columns3 size={15}/> {selected?'Added to compare':'Compare'}</button>
    </div>
  </article>
}
