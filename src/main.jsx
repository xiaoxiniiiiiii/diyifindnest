import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, ChevronDown, CircleUserRound, Heart, Menu, Search, ShoppingBag, SlidersHorizontal, X } from 'lucide-react'
import './styles.css'
import './hero.css'
import './product-sheets.css'
import './category-layout.css'

const imageRoot = '/images/'
const categories = [
  { id: 'bedroom', label: 'Bedroom + Tables', note: 'Restful pieces and useful surfaces.', image: 'bedroom-mix-sheet.png' },
  { id: 'tables', label: 'Tables & Desks', note: 'Useful forms for daily rituals.', image: 'table.png' },
  { id: 'lighting', label: 'Lighting', note: 'A considered glow for every room.', image: 'lamp.png' },
  { id: 'living', label: 'Living', note: 'Quiet objects with a point of view.', image: 'room.png' },
  { id: 'new', label: 'New Arrivals', note: 'Fresh pieces for the next room edit.', image: 'new-arrivals-sheet.png' },
]
const seed = {
  bedroom: ['Linen Cloud Bed','Oak Platform Bed','Lowland Travertine Coffee Table','Round Oak Side Table','Walnut Console Table','Walnut Four Poster Bed','Oak Nightstand','Nested Wood Tables','Low Storage Bed','Stone Pedestal Side Table'],
  tables: ['Lowland Travertine Table','Moss Side Table','Offset Console','Pebble Dining Table','Rill Bedside Table','Foundry Plinth','Melt Nesting Table','Shore Writing Desk','Drift Media Stand','Serein Coffee Table'],
  lighting: ['Dusk Arc Floor Lamp','Halo Paper Pendant','Cove Table Lamp','Mori Wall Sconce','Lumen Cluster Chandelier','Silt Ceramic Lamp','North Reading Light','Fold Pendant','Orchard Lantern','Quiet Glow Floor Lamp'],
  living: ['Sunday Linen Sofa','Warmth Wool Rug','Noon Oak Cabinet','Clayware Vase Set','Open Shelf System','Soft Edge Mirror','Field Throw Blanket','Nesting Planter','Eave Wall Art','Hearth Sideboard'],
  new: ['Boucle Accent Chair','Travertine Nesting Tables','Sculptural Ceramic Lamp','Oak Dining Table','Linen Lounge Sofa','Walnut Writing Desk','Brass Wall Sconce','Oak Storage Cabinet','Woven Entry Bench','Marble Side Table'],
}
const productSheets = { bedroom: 'bedroom-mix-sheet.png', tables: 'tables-sheet.png', lighting: 'lighting-sheet.png', living: 'living-sheet.png', new: 'new-arrivals-sheet.png' }
const prices = [420, 560, 680, 740, 380, 515, 790, 345, 625, 470]
const products = Object.entries(seed).flatMap(([category, names]) => names.map((name, i) => ({
  id: `${category}-${i + 1}`, name, category, price: prices[i],
  image: `${imageRoot}${productSheets[category]}`,
  crop: `${(i % 5) * 25}% ${i < 5 ? 0 : 100}%`,
  material: ['Natural oak', 'Linen blend', 'Travertine', 'Hand-finished'][i % 4],
  tag: i === 0 ? 'New season' : i === 3 ? 'Editor pick' : ''
})))

function App() {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('bedroom')
  const [searchOpen, setSearchOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [, refresh] = useState(0)
  useEffect(() => { const onHash = () => refresh(v => v + 1); window.addEventListener('hashchange', onHash); return () => window.removeEventListener('hashchange', onHash) }, [])

  const addToCart = (product, buyNow = false) => {
    setCart(current => current.some(item => item.id === product.id) ? current.map(item => item.id === product.id ? {...item, qty: item.qty + 1} : item) : [...current, {...product, qty: 1}])
    if (buyNow) window.location.hash = 'checkout'
    else { setCartOpen(true); setNotice('Added to bag'); setTimeout(() => setNotice(''), 1800) }
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const featured = products.filter(item => item.category === activeCategory).slice(0, 5)
  const checkout = () => { window.location.hash = 'checkout'; setCartOpen(false) }
  const page = window.location.hash
  if (page === '#admin') return <Admin onBack={() => { window.location.hash = ''; setAdmin(false) }} />
  if (page === '#checkout') return <Checkout cart={cart} total={total} onBack={() => { window.location.hash = ''; }} />
  return <>
    <div className="announcement">Complimentary delivery over $600 · Hong Kong SAR & worldwide dispatch <ArrowRight size={14} /></div>
    <header className="site-header">
      <button className="icon-button mobile-menu"><Menu size={20} /></button>
      <a className="wordmark" href="#">DIYI <span>FIND NEST</span></a>
      <nav className="main-nav"><a href="#collection">Collection</a><a href="#journal">Journal</a><a href="#about">About</a><a href="#help">Help</a></nav>
      <div className="header-actions">
        <button className="icon-button" onClick={() => setSearchOpen(true)}><Search size={19} /></button>
        <button className="icon-button" onClick={() => { window.location.hash = 'admin' }}><CircleUserRound size={19} /></button>
        <button className="bag-button" onClick={() => setCartOpen(true)}><ShoppingBag size={18} /><span>{cart.reduce((s, i) => s + i.qty, 0)}</span></button>
      </div>
    </header>
    {searchOpen && <div className="search-panel"><button onClick={() => setSearchOpen(false)}><X /></button><input autoFocus placeholder="Search a piece, a material, a feeling…" /></div>}
    <main>
      <section className="hero" id="collection">
        <div className="hero-image"><img src={`${imageRoot}hero.png`} alt="Warm modern dining room with an oak table" /><span>01 / 04</span></div>
        <div className="hero-copy"><p className="eyebrow">The new room edit / 2026</p><h1>Made for<br /><i>slow mornings.</i></h1><p className="hero-text">Pieces with a point of view, made to make everyday rituals feel a little more considered.</p><a className="hero-button" href="#editors">Shop the collection <ArrowRight size={16} /></a></div>
      </section>
      <section className="manifesto"><p className="eyebrow">The Diyi point of view</p><p className="manifesto-text">Less, but better considered.<br /><span>Objects that soften a room and stay for a while.</span></p></section>
      <section className="category-map"><div className="section-heading"><div><p className="eyebrow">Shop by feeling</p><h2>Find your quiet corner.</h2></div><a className="text-link" href="#all">View all pieces <ArrowRight size={16} /></a></div><div className="category-grid">{categories.map((cat, i) => <button key={cat.id} className={`category-tile ${activeCategory === cat.id ? 'selected' : ''}`} onClick={() => setActiveCategory(cat.id)}><img src={`${imageRoot}${cat.image}`} alt={cat.label} /><span className="tile-index">0{i + 1}</span><strong>{cat.label}</strong><small>{cat.note}</small></button>)}</div></section>
      <section className="product-section" id="editors"><div className="section-heading"><div><p className="eyebrow">The current edit</p><h2>{categories.find(c => c.id === activeCategory)?.label}</h2></div><div className="filters"><button><SlidersHorizontal size={15} /> Filter</button><button>Sort by <ChevronDown size={15} /></button></div></div><div className="product-grid">{featured.map(product => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}</div></section>
      <section className="journal" id="journal"><div><p className="eyebrow">From the journal</p><h2>Make space<br /><i>for the everyday.</i></h2><a className="text-link" href="#about">Read our approach <ArrowRight size={16} /></a></div><div className="journal-card"><div className="journal-number">02</div><p>Notes on designing a room that works a little harder for your life.</p><ArrowRight /></div></section>
      <PolicySection />
    </main>
    <Footer />
    {notice && <div className="toast">{notice}</div>}
    {cartOpen && <CartDrawer cart={cart} total={total} onClose={() => setCartOpen(false)} onCheckout={checkout} setCart={setCart} />}
  </>
}

function ProductCard({ product, onAdd }) { return <article className="product-card"><div className="product-photo" style={{ backgroundImage: `url(${product.image})`, backgroundPosition: product.crop }}><img src={product.image} alt={product.name} />{product.tag && <span className="product-tag">{product.tag}</span>}<button className="heart"><Heart size={17} /></button></div><div className="product-meta"><div><h3>{product.name}</h3><p>{product.material}</p></div><strong>${product.price}</strong></div><div className="product-actions"><button onClick={() => onAdd(product)}>Add to Cart</button><button onClick={() => onAdd(product, true)}>Buy Now · ${product.price}</button></div></article> }
function CartDrawer({ cart, total, onClose, onCheckout, setCart }) { return <div className="drawer-backdrop" onClick={onClose}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><div><p className="eyebrow">Your nest</p><h2>Shopping bag <span>({cart.reduce((s, i) => s + i.qty, 0)})</span></h2></div><button onClick={onClose}><X /></button></div>{cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={34} /><p>Your bag is waiting for something good.</p></div> : <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}><div className="cart-product-image" style={{ backgroundImage: `url(${item.image})`, backgroundPosition: item.crop }} /><div><h3>{item.name}</h3><p>${item.price} · Qty {item.qty}</p><button onClick={() => setCart(cart.filter(x => x.id !== item.id))}>Remove</button></div></div>)}</div><div className="drawer-foot"><div><span>Subtotal</span><strong>${total.toLocaleString()}</strong></div><button className="primary-button" onClick={onCheckout}>Go to checkout <ArrowRight size={16} /></button><small>Taxes and shipping calculated at checkout.</small></div></>}</aside></div> }
function Checkout({ cart, total, onBack }) { return <div className="checkout-page"><header className="checkout-head"><button className="wordmark" onClick={onBack}>DIYI <span>FIND NEST</span></button><span>Secure checkout · Demo payment flow</span></header><div className="checkout-layout"><section><button className="back-link" onClick={onBack}>← Continue shopping</button><p className="eyebrow">Checkout</p><h1>Almost home.</h1><div className="form-card"><h2>Contact & delivery</h2><div className="form-grid"><input placeholder="Email address" /><input placeholder="Full name" /><input placeholder="Address" /><input placeholder="City / Region" /><input placeholder="Postal code" /><input placeholder="Phone" /></div><h2>Payment method</h2><div className="payment-options"><button className="payment-option selected"><span className="paypal-mark">P</span> PayPal</button><button className="payment-option"><span className="visa-mark">VISA</span> Visa</button><button className="payment-option"><span className="card-mark">▣</span> Credit / debit card</button></div><button className="primary-button pay-button" onClick={() => alert('Demo payment redirect: connect your PayPal / card gateway here.')}>Pay ${total.toLocaleString()} <ArrowRight size={16} /></button><small className="demo-note">Demo payment redirect. Connect your live gateway here when ready.</small></div></section><aside className="order-summary"><p className="eyebrow">Order summary</p>{cart.length ? cart.map(item => <div className="summary-item" key={item.id}><div className="cart-product-image" style={{ backgroundImage: `url(${item.image})`, backgroundPosition: item.crop }} /><span>{item.name}<small>Qty {item.qty}</small></span><b>${item.price * item.qty}</b></div>) : <p>No items yet.</p>}<div className="summary-total"><span>Total</span><strong>${total.toLocaleString()} USD</strong></div></aside></div></div> }
function PolicySection() { const parts = ['Definitions & eligibility','Orders and product availability','Prices, currency and taxes','Payment authorization','Shipping and delivery','Returns and refunds','Cancellations','Product care and warranty','Intellectual property','User content','Privacy and data','DMCA notice','Limitation of liability','Indemnity','Force majeure','Governing law','Contact and updates']; return <section className="policy-section" id="policy"><div><p className="eyebrow">Help / Legal</p><h2>Clear terms for<br /><i>easy living.</i></h2><p className="policy-lead">We keep our policies readable, transparent, and connected to the company that operates this store.</p></div><div className="policy-list"><details open><summary>About us</summary><p>香港迪逸貿易有限公司 curates and sells home furnishings through Diyi Find Nest. Contact: diyitrade@outlook.com.</p></details><details><summary>Payment, returns & refunds</summary><p>Payments are processed through the selected PayPal, Visa, or credit/debit card gateway. Return and refund requests should be sent within 14 days of delivery; approved refunds are returned to the original payment method.</p></details><details><summary>Cancellation policy</summary><p>Orders may be cancelled before dispatch by contacting our support email. Once dispatched, the return process applies.</p></details><details><summary>Shipping policy & order tracking</summary><p>Dispatch timelines and tracking details are sent to the order email. Delivery timing varies by destination and product availability.</p></details><details><summary>Terms of Service · 17 parts</summary><ol>{parts.map(part => <li key={part}>{part}</li>)}</ol></details><details><summary>Privacy policy</summary><p>We use submitted contact and order information only to process orders, provide support, and maintain store operations. Requests can be sent to diyitrade@outlook.com.</p></details><details><summary>DMCA</summary><p>For copyright notices concerning store content, contact diyitrade@outlook.com with the work, location, and your authorization to act.</p></details></div></section> }
function Admin({ onBack }) { const [logged, setLogged] = useState(false); return <div className="admin-page"><header className="admin-head"><button className="wordmark" onClick={onBack}>DIYI <span>ADMIN</span></button><button onClick={onBack}>Return to store</button></header>{!logged ? <form className="login-card" onSubmit={e => { e.preventDefault(); setLogged(true) }}><p className="eyebrow">Store operations</p><h1>Welcome back.</h1><p>Demo administrator access for your storefront.</p><input placeholder="Account" defaultValue="admin@diyifindnest.com" /><input placeholder="Password" type="password" defaultValue="DiyiAdmin2026!" /><button className="primary-button">Sign in <ArrowRight size={16} /></button><small>Demo account: admin@diyifindnest.com<br />Demo password: DiyiAdmin2026!</small></form> : <div className="admin-dashboard"><p className="eyebrow">Overview / Today</p><h1>Good morning, admin.</h1><div className="stat-grid"><div><span>Gross sales</span><strong>$12,480</strong><small>+18.4% this month</small></div><div><span>Open orders</span><strong>24</strong><small>6 need attention</small></div><div><span>Products</span><strong>40</strong><small>4 collections</small></div></div><div className="admin-table"><div><b>Recent orders</b><span>View all →</span></div>{['#DF-1084 · Sunday Linen Sofa',' #DF-1083 · Lowland Travertine Table','#DF-1082 · Dusk Arc Floor Lamp'].map((x, i) => <p key={x}>{x}<span>{i === 0 ? 'Paid' : 'Processing'} · ${[680, 560, 420][i]}</span></p>)}</div></div>}</div> }
function Footer() { return <footer id="help"><div className="footer-top"><div><a className="wordmark footer-logo" href="#">DIYI <span>FIND NEST</span></a><p className="footer-intro">A considered home, one good piece at a time.</p></div><div><b>Shop</b><a href="#collection">New arrivals</a><a href="#collection">Bedroom</a><a href="#collection">Tables & Desks</a><a href="#collection">Lighting</a></div><div><b>Customer care</b><a href="#policy">Payment policy</a><a href="#policy">Returns & refunds</a><a href="#policy">Cancellation policy</a><a href="#policy">Shipping policy</a><a href="#policy">Order tracking</a></div><div id="about"><b>About & legal</b><a href="#policy">About us</a><a href="#policy">Terms of Service</a><a href="#policy">Privacy policy</a><a href="#policy">DMCA</a></div></div><div className="company-details"><div><strong>香港迪逸貿易有限公司</strong><span>81 Haiphong Building, Mui Tsun District, Hong Kong Special Administrative Region</span></div><div><span>diyitrade@outlook.com</span><span>Official phone: to be supplied by the company</span><span>Company registration no.: 80291467</span></div></div><div className="footer-bottom"><span>© 2026 Diyi Trade Co., Limited. All rights reserved.</span><span>Pay securely with <b className="mini-paypal">P</b> <b className="mini-visa">VISA</b> <b className="mini-card">▣</b></span></div></footer> }

createRoot(document.getElementById('root')).render(<App />)
