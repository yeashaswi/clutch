const paths = {
  zap: '<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
  bag: '<path d="M5 7h14l2 14H3L5 7Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
  truck: '<path d="M2 5h13v12H2zM15 9h4l3 4v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  store: '<path d="M4 10v11h16V10M3 10l2-6h14l2 6c0 4-5 4-6 1-1 3-5 3-6 0-1 3-6 3-6-1ZM10 21v-6h4v6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  package: '<path d="m12 3 9 5v9l-9 5-9-5V8l9-5Zm0 9 9-4m-9 4L3 8m9 4v10M7.5 5.5l9 5"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
document.querySelectorAll('[data-icon]').forEach(element => element.innerHTML = icon(element.dataset.icon));

const initialProducts = [
  {id:'esp32', name:'ESP32 DevKit V1', category:'Microcontrollers', seller:'Circuit House', price:399, stock:12, image:0, detail:'30-pin development board with Wi-Fi and Bluetooth.'},
  {id:'breadboard', name:'830-Point Breadboard', category:'Prototyping', seller:'Circuit House', price:119, stock:18, image:1, detail:'Full-size solderless board with two power rails.'},
  {id:'jumpers', name:'Jumper Wire Pack', category:'Prototyping', seller:'Proto Parts', price:89, stock:20, image:2, detail:'40 assorted male-to-male Dupont jumpers.'},
  {id:'servo', name:'SG90 Micro Servo', category:'Electromechanical', seller:'Proto Parts', price:149, stock:10, image:3, detail:'9 g servo with horn set for lightweight mechanisms.'},
  {id:'ultrasonic', name:'HC-SR04 Ultrasonic Sensor', category:'Sensors', seller:'Circuit House', price:95, stock:15, image:4, detail:'Distance sensor for obstacle detection and ranging.'},
  {id:'drive', name:'TT Motor & Wheel Kit', category:'Mechanical', seller:'Maker Garage', price:245, stock:8, image:5, detail:'Two geared DC motors and matching wheels.'},
  {id:'brackets', name:'Aluminium L-Bracket Set', category:'Mechanical', seller:'Maker Garage', price:109, stock:9, image:6, detail:'Four mounting brackets for robot frames and fixtures.'},
  {id:'fasteners', name:'M3 Screw & Nut Kit', category:'Mechanical', seller:'Maker Garage', price:135, stock:11, image:7, detail:'Assorted M3 machine screws, washers and nuts.'},
  {id:'ir', name:'IR Obstacle Sensor', category:'Sensors', seller:'Proto Parts', price:69, stock:0, image:8, detail:'Reflective infrared module with adjustable sensitivity.'},
  {id:'uno', name:'Arduino Uno R3', category:'Microcontrollers', seller:'Circuit House', price:390, stock:22, detail:'ATmega328P development board with USB cable.'},
  {id:'pico-w', name:'Raspberry Pi Pico W', category:'Microcontrollers', seller:'Gate Maker Supply', price:480, stock:16, detail:'RP2040 microcontroller with 2.4 GHz Wi-Fi.'},
  {id:'mg996r', name:'MG996R Metal Gear Servo', category:'Electromechanical', seller:'Proto Parts', price:310, stock:19, detail:'High-torque servo with a metal gear train.'},
  {id:'l298n', name:'L298N Dual Motor Driver', category:'Electromechanical', seller:'Circuit House', price:140, stock:26, detail:'Dual H-bridge board for two brushed DC motors.'},
  {id:'mpu6050', name:'MPU-6050 Motion Sensor', category:'Sensors', seller:'Circuit House', price:145, stock:18, detail:'Three-axis gyroscope and three-axis accelerometer.'},
  {id:'oled', name:'0.96-inch I²C OLED Display', category:'Prototyping', seller:'Gate Maker Supply', price:199, stock:14, detail:'128 × 64 monochrome display for compact builds.'},
  {id:'extrusion', name:'2020 Aluminium Extrusion', category:'Mechanical', seller:'Maker Garage', price:540, stock:9, detail:'Pair of 500 mm T-slot rails for chassis and fixtures.'},
  {id:'buck', name:'LM2596 Buck Converter', category:'Power', seller:'Proto Parts', price:99, stock:16, detail:'Adjustable DC step-down power module.'},
  {id:'holder', name:'4 × AA Battery Holder', category:'Power', seller:'Gate Maker Supply', price:55, stock:17, detail:'Switched battery holder with flying leads.'}
];

const $ = selector => document.querySelector(selector);
const money = value => new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR', maximumFractionDigits:0}).format(value);
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const storageKey = 'campus-circuit-v1';
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.cart && Array.isArray(saved.orders)) {
      return {...saved, listings:saved.listings ?? [], stockChanges:saved.stockChanges ?? {}, runs:saved.runs ?? {}, studentData:saved.studentData ?? {}};
    }
  } catch {}
  return {cart:{}, orders:[], listings:[], stockChanges:{}, runs:{}, studentData:{}};
}
let state = loadState();
function save() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}
window.addEventListener('storage', event => {
  if (event.key !== storageKey) return;
  state = loadState();
  refresh();
  if ($('#drawer').open && $('#drawer-title').textContent === 'Your cart') renderCart();
});
const allProducts = () => [...initialProducts, ...state.listings];
const categories = ['All parts', ...new Set(initialProducts.map(product => product.category))];
const sellers = [...new Set(initialProducts.map(product => product.seller))];
const accounts = [
  {id:'student-1', role:'student', name:'Student 01'},
  {id:'student-2', role:'student', name:'Student 02'},
  ...sellers.map((seller,index) => ({id:'shop-' + (index + 1), role:'shopkeeper', name:seller, seller})),
  {id:'delivery-1', role:'delivery', name:'Campus Van Team'}
];
const sessionKey = 'campus-circuit-demo-session';
function restoreAccount() {
  try { return accounts.find(entry => entry.id === sessionStorage.getItem(sessionKey)) || null; }
  catch { return null; }
}
let account = restoreAccount();
function studentData() {
  if (account?.role !== 'student') return {cart:{}};
  return state.studentData[account.id] ??= account.id === 'student-1'
    ? {cart:state.cart, preferredHostel:state.preferredHostel}
    : {cart:{}};
}
function populateAccounts() {
  $('#sign-in-error').hidden = true;
  $('#sign-in-account').innerHTML = accounts.filter(entry => entry.role === $('#sign-in-role').value).map(entry =>
    '<option value="' + entry.id + '">' + escapeHtml(entry.name) + '</option>'
  ).join('');
}
function signIn(form) {
  const fields = new FormData(form);
  const entry = accounts.find(candidate => candidate.id === fields.get('account') && candidate.role === fields.get('role'));
  if (fields.get('password') !== 'circuit-demo' || !entry) {
    $('#sign-in-error').textContent = 'Check the demo account and password.';
    $('#sign-in-error').hidden = false;
    $('#sign-in-password').focus();
    return false;
  }
  account = entry;
  sessionStorage.setItem(sessionKey, account.id);
  form.reset();
  populateAccounts();
  openAccount();
  return true;
}
function openAccount() {
  state = loadState();
  const isStudent = account?.role === 'student';
  const isShopkeeper = account?.role === 'shopkeeper';
  $('#sign-in').hidden = Boolean(account);
  $('#student-nav').hidden = !isStudent;
  $('#account-actions').hidden = !account;
  $('#open-cart').hidden = !isStudent;
  $('#account-name').textContent = account?.name ?? '';
  $('#shop-tabs').hidden = !isShopkeeper;
  $('#operations-label').textContent = isShopkeeper ? 'SHOPKEEPER' : 'DELIVERY PARTNER';
  $('#operations-title').textContent = isShopkeeper ? account.name : 'Van dispatch';
  $('#operations-description').textContent = isShopkeeper ? 'Prepare your shop’s parcels and manage stock.' : 'Load parcels, dispatch van runs and record hostel handoffs.';
  role = isShopkeeper ? 'shopkeeper' : 'driver';
  inventoryOpen = false;
  vanFilter = 'all';
  category = categories[0];
  $('#query').value = '';
  $('#catalog-shop').value = 'All shops';
  $('#sort').value = 'default';
  $('#order-search').value = '';
  $('#order-status').value = 'all';
  setView(isStudent ? 'shop' : account ? 'operations' : 'sign-in');
}
function signOut() {
  if ($('#drawer').open) $('#drawer').close();
  sessionStorage.removeItem(sessionKey);
  account = null;
  openAccount();
  $('#sign-in-title').focus();
}

const hostelGroups = [
  {label:'Men’s hostels', blocks:'A B C D E F G H J K L M N P Q R S T'.split(' ').map(letter => 'MH-' + letter)},
  {label:'Women’s hostels', blocks:'A B C D E F G H J'.split(' ').map(letter => 'LH-' + letter)}
];
const hostels = hostelGroups.flatMap(group => group.blocks);
const routes = [
  {id:'VAN-01', name:'Men’s hostel loop', blocks:hostelGroups[0].blocks, cutoff:660, window:'11:45 AM–12:30 PM'},
  {id:'VAN-02', name:'Women’s hostel loop', blocks:hostelGroups[1].blocks, cutoff:840, window:'2:40–3:20 PM'},
  {id:'VAN-03', name:'All-hostel evening run', blocks:hostels, cutoff:1035, window:'6:00–6:50 PM'}
];
const runStatus = ['Scheduled', 'Loading', 'En route', 'Completed'];
const runActions = ['Start loading', 'Dispatch van', 'Complete run'];
const statuses = ['Placed', 'Confirmed', 'Ready for pickup', 'On the van', 'Delivered'];
const nextAction = ['Confirm order', 'Mark packed', 'Load onto van', 'Mark delivered'];
const deliveryFee = subtotal => subtotal >= 999 ? 0 : 25;
let category = categories[0];
let view = 'shop';
let role = 'shopkeeper';
let vanFilter = 'all';
let inventoryOpen = false;
let toastTimer;

function notify(message) {
  $('#toast').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('#toast').textContent = ''; }, 2500);
}
function available(product) {
  let ordered = 0;
  for (const order of state.orders) {
    for (const parcel of order.parcels) {
      ordered += parcel.items.find(item => item.id === product.id)?.quantity ?? 0;
    }
  }
  return Math.max(0, product.stock + (state.stockChanges[product.id] || 0) - ordered);
}
function cartLines() {
  return allProducts().filter(product => studentData().cart[product.id] > 0)
    .map(product => ({...product, quantity:studentData().cart[product.id]}));
}
function amount(lines) {
  return lines.reduce((total, line) => total + line.price * line.quantity, 0);
}
function setQuantity(id, change) {
  if (account?.role !== 'student') return false;
  state = loadState();
  const cart = studentData().cart;
  const product = allProducts().find(item => item.id === id);
  if (!product) return false;
  const quantity = Math.max(0, (cart[id] || 0) + change);
  if (change > 0 && quantity > available(product)) {
    notify('You’ve reached the available quantity.');
    return false;
  }
  if (quantity) cart[id] = quantity;
  else delete cart[id];
  save();
  refresh();
  if ($('#drawer').open) renderCart();
  return true;
}

let spriteReady = false;
const sprite = new Image();
sprite.addEventListener('load', () => { spriteReady = true; renderProducts(); });
sprite.src = 'parts.webp';

function drawPart(canvas, type) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.translate(200, 95);
  ctx.rotate(-0.22);
  const rect = (x, y, w, h, color, radius = 3) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();
  };
  const circle = (x, y, r, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };
  ctx.shadowColor = '#14221b38';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 7;
  if (type === 0 || type === 4 || type === 8) {
    rect(-78,-36,156,72,type === 0 ? '#263b3e' : '#306b7d',8);
    ctx.shadowColor = 'transparent';
    if (type === 4) {
      for (const x of [-40,40]) {
        circle(x,0,27,'#c6d3d4'); circle(x,0,22,'#8c9c9e'); circle(x,0,17,'#3c5053');
        for(let i = -12; i <= 12; i += 4) circle(x+i,0,1.4,'#a9b9bc');
      }
    } else {
      rect(-63,-20,49,40,'#aebcbb',4); rect(8,-12,23,23,'#172326'); rect(62,-12,22,24,'#c9d7d7');
      for (let x = -64; x < 72; x += 10) {
        rect(x,-31,4,8,'#d9be7a',1); rect(x,23,4,8,'#d9be7a',1);
      }
      rect(30,14,14,8,'#6ca778');
    }
  } else if (type === 1) {
    rect(-102,-40,204,80,'#fbfcfa',7);
    ctx.shadowColor = 'transparent';
    rect(-96,-31,192,2,'#d57170'); rect(-96,30,192,2,'#718fbd');
    rect(-96,-3,192,6,'#d6dfda');
    for (let x = -88; x <= 88; x += 8) for (const y of [-24,-17,-10,10,17,24]) rect(x,y,3,3,'#778680',0);
  } else if (type === 2) {
    const colors = ['#dd6e60','#dba84b','#675bab','#459171','#5983bb','#514748'];
    colors.forEach((color,i) => {
      ctx.strokeStyle = color; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.ellipse(0, i*4-9, 79-i*4, 34-i*2, -0.08, 0, Math.PI*1.82); ctx.stroke();
      rect(54+i*5,20+i*4,25,7,'#253639',2);
    });
  } else if (type === 3) {
    rect(-72,-17,144,17,'#377ca8'); rect(-52,-33,104,66,'#265e99',9);
    ctx.shadowColor = 'transparent';
    rect(-37,-22,64,44,'#498fc8',4); circle(37,-11,15,'#dae6e5'); rect(28,-16,62,10,'#f3f4e9');
  } else if (type === 5) {
    for (const x of [-56,40]) {
      rect(x-34,-27,74,48,'#eabe51',7); rect(x-26,-15,55,27,'#f3cf62',4);
      circle(x+32,17,29,'#253332'); circle(x+32,17,17,'#66716b'); circle(x+32,17,6,'#d7aa46');
    }
  } else {
    for (const x of [-65,-20,26,68]) {
      rect(x-18,-23,35,53,'#9dadad',4); rect(x-14,-18,26,13,'#dae2e0');
      circle(x,-12,4,'#586b68'); circle(x,13,5,'#586b68');
    }
  }
}

function renderProducts() {
  const query = $('#query').value.trim().toLowerCase();
  const shop = $('#catalog-shop').value || 'All shops';
  let matching = allProducts().filter(product => (
    (category === categories[0] || category === product.category) &&
    (shop === 'All shops' || shop === product.seller) &&
    [product.name, product.detail, product.seller, product.category].some(value => value.toLowerCase().includes(query))
  ));
  const sort = $('#sort').value;
  if (sort === 'low') matching.sort((a,b) => a.price-b.price);
  if (sort === 'high') matching.sort((a,b) => b.price-a.price);
  if (sort === 'name') matching.sort((a,b) => a.name.localeCompare(b.name));
  $('#result-count').textContent = matching.length + (matching.length === 1 ? ' component' : ' components');
  $('#products').innerHTML = matching.map(product => {
    const stock = available(product);
    const hasImage = spriteReady && Number.isInteger(product.image) && product.image < 6;
    const position = (product.image % 3) * 50 + '% ' + Math.floor(product.image / 3) * 100 + '%';
    const photo = hasImage ? ' has-image" style="background-image:url(parts.webp);background-size:300% 200%;background-position:' + position : '';
    const art = Number.isInteger(product.image) ? '<canvas width="400" height="190" aria-hidden="true" data-part="' + product.image + '"></canvas>' : '<span class="part-placeholder" aria-hidden="true">' + icon('package') + '</span>';
    return '<article class="product"><div class="photo' + photo + '">' + art + '<span class="stock' + (stock ? '' : ' out') + '">' + (stock ? stock + ' in stock' : 'Out of stock') + '</span></div><div class="product-body"><h3>' + escapeHtml(product.name) + '</h3><div class="seller">' + icon('store') + escapeHtml(product.seller) + '</div><p>' + escapeHtml(product.detail) + '</p><div class="buy-row"><span class="price">' + money(product.price) + '</span><button class="button add" data-add="' + escapeHtml(product.id) + '" aria-label="Add ' + escapeHtml(product.name) + ' to cart"' + (stock > (studentData().cart[product.id] || 0) ? '' : ' disabled') + '>' + icon('plus') + ' Add</button></div></div></article>';
  }).join('') || '<div class="empty"><h3>No components found</h3><p>Try another part name or clear your filters.</p><button class="button secondary" data-clear>Clear filters</button></div>';
  document.querySelectorAll('.photo:not(.has-image) canvas').forEach(canvas => drawPart(canvas, Number(canvas.dataset.part)));
}
function renderCategories() {
  $('#categories').innerHTML = categories.map(label => '<button class="pill' + (label === category ? ' selected' : '') + '" aria-pressed="' + (label === category) + '" data-category="' + label + '">' + label + '</button>').join('');
}
function setView(name) {
  if (!account) name = 'sign-in';
  else if (account.role === 'student') name = name === 'orders' ? 'orders' : 'shop';
  else name = 'operations';
  view = name;
  for (const id of ['shop','orders','operations']) $('#' + id).hidden = id !== view;
  document.querySelectorAll('.nav').forEach(button => {
    const active = button.dataset.view === view;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
  refresh();
  window.scrollTo({top:0,behavior:'instant'});
}
function refresh() {
  $('#cart-count').textContent = cartLines().reduce((count,item) => count+item.quantity,0);
  if (view === 'shop') { renderCategories(); renderProducts(); }
  if (view === 'orders') renderOrders();
  if (view === 'operations') renderOperations();
}

function renderReceipt(subtotal) {
  const fee = deliveryFee(subtotal);
  return '<div class="receipt"><div class="bill"><span>Subtotal</span><span>' + money(subtotal) + '</span></div><div class="bill"><span>Campus delivery</span><span>' + (fee ? money(fee) : 'Free') + '</span></div><div class="bill total"><span>Total</span><span>' + money(subtotal + fee) + '</span></div></div>';
}
function renderCart() {
  $('#drawer-title').textContent = 'Your cart';
  const lines = cartLines();
  $('#drawer-body').innerHTML = lines.length ? lines.map(product => '<div class="cart-item"><div><strong>' + escapeHtml(product.name) + '</strong><p>' + product.seller + ' · ' + money(product.price) + ' each</p></div><div class="quantity"><button class="icon-button" data-quantity="' + product.id + '" data-change="-1" aria-label="Remove one ' + escapeHtml(product.name) + '">' + icon('minus') + '</button><strong>' + product.quantity + '</strong><button class="icon-button" data-quantity="' + product.id + '" data-change="1" aria-label="Add one ' + escapeHtml(product.name) + '"' + (product.quantity >= available(product) ? ' disabled' : '') + '>' + icon('plus') + '</button></div></div>').join('') + renderReceipt(amount(lines)) + '<p class="cart-note">Free campus delivery on orders of ₹999 or more.</p><button class="button full" data-checkout>Continue to checkout</button>' : '<div class="empty"><h3>Your cart is empty</h3><p>Add some components to get started.</p><button class="button secondary" data-close>Keep browsing</button></div>';
}
const istClock = new Intl.DateTimeFormat('en-GB', {
  timeZone:'Asia/Kolkata', year:'numeric', month:'2-digit', day:'2-digit',
  hour:'numeric', minute:'numeric', hourCycle:'h23'
});
const dateLabel = new Intl.DateTimeFormat('en-IN',{timeZone:'UTC', day:'numeric', month:'short'});
function campusDate(now) {
  const parts = Object.fromEntries(istClock.formatToParts(now).map(({type,value}) => [type,value]));
  return {day:Date.UTC(+parts.year,+parts.month-1,+parts.day), minutes:+parts.hour*60 + +parts.minute};
}
function runChoices(hostel, now = new Date()) {
  const today = campusDate(now);
  return [0,1].flatMap(offset => {
    const day = today.day + offset * 864e5;
    return routes.filter(route => route.blocks.includes(hostel) && (offset || today.minutes < route.cutoff))
      .map(route => {
        const key = new Date(day).toISOString().slice(0,10) + ':' + route.id;
        return {key,route,label:dateLabel.format(day) + ' · ' + route.window + ' IST'};
      })
      .filter(option => !state.runs[option.key]);
  });
}
function updateRunChoices() {
  const hostel = $('#checkout-hostel').value;
  const options = runChoices(hostel);
  $('#checkout-run').innerHTML = options.length ? options.map(({key,route,label}) =>
    '<option value="' + key + '">' + route.name + ' · ' + label + '</option>'
  ).join('') : '<option value="">' + (hostel ? 'No delivery slots available' : 'Select a hostel block first') + '</option>';
  $('#checkout-run').disabled = !options.length;
  $('#place-order').disabled = !options.length;
}
function renderCheckout() {
  const lines = cartLines();
  if (!lines.length) { renderCart(); return; }
  $('#drawer-title').textContent = 'Hostel checkout';
  const blocks = hostelGroups.map(group => '<optgroup label="' + group.label + '">' + group.blocks.map(block =>
    '<option' + (studentData().preferredHostel === block ? ' selected' : '') + '>' + block + '</option>'
  ).join('') + '</optgroup>').join('');
  $('#drawer-body').innerHTML = '<form id="checkout-form" class="checkout"><p class="note">Demo checkout. Orders go to hostel reception and no payment is collected.</p><label>Hostel block<select id="checkout-hostel" name="hostel" required><option value="">Select your block</option>' + blocks + '</select></label><label>Delivery slot<select id="checkout-run" name="run" required></select></label>' + renderReceipt(amount(lines)) + '<button class="button full" id="place-order" type="submit">Place demo order</button><button class="button secondary full" type="button" data-back>Back to cart</button></form>';
  updateRunChoices();
  $('#checkout-hostel').focus();
}
function placeOrder(form) {
  if (account?.role !== 'student') return;
  state = loadState();
  const lines = cartLines();
  if (!lines.length) { renderCart(); return; }
  if (lines.some(product => product.quantity > available(product))) {
    renderCart();
    notify('Stock changed. Update your cart quantities.');
    return;
  }
  const fields = new FormData(form);
  const hostel = fields.get('hostel');
  if (!hostels.includes(hostel)) return;
  const run = runChoices(hostel).find(option => option.key === fields.get('run'));
  if (!run) {
    updateRunChoices();
    notify('That delivery slot has closed. Choose another slot.');
    return;
  }
  const id = 'CL-' + String(state.orders.length + 1001);
  const parcels = sellers.filter(seller => lines.some(item => item.seller === seller)).map(seller => ({
    seller, status:0, items:lines.filter(item => item.seller === seller).map(({id,name,price,quantity}) => ({id,name,price,quantity}))
  }));
  const subtotal = amount(lines);
  state.orders.unshift({id,student:account.id,hostel,run:run.key,slot:run.label,total:subtotal+deliveryFee(subtotal),parcels});
  studentData().preferredHostel = hostel;
  studentData().cart = {};
  save();
  $('#drawer').close();
  setView('orders');
  notify('Demo order ' + id + ' placed.');
}

function lineItems(items) {
  return '<ul>' + items.map(item => '<li>' + escapeHtml(item.name) + ' × ' + item.quantity + '</li>').join('') + '</ul>';
}
function parcelProgress(parcel) {
  return '<p><strong>' + escapeHtml(parcel.seller) + '</strong> · ' + statuses[parcel.status] + '</p>' + lineItems(parcel.items) + '<div class="progress" aria-label="Parcel delivery progress">' + statuses.map((status,index) => '<span class="step' + (index === parcel.status ? ' current' : index < parcel.status ? ' done' : '') + '"' + (index === parcel.status ? ' aria-current="step"' : '') + '>' + status + '</span>').join('') + '</div>';
}
function renderOrders() {
  const query = $('#order-search').value.trim().toLowerCase();
  const status = $('#order-status').value || 'all';
  const ownOrders = state.orders.filter(order => (order.student || 'student-1') === account?.id);
  const matching = ownOrders.filter(order => {
    const delivered = order.parcels.every(parcel => parcel.status === 4);
    const terms = [order.id, order.hostel, ...order.parcels.flatMap(parcel => [parcel.seller, ...parcel.items.map(item => item.name)])];
    return terms.some(term => term.toLowerCase().includes(query)) &&
      (status === 'all' || delivered === (status === 'delivered'));
  });
  $('#order-list').innerHTML = matching.map(order => {
    const slowest = Math.min(...order.parcels.map(parcel => parcel.status));
    const route = routes.find(route => order.run?.endsWith(':' + route.id));
    return '<article class="record"><div class="record-head"><h3>' + escapeHtml(order.id) + '</h3><span class="badge">' + statuses[slowest] + '</span></div><p>' + escapeHtml(order.hostel) + ' reception · ' + escapeHtml(order.slot) + '</p>' + (route ? '<p>' + route.name + ' · ' + runStatus[state.runs[order.run] || 0] + '</p>' : '') + order.parcels.map(parcelProgress).join('') + '<p><strong>Order total ' + money(order.total) + '</strong></p></article>';
  }).join('') || (ownOrders.length ? '<div class="empty"><h3>No matching orders</h3><p>Try a different search or status.</p></div>' : '<div class="empty"><h3>No orders yet</h3><p>Place a demo order to see its delivery progress here.</p><button class="button" data-view="shop">Browse components</button></div>');
}
function options(values,selected) {
  return values.map(value => '<option' + (value === selected ? ' selected' : '') + '>' + escapeHtml(value) + '</option>').join('');
}
function parcelCard({order,parcel,index}, canAdvance) {
  return '<article class="record parcel-card"><div class="record-head"><h3>' + escapeHtml(order.id) + ' · ' + escapeHtml(parcel.seller) + '</h3><span class="badge">' + statuses[parcel.status] + '</span></div><p>' + escapeHtml(order.hostel) + ' reception · ' + escapeHtml(order.slot) + '</p>' + lineItems(parcel.items) + (canAdvance ? '<button class="button" data-advance="' + escapeHtml(order.id) + '" data-parcel="' + index + '" data-status="' + parcel.status + '">' + nextAction[parcel.status] + '</button>' : '') + '</article>';
}
function renderOperations() {
  document.querySelectorAll('[data-role]').forEach(button => {
    const selected = button.dataset.role === role;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  const queue = state.orders.flatMap(order => order.parcels.map((parcel,index) => ({order,parcel,index})));
  if (role === 'inventory') { renderInventory(); return; }
  if (role === 'driver') { renderDispatch(queue); return; }
  const matching = queue.filter(({parcel}) => parcel.seller === account.seller);
  const groups = [
    ['To prepare', matching.filter(({parcel}) => parcel.status < 2)],
    ['Awaiting pickup', matching.filter(({parcel}) => parcel.status === 2)],
    ['With the van or delivered', matching.filter(({parcel}) => parcel.status > 2)]
  ];
  $('#ops-content').innerHTML = groups.filter(([,list]) => list.length).map(([title,list]) =>
    '<section class="queue-group"><h2>' + title + ' <span class="badge">' + list.length + '</span></h2>' + list.map(entry => parcelCard(entry,entry.parcel.status < 2)).join('') + '</section>'
  ).join('') + (matching.length ? '' : '<div class="empty"><h3>No shop orders yet</h3><p>New demo orders for this shop will appear here.</p></div>');
}
function renderInventory() {
  const seller = account.seller;
  const inventory = allProducts().filter(product => product.seller === seller);
  const form = '<form id="listing-form" class="checkout listing-form record"' + (inventoryOpen ? '' : ' hidden') + '><label>Component name<input name="name" maxlength="75" required></label><label>Category<select name="category">' + options(categories.slice(1)) + '</select></label><label>Price (₹)<input type="number" name="price" min="1" max="99999" step="1" required></label><label>Starting stock<input type="number" name="stock" min="0" max="9999" step="1" required value="0"></label><label class="wide">Specifications<input name="detail" maxlength="160" required></label><button class="button" type="submit">Publish component</button></form>';
  const rows = inventory.map(product => {
    const stock = available(product);
    const name = escapeHtml(product.name);
    return '<tr><th scope="row">' + name + '<small>' + escapeHtml(product.category) + '</small></th><td>' + money(product.price) + '</td><td><form class="stock-form" data-stock-product="' + escapeHtml(product.id) + '"><label class="sr-only" for="stock-' + escapeHtml(product.id) + '">Available stock for ' + name + '</label><input id="stock-' + escapeHtml(product.id) + '" name="stock" type="number" inputmode="numeric" min="0" max="9999" step="1" required value="' + stock + '"><button class="button secondary" type="submit">Update</button></form></td></tr>';
  }).join('');
  $('#ops-content').innerHTML = '<div class="record-head"><h2>Available stock</h2><button class="button" id="toggle-listing" aria-expanded="' + inventoryOpen + '" aria-controls="listing-form">' + (inventoryOpen ? 'Close form' : 'Add component') + '</button></div>' + form +
    '<div class="inventory-table"><table><caption class="sr-only">' + escapeHtml(seller) + ' inventory</caption><thead><tr><th scope="col">Component</th><th scope="col">Price</th><th scope="col">Available stock</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
}
function inventorySubmit(form) {
  if (account?.role !== 'shopkeeper') return;
  const fields = new FormData(form);
  const stock = Number(fields.get('stock'));
  if (!Number.isInteger(stock) || stock < 0 || stock > 9999 || fields.get('stock') === '') return;
  state = loadState();
  const seller = account.seller;
  if (form.id === 'listing-form') {
    const name = String(fields.get('name') || '').trim();
    const detail = String(fields.get('detail') || '').trim();
    const category = fields.get('category');
    const price = Number(fields.get('price'));
    if (!name || name.length > 75 || !detail || detail.length > 160 || !categories.slice(1).includes(category) || !Number.isInteger(price) || price < 1 || price > 99999) {
      notify('Enter a component name, specifications and a valid price.');
      return;
    }
    state.listings.push({id:'listing-' + Date.now() + '-' + state.listings.length,name,detail,category,price,stock,seller});
    inventoryOpen = false;
    notify('Component published.');
  } else {
    const product = allProducts().find(item => item.id === form.dataset.stockProduct && item.seller === seller);
    if (!product) return;
    state.stockChanges[product.id] = (state.stockChanges[product.id] || 0) + stock - available(product);
    notify('Available stock updated.');
  }
  save();
  renderOperations();
}
function canMoveRun(stage, manifest) {
  if (!manifest.length || stage >= 3) return false;
  if (stage === 1) return manifest.every(({parcel}) => parcel.status >= 3);
  if (stage === 2) return manifest.every(({parcel}) => parcel.status === 4);
  return true;
}
function renderDispatch(queue) {
  const routeOptions = '<option value="all">All routes</option>' + routes.map(route =>
    '<option value="' + route.id + '"' + (vanFilter === route.id ? ' selected' : '') + '>' + route.name + '</option>'
  ).join('');
  const keys = [...new Set(queue.map(({order}) => order.run).filter(Boolean))].sort();
  const cards = keys.map(key => {
    const route = routes.find(route => key.endsWith(':' + route.id));
    if (!route || (vanFilter !== 'all' && route.id !== vanFilter)) return '';
    const manifest = queue.filter(({order}) => order.run === key).sort((a,b) => a.order.hostel.localeCompare(b.order.hostel));
    const stage = state.runs[key] || 0;
    const disabled = !canMoveRun(stage,manifest);
    const completed = manifest.filter(({parcel}) => parcel.status === 4).length;
    const control = stage === 3 ? '' : '<button class="button" data-run="' + escapeHtml(key) + '" data-stage="' + stage + '"' + (disabled ? ' disabled' : '') + '>' + runActions[stage] + '</button>';
    const hint = disabled && stage === 1 ? 'Load every parcel before dispatch.' : disabled && stage === 2 ? 'Mark every parcel delivered to complete this run.' : '';
    return '<section class="manifest"><div class="record-head"><div><h2>' + route.name + '</h2><p>' + escapeHtml(manifest[0].order.slot) + ' · ' + completed + ' of ' + manifest.length + ' parcels delivered</p></div><span class="badge">' + runStatus[stage] + '</span></div><div class="manifest-actions">' + control + (hint ? '<small>' + hint + '</small>' : '') + '</div>' +
      manifest.map(entry => parcelCard(entry,(stage === 1 && entry.parcel.status === 2) || (stage === 2 && entry.parcel.status === 3))).join('') + '</section>';
  }).join('');
  const legacy = vanFilter === 'all' ? queue.filter(({order,parcel}) => !order.run && parcel.status >= 2) : [];
  $('#ops-content').innerHTML = '<div class="ops-filter"><label for="van-filter">Route</label><select id="van-filter">' + routeOptions + '</select></div>' + cards +
    (legacy.length ? '<section class="queue-group"><h2>Earlier orders</h2>' + legacy.map(entry => parcelCard(entry,entry.parcel.status < 4)).join('') + '</section>' : '') +
    (!cards && !legacy.length ? '<div class="empty"><h3>No runs with orders</h3><p>Place a demo order to add its parcels to a route manifest.</p></div>' : '');
}
function advanceRun(button) {
  if (account?.role !== 'delivery' || role !== 'driver') return;
  state = loadState();
  const key = button.dataset.run;
  const stage = state.runs[key] || 0;
  const manifest = state.orders.filter(order => order.run === key).flatMap(order => order.parcels.map(parcel => ({parcel})));
  if (stage !== Number(button.dataset.stage) || !canMoveRun(stage,manifest)) { refresh(); return; }
  state.runs[key] = stage + 1;
  save();
  refresh();
  notify('Van run · ' + runStatus[stage + 1]);
}
function advance(button) {
  state = loadState();
  const order = state.orders.find(item => item.id === button.dataset.advance);
  const parcel = order?.parcels[Number(button.dataset.parcel)];
  if (!parcel || parcel.status !== Number(button.dataset.status)) { refresh(); return; }
  const stage = state.runs[order.run] || 0;
  const shopCanAdvance = account?.role === 'shopkeeper' && role === 'shopkeeper' && parcel.status < 2 && account.seller === parcel.seller;
  const vanCanAdvance = account?.role === 'delivery' && role === 'driver' && (parcel.status === 2 || parcel.status === 3) &&
    (!order.run || (parcel.status === 2 && stage === 1) || (parcel.status === 3 && stage === 2));
  if (!shopCanAdvance && !vanCanAdvance) return;
  parcel.status++;
  save();
  refresh();
  notify(order.id + ' · ' + parcel.seller + ' · ' + statuses[parcel.status]);
}

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (button.id === 'sign-out') { signOut(); return; }
  if (!account) return;
  if (data.view) setView(data.view);
  if (data.category) { category = data.category; renderCategories(); renderProducts(); }
  if (data.add && setQuantity(data.add,1)) notify('Added to your cart.');
  if (data.quantity) {
    setQuantity(data.quantity,Number(data.change));
    const controls = Array.from(document.querySelectorAll('[data-quantity]')).filter(control => control.dataset.quantity === data.quantity && !control.disabled);
    (controls.find(control => control.dataset.change === data.change) || controls[0] || $('[data-checkout]') || $('[data-close]'))?.focus();
  }
  if ('clear' in data) { category = categories[0]; $('#query').value = ''; $('#sort').value = 'default'; $('#catalog-shop').value = 'All shops'; renderCategories(); renderProducts(); }
  if (account.role === 'shopkeeper' && ['shopkeeper','inventory'].includes(data.role)) { role = data.role; inventoryOpen = false; renderOperations(); }
  if (button.id === 'toggle-listing') {
    inventoryOpen = !inventoryOpen;
    renderOperations();
    (inventoryOpen ? $('#listing-form input') : $('#toggle-listing')).focus();
  }
  if (data.run) advanceRun(button);
  if (data.advance) advance(button);
  if ('checkout' in data) renderCheckout();
  if ('back' in data) { renderCart(); $('[data-checkout]')?.focus(); }
  if ('close' in data || button.id === 'close-drawer') $('#drawer').close();
  if (button.id === 'open-cart' && account.role === 'student') { renderCart(); $('#drawer').showModal(); }
  if (button.id === 'browse') $('#catalog').scrollIntoView({block:'start'});
});
document.addEventListener('change', event => {
  if (event.target.id === 'sign-in-role') populateAccounts();
  if (event.target.id === 'checkout-hostel') updateRunChoices();
  if (event.target.id === 'van-filter') {
    vanFilter = event.target.value;
    renderOperations();
    $('#van-filter').focus();
  }

});
document.addEventListener('submit', event => {
  const form = event.target;
  if (form.id === 'sign-in-form') { event.preventDefault(); signIn(form); return; }
  if (form.id === 'checkout-form') { event.preventDefault(); placeOrder(form); }
  if (role === 'inventory' && (form.id === 'listing-form' || form.dataset.stockProduct)) {
    event.preventDefault();
    inventorySubmit(form);
  }
});
$('#query').addEventListener('input', renderProducts);
$('#sort').addEventListener('change', renderProducts);
$('#catalog-shop').innerHTML = options(['All shops', ...sellers]);
$('#catalog-shop').addEventListener('change', renderProducts);
$('#order-search').addEventListener('input', renderOrders);
$('#order-status').addEventListener('change', renderOrders);
populateAccounts();
openAccount();
