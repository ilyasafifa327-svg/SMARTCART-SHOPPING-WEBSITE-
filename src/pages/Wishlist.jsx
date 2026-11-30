import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
export default function Wishlist(){const {wishlist}=useContext(CartContext);return <main className="container page-shell"><div className="page-intro compact"><span className="eyebrow">SAVED FOR LATER</span><h1>Your <em>wishlist.</em></h1><p>A little collection of things you've had your eye on.</p></div>{wishlist.length?<div className="product-grid shop-grid">{wishlist.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty-state"><span>♡</span><h2>Keep the good finds close.</h2><p>Tap the heart on anything you love and it will appear here.</p><Link to="/shop" className="btn btn-dark">Discover products</Link></div>}</main>}
