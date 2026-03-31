
// ═══ PRODUCTS DATA ═══
const PRODUCTS = [
  {id:1,name:"Black Hole Graphic Black T-Shirt",type:"tshirts",category:"men",price:899,badge:"Best Seller",
   vibe:"Effortless in theory. Considered in practice.",
   desc:"Heavyweight oversized tee in washed slate, cut from ring-spun rPET recycled fabric + viscose blend. Dropped shoulders, ribbed collar, minimal chest placement print.",
   bullets:["Relaxed oversized fit","Ring-spun rPET recycled fabric + viscose blend","Minimal chest print","Washed for lived-in softness","Made in India"],
   img:"tshirts/tee1.jpg"},
  {id:2,name:"Wide Leg Black Trackpants",type:"trackpants",category:"women",price:1299,badge:"Best Seller",
   vibe:"The shape of doing nothing, perfectly.",
   desc:"Tapered trackpants in heavyweight rPET French terry recycled fabric + viscose blend. Tonal embroidery, deep side pockets, elasticated waistband with natural drawcord.",
   bullets:["Tapered relaxed fit","rPET French terry recycled fabric + viscose blend","Tonal REWEAVE embroidery","Deep side + back pockets","Made in India"],
   img:"trackpants/trackpant1.jpg"},
  {id:3,name:"lack Floral Typography T-Shirt",type:"tshirts",category:"men",price:899,badge:"New",
   vibe:"Clean lines. No second guessing.",
   desc:"Boxy medium-weight tee in natural off-white, from rPET recycled fabric + viscose blend. Subtle arc seam detail, raw hem finish, garment-washed.",
   bullets:["Boxy relaxed fit","rPET recycled fabric + viscose blend","Arc seam detail","Raw hem finish","Made in India"],
   img:"tshirts/tee2.jpg"},
  {id:4,name:"Baggy Wide Leg Gray Trackpants",type:"trackpants",category:"women",price:1299,badge:"",
   vibe:"Built to move. Designed to stay.",
   desc:"Wide-leg trackpants in sage green, from rPET recycled fabric + viscose blend. High-rise waist, tonal cord, minimal back pocket detail.",
   bullets:["Wide-leg high-rise fit","rPET recycled fabric + viscose blend","Contrast natural drawcord","Back pocket with clean finish","Made in India"],
   img:"trackpants/trackpant2.jpg"},
  {id:5,name:"Black Butterfly T-Shirt",type:"tshirts",category:"men",price:899,badge:"",
   vibe:"The kind of t-shirt that doesn't need explaining.",
   desc:"Heavyweight oversized tee in warm sand, cut from 240gsm rPET recycled fabric + viscose blend. Dropped seams, ribbed hem, tonal back graphic.",
   bullets:["Oversized drop-shoulder fit","240gsm rPET recycled fabric + viscose blend","Tonal back graphic","Ribbed hem","Made in India"],
   img:"tshirts/tee3.jpg"},
  {id:6,name:"Royal Blue Trackpants",type:"trackpants",category:"men",price:1299,badge:"New",
   vibe:"Relaxed enough to mean it.",
   desc:"Fluid wide-leg trackpants in ivory, from rPET French terry recycled fabric + viscose blend. Natural drawcord, deep side pockets, clean minimal construction.",
   bullets:["Fluid wide-leg silhouette","rPET French terry recycled fabric + viscose blend","Contrast natural drawcord","Deep side pockets","Made in India"],
   img:"trackpants/trackpant3.jpg"},
  {id:7,name:"Pastel Sea Life T-Shirt",type:"tshirts",category:"women",price:899,badge:"",
   vibe:"The layer everything else works around.",
   desc:"Clean oversized foundation tee in lightweight rPET recycled fabric + viscose blend. Medium weight, minimal back print — the piece you never skip.",
   bullets:["Slim oversized fit","rPET recycled fabric + viscose blend","Minimal back print","Year-round medium weight","Made in India"],
   img:"tshirts/tee4.jpg"},
  {id:8,name:"Pink Monster Graphic T-Shirt",type:"tshirts",category:"women",price:899,badge:"",
   vibe:"Subtle from a distance. Interesting up close.",
   desc:"Heavyweight boxy tee in garment-dyed sage, cut from ring-spun rPET recycled fabric + viscose blend. Tonal abstract print — quiet confidence on repeat.",
   bullets:["Relaxed boxy oversized fit","Ring-spun rPET recycled fabric + viscose blend","Tonal abstract print detail","Garment-dyed sage finish","Made in India"],
   img:"tshirts/tee5.jpg"},
   {id:9,name:"Jellyfish and Seahorse Vintage Washed Lavender T-Shirt",type:"tshirts",category:"men",price:899,badge:"",
   vibe:"Subtle from a distance. Interesting up close.",
   desc:"Heavyweight boxy tee in garment-dyed sage, cut from ring-spun rPET recycled fabric + viscose blend. Tonal abstract print — quiet confidence on repeat.",
   bullets:["Relaxed boxy oversized fit","Ring-spun rPET recycled fabric + viscose blend","Tonal abstract print detail","Garment-dyed sage finish","Made in India"],
   img:"tshirts/tee6.jpg"},
   {id:10,name:"japanese Octopus Graphic T-Shirt",type:"tshirts",category:"men",price:899,badge:"",
   vibe:"Subtle from a distance. Interesting up close.",
   desc:"Heavyweight boxy tee in garment-dyed sage, cut from ring-spun rPET recycled fabric + viscose blend. Tonal abstract print — quiet confidence on repeat.",
   bullets:["Relaxed boxy oversized fit","Ring-spun rPET recycled fabric + viscose blend","Tonal abstract print detail","Garment-dyed sage finish","Made in India"],
   img:"tshirts/tee7.jpg"},
   {id:11,name:"Beige Orange Graphic T-Shirt",type:"tshirts",category:"women",price:899,badge:"",
   vibe:"Subtle from a distance. Interesting up close.",
   desc:"Heavyweight boxy tee in garment-dyed sage, cut from ring-spun rPET recycled fabric + viscose blend. Tonal abstract print — quiet confidence on repeat.",
   bullets:["Relaxed boxy oversized fit","Ring-spun rPET recycled fabric + viscose blend","Tonal abstract print detail","Garment-dyed sage finish","Made in India"],
   img:"tshirts/tee8.jpg"},
   {id:12,name:"Jellyfish and Seahorse Vintage Washed Blue T-Shirt",type:"tshirts",category:"men",price:899,badge:"",
   vibe:"Subtle from a distance. Interesting up close.",
   desc:"Heavyweight boxy tee in garment-dyed sage, cut from ring-spun rPET recycled fabric + viscose blend. Tonal abstract print — quiet confidence on repeat.",
   bullets:["Relaxed boxy oversized fit","Ring-spun rPET recycled fabric + viscose blend","Tonal abstract print detail","Garment-dyed sage finish","Made in India"],
   img:"tshirts/tee9.jpg"},
   {id:13,name:"JBeige Strawberry Graphic T-Shirt",type:"tshirts",category:"women",price:899,badge:"",
   vibe:"Subtle from a distance. Interesting up close.",
   desc:"Heavyweight boxy tee in garment-dyed sage, cut from ring-spun rPET recycled fabric + viscose blend. Tonal abstract print — quiet confidence on repeat.",
   bullets:["Relaxed boxy oversized fit","Ring-spun rPET recycled fabric + viscose blend","Tonal abstract print detail","Garment-dyed sage finish","Made in India"],
   img:"tshirts/tee10.jpg"},
  {id:14,name:"Dark Blue Slit Trackpants",type:"trackpants",category:"men",price:1299,badge:"New",
   vibe:"Relaxed enough to mean it.",
   desc:"Fluid wide-leg trackpants in ivory, from rPET French terry recycled fabric + viscose blend. Natural drawcord, deep side pockets, clean minimal construction.",
   bullets:["Fluid wide-leg silhouette","rPET French terry recycled fabric + viscose blend","Contrast natural drawcord","Deep side pockets","Made in India"],
   img:"trackpants/trackpant4.jpg"},
  {id:15,name:"Baagy Wide Leg Black Red Trackpants",type:"trackpants",category:"women",price:1299,badge:"New",
   vibe:"Relaxed enough to mean it.",
   desc:"Fluid wide-leg trackpants in ivory, from rPET French terry recycled fabric + viscose blend. Natural drawcord, deep side pockets, clean minimal construction.",
   bullets:["Fluid wide-leg silhouette","rPET French terry recycled fabric + viscose blend","Contrast natural drawcord","Deep side pockets","Made in India"],
   img:"trackpants/trackpant5.jpg"},
   {id:16,name:"Contrast Piping Drawstring Beige Trackpants",type:"trackpants",category:"women",price:1299,badge:"New",
   vibe:"Relaxed enough to mean it.",
   desc:"Fluid wide-leg trackpants in ivory, from rPET French terry recycled fabric + viscose blend. Natural drawcord, deep side pockets, clean minimal construction.",
   bullets:["Fluid wide-leg silhouette","rPET French terry recycled fabric + viscose blend","Contrast natural drawcord","Deep side pockets","Made in India"],
   img:"trackpants/trackpant6.jpg"},
   {id:17,name:"Deep Red Wide Leg Trackpants",type:"trackpants",category:"women",price:1299,badge:"New",
   vibe:"Relaxed enough to mean it.",
   desc:"Fluid wide-leg trackpants in ivory, from rPET French terry recycled fabric + viscose blend. Natural drawcord, deep side pockets, clean minimal construction.",
   bullets:["Fluid wide-leg silhouette","rPET French terry recycled fabric + viscose blend","Contrast natural drawcord","Deep side pockets","Made in India"],
   img:"trackpants/trackpant7.jpg"},
];

let cart = [];
let wishlist = [];
let currentProduct = null;
let selectedSize = null;
let selectedPayment = null;
let loggedInUser = null;
let builderSelected = {top:null, bottom:null};
let currentFilter = 'all';

// ═══ INIT ═══
function init() {
  try { const sc = localStorage.getItem('rw2_cart'); cart = sc ? JSON.parse(sc) : []; } catch(e){cart=[];}
  try { const sw = localStorage.getItem('rw2_wl'); wishlist = sw ? JSON.parse(sw) : []; } catch(e){wishlist=[];}
  try { const su = localStorage.getItem('rw2_user'); loggedInUser = su || null; } catch(e){}
  updateNavUser();
  updateCartUI();
  updateWishlistCount();
  renderProducts('all');
  renderBuilderOptions();
  if (!localStorage.getItem('rw2_cookies')) {
    setTimeout(() => { const cb = document.getElementById('cookieBanner'); cb.style.display='flex'; requestAnimationFrame(() => cb.classList.add('show')); }, 2200);
  }
}

function saveCart() { try{localStorage.setItem('rw2_cart',JSON.stringify(cart));}catch(e){} }
function saveWishlist() { try{localStorage.setItem('rw2_wl',JSON.stringify(wishlist));}catch(e){} }

// ═══ HELPERS ═══
function smoothTo(id) { const el=document.getElementById(id); if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); }
function getTypeLabel(t) { return t==='trackpants'?'Trackpants':'T-Shirt'; }
function getCatLabel(c) { return c==='men'?'Men':'Women'; }

// ═══ TOAST ═══
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2000);
}

// ═══ COOKIE ═══
function acceptCookies() {
  localStorage.setItem('rw2_cookies','1');
  const cb = document.getElementById('cookieBanner');
  cb.classList.remove('show');
  setTimeout(()=>{cb.style.display='none';},400);
}
function declineCookies() {
  const cb = document.getElementById('cookieBanner');
  cb.classList.remove('show');
  setTimeout(()=>{cb.style.display='none';},400);
}

// ═══ RENDER PRODUCTS ═══
function renderProducts(filter, subfilter) {
  currentFilter = filter || 'all';
  subfilter = subfilter || currentSubfilter || 'all';

  let filtered;
  if (currentFilter === 'all') {
    filtered = PRODUCTS;
  } else if (currentFilter === 'men' || currentFilter === 'women') {
    filtered = PRODUCTS.filter(p => p.category === currentFilter);
  } else {
    // type filter (tshirts / trackpants) — apply subfilter for gender
    filtered = PRODUCTS.filter(p => p.type === currentFilter);
    if (subfilter !== 'all') {
      filtered = filtered.filter(p => p.category === subfilter);
    }
  }

  const bsSection = document.getElementById('bestSellersSection');
  const bsTrack = document.getElementById('bestSellersTrack');
  const allGrid = document.getElementById('allProductsGrid');
  const allLabel = document.getElementById('allProductsLabel');

  const bestSellers = filtered.filter(p => p.badge === 'Best Seller');

  if (!filtered.length) {
    bsSection.style.display = 'none';
    allGrid.innerHTML = '<div style="padding:48px 0;color:var(--muted);font-size:13px;letter-spacing:2px;text-transform:uppercase;grid-column:1/-1;">No products found.</div>';
    allLabel.textContent = 'All Pieces';
    return;
  }

  if (bestSellers.length) {
    bsSection.style.display = 'block';
    bsTrack.innerHTML = bestSellers.map(p => buildCard(p)).join('');
  } else {
    bsSection.style.display = 'none';
  }

  const labelMap = {
    all: 'All Pieces',
    men: "Men's Collection",
    women: "Women's Collection",
    tshirts: subfilter === 'men' ? "Men's T-Shirts" : subfilter === 'women' ? "Women's T-Shirts" : 'T-Shirts',
    trackpants: subfilter === 'men' ? "Men's Trackpants" : subfilter === 'women' ? "Women's Trackpants" : 'Trackpants',
  };
  allLabel.textContent = labelMap[currentFilter] || 'All Pieces';
  allGrid.innerHTML = filtered.map(p => buildCard(p)).join('');
}
function buildCard(p) {
  const inWl = wishlist.includes(p.id);
  return `<div class="pcard" onclick="openProduct(${p.id})">
    <div class="pcard-img">
      <img src="${p.img}" alt="${p.name} — ${p.type==='tshirts'?'oversized rPET recycled fabric tee streetwear India':'sustainable trackpants rPET eco-friendly streetwear India'}" loading="lazy">
      ${p.badge?`<div class="pcard-badge">${p.badge}</div>`:''}
      <div class="pcard-overlay">
        <div class="pcard-overlay-btns">
          <button class="pcard-qv" onclick="event.stopPropagation();openProduct(${p.id})">Quick View</button>
          <button class="pcard-wl ${inWl?'on':''}" onclick="event.stopPropagation();toggleWishlist(${p.id})" id="wlBtn-${p.id}">${inWl?'♥':'♡'}</button>
        </div>
      </div>
    </div>
    <div class="pcard-info">
      <div class="pcard-name">${p.name}</div>
      ${p.vibe?`<div class="pcard-vibe">${p.vibe}</div>`:''}
      <div class="pcard-meta">
        <div class="pcard-price">₹${p.price.toLocaleString()}</div>
        <div class="pcard-type">${getTypeLabel(p.type)}</div>
      </div>
    </div>
  </div>`;
}

let currentSubfilter = 'all';

function filterProducts(filter, btn) {
  if (btn) {
    document.querySelectorAll('.ftab').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
  }
  currentFilter = filter;
  currentSubfilter = 'all';

  const subRow = document.getElementById('subfilterRow');
  const typeFilters = ['tshirts', 'trackpants'];

  if (typeFilters.includes(filter)) {
    subRow.style.display = 'flex';
    subRow.querySelectorAll('.subfab').forEach(b => b.classList.remove('on'));
    subRow.querySelectorAll('.subfab')[0].classList.add('on');
  } else {
    subRow.style.display = 'none';
  }

  renderProducts(filter, 'all');
}

function applySubfilter(sub, btn) {
  document.querySelectorAll('.subfab').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  currentSubfilter = sub;
  renderProducts(currentFilter, sub);
}

// ═══ PRODUCT MODAL ═══
function openProduct(id) {
  currentProduct = PRODUCTS.find(p=>p.id===id);
  if (!currentProduct) return;
  selectedSize = null;
  const p = currentProduct;
  document.getElementById('modalTag').textContent = `${getTypeLabel(p.type)} · ${getCatLabel(p.category)}`;
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalPrice').textContent = '₹'+p.price.toLocaleString();
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalBullets').innerHTML = p.bullets.map(b=>`<li>${b}</li>`).join('');
  const imgEl = document.getElementById('modalImg');
  const phEl = document.getElementById('modalImgPh');
  if (p.img) { imgEl.src=p.img; imgEl.alt=p.name+' sustainable streetwear India rPET fabric'; imgEl.style.display='block'; phEl.style.display='none'; }
  else { imgEl.style.display='none'; phEl.style.display='flex'; }
  const sizes = p.type==='tshirts'?['XS','S','M','L','XL','XXL']:['XS','S','M','L','XL'];
  document.getElementById('sizeRow').innerHTML = sizes.map(s=>`<button class="size-btn" onclick="selectSize(this,'${s}')">${s}</button>`).join('');
  document.getElementById('productModal').classList.add('open');
}
function selectSize(btn,size) {
  document.querySelectorAll('.size-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  selectedSize=size;
}
function closeModal() { document.getElementById('productModal').classList.remove('open'); }
function addToCartFromModal() {
  if (!selectedSize) { showToast('Select a size first'); return; }
  if (!loggedInUser) { closeModal(); openSignIn(true); return; }
  addToCart(currentProduct, selectedSize);
  closeModal();
}
function addToWishlistFromModal() {
  if (currentProduct) { toggleWishlist(currentProduct.id); closeModal(); }
}

// ═══ CART ═══
function addToCart(p, size) {
  const ex = cart.find(i=>i.id===p.id&&i.size===size);
  if (ex) ex.qty++;
  else cart.push({...p,size,qty:1});
  saveCart(); updateCartUI(); showToast('Added to bag ✓'); openCart();
}
function updateCartUI() {
  const count = cart.reduce((a,i)=>a+i.qty,0);
  document.getElementById('cartCount').textContent = count;
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  if (!cart.length) {
    body.innerHTML=`<div class="cart-empty-state"><div class="cart-empty-icon">◻</div><div class="cart-empty-text">Your bag is empty</div><div class="cart-empty-sub">Add something worth wearing.</div></div>`;
    foot.style.display='none'; return;
  }
  body.innerHTML = cart.map((item,idx)=>`
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img||''}" alt="${item.name}" onerror="this.style.display='none'">
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-sub">${getTypeLabel(item.type)} · ${item.size}</div>
        <div class="cart-qty-row">
          <button class="qty-btn" onclick="changeQty(${idx},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${idx},1)">+</button>
        </div>
        <div class="cart-item-price">₹${(item.price*item.qty).toLocaleString()}</div>
      </div>
      <button class="cart-item-rm" onclick="removeFromCart(${idx})">✕</button>
    </div>`).join('');
  const sub = cart.reduce((a,i)=>a+i.price*i.qty,0);
  document.getElementById('cartSubtotal').textContent='₹'+sub.toLocaleString();
  document.getElementById('cartTotal').textContent='₹'+sub.toLocaleString();
  foot.style.display='block';
}
function changeQty(idx,d) { cart[idx].qty+=d; if(cart[idx].qty<=0) cart.splice(idx,1); saveCart(); updateCartUI(); }
function removeFromCart(idx) { cart.splice(idx,1); saveCart(); updateCartUI(); }
function openCart() { document.getElementById('cartSidebar').classList.add('open'); document.getElementById('cartOverlay').classList.add('open'); }
function closeCart() { document.getElementById('cartSidebar').classList.remove('open'); document.getElementById('cartOverlay').classList.remove('open'); }

// ═══ WISHLIST ═══
function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  if (idx===-1) { wishlist.push(id); showToast('Saved to wishlist ♡'); }
  else { wishlist.splice(idx,1); showToast('Removed from wishlist'); }
  saveWishlist(); updateWishlistCount(); renderProducts(currentFilter);
  const btn = document.getElementById('wlBtn-'+id);
  if (btn) { btn.textContent = wishlist.includes(id)?'♥':'♡'; btn.classList.toggle('on',wishlist.includes(id)); }
}
function updateWishlistCount() {
  const el = document.getElementById('wlCount');
  if (wishlist.length>0) { el.textContent=' ('+wishlist.length+')'; el.style.display='inline'; }
  else el.style.display='none';
}
function openWishlistPage() {
  const grid=document.getElementById('wishlistGrid');
  const empty=document.getElementById('wishlistEmpty');
  const saved=PRODUCTS.filter(p=>wishlist.includes(p.id));
  if (!saved.length) { grid.innerHTML=''; empty.style.display='block'; }
  else {
    empty.style.display='none';
    grid.innerHTML=saved.map(p=>`
      <div class="wcard">
        <div class="wcard-img"><img src="${p.img}" alt="${p.name}"></div>
        <div class="wcard-body">
          <div class="wcard-name">${p.name}</div>
          <div class="wcard-price">₹${p.price.toLocaleString()}</div>
          <div class="wcard-actions">
            <button class="wcard-add" onclick="openProduct(${p.id});closeWishlistPage()">Add to Bag</button>
            <button class="wcard-rm" onclick="removeFromWishlist(${p.id})">✕</button>
          </div>
        </div>
      </div>`).join('');
  }
  document.getElementById('wishlistPage').classList.add('open');
}
function removeFromWishlist(id) { const i=wishlist.indexOf(id); if(i!==-1){wishlist.splice(i,1);saveWishlist();updateWishlistCount();openWishlistPage();} }
function closeWishlistPage() { document.getElementById('wishlistPage').classList.remove('open'); }

// ═══ BUILDER ═══
function renderBuilderOptions() {
  const tops=PRODUCTS.filter(p=>p.type==='tshirts');
  const bottoms=PRODUCTS.filter(p=>p.type==='trackpants');
  document.getElementById('bTops').innerHTML=tops.map(p=>`
    <div class="b-opt ${builderSelected.top?.id===p.id?'sel':''}" onclick="selectBuilder('top',${p.id},this)">
      <img class="b-opt-img" src="${p.img}" alt="${p.name}">
      <div><div class="b-opt-name">${p.name}</div><div class="b-opt-price">₹${p.price.toLocaleString()}</div></div>
    </div>`).join('');
  document.getElementById('bBottoms').innerHTML=bottoms.map(p=>`
    <div class="b-opt ${builderSelected.bottom?.id===p.id?'sel':''}" onclick="selectBuilder('bottom',${p.id},this)">
      <img class="b-opt-img" src="${p.img}" alt="${p.name}">
      <div><div class="b-opt-name">${p.name}</div><div class="b-opt-price">₹${p.price.toLocaleString()}</div></div>
    </div>`).join('');
}
function selectBuilder(type,id,el) {
  el.parentElement.querySelectorAll('.b-opt').forEach(o=>o.classList.remove('sel'));
  el.classList.add('sel');
  builderSelected[type]=PRODUCTS.find(p=>p.id===id);
  updateBuilderPreview();
}
function updateBuilderPreview() {
  const {top,bottom}=builderSelected;
  const preview=document.getElementById('bPreview');
  const addBtn=document.getElementById('bAddBtn');
  if (!top&&!bottom) return;
  let html='<div class="b-outfit">';
  if(top) html+=`<div class="b-piece"><div class="b-piece-label">Top</div><img src="${top.img}" alt="${top.name}"><div class="b-piece-name">${top.name}</div></div>`;
  if(top&&bottom) html+=`<div class="b-divider"></div>`;
  if(bottom) html+=`<div class="b-piece"><div class="b-piece-label">Bottom</div><img src="${bottom.img}" alt="${bottom.name}"><div class="b-piece-name">${bottom.name}</div></div>`;
  if(top&&bottom){
    html+=`<div class="b-total-label">This combo</div><div class="b-total">₹${(top.price+bottom.price).toLocaleString()}</div>`;
  }
  html+='</div>';
  preview.innerHTML=html;
  addBtn.style.display=(top&&bottom)?'block':'none';
}
function addBuilderToCart() {
  const {top,bottom}=builderSelected;
  if (!loggedInUser) { openSignIn(true); return; }
  if(top) addToCart(top,'M');
  if(bottom) addToCart(bottom,'M');
  showToast('Both pieces added to bag ✓');
}

// ═══ SIGN IN ═══
let pendingAction=null;
function openSignIn(forCart=false) {
  if(forCart) pendingAction='cart';
  document.getElementById('signInModal').classList.add('open');
}
function closeSignIn() { document.getElementById('signInModal').classList.remove('open'); pendingAction=null; }
function doSignIn() {
  const email=document.getElementById('siEmail').value.trim();
  const pass=document.getElementById('siPass').value;
  if(!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){showToast('Enter a valid email');return;}
  if(!pass){showToast('Enter your password');return;}
  loggedInUser=email;
  try{localStorage.setItem('rw2_user',email);}catch(e){}
  closeSignIn(); updateNavUser();
  showToast('Welcome, '+email.split('@')[0]+' ✓');
  if(pendingAction==='cart'){openCart();}
}
function updateNavUser() {
  const btn=document.getElementById('signInBtn');
  if(loggedInUser){
    btn.textContent='● '+loggedInUser.split('@')[0];
    btn.style.color='var(--orange)';
    btn.onclick=()=>{loggedInUser=null;try{localStorage.removeItem('rw2_user');}catch(e){}updateNavUser();showToast('Signed out');};
  } else {
    btn.textContent='Sign In';
    btn.style.color='';
    btn.onclick=openSignIn;
  }
}

// ═══ CHECKOUT ═══
function openCheckout() {
  closeCart();
  if(!cart.length){showToast('Your bag is empty');return;}
  if(!loggedInUser){openSignIn(false);showToast('Sign in to checkout');return;}
  const sub=cart.reduce((a,i)=>a+i.price*i.qty,0);
  document.getElementById('coItems').innerHTML=cart.map(item=>`
    <div class="co-item">
      <img class="co-item-img" src="${item.img||''}" alt="${item.name}" onerror="this.style.display='none'">
      <div style="flex:1;"><div class="co-item-name">${item.name}</div><div class="co-item-sub">${item.size} × ${item.qty}</div></div>
      <div class="co-item-price">₹${(item.price*item.qty).toLocaleString()}</div>
    </div>`).join('');
  document.getElementById('coSubtotal').textContent='₹'+sub.toLocaleString();
  document.getElementById('coTotal').textContent='₹'+sub.toLocaleString();
  if(loggedInUser) document.getElementById('chkEmail').value=loggedInUser;
  document.getElementById('checkoutPage').classList.add('open');
  window.scrollTo(0,0);
}
function closeCheckout() { document.getElementById('checkoutPage').classList.remove('open'); }

function selectPayment(el,type) {
  document.querySelectorAll('.pm-opt').forEach(b=>b.classList.remove('sel'));
  el.classList.add('sel');
  selectedPayment=type;
  document.querySelectorAll('.pm-detail').forEach(d=>d.classList.remove('show'));
  if(type==='upi') document.getElementById('pmUpi').classList.add('show');
  if(type==='card') document.getElementById('pmCard').classList.add('show');
  document.getElementById('errPay').classList.remove('show');
}
function formatCard(el) {
  let v=el.value.replace(/\D/g,'').substring(0,16);
  el.value=v.replace(/(.{4})/g,'$1 ').trim();
}
function formatExpiry(el) {
  let v=el.value.replace(/\D/g,'').substring(0,4);
  if(v.length>=2) v=v.substring(0,2)+'/'+v.substring(2);
  el.value=v;
}

function validateCheckout() {
  let ok=true;
  const req=[
    {id:'chkFirstName',err:'errFN',fn:v=>v.length>0},
    {id:'chkLastName',err:'errLN',fn:v=>v.length>0},
    {id:'chkEmail',err:'errEmail',fn:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)},
    {id:'chkPhone',err:'errPhone',fn:v=>/^\d{10}$/.test(v)},
    {id:'chkAddress',err:'errAddr',fn:v=>v.length>0},
    {id:'chkCity',err:'errCity',fn:v=>v.length>0},
    {id:'chkPin',err:'errPin',fn:v=>/^\d{6}$/.test(v)},
    {id:'chkState',err:'errState',fn:v=>v.length>0},
  ];
  req.forEach(f=>{
    const el=document.getElementById(f.id);
    const err=document.getElementById(f.err);
    if(!f.fn(el.value.trim())){el.classList.add('err');err.classList.add('show');ok=false;}
    else{el.classList.remove('err');err.classList.remove('show');}
  });
  if(!selectedPayment){document.getElementById('errPay').classList.add('show');ok=false;}
  else document.getElementById('errPay').classList.remove('show');
  if(selectedPayment==='upi'){
    const uid=document.getElementById('upiId').value.trim();
    if(!uid.includes('@')){document.getElementById('errUpi').classList.add('show');ok=false;}
    else document.getElementById('errUpi').classList.remove('show');
  }
  if(selectedPayment==='card'){
    const cn=document.getElementById('cardNum').value.replace(/\s/g,'');
    const ex=document.getElementById('cardExp').value;
    const cv=document.getElementById('cardCvv').value;
    if(cn.length<16||!ex.includes('/')||cv.length<3){document.getElementById('errCard').classList.add('show');ok=false;}
    else document.getElementById('errCard').classList.remove('show');
  }
  return ok;
}
function placeOrder() {
  if(!validateCheckout()){showToast('Please fill all required fields');return;}
  const orderId='RW'+(Math.floor(Math.random()*9000)+1000);
  const email=document.getElementById('chkEmail').value.trim();
  const total=cart.reduce((a,i)=>a+i.price*i.qty,0);
  const order={id:orderId,products:cart.map(i=>({name:i.name,type:i.type,size:i.size,qty:i.qty,price:i.price})),total,email,date:new Date().toISOString(),payment:selectedPayment};
  try{localStorage.setItem('rw2_lastOrder',JSON.stringify(order));}catch(e){}
  closeCheckout();
  showConfirmation(order);
  cart=[]; saveCart(); updateCartUI(); selectedPayment=null;
}
function showConfirmation(order) {
  document.getElementById('confirmOid').textContent=order.id;
  document.getElementById('confirmEmail').textContent='Confirmation sent to '+order.email+' ✓';
  const items=document.getElementById('confirmItems');
  items.innerHTML=`<div class="confirm-items-title">Order Summary</div>`+
    order.products.map(p=>`<div class="confirm-item-row"><span>${p.name} × ${p.qty} (${p.size})</span><span>₹${(p.price*p.qty).toLocaleString()}</span></div>`).join('')+
    `<div class="confirm-item-row" style="font-weight:500;"><span>Total</span><span>₹${order.total.toLocaleString()}</span></div>`;
  document.getElementById('orderConfirm').classList.add('open');
  window.scrollTo(0,0);
}
function closeConfirm() { document.getElementById('orderConfirm').classList.remove('open'); }

// ═══ TRACKING ═══
function openTracking() {
  try{const l=localStorage.getItem('rw2_lastOrder');if(l){const o=JSON.parse(l);document.getElementById('trackInp').value=o.id;}}catch(e){}
  document.getElementById('trackResult').style.display='none';
  document.getElementById('trackNotFound').style.display='none';
  document.getElementById('trackingPage').classList.add('open');
  window.scrollTo(0,0);
}
function closeTracking(){document.getElementById('trackingPage').classList.remove('open');}
function trackOrder() {
  const val=document.getElementById('trackInp').value.trim().toUpperCase();
  if(!val){showToast('Enter an order ID');return;}
  document.getElementById('trackResult').style.display='none';
  document.getElementById('trackNotFound').style.display='none';
  try{
    const l=localStorage.getItem('rw2_lastOrder');
    if(l){const o=JSON.parse(l);if(o.id===val){
      const d=new Date(o.date);
      const fmt=d.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})+' — '+d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
      document.getElementById('trackOid').textContent='Order #'+o.id;
      document.getElementById('tDate1').textContent=fmt;
      document.getElementById('tDate2').textContent=fmt;
      document.getElementById('trackSummary').textContent=o.products.map(p=>`${p.name} (${p.size}) × ${p.qty}`).join(', ')+' · ₹'+o.total.toLocaleString();
      document.getElementById('trackResult').style.display='block';
      return;
    }}
  }catch(e){}
  document.getElementById('trackNotFound').style.display='block';
}

// ═══ BLOG ═══
const BLOGS = [
  {tag:'Sustainability',title:"Fast Fashion's Real Cost — And Why It's Still Growing",date:'March 2026',
   img:'blog posts/blog1.jpg',
   body:`<p><strong>Fast fashion produces more carbon emissions annually than international flights and shipping combined.</strong> Yet it keeps growing — accelerated by social media, trend cycles measured in days, and clothes treated as disposable.</p><p>The problem isn't just environmental. When a t-shirt costs ₹199, someone in that supply chain is absorbing a cost that shouldn't be borne. Garment workers, river ecosystems, and future generations all pay a price that doesn't show up on the tag.</p><p>India's fashion market is one of the fastest growing in the world. Which means the choices brands make right now — about materials, about production, about longevity — will shape what the country's wardrobe looks like for decades.</p><p>At REWEAVE, we're not trying to make you feel bad. We're trying to make the alternative feel just as easy to reach for — everyday pieces, done better. Not guilt. A different default.</p>`},
  {tag:'Environment',title:'Plastic Waste & Fashion: How Recycling Actually Works',date:'February 2026',
   img:'blog posts/blog2.jpg',
   body:`<p><strong>Most people know recycling exists. Fewer know what actually happens after the bin.</strong> When a PET bottle is sorted and processed correctly, it becomes rPET fiber — the raw material for eco-friendly fabric.</p><p>That fiber is blended, spun, and woven. The result is material that's soft, breathable, and durable. Roughly 5 bottles go into a single REWEAVE tee — bottles that would otherwise persist in a landfill for centuries without degrading.</p><p>The process isn't simple. It requires proper collection infrastructure, industrial processing, and careful quality control. India's recycling industry is growing to meet this demand, and brands like ours exist to create the commercial pull that makes that infrastructure viable.</p><p>The process isn't perfect. But every piece is a signal in the right direction — and demand for recycled fabric only grows when more people wear it and talk about it.</p>`},
  {tag:'Circular Fashion',title:'Reduce, Reuse, Recycle: What Circular Fashion Actually Means',date:'January 2026',
   img:'blog posts/blog3.jpg',
   body:`<p><strong>Circular fashion isn't a trend. It's a design philosophy.</strong> Instead of make → sell → discard, it keeps materials in use as long as possible, then recovers them at end of life.</p><p>In practice: designing for durability, using recyclable materials, building take-back systems. Fewer new resources, less waste, clothing that holds value longer. The difference between a piece that lasts two years and one that lasts ten is significant — not just environmentally, but in terms of cost per wear.</p><p>India has a long cultural history of repairing and repurposing textiles. The circular model isn't new here — what's new is building it into the design process from the start.</p><p>We use reclaimed material. We design pieces meant to last. We're building toward a take-back system. The loop isn't closed yet — but it's being drawn.</p>`},
  {tag:'Industry',title:'The Rise of Sustainable D2C: Why Indian Brands Are Leading',date:'December 2025',
   img:'blog posts/blog4.jpg',
   body:`<p><strong>Indian D2C fashion is having a moment — and the most interesting part is who's leading it.</strong> A new generation of founders is building with supply chain transparency at the core, not as an afterthought.</p><p>India has textile depth, a young consumer base that questions brand narratives, and internet penetration that makes direct reach viable. D2C removes intermediaries and makes responsibility economically workable.</p><p>What's different isn't just what these brands make — it's how they talk about it. Less preaching, more showing. Less guilt, more craft. The consumer who chooses a responsible brand in 2026 isn't making a sacrifice — they're making an upgrade.</p><p>That's the direction we're building toward at REWEAVE. Not sustainable fashion as compromise, but sustainable fashion as the obvious choice.</p>`}
];
function openBlog(idx){
  const b=BLOGS[idx];
  document.getElementById('bpTag').textContent=b.tag;
  document.getElementById('bpTitle').textContent=b.title;
  document.getElementById('bpDate').textContent=b.date;
  document.getElementById('bpHeroImg').src=b.img;
  document.getElementById('bpHeroImg').alt=b.title+' — sustainable fashion India REWEAVE journal streetwear';
  document.getElementById('bpBody').innerHTML=b.body;
  document.getElementById('blogPage').classList.add('open');
  window.scrollTo(0,0);
}
function closeBlog(){document.getElementById('blogPage').classList.remove('open');}

// ═══ NEWSLETTER ═══
function subscribeNewsletter(){
  const el=document.getElementById('nlEmail');
  if(!el.value||!el.value.includes('@')){showToast('Enter a valid email');return;}
  showToast('You\'re in ✓');
  el.value='';
}

// ═══ CONTACT ═══
function submitContact(){
  const n=document.getElementById('cfName').value.trim();
  const e=document.getElementById('cfEmail').value.trim();
  const m=document.getElementById('cfMsg').value.trim();
  if(!n||!e||!m){showToast('Please fill all fields');return;}
  document.getElementById('cfName').value='';
  document.getElementById('cfEmail').value='';
  document.getElementById('cfMsg').value='';
  showToast('Message sent ✓');
}

// ═══ POLICY ═══
function openPolicy(type){
  const map={shipping:'policyShipping',returns:'policyReturns',privacy:'policyPrivacy',terms:'policyTerms',cookie:'policyCookie'};
  const pid=map[type];
  if(pid){document.getElementById(pid).classList.add('open');window.scrollTo(0,0);}
}
function closePolicy(type){
  const map={shipping:'policyShipping',returns:'policyReturns',privacy:'policyPrivacy',terms:'policyTerms',cookie:'policyCookie'};
  const pid=map[type];
  if(pid) document.getElementById(pid).classList.remove('open');
}

// ═══ START ═══
window.addEventListener('DOMContentLoaded', init);
