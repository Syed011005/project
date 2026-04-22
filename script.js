/* ── K2 ELECTRO WORLD — script.js ── */

/* ─────────────────────────────────────────
   PRODUCT DATABASE (all products, all pages)
   ───────────────────────────────────────── */
const PRODUCTS = [
  /* TVs */
  { id:'p1',  name:'32 Inch Television',      cat:'Televisions',       img:'32inch.png',   page:'tv.html',              specs:'HD Ready • Smart LED',                       desc:'Perfect for bedrooms and small halls. HD Ready Smart LED TV with built-in streaming apps and clear picture quality at an affordable price.' },
  { id:'p2',  name:'43 Inch Television',      cat:'Televisions',       img:'43inch.png',   page:'tv.html',              specs:'FHD • 4K • QLED • OLED',                     desc:'The most popular size for living rooms. Available in Full HD, 4K, QLED and OLED variants from top brands. Great balance of size and value.' },
  { id:'p3',  name:'55 Inch Television',      cat:'Televisions',       img:'55inch.png',   page:'tv.html',              specs:'4K • QLED • OLED',                           desc:'Cinematic experience at home. 4K Ultra HD with Dolby Vision and HDR support. Available in QLED and OLED options for stunning visuals.' },
  { id:'p4',  name:'65 Inch Television',      cat:'Televisions',       img:'65inch.png',   page:'tv.html',              specs:'4K • QLED • OLED • Mini-LED',                desc:'Large screen for home theatres. Exceptional brightness, contrast and colour accuracy. Mini-LED models offer the best picture quality.' },
  { id:'p5',  name:'85 Inch Television',      cat:'Televisions',       img:'85inch.png',   page:'tv.html',              specs:'4K • QLED • OLED',                           desc:'Premium large format TV for spacious living rooms and home cinema setups. Immersive viewing with top-tier audio and visual performance.' },
  { id:'p6',  name:'100 Inch Television',     cat:'Televisions',       img:'100inch.png',  page:'tv.html',              specs:'4K • QLED • OLED • Mini-LED',                desc:'The ultimate home theatre statement. Massive 100-inch display with the latest panel technology for an unmatched viewing experience.' },
  /* Refrigerators */
  { id:'p7',  name:'Single Door Refrigerator',cat:'Refrigerators',     img:'sd1.avif',     page:'refrigerator.html',    specs:'183 L • Direct Cool • Energy Efficient',     desc:'Ideal for bachelors and small families. Direct cool technology with a separate freezer compartment, low power consumption and simple controls.' },
  { id:'p8',  name:'Double Door Refrigerator',cat:'Refrigerators',     img:'ff1.avif',     page:'refrigerator.html',    specs:'232–284 L • Frost Free • Smart Cooling',     desc:'No frost build-up, no manual defrosting. Smart cooling keeps food fresher for longer. Ideal for families of 3–5 members.' },
  { id:'p9',  name:'Convertible Refrigerator',cat:'Refrigerators',     img:'cbu1.avif',    page:'refrigerator.html',    specs:'298–466 L • Convertible Modes',              desc:'Switch between freezer and fridge modes as needed. Multiple convertible zones adapt to your changing storage needs across seasons.' },
  { id:'p10', name:'Side By Side Refrigerator',cat:'Refrigerators',    img:'sbs1.avif',    page:'refrigerator.html',    specs:'500–700 L • Inverter Compressor',            desc:'Premium refrigerator with equal-width fridge and freezer side by side. Inverter compressor for energy efficiency and quiet operation.' },
  { id:'p11', name:'French Door Refrigerator',cat:'Refrigerators',     img:'fdr1.avif',    page:'refrigerator.html',    specs:'450–650 L • Multi Air Flow',                 desc:'Elegant French door design with wide fridge section at top and freezer below. Multi air flow keeps every corner at the right temperature.' },
  { id:'p12', name:'Triple Door Refrigerator',cat:'Refrigerators',     img:'tdr1.avif',    page:'refrigerator.html',    specs:'240–350 L • Convertible Zones',              desc:'Three separate compartments for fridge, freezer and a convertible zone. Excellent organisation and food preservation for large families.' },
  { id:'p13', name:'Mini Fridge',             cat:'Refrigerators',     img:'mf1.avif',     page:'refrigerator.html',    specs:'45–95 L • Compact & Portable',               desc:'Compact and portable refrigerator for offices, dorm rooms, bedrooms or small kitchens. Stylish design that fits anywhere.' },
  { id:'p14', name:'Wine Cooler',             cat:'Refrigerators',     img:'wc1.avif',     page:'refrigerator.html',    specs:'20–80 Bottles • Temperature Control',        desc:'Dedicated wine storage with precise temperature and humidity control. UV-protected glass door to preserve your collection in perfect condition.' },
  /* ACs */
  { id:'p15', name:'Split AC',                cat:'Air Conditioners',  img:'ac1.jpg',      page:'ac.html',              specs:'2.0 Ton • Inverter • Multi-stage filters',   desc:'Powerful split AC with inverter technology for energy savings up to 50%. Multi-stage filtration purifies indoor air. 5-star rated models available.' },
  { id:'p16', name:'Tower AC',                cat:'Air Conditioners',  img:'tower.png',    page:'ac.html',              specs:'1.5 Ton • High BEE Rating',                  desc:'Sleek tower design that blends with modern interiors. 360° air throw for uniform cooling across large rooms. High BEE energy rating.' },
  { id:'p17', name:'Air Cooler',              cat:'Air Conditioners',  img:'cooler.png',   page:'ac.html',              specs:'3000–4000 m³/h • 30–55 L',                  desc:'Cost-effective cooling for dry climates. Large water tank for all-day operation. Powerful airflow with humidity control for comfortable cooling.' },
  /* Washing Machines */
  { id:'p18', name:'Washer',                  cat:'Washing Machines',  img:'wash1.png',    page:'washing-machine.html', specs:'6–9 kg • Washer Only • Low Power',           desc:'Basic washer for essential laundry needs. Gentle on fabrics with multiple wash programs. Low water and power consumption.' },
  { id:'p19', name:'Semi Automatic',          cat:'Washing Machines',  img:'sm1.avif',     page:'washing-machine.html', specs:'6.5–12 kg • Twin Tub • Durable',            desc:'Twin tub design with separate wash and spin. Great value for money with manual control over wash cycles. Very durable and easy to repair.' },
  { id:'p20', name:'Top Load',                cat:'Washing Machines',  img:'tl1.avif',     page:'washing-machine.html', specs:'7–10 kg • Fully Automatic • Smart Wash',    desc:'Fully automatic top loader with smart wash programs. Easy loading without bending. Multiple wash modes for all fabric types.' },
  { id:'p21', name:'Front Load',              cat:'Washing Machines',  img:'fl1.avif',     page:'washing-machine.html', specs:'7–12 kg • Inverter Motor • Premium Wash',   desc:'Premium washing with inverter motor technology. Gentle tumble action for better fabric care. Higher spin speeds for faster drying.' },
  /* Kitchen */
  { id:'p22', name:'Gas Stove',               cat:'Kitchen Appliances',img:'cook.png',     page:'kitchen.html',         specs:'2–4 Burners • Auto Ignition • Toughened Glass',desc:'Toughened glass top gas stove with auto ignition for safety and convenience. Multiple burner configurations to suit your cooking style.' },
  { id:'p23', name:'Mixer Grinder',           cat:'Kitchen Appliances',img:'mix.png',      page:'kitchen.html',         specs:'500–750 W • Multiple Jars',                 desc:'Powerful motor with stainless steel jars for grinding, mixing and blending. Multiple speed settings and safety lock for daily kitchen use.' },
  { id:'p24', name:'Air Fryer',               cat:'Kitchen Appliances',img:'air.png',      page:'kitchen.html',         specs:'4 L • 1500 W',                               desc:'Cook crispy and healthy food using up to 80% less oil. Large 4-litre capacity with digital controls and multiple preset cooking modes.' },
  { id:'p25', name:'Convection Microwave',    cat:'Kitchen Appliances',img:'mic.png',      page:'kitchen.html',         specs:'900–1400 W • Bake • Grill • Roast • 20–32 L',desc:'Versatile microwave that bakes, grills and roasts like a full oven. Pre-set recipe modes, auto cook menus and child safety lock.' },
  { id:'p28', name:'Grill Microwave',         cat:'Kitchen Appliances',img:'gril.png',     page:'kitchen.html',         specs:'800–1200 W • Grill + Microwave',             desc:'Combination of microwave and grilling in one appliance. Get crispy grilled results with the speed of microwave cooking.' },
  { id:'p29', name:'Solo Microwave',          cat:'Kitchen Appliances',img:'solo.png',     page:'kitchen.html',         specs:'700–1000 W • Reheat & Defrost',              desc:'Simple and efficient for everyday reheating and defrosting. Compact size fits any kitchen counter. Energy-efficient operation.' },
  { id:'p30', name:'Water Purifier',          cat:'Kitchen Appliances',img:'wp1.png',      page:'kitchen.html',         specs:'RO • UV • UF • 7–10 L Storage',             desc:'Multi-stage purification with RO, UV and UF technology. TDS controller ensures optimal mineral retention. 7–10 L storage tank.' },
  { id:'p31', name:'Water Dispenser',         cat:'Kitchen Appliances',img:'wd1.png',      page:'kitchen.html',         specs:'Hot & Cold • Compressor Cooling',            desc:'Instant hot and cold water dispenser with compressor cooling for chilled water. Available in bottle-top and bottle-less variants.' },
  { id:'p32', name:'Rice Cooker',             cat:'Kitchen Appliances',img:'cok.png',      page:'kitchen.html',         specs:'1–2 L • Auto Cook • Keep Warm',              desc:'Auto cook and keep warm function ensures perfectly cooked rice every time. Compact size with non-stick inner bowl for easy cleaning.' },
  { id:'p33', name:'Electric Kettle',         cat:'Kitchen Appliances',img:'elec1.jpg',    page:'kitchen.html',         specs:'1–1.7 L • 1500–2000 W • Fast Boil',         desc:'Boils water in under 3 minutes. Cordless design, auto shut-off and boil-dry protection for safety. Stainless steel interior.' },
  { id:'p34', name:'Wet Grinder',             cat:'Kitchen Appliances',img:'wet1.png',     page:'kitchen.html',         specs:'2–5 L • Stone Grinding • Heavy Duty',        desc:'Traditional stone grinding for idli, dosa and other South Indian dishes. Heavy duty motor for continuous use. Easy-tilt drum for cleaning.' },
  /* Small */
  { id:'p35', name:'Geyser (Storage)',        cat:'Small Appliances',  img:'gy1.jpg',      page:'small.html',           specs:'10–25 L • Storage • Energy Efficient',       desc:'Storage water heater with multiple capacity options. Advanced insulation keeps water hot for hours. Multiple safety features including pressure relief valve.' },
  { id:'p36', name:'Room Heater',             cat:'Small Appliances',  img:'heater.png',   page:'small.html',           specs:'1000–2000 W • Fan / Oil Filled',             desc:'Fan heater for instant warmth and oil-filled radiator for sustained heating. Thermostat control, overheat protection and silent operation.' },
  { id:'p37', name:'Iron Box',                cat:'Small Appliances',  img:'iron1.jpg',    page:'small.html',           specs:'Dry / Steam • Non-Stick Soleplate',          desc:'Steam iron with non-stick soleplate glides smoothly over all fabric types. Powerful steam burst for stubborn creases. Auto shut-off safety feature.' },
  { id:'p38', name:'Table Fan',               cat:'Small Appliances',  img:'tf1.png',      page:'small.html',           specs:'High Speed • Compact • Low Power',           desc:'Compact table fan for personal cooling. High-speed air delivery with 3 speed settings. Ideal for desks, bedrooms and kitchens.' },
  { id:'p39', name:'Pedestal Fan',            cat:'Small Appliances',  img:'pf1.png',      page:'small.html',           specs:'Height Adjustable • Wide Air Throw',         desc:'Adjustable height pedestal fan for room-wide cooling. Oscillation mode, timer and remote control available in premium models.' },
  { id:'p40', name:'Wall Fan',                cat:'Small Appliances',  img:'wf1.png',      page:'small.html',           specs:'Oscillation • Space Saving',                 desc:'Space-saving wall-mounted fan with oscillation for wide area coverage. Ideal for kitchens, garages and rooms with limited floor space.' },
  { id:'p41', name:'Ceiling Fan',             cat:'Small Appliances',  img:'cf1.png',      page:'small.html',           specs:'BLDC / Standard • Energy Efficient',         desc:'BLDC ceiling fans consume up to 65% less electricity than standard fans. Available in multiple designs, sizes and finishes to suit your décor.' },
  { id:'p42', name:'Instant Geyser',          cat:'Small Appliances',  img:'instant1.png', page:'small.html',           specs:'1–3 L • Fast Heating • Compact',             desc:'Compact instant water heater that heats water in seconds. Ideal for kitchen sinks and small bathrooms. Space-saving wall-mount design.' },
  { id:'p43', name:'Dry Iron',                cat:'Small Appliances',  img:'dry1.png',     page:'small.html',           specs:'750–1000 W • Non-Stick Soleplate',           desc:'Lightweight dry iron with scratch-resistant non-stick soleplate. Quick heating, multiple temperature settings and comfortable grip handle.' },
];

const WA_NUMBER = '916366631382';

/* ─────────────────────────────────────────
   MODAL
   ───────────────────────────────────────── */
function openModal(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  const modal = document.getElementById('product-modal');
  if (!modal) return;
  document.getElementById('modal-image').src = p.img;
  document.getElementById('modal-image').alt = p.name;
  document.getElementById('modal-title').textContent = p.name;
  document.getElementById('modal-specs').textContent = p.specs;
  document.getElementById('modal-desc').textContent = p.desc;

  // WhatsApp button in modal
  let actions = modal.querySelector('.modal-actions');
  if (!actions) {
    actions = document.createElement('div');
    actions.className = 'modal-actions';
    modal.querySelector('.modal-body').appendChild(actions);
  }
  actions.innerHTML = `
    <a class="btn whatsapp-btn" href="https://wa.me/${WA_NUMBER}?text=Hi%2C%20I%27m%20interested%20in%20the%20${encodeURIComponent(p.name)}%20(${encodeURIComponent(p.specs)})" target="_blank">
      💬 Enquire on WhatsApp
    </a>
    <a class="btn ghost" href="syed1.html?product=${encodeURIComponent(p.name)}">Send Enquiry</a>
  `;

  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('product-modal');
  if (!modal) return;
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {

  /* View buttons */
  document.querySelectorAll('.view-btn, [data-id]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const id = el.dataset.id || el.closest('[data-id]')?.dataset.id;
      if (id) openModal(id);
    });
  });

  /* Modal close */
  document.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', closeModal);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ── Mobile Nav ── */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav   = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open);
      navToggle.textContent = open ? '✕' : '☰';
    });
  }

  /* ── Footer year ── */
  const yr = document.getElementById('footer-year');
  if (yr) yr.textContent = new Date().getFullYear() + ' ';

  /* ── Back to top ── */
  const btt = document.getElementById('back-to-top');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('visible', window.scrollY > 400);
    });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ── Search ── */
  const searchInput    = document.getElementById('site-search');
  const searchDropdown = document.getElementById('search-dropdown');
  if (searchInput && searchDropdown) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (q.length < 2) { searchDropdown.classList.remove('open'); return; }
      const results = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.cat.toLowerCase().includes(q) ||
        p.specs.toLowerCase().includes(q)
      ).slice(0, 6);
      if (results.length === 0) {
        searchDropdown.innerHTML = '<div class="search-no-result">No products found</div>';
      } else {
        searchDropdown.innerHTML = results.map(p => `
          <a class="search-result-item" href="${p.page}">
            <img src="${p.img}" alt="${p.name}" onerror="this.style.display='none'">
            <div>
              <div class="sr-name">${p.name}</div>
              <div class="sr-cat">${p.cat} · ${p.specs}</div>
            </div>
          </a>
        `).join('');
      }
      searchDropdown.classList.add('open');
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('.search-wrapper')) searchDropdown.classList.remove('open');
    });
  }

  /* ── Chatbot ── */
  initChatbot();

  /* ── Enquiry form pre-fill ── */
  const params = new URLSearchParams(window.location.search);
  const preProduct = params.get('product');
  if (preProduct) {
    const sel = document.querySelector('select[name="product"]');
    if (sel) {
      [...sel.options].forEach(o => {
        if (o.value === preProduct || o.text === preProduct) o.selected = true;
      });
    }
  }

});

/* ─────────────────────────────────────────
   CHATBOT
   ───────────────────────────────────────── */
function initChatbot() {
  const fab    = document.getElementById('chatbot-toggle');
  const win    = document.getElementById('chatbot-window');
  const closeB = document.getElementById('chatbot-close');
  const msgs   = document.getElementById('chatbot-messages');
  const input  = document.getElementById('chatbot-input');
  const sendB  = document.getElementById('chatbot-send');
  if (!fab || !win) return;

  fab.addEventListener('click', () => { win.classList.toggle('open'); if (win.classList.contains('open')) input.focus(); });
  if (closeB) closeB.addEventListener('click', () => win.classList.remove('open'));
  if (sendB) sendB.addEventListener('click', sendMsg);
  if (input) input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMsg(); });

  function sendMsg() {
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, 'user');
    input.value = '';
    const typingEl = addMsg('...', 'bot typing');
    setTimeout(() => {
      typingEl.remove();
      const reply = getBotReply(text.toLowerCase());
      addMsg(reply.text, 'bot');
      if (reply.quickReplies) addQuickReplies(reply.quickReplies);
    }, 700);
  }

  function addMsg(text, type) {
    const el = document.createElement('div');
    el.className = 'chat-msg ' + type;
    el.textContent = text;
    msgs.appendChild(el);
    msgs.scrollTop = msgs.scrollHeight;
    return el;
  }

  function addQuickReplies(replies) {
    const row = document.createElement('div');
    row.className = 'chat-quick-replies';
    replies.forEach(r => {
      const btn = document.createElement('button');
      btn.className = 'chat-qr';
      btn.textContent = r;
      btn.addEventListener('click', () => {
        row.remove();
        addMsg(r, 'user');
        const typingEl = addMsg('...', 'bot typing');
        setTimeout(() => {
          typingEl.remove();
          const reply = getBotReply(r.toLowerCase());
          addMsg(reply.text, 'bot');
          if (reply.quickReplies) addQuickReplies(reply.quickReplies);
        }, 600);
      });
      row.appendChild(btn);
    });
    msgs.appendChild(row);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function getBotReply(q) {
    if (q.includes('hi') || q.includes('hello') || q.includes('helo') || q.includes('hey'))
      return { text: 'Hello! Welcome to K2 Electro World 👋 I can help you find the right appliance, check what we stock, or connect you with us. What are you looking for?', quickReplies: ['Televisions', 'Refrigerators', 'Washing Machine', 'AC', 'Contact store'] };
    if (q.includes('tv') || q.includes('television'))
      return { text: 'We stock TVs from 32" to 100" — Smart LED, 4K, QLED, OLED and Mini-LED. Brands include Samsung, LG, Sony and more. Visit our store or enquire via WhatsApp!', quickReplies: ['See TV page', 'WhatsApp enquiry', 'Financing options'] };
    if (q.includes('fridge') || q.includes('refrigerator'))
      return { text: 'We carry Single Door, Double Door, Convertible, Side-by-Side, French Door, Triple Door, Mini Fridge and Wine Coolers. From 183L to 700L!', quickReplies: ['See Refrigerators', 'WhatsApp enquiry', 'Financing options'] };
    if (q.includes('washing') || q.includes('washer') || q.includes('laundry'))
      return { text: 'Our washing machine range includes Semi-Automatic, Top Load and Front Load models from 6 to 12 kg. Brands like LG, Samsung, Whirlpool and IFB.', quickReplies: ['See Washing Machines', 'WhatsApp enquiry'] };
    if (q.includes('ac') || q.includes('air condition') || q.includes('cooler'))
      return { text: 'We stock Split ACs (up to 2 Ton), Tower ACs and Air Coolers. Inverter models available for energy savings. 3-star and 5-star ratings.', quickReplies: ['See ACs', 'WhatsApp enquiry', 'Financing options'] };
    if (q.includes('kitchen'))
      return { text: 'Our kitchen range includes Gas Stoves, Mixer Grinders, Air Fryers, Microwave Ovens, Water Purifiers, Rice Cookers and more!', quickReplies: ['See Kitchen Appliances', 'WhatsApp enquiry'] };
    if (q.includes('fan') || q.includes('geyser') || q.includes('iron') || q.includes('heater') || q.includes('small'))
      return { text: 'Small appliances we stock: Geysers, Room Heaters, Iron Boxes, Table/Pedestal/Wall/Ceiling Fans and more.', quickReplies: ['See Small Appliances', 'WhatsApp enquiry'] };
    if (q.includes('financ') || q.includes('emi') || q.includes('loan') || q.includes('bajaj') || q.includes('tvs'))
      return { text: '💳 We offer easy finance options through Bajaj Finserv, TVS Credit and Pune Finance. No-cost EMI available on select products. Visit the store for details!', quickReplies: ['Visit store', 'WhatsApp enquiry'] };
    if (q.includes('address') || q.includes('location') || q.includes('where') || q.includes('store'))
      return { text: '📍 72/3, Devasandra Main Rd, Krishnarajapuram, Bengaluru - 560036. Open daily. You can also call us at +91 63666 31382.', quickReplies: ['Get directions', 'Call us', 'WhatsApp us'] };
    if (q.includes('whatsapp') || q.includes('whats app') || q.includes('contact'))
      return { text: 'You can reach us instantly on WhatsApp at +91 63666 31382. Click below to chat!', quickReplies: ['Open WhatsApp'] };
    if (q.includes('open whatsapp') || q.includes('whatsapp us'))
      { window.open(`https://wa.me/${WA_NUMBER}`, '_blank'); return { text: 'Opening WhatsApp now! 👆' }; }
    if (q.includes('see tv') || q.includes('tv page'))
      { window.location.href = 'tv.html'; return { text: 'Taking you to Televisions...' }; }
    if (q.includes('see refrigerator'))
      { window.location.href = 'refrigerator.html'; return { text: 'Taking you to Refrigerators...' }; }
    if (q.includes('see washing'))
      { window.location.href = 'washing-machine.html'; return { text: 'Taking you to Washing Machines...' }; }
    if (q.includes('see ac'))
      { window.location.href = 'ac.html'; return { text: 'Taking you to Air Conditioners...' }; }
    if (q.includes('see kitchen'))
      { window.location.href = 'kitchen.html'; return { text: 'Taking you to Kitchen Appliances...' }; }
    if (q.includes('see small'))
      { window.location.href = 'small.html'; return { text: 'Taking you to Small Appliances...' }; }
    if (q.includes('brand') || q.includes('which brand'))
      return { text: 'We stock top brands including Samsung, LG, Sony, Whirlpool, Haier, IFB, Bosch, Voltas, Daikin, Havells, Bajaj and more!', quickReplies: ['Televisions', 'Refrigerators', 'WhatsApp enquiry'] };
    if (q.includes('price') || q.includes('cost') || q.includes('rate') || q.includes('how much'))
      return { text: 'Pricing varies by brand and model. We offer competitive prices and can match quotes. Visit us or WhatsApp for the latest pricing and offers!', quickReplies: ['WhatsApp for price', 'Financing options'] };
    if (q.includes('whatsapp for price'))
      { window.open(`https://wa.me/${6366631382}?text=Hi%2C%20please%20share%20the%20latest%20price%20list`, '_blank'); return { text: 'Opening WhatsApp with your query...' }; }
    return { text: "I'm not sure about that, but our team will help! You can WhatsApp us at +91 63666 31382 or send an enquiry through the form.", quickReplies: ['WhatsApp enquiry', 'Send enquiry form', 'Browse products'] };
  }
}
