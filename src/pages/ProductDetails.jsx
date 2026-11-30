import { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, ShoppingBag, ArrowLeft } from 'lucide-react'
import { products } from '../data/products'
import { CartContext } from '../context/CartContext'
export default function ProductDetails(){
 const {id}=useParams(), product=products.find(p=>p.id===Number(id))
 const {addToCart,toggleWishlist,isWishlisted}=useContext(CartContext)
 if(!product)return <main className="container page-shell empty-state"><h2>We couldn't find that product.</h2><Link to="/shop" className="btn btn-dark">Back to shop</Link></main>
 return <main className="container page-shell"><Link to="/shop" className="back-link"><ArrowLeft size={16}/> Back to shop</Link><div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.name} onError={e=>e.currentTarget.src='https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80'}/></div><div className="detail-copy"><span className="eyebrow">{product.category} / PRODUCT {product.id}</span><h1>{product.name}</h1><div className="rating">★ <span>{product.rating.toFixed(1)} · Customer favourite</span></div><div className="detail-price">₹{product.price.toLocaleString('en-IN')} {product.originalPrice>product.price&&<del>₹{product.originalPrice.toLocaleString('en-IN')}</del>}</div><p>{product.description}</p><div className="detail-actions"><button className="btn btn-dark" onClick={()=>addToCart(product)}><ShoppingBag size={17}/> Add to Bag</button><button className={`btn btn-outline ${isWishlisted(product.id)?'saved':''}`} onClick={()=>toggleWishlist(product)}><Heart size={17}/> {isWishlisted(product.id)?'Saved':'Add to wishlist'}</button></div><div className="detail-perks"><span>✓ Thoughtful quality</span><span>✓ Secure demo checkout</span><span>✓ Easy returns policy</span></div></div></div></main>
}
