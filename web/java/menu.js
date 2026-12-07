'use strict';

/*
 * EATOPIA - Front-end demo.
 * Dữ liệu sản phẩm và ảnh sử dụng thư mục web/img/. Không có backend hoặc thanh toán thật.
 */

const photoMap = {
  'cake-1':'web/img/banhCuonTraiCay.jpg',
  'cake-2':'web/img/banhGato.jpg',
  'cake-3':'web/img/banhGatoSocola.jpg',
  'cake-4':'web/img/banh-da-lon-cot-dua.webp',
  'cake-5':'web/img/banhCa.jpg',
  'cake-6':'web/img/cakeMatOng.jpg',
  'cake-7':'web/img/banhNgot.jpg',
  'cake-8':'web/img/cake-1.webp',
  'cake-9':'web/img/donut.jpg',
  'cake-10':'web/img/cake-3.webp',
  'cake-11':'web/img/cake-4.webp',
  'banh-hoa-dao':'web/img/banhHoaDao.jpg',
  'banh-mi-dai':'web/img/banMiDai.jpg',
  'banh-trung-thu':'web/img/anhbanhtrungthu.jpg',
  'drink-1':'web/img/matCha.jpg',
  'drink-2':'web/img/traDao.jpg',
  'drink-3':'web/img/traChanh.jpg',
  'drink-4':'web/img/traChanhMatong.jpg',
  'drink-5':'web/img/traNhai.jpg',
  'drink-6':'web/img/traVai.jpg',
  'drink-7':'web/img/nuocdua.jpg',
  'drink-8':'web/img/pepsii.jpg',
  'drink-9':'web/img/coCa.jpg',
  'do-uong-trai-cay':'web/img/do-uong-trai-cay.jpg',
  'croissant-bo':'web/img/croissant-bo.jpg',
  'banh-su-kem':'web/img/banh-su-kem.jpg',
  'banh-quy':'web/img/banhMi.jpg',
  'banh-nuong-dau-do':'web/img/anhbanhnhandaudo.jpg',
  'banh-phu-the':'web/img/anhbanhphuthe.jpg',
  'banh-com':'web/img/banhcom.jpg',
  'banh-sua-dai-loan':'web/img/banhsuadailoan.jpg',
  'socola-vien':'web/img/socola.jpg',
  'banh-troi-nuoc':'web/img/banh-troi-nuoc.jpg'
};

const imageFor = photo => `./${photoMap[photo] || 'web/img/Tất cả.jpg'}`;
const freshBase = [
  ['matcha-latte', 'Matcha Latte', 'Đồ uống', 40000, 'drink-1', 'drink'],
  ['tra-dao-cam-sa', 'Trà Đào Cam Sả', 'Đồ uống', 35000, 'drink-2', 'drink'],
  ['chanh-bac-ha', 'Chanh Bạc Hà', 'Đồ uống', 30000, 'drink-3', 'drink'],
  ['tra-chanh-mat-ong', 'Trà Chanh Mật Ong', 'Đồ uống', 30000, 'drink-4', 'drink'],
  ['tra-nhai', 'Trà Nhài', 'Đồ uống', 30000, 'drink-5', 'drink'],
  ['tra-vai', 'Trà Vải', 'Đồ uống', 35000, 'drink-6', 'drink'],
  ['nuoc-dua-tuoi', 'Nước Dừa Tươi', 'Đồ uống', 30000, 'drink-7', 'drink'],
  ['pepsi', 'Pepsi Lon', 'Đồ uống', 18000, 'drink-8', 'drink'],
  ['coca-cola', 'Coca-Cola Lon', 'Đồ uống', 18000, 'drink-9', 'drink'],
  ['banh-cuon-trai-cay', 'Bánh Cuộn Trái Cây', 'Bánh ngọt', 45000, 'cake-1', 'cake'],
  ['banh-gato-dau', 'Bánh Gato Dâu', 'Bánh ngọt', 65000, 'cake-2', 'cake'],
  ['banh-gato-socola', 'Bánh Gato Sô Cô La', 'Bánh ngọt', 60000, 'cake-3', 'cake'],
  ['banh-da-lon', 'Bánh Da Lợn Cốt Dừa', 'Bánh ngọt', 30000, 'cake-4', 'cake'],
  ['banh-ca-dau-do', 'Bánh Cá Nhân Đậu Đỏ', 'Bánh ngọt', 25000, 'cake-5', 'cake'],
  ['pancake-mat-ong', 'Pancake Mật Ong', 'Bánh ngọt', 40000, 'cake-6', 'cake'],
  ['cupcake-dau', 'Cupcake Kem Dâu', 'Bánh ngọt', 30000, 'cake-7', 'cake'],
  ['banh-hoa-dao', 'Bánh Hoa Đào', 'Bánh ngọt', 35000, 'banh-hoa-dao', 'cake'],
  ['donut-ba-vi', 'Donut Ba Vị', 'Bánh ngọt', 30000, 'cake-9', 'cake'],
  ['banh-trung-thu', 'Bánh Trung Thu Nướng', 'Bánh ngọt', 35000, 'banh-trung-thu', 'cake'],
  ['banh-mi-dai', 'Bánh Mì Dài', 'Bánh ngọt', 25000, 'banh-mi-dai', 'cake'],
  ['do-uong-trai-cay', 'Trái Cây Kem Sữa', 'Đồ uống', 39000, 'do-uong-trai-cay', 'drink'],
  ['croissant-bo', 'Croissant Bơ', 'Bánh ngọt', 39000, 'croissant-bo', 'cake'],
  ['banh-su-kem', 'Bánh Su Kem', 'Bánh ngọt', 30000, 'banh-su-kem', 'cake'],
  ['banh-quy', 'Bánh Quy Bơ', 'Bánh ngọt', 25000, 'banh-quy', 'cake'],
  ['banh-nuong-dau-do', 'Bánh Nướng Nhân Đậu Đỏ', 'Bánh ngọt', 30000, 'banh-nuong-dau-do', 'cake'],
  ['banh-phu-the', 'Bánh Phu Thê', 'Bánh ngọt', 25000, 'banh-phu-the', 'cake'],
  ['banh-com', 'Bánh Cốm', 'Bánh ngọt', 25000, 'banh-com', 'cake'],
  ['banh-sua-dai-loan', 'Bánh Sữa Đài Loan', 'Bánh ngọt', 35000, 'banh-sua-dai-loan', 'cake'],
  ['socola-vien', 'Sô-cô-la Viên', 'Bánh ngọt', 39000, 'socola-vien', 'cake'],
  ['banh-troi-nuoc', 'Bánh Trôi Nước', 'Bánh ngọt', 30000, 'banh-troi-nuoc', 'cake']
];
const freshItems = applyPatternDiscount(freshBase.map(([id,name,region,price,photo,type]) => ({id,name,region,price,type,image:imageFor(photo)})));
const allItems = new Map([...menuItems,...freshItems].map(item => [item.id,item]));
const formatter = new Intl.NumberFormat('vi-VN');
const priceText = value => `${formatter.format(value)}đ`;
const normalize = input => String(input).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLocaleLowerCase('vi');
const chunk = (arr, size) => Array.from({length:Math.ceil(arr.length/size)}, (_,i) => arr.slice(i*size,(i+1)*size));
const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const menuSlides = document.getElementById('menuSlides');
const menuPagination = document.getElementById('menuPagination');
const freshGrid = document.getElementById('freshGrid');
const freshPagination = document.getElementById('freshPagination');
const freshSearchInput = document.getElementById('freshSearchInput');
const freshSearchStatus = document.getElementById('freshSearchStatus');
const freshCategoryLinks = [...document.querySelectorAll('[data-fresh-category]')];
const freshCategoryArrows = document.querySelectorAll('[data-fresh-step]');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const categoryButtons = [...document.querySelectorAll('[data-category]')];
const CART_KEY = 'eatopia-demo-cart-v1';
let category = 'all', freshCategory = 'drink', menuPage = 0, currentMenuPageCount = 0;
let menuAutoplayTimer;
let cart = readCart();

document.body.insertAdjacentHTML('beforeend', `
  <dialog class="eatopia-order-dialog" id="menuOrderDialog" aria-labelledby="menuOrderTitle">
    <div class="eatopia-dialog-header">
      <h2 id="menuOrderTitle">Chọn món và số lượng</h2>
      <form method="dialog"><button class="eatopia-dialog-close" type="submit" aria-label="Đóng">×</button></form>
    </div>
    <form class="eatopia-dialog-body" id="menuOrderForm">
      <label for="menuOrderDish">Món ăn</label>
      <select id="menuOrderDish" name="dish" required></select>
      <label for="menuOrderQuantity">Số lượng</label>
      <input id="menuOrderQuantity" name="quantity" type="number" min="1" max="99" value="1" required>
      <p class="eatopia-order-status" id="menuOrderStatus" role="status" aria-live="polite"></p>
      <button type="submit" class="eatopia-booking">Thêm vào giỏ hàng</button>
    </form>
  </dialog>`);

const orderDialog = document.getElementById('menuOrderDialog');
const orderForm = document.getElementById('menuOrderForm');
const orderDish = document.getElementById('menuOrderDish');
const orderQuantity = document.getElementById('menuOrderQuantity');
const orderStatus = document.getElementById('menuOrderStatus');
allItems.forEach(item => {
  const option = document.createElement('option');
  option.value = item.id;
  option.textContent = `${item.name} — ${priceText(item.price)}`;
  orderDish.appendChild(option);
});

document.querySelectorAll('[data-region-count]').forEach(count => {
  count.textContent = menuItems.filter(item => item.area === count.dataset.regionCount).length;
});

function foodCard(item) {
  return `<article class="food-card" data-dish-id="${item.id}">
    <img src="${item.image}" alt="${escapeHtml(item.name)}" width="520" height="720" loading="lazy" decoding="async">
    ${item.originalPrice ? `<span class="food-discount-badge" aria-label="Giảm giá ${item.discountPercent}">-${item.discountPercent}</span>` : ''}
    <div class="food-card-content">
      <h3>${escapeHtml(item.name)}</h3>
      <p>${escapeHtml(item.region)}</p>
      <div class="food-card-bottom"><span class="food-price${item.originalPrice ? ' discounted' : ''}">${item.originalPrice ? `<strong>${priceText(item.price)}</strong><del>${priceText(item.originalPrice)}</del>` : priceText(item.price)}</span><button class="food-buy" type="button" data-order-dish="${item.id}" aria-label="Chọn số lượng ${escapeHtml(item.name)}">Mua ngay</button></div>
    </div>
  </article>`;
}

function pagerMarkup(pageCount, activePage, type) {
  if (!pageCount) return '';
  const previous = `<button type="button" class="arrow" data-pager="${type}" data-page="${activePage-1}" ${activePage===0?'disabled':''} aria-label="Trang trước"><i class="bi bi-arrow-left"></i></button>`;
  const buttons = Array.from({length:pageCount},(_,i) => `<button type="button" class="${i===activePage?'active':''}" data-pager="${type}" data-page="${i}" aria-label="Trang ${i+1}" ${i===activePage?'aria-current="page"':''}>${String(i+1).padStart(2,'0')}</button>`).join('');
  const next = `<button type="button" class="arrow" data-pager="${type}" data-page="${activePage+1}" ${activePage>=pageCount-1?'disabled':''} aria-label="Trang sau"><i class="bi bi-arrow-right"></i></button>`;
  return previous + buttons + next;
}

function menuResults() {
  const q = normalize(searchInput.value.trim());
  const matches = menuItems.filter(item => (category==='all' || item.area===category) && (!q || normalize(`${item.name} ${item.region}`).includes(q)));
  return sortResults(matches);
}

function sortResults(matches) {
  const sort = sortSelect.value;
  if (sort==='price-asc') matches.sort((a,b)=>a.price-b.price);
  if (sort==='price-desc') matches.sort((a,b)=>b.price-a.price);
  if (sort==='name') matches.sort((a,b)=>a.name.localeCompare(b.name,'vi'));
  return matches;
}

function renderMenu() {
  const matches = menuResults();
  const pages = chunk(matches,12);
  currentMenuPageCount = pages.length;
  menuPage = 0;
  menuSlides.style.scrollBehavior='auto';
  if (!pages.length) {
    menuSlides.innerHTML = `<div class="menu-page"><div class="empty-state"><div><i class="bi bi-search"></i><p>Không tìm thấy món phù hợp.<br>Thử tìm tên món khác nhé!</p></div></div></div>`;
  } else {
    menuSlides.innerHTML = pages.map((items,i)=>`<div class="menu-page" role="group" aria-label="Trang thực đơn ${i+1}">${items.map(foodCard).join('')}</div>`).join('');
  }
  menuSlides.scrollLeft = 0;
  menuPagination.innerHTML = pagerMarkup(pages.length,0,'menu');
  document.getElementById('menuLiveStatus').textContent = `Tìm thấy ${matches.length} món ăn.`;
  window.requestAnimationFrame(() => { menuSlides.style.scrollBehavior='smooth'; });
  scheduleMenuAutoplay();
}

function scheduleMenuAutoplay() {
  window.clearTimeout(menuAutoplayTimer);
  if (currentMenuPageCount < 2
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    || document.hidden
    || menuSlides.parentElement.matches(':hover, :focus-within')) return;
  menuAutoplayTimer = window.setTimeout(() => {
    gotoMenuPage((menuPage + 1) % currentMenuPageCount);
    scheduleMenuAutoplay();
  }, 5000);
}

function gotoMenuPage(nextPage) {
  if (nextPage<0 || nextPage>=currentMenuPageCount) return;
  menuPage = nextPage;
  menuSlides.scrollTo({left:menuSlides.clientWidth*nextPage,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  menuPagination.innerHTML = pagerMarkup(currentMenuPageCount,menuPage,'menu');
  scheduleMenuAutoplay();
}

menuSlides.parentElement.addEventListener('pointerenter', () => window.clearTimeout(menuAutoplayTimer));
menuSlides.parentElement.addEventListener('pointerleave', scheduleMenuAutoplay);
menuSlides.parentElement.addEventListener('focusin', () => window.clearTimeout(menuAutoplayTimer));
menuSlides.parentElement.addEventListener('focusout', event => {
  if (!menuSlides.parentElement.contains(event.relatedTarget)) scheduleMenuAutoplay();
});
document.addEventListener('visibilitychange', scheduleMenuAutoplay);

let menuScrollFrame;
menuSlides.addEventListener('scroll', () => {
  if (menuScrollFrame) return;
  menuScrollFrame = requestAnimationFrame(()=>{
    menuScrollFrame = null;
    const page = Math.max(0,Math.min(currentMenuPageCount-1,Math.round(menuSlides.scrollLeft / Math.max(menuSlides.clientWidth,1))));
    if (page!==menuPage) { menuPage = page; menuPagination.innerHTML = pagerMarkup(currentMenuPageCount,menuPage,'menu'); }
  });
},{passive:true});

function isFreshCategory(key) {
  return key === 'drink' || key === 'cake';
}

function renderFresh(pageIndex = 0) {
  const label = freshCategory === 'drink' ? 'đồ uống' : 'bánh ngọt';
  const query = normalize(freshSearchInput.value.trim());
  const products = freshItems.filter(item => item.type === freshCategory && normalize(item.name).includes(query));
  const pages = chunk(sortResults(products),10);
  if (pages.length && !pages[pageIndex]) return;

  freshSearchInput.placeholder = `Tìm ${label}...`;
  freshSearchInput.setAttribute('aria-label', `Tìm ${label}`);
  freshSearchStatus.textContent = `Tìm thấy ${products.length} món trong mục ${label}.`;
  freshGrid.innerHTML = pages.length
    ? pages[pageIndex].map(foodCard).join('')
    : `<p class="empty-state">Không tìm thấy ${label} phù hợp.</p>`;
  const pageLabel = freshCategory === 'cake' ? 'Trang bánh' : 'Trang đồ uống';
  freshPagination.innerHTML = pages.length > 1 ? `
    <button type="button" data-pager="fresh" data-page="${pageIndex - 1}" ${pageIndex === 0 ? 'disabled' : ''} aria-label="Trang trước">
      <span aria-hidden="true">‹</span> Trước
    </button>
    <span class="fresh-page-status" aria-current="page" tabindex="-1">${pageLabel} ${pageIndex + 1}/${pages.length}</span>
    <button type="button" data-pager="fresh" data-page="${pageIndex + 1}" ${pageIndex === pages.length - 1 ? 'disabled' : ''} aria-label="Trang sau">
      Sau <span aria-hidden="true">›</span>
    </button>` : '';
  freshPagination.setAttribute('aria-label', `Phân trang ${label}`);
  freshCategoryLinks.forEach(link => {
    const selected = link.dataset.freshCategory === freshCategory;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  freshCategoryArrows.forEach(arrow => {
    const target = arrow.dataset.freshStep;
    if (target === freshCategory) {
      arrow.removeAttribute('href');
      arrow.setAttribute('aria-disabled', 'true');
    } else {
      arrow.setAttribute('href', `menu.html?category=${target}#fresh`);
      arrow.removeAttribute('aria-disabled');
    }
  });
}

function setCategory(next, options = {}) {
  const wasFresh = isFreshCategory(category);
  category = next;
  categoryButtons.forEach(btn=>{
    const selected = btn.dataset.category===next;
    btn.classList.toggle('active',selected);
    btn.setAttribute('aria-pressed',String(selected));
  });
  if (isFreshCategory(next)) {
    if (freshCategory !== next) freshSearchInput.value = '';
    freshCategory = next;
    const label = next === 'drink' ? 'đồ uống' : 'bánh ngọt';
    searchInput.value = freshSearchInput.value;
    searchInput.placeholder = `Tìm ${label}...`;
    searchInput.setAttribute('aria-label', `Tìm ${label}`);
    renderFresh();
    document.getElementById('fresh').scrollIntoView({
      behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block:'start'
    });
  } else {
    if (wasFresh) {
      searchInput.value = '';
      searchInput.placeholder = 'Tìm kiếm món ăn yêu thích...';
      searchInput.setAttribute('aria-label', 'Nhập tên món ăn');
    }
    renderMenu();
    renderFresh();
    if (options.scroll) {
      document.getElementById('menu').scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block:'start'
      });
    }
  }
}

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
    if (!stored || typeof stored!=='object' || Array.isArray(stored)) return {};
    return Object.fromEntries(Object.entries(stored).filter(([id,quantity])=>allItems.has(id) && Number.isInteger(quantity) && quantity>0 && quantity<=99));
  } catch { return {}; }
}
function saveCart() {
  try { localStorage.setItem(CART_KEY,JSON.stringify(cart)); }
  catch { /* Private browsing can disable localStorage; cart still works in memory. */ }
}
function toast(message) {
  document.getElementById('toastMessage').textContent = message;
  if (window.bootstrap) window.bootstrap.Toast.getOrCreateInstance(document.getElementById('feedbackToast'),{delay:2600}).show();
}
function addToCart(id, quantity = 1) {
  const item = allItems.get(id);
  if (!item) return;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99 || (cart[id] || 0) + quantity > 99) {
    toast('Mỗi món chỉ có thể đặt tối đa 99 phần.');
    return;
  }
  cart[id] = (cart[id] || 0) + quantity;
  saveCart(); renderCart(); toast(`Đã thêm ${item.name} vào giỏ hàng.`);
}
function updateQty(id, delta) {
  if (!allItems.has(id)) return;
  const next=(cart[id]||0)+delta;
  if (next<=0) delete cart[id]; else cart[id]=Math.min(next,99);
  saveCart(); renderCart();
}
function renderCart() {
  const entries=Object.entries(cart).filter(([id,q])=>allItems.has(id)&&q>0);
  const count=entries.reduce((sum,[,q])=>sum+q,0);
  const total=entries.reduce((sum,[id,q])=>sum+allItems.get(id).price*q,0);
  ['cartCountToolbar','cartCountBag'].forEach(id=>document.getElementById(id).textContent=count);
  document.getElementById('cartTotal').textContent=priceText(total);
  document.getElementById('checkoutButton').disabled=!entries.length;
  document.getElementById('cartItems').innerHTML=entries.length ? entries.map(([id,q])=>{
    const item=allItems.get(id);
    return `<article class="cart-row">
      <img src="${item.image}" alt="" width="64" height="68" loading="lazy">
      <div><h3 class="cart-row-name">${escapeHtml(item.name)}</h3><div class="cart-row-unit">${priceText(item.price)}</div>
        <div class="cart-quantity"><button type="button" data-qty="${id}" data-delta="-1" aria-label="Giảm số lượng ${escapeHtml(item.name)}">−</button><span>${q}</span><button type="button" data-qty="${id}" data-delta="1" aria-label="Tăng số lượng ${escapeHtml(item.name)}">+</button></div></div>
      <button class="cart-remove" type="button" data-remove="${id}" aria-label="Xóa ${escapeHtml(item.name)}"><i class="bi bi-trash"></i></button></article>`;
  }).join('') : `<div class="empty-state"><div><i class="bi bi-basket"></i><p>Giỏ hàng của bạn đang trống.<br>Hãy chọn một món ngon nhé!</p></div></div>`;
}

document.querySelector('.categories-bar').addEventListener('click',event=>{
  const button=event.target.closest('[data-category]');
  if (button) setCategory(button.dataset.category);
});
function searchFromMenu() {
  if (isFreshCategory(category)) {
    freshSearchInput.value = searchInput.value;
    renderFresh();
  } else {
    renderMenu();
  }
}

function searchFromFresh() {
  if (isFreshCategory(category)) searchInput.value = freshSearchInput.value;
  renderFresh();
}

searchInput.addEventListener('input', searchFromMenu);
freshSearchInput.addEventListener('input', searchFromFresh);

document.getElementById('searchForm').addEventListener('submit', event => {
  event.preventDefault();
  searchFromMenu();
  const target = isFreshCategory(category) ? 'fresh' : 'menu';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(target).scrollIntoView({behavior:reducedMotion ? 'auto' : 'smooth',block:'start'});
});

document.getElementById('freshSearchForm').addEventListener('submit', event => {
  event.preventDefault();
  searchFromFresh();
});

sortSelect.addEventListener('change', () => {
  if (isFreshCategory(category)) renderFresh();
  else renderMenu();
});

document.addEventListener('click', event => {
  const order=event.target.closest('[data-order-dish]');
  if (order) {
    orderDish.value = order.dataset.orderDish;
    orderQuantity.value = '1';
    orderQuantity.setCustomValidity('');
    orderStatus.textContent = '';
    orderDialog.showModal();
    orderQuantity.focus();
    return;
  }
  const pager=event.target.closest('[data-pager]');
  if (pager) {
    const page=Number(pager.dataset.page);
    if (pager.dataset.pager==='menu') gotoMenuPage(page);
    else if (!pager.disabled) {
      renderFresh(page);
      freshPagination.querySelector('[aria-current="page"]')?.focus({preventScroll:true});
      freshGrid.scrollIntoView({
        behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block:'start'
      });
    }
    return;
  }
  const qty=event.target.closest('[data-qty]');
  if (qty) { updateQty(qty.dataset.qty,Number(qty.dataset.delta));return; }
  const remove=event.target.closest('[data-remove]');
  if (remove) { delete cart[remove.dataset.remove];saveCart();renderCart();return; }
  const region=event.target.closest('[data-region-link]');
  if (region) { searchInput.value='';setCategory(region.dataset.regionLink);document.getElementById('menu').scrollIntoView({behavior:'smooth'});return; }
  const featured=event.target.closest('[data-featured-add]');
  if (featured) {addToCart('bun-bo');window.bootstrap?.Offcanvas.getOrCreateInstance(document.getElementById('cartDrawer')).show();}
});

orderForm.addEventListener('submit', event => {
  event.preventDefault();
  const id = orderDish.value;
  const quantity = orderQuantity.valueAsNumber;
  const nextQuantity = (cart[id] || 0) + quantity;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99 || nextQuantity > 99) {
    orderQuantity.setCustomValidity(
      nextQuantity > 99
        ? 'Mỗi món chỉ có thể đặt tối đa 99 phần.'
        : 'Vui lòng chọn số lượng từ 1 đến 99.',
    );
    orderQuantity.reportValidity();
    return;
  }
  orderQuantity.setCustomValidity('');
  addToCart(id, quantity);
  orderStatus.textContent = `Đã thêm ${quantity} phần ${allItems.get(id).name} vào giỏ hàng.`;
  orderQuantity.value = '1';
});
orderQuantity.addEventListener('input', () => orderQuantity.setCustomValidity(''));

document.getElementById('accountBtn').addEventListener('click',()=>toast('Mục tài khoản đang ở chế độ giao diện mẫu.'));
document.getElementById('checkoutButton').addEventListener('click',()=>toast('Đây là trang demo, chưa kết nối thanh toán thực tế.'));

// Initial render
renderMenu();
renderFresh();
renderCart();

const featuredDish = allItems.get('bun-bo');
document.querySelector('[data-featured-price]').textContent = priceText(featuredDish.price);

const requestedCategory = new URLSearchParams(location.search).get('category');
if (['all','north','central','south','drink','cake'].includes(requestedCategory)) {
  searchInput.value = '';
  setCategory(requestedCategory, {scroll:true});
} else if (['#central','#menu-central','#mien-trung'].includes(location.hash)) {
  setCategory('central', {scroll:true});
} else if (['#south','#menu-south','#mien-nam'].includes(location.hash)) {
  setCategory('south', {scroll:true});
}

// Bootstrap 5: hỗ trợ menu phân cấp 2 tầng bằng click và bàn phím.
const submenuToggle = document.querySelector('.submenu-toggle');
const submenuRoot = document.querySelector('.dropdown-submenu');
if (submenuToggle && submenuRoot) {
  submenuToggle.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    const expanded = submenuRoot.classList.toggle('show');
    submenuToggle.setAttribute('aria-expanded', String(expanded));
  });
}
document.querySelectorAll('[data-menu-category]').forEach(link => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const key = link.dataset.menuCategory;
    if (['all','north','central','south','drink','cake'].includes(key)) {
      searchInput.value = '';
      setCategory(key, {scroll:true});
      const section = key === 'drink' || key === 'cake' ? 'fresh' : 'menu';
      history.replaceState(null, '', `${location.pathname.split('/').pop() || 'menu.html'}?category=${encodeURIComponent(key)}#${section}`);
    }
    submenuRoot?.classList.remove('show');
    submenuToggle?.setAttribute('aria-expanded', 'false');
    const trigger = document.getElementById('menuDropdown');
    if (window.bootstrap && trigger) window.bootstrap.Dropdown.getOrCreateInstance(trigger).hide();
  });
});
// Banner tự chuyển ảnh, đồng thời hỗ trợ điều khiển bằng nút và chỉ báo.
const heroFrame = document.getElementById('heroFrame');
const heroImages = heroFrame ? [...heroFrame.querySelectorAll('.hero-artwork')] : [];
const heroIndicators = heroFrame ? [...heroFrame.querySelectorAll('.hero-indicator')] : [];
const heroArrow = document.getElementById('heroArrow');
let heroIndex = 0;

function showHeroSlide(index) {
  heroIndex = (index + heroImages.length) % heroImages.length;
  heroImages.forEach((image, imageIndex) => {
    const active = imageIndex === heroIndex;
    image.classList.toggle('active', active);
    image.setAttribute('aria-hidden', String(!active));
  });
  heroIndicators.forEach((indicator, indicatorIndex) => {
    const active = indicatorIndex === heroIndex;
    indicator.classList.toggle('active', active);
    if (active) indicator.setAttribute('aria-current', 'true');
    else indicator.removeAttribute('aria-current');
  });
}

if (heroImages.length && heroIndicators.length === heroImages.length) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let heroTimer;
  const startHeroTimer = () => {
    window.clearInterval(heroTimer);
    if (!reducedMotion) heroTimer = window.setInterval(() => showHeroSlide(heroIndex + 1), 5000);
  };

  heroArrow?.addEventListener('click', () => {
    showHeroSlide(heroIndex + 1);
    startHeroTimer();
  });
  heroIndicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      showHeroSlide(index);
      startHeroTimer();
    });
  });
  startHeroTimer();
}
