import { useContext, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Search, Heart, ShoppingBag, Menu, X, Columns3 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { CartContext } from '../context/CartContext'
import { openCompare } from '../redux/slices/compareSlice'

export default function Navbar() {
  const {cartCount,wishlist} = useContext(CartContext)
  const dispatch = useDispatch()
  const compareCount = useSelector(state => state.compare.items.length)
  const [open,setOpen] = useState(false)
  const location = useLocation()
  const links = [['Home','/'],['Shop','/shop'],['Categories','/shop?view=categories'],['About','/#about']]
  const active = path => path === '/shop' ? location.pathname === '/shop' : location.pathname === path
  return <>
    <div className="announcement">A little something extra — complimentary delivery on orders over ₹2,999 <span>✦</span></div>
    <header className="navbar">
      <button className="mobile-toggle icon-btn" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
      <Link to="/" className="brand" aria-label="SMARTCART home">
        <span className="brand-mark" aria-hidden="true">✦</span>
        <span className="brand-wordmark">SMART<span>CART</span></span>
        <small>DISCOVER MORE. SHOP BETTER.</small>
      </Link>
      <nav className={open?'nav-links open':'nav-links'}>
        {links.map(([label,path])=><NavLink key={label} to={path} onClick={()=>setOpen(false)} className={({isActive})=>isActive || (label==='Categories' && location.search.includes('categories'))?'active':''}>{label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <button className="icon-btn badge-wrap" onClick={() => dispatch(openCompare())} aria-label="Compare products"><Columns3/><b>{compareCount}</b></button>
        <Link to="/shop" className="icon-btn" aria-label="Search"><Search/></Link>
        <Link to="/wishlist" className="icon-btn badge-wrap" aria-label="Wishlist"><Heart/><b>{wishlist.length}</b></Link>
        <Link to="/cart" className="icon-btn badge-wrap" aria-label="Shopping bag"><ShoppingBag/><b>{cartCount}</b></Link>
      </div>
    </header>
  </>
}
