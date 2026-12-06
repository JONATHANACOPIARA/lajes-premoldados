const WHATSAPP = '5588997842847';
const PIX_KEY = '+5588997842847';
const PIX_HOLDER = 'Jonathan Guilherme Oliveira';


const products = [
  {
    id: 'cobogo-antichuva',
    code: '001',
    name: 'Cobogó Antichuva',
    type: 'COBOGÓ',
    label: 'Cobogós',
    category: 'cobogos',
    note: 'Cobogó de concreto modelo antichuva, com medidas de 40 cm × 40 cm. Ideal para muros, fachadas e ambientes que precisam de ventilação e iluminação.',
    description: 'Cobogó de concreto modelo antichuva, com medidas de 40 cm × 40 cm. Ideal para muros, fachadas e ambientes que precisam de ventilação e iluminação, com um visual diferenciado.',
    image: 'assets/produtos/cobogoantichuva.png'
  },
  {
    id: 'cobogo-3d',
    code: '002',
    name: 'Cobogó 3D',
    type: 'COBOGÓ',
    label: 'Cobogós',
    category: 'cobogos',
    note: 'Cobogó de concreto modelo 3D, com medidas de 29 cm × 29 cm. Uma opção para valorizar fachadas, muros e ambientes.',
    description: 'Cobogó de concreto modelo 3D, com medidas de 29 cm × 29 cm. Uma opção para valorizar fachadas, muros e ambientes, proporcionando um acabamento moderno e diferenciado.',
    image: 'assets/produtos/cobogo3d.png'
  },
  {
    id: 'manilha',
    code: '003',
    name: 'Manilhas para Poços e Fossas',
    type: 'MANILHA',
    label: 'Manilhas',
    category: 'manilhas',
    note: 'Manilhas de concreto com 1,00 m de diâmetro e 50 cm de altura. Indicadas para poços, fossas e outras estruturas.',
    description: 'Manilhas de concreto com 1,00 m de diâmetro e 50 cm de altura. Indicadas para aplicações em poços, fossas e outras estruturas. Consulte disponibilidade e condições.',
    image: 'assets/produtos/manilhasfossas.png'
  },
  {
    id: 'manilha-ponta-bolsa',
    code: '004',
    name: 'Manilha Ponta e Bolsa',
    type: 'MANILHA',
    label: 'Manilhas',
    category: 'manilhas',
    note: 'Manilha de concreto modelo ponta e bolsa, com 1,00 m de comprimento e 60 cm de diâmetro. Consulte disponibilidade e quantidades.',
    description: 'Manilha de concreto modelo ponta e bolsa, com 1,00 m de comprimento e 60 cm de diâmetro. Consulte disponibilidade, quantidades e condições para sua obra.',
    image: 'assets/produtos/manilhaponta.png'
  },
  {
    id: 'tampa-manilha',
    code: '005',
    name: 'Tampa para Manilha',
    type: 'TAMPA',
    label: 'Manilhas',
    category: 'manilhas',
    note: 'Tampa de concreto para manilha, com diâmetro de 1,00 m. Consulte disponibilidade e compatibilidade.',
    description: 'Tampa de concreto para manilha, com diâmetro de 1,00 m. Consulte disponibilidade e compatibilidade com a sua estrutura.',
    image: 'assets/produtos/tampamanilha.png'
  },
  {
    id: 'estaca-curvada',
    code: '006',
    name: 'Estaca Curvada de Concreto',
    type: 'ESTACA',
    label: 'Estacas',
    category: 'estacas',
    note: 'Estaca curvada de concreto com 2,70 m de comprimento. Consulte disponibilidade e orçamento.',
    description: 'Estaca curvada de concreto com 2,70 m de comprimento. Uma solução para aplicações em cercamentos e outras necessidades da construção. Consulte disponibilidade e orçamento.',
    image: 'assets/produtos/estacascurvadas.png'
  },
  {
    id: 'estaca-reta',
    code: '007',
    name: 'Estaca Reta de Concreto',
    type: 'ESTACA',
    label: 'Estacas',
    category: 'estacas',
    note: 'Estaca reta de concreto com 2,20 m de comprimento e seção de 10 cm × 10 cm.',
    description: 'Estaca reta de concreto com 2,20 m de comprimento e seção de 10 cm × 10 cm. Indicada para cercamentos e outras aplicações. Consulte disponibilidade e condições.',
    image: 'assets/produtos/estacasretas.png'
  },
  {
    id: 'laje',
    code: '008',
    name: 'Lajes Pré-Moldadas',
    type: 'LAJE',
    label: 'Estrutura',
    category: 'estrutura',
    note: 'Lajes pré-moldadas fabricadas sob medida conforme as necessidades da sua obra. Consulte dimensões e condições.',
    description: 'Lajes pré-moldadas para sua construção, fabricadas sob medida conforme as necessidades da obra. Consulte as dimensões, o tipo de laje e as condições para solicitar seu orçamento.',
    image: ''
  },
  {
    id: 'trilho',
    code: '009',
    name: 'Trilhos para Laje H8',
    type: 'TRILHO',
    label: 'Estrutura',
    category: 'estrutura',
    note: 'Trilhos treliçados de concreto para montagem de lajes H8. Fabricação própria, com atenção ao acabamento e alinhamento.',
    description: 'Trilhos treliçados de concreto para montagem de lajes H8. Fabricação própria, com atenção ao acabamento e alinhamento. Consulte as medidas necessárias para sua obra.',
    image: 'assets/produtos/trilhosh8.png'
  },
  {
    id: 'eps',
    code: '010',
    name: 'EPS para Laje',
    type: 'EPS',
    label: 'Estrutura',
    category: 'estrutura',
    note: 'Enchimento em EPS para lajes, com medidas de 1,00 m × 0,33 m. Consulte disponibilidade e quantidades.',
    description: 'Enchimento em EPS para lajes, com medidas de 1,00 m × 0,33 m. Consulte disponibilidade e quantidades para sua construção.',
    image: 'assets/produtos/eps.png'
  },
  {
    id: 'passagem',
    code: '011',
    name: 'Passagem para Portas e Janelas',
    type: 'PASSAGEM',
    label: 'Estrutura',
    category: 'estrutura',
    note: 'Elemento pré-moldado de concreto para utilização em passagens de portas e janelas. Consulte medidas e modelos.',
    description: 'Elemento pré-moldado de concreto para utilização em passagens de portas e janelas. Consulte medidas, modelos e disponibilidade conforme a necessidade da sua obra.',
    image: 'assets/produtos/passagem.png'
  },
  {
    id: 'pavers',
    code: '012',
    name: 'Pavers de Concreto',
    type: 'PAVER',
    label: 'Pisos',
    category: 'pisos',
    note: 'Resistência, praticidade e acabamento que valoriza sua obra. Opção versátil para calçadas, garagens e áreas externas. Fabricação própria e entrega em Acopiara e região.',
    description: 'Pavers de concreto: resistência, praticidade e um acabamento que valoriza sua obra. Uma opção versátil para calçadas, áreas externas, garagens e outros espaços. Fabricação própria, com qualidade, bom acabamento e compromisso com o prazo. Entregamos em Acopiara e região. Consulte disponibilidade e condições.',
   image: 'assets/produtos/paver.jpeg'
  },
  {
    id: 'coluna-armada',
    code: '013',
    name: 'Coluna Armada Sob Medida',
    type: 'COLUNA ARMADA',
    label: 'Ferragens',
    category: 'ferragens',
    note: 'Colunas armadas fabricadas sob medida, de acordo com as necessidades da sua construção. Consulte seu projeto e solicite orçamento.',
    description: 'Colunas armadas fabricadas sob medida, de acordo com as necessidades da sua construção. Consulte as dimensões e características do projeto para solicitar seu orçamento.',
    image: 'assets/produtos/coluna.png'
  },
  {
    id: 'sapata-coluna',
    code: '014',
    name: 'Sapata para Coluna',
    type: 'SAPATA',
    label: 'Ferragens',
    category: 'ferragens',
    note: 'Sapata para coluna. Consulte modelos, disponibilidade e condições pelo WhatsApp.',
    description: 'Sapata para coluna, uma solução para a composição da estrutura da sua construção. Consulte modelos, disponibilidade e condições. Entre em contato pelo WhatsApp para solicitar seu orçamento.',
    image: 'assets/produtos/sapata.png'
  },
  {
    id: 'bloco-estrutural',
    code: '015',
    name: 'Bloco de Concreto Estrutural',
    type: 'BLOCO ESTRUTURAL',
    label: 'Em breve',
    category: 'breve',
    note: 'Bloco estrutural de concreto com medidas de 14 cm × 19 cm × 39 cm. Produto em preparação. Em breve!',
    description: 'Bloco de concreto estrutural, com medidas de 14 cm × 19 cm × 39 cm. Produto em preparação para integrar nosso catálogo. Em breve, mais informações sobre disponibilidade.',
    image: 'assets/produtos/bloco.png'
  ,
    comingSoon: true
  },
  {
    id: 'pingadeira',
    code: '016',
    name: 'Pingadeira de Concreto',
    type: 'PINGADEIRA',
    label: 'Acabamentos',
    category: 'acabamentos',
    note: 'Modelo chapéu, com 80 cm × 20 cm. Fabricada em concreto, auxilia no direcionamento da água da chuva e no acabamento de muros e paredes.',
    description: 'Pingadeira de concreto modelo chapéu, com 80 cm de comprimento por 20 cm de largura. Ideal para acabamento e proteção de muros e paredes. Seu formato auxilia no direcionamento da água da chuva, evitando que escorra diretamente pelas laterais. Fabricação própria, com qualidade e bom acabamento. Consulte disponibilidade e solicite seu orçamento pelo WhatsApp.',
    image: 'assets/produtos/pingadeira.png'
  }
];



const iconShapes = {
  'cobogo-antichuva': '<path d="M22 22h52v52H22z"/><path d="M33 33h30v30H33z" fill="#edf2f8"/><path d="M22 48h11m30 0h11M48 22v11m0 30v11" fill="none"/>',
  'cobogo-3d': '<path d="m48 17 31 18v26L48 79 17 61V35z"/><path d="m48 17 1 26-32-8m32 8 30-8M49 43v36m-1-36L28 57l21 12 21-12-21-14z" fill="none"/>',
  manilha: '<ellipse cx="48" cy="30" rx="27" ry="11"/><path d="M21 30v28c0 7 12 12 27 12s27-5 27-12V30"/><ellipse cx="48" cy="58" rx="27" ry="12"/><ellipse cx="48" cy="30" rx="15" ry="5" fill="#edf2f8" stroke="#78899f"/><path d="M33 31v24m30-24v24" fill="none"/>',
  tubo: '<ellipse cx="48" cy="32" rx="27" ry="13"/><path d="M21 32v25c0 7 12 12 27 12s27-5 27-12V32"/><ellipse cx="48" cy="57" rx="27" ry="12"/><ellipse cx="48" cy="32" rx="16" ry="7" fill="#edf2f8" stroke="#78899f"/>',
  'tampa-manilha': '<ellipse cx="48" cy="49" rx="32" ry="21"/><path d="M16 49v8c0 12 14 21 32 21s32-9 32-21v-8"/><ellipse cx="48" cy="49" rx="12" ry="7" fill="#edf2f8"/><path d="M23 37c7-6 16-9 25-9s18 3 25 9" fill="none"/>',
  'estaca-curvada': '<path d="M37 77c8-15 13-31 12-49-1-7-3-12-7-17"/><path d="m38 78 6-2m5-4 4-2m2-5 4-2m2-5 4-2m1-6 5-1m-2-5 5-1m-4-6 5-2m-7-5 4-3" fill="none"/>',
  'estaca-reta': '<path d="m38 20 10-9 10 9v56H38z"/><path d="M38 34h20m-20 15h20m-20 15h20" fill="none"/>',
  laje: '<path d="m18 39 30-17 31 17-31 18z"/><path d="M18 39v17l30 18V57m31-18v17L48 74"/><path d="m27 34 30 18m-20-24 30 17" fill="none"/>',
  trilho: '<path d="m19 35 13-8v40l-13 7zM32 27h45v40H32"/><path d="M32 39h45m-45 12h45m-45 12h45" fill="none"/><path d="m77 27 8 7v40l-8-7"/>',
  eps: '<path d="m18 36 29-17 31 17-30 18z"/><path d="M18 36v29l30 17V54m30-18v29L48 82"/><path d="m28 31 30 18m-18-24 30 17m-39-7v27m19-17v28m18-39v28" fill="none"/>',
  pavers: '<path d="M18 27h60v18H18zM18 51h60v18H18z"/><path d="M38 27v18m20-18v18M28 51v18m20-18v18m20-18v18" fill="none"/>',
  'coluna-armada': '<path d="M34 15h28v66H34z"/><path d="M42 15v66m12-66v66M34 27h28M34 69h28" fill="none"/>',
  'sapata-coluna': '<path d="M43 15h10v35h25v25H18V50h25z"/><path d="M25 58h46M25 67h46" fill="none"/>',
  'bloco-estrutural': '<path d="M16 29h64v40H16z"/><path d="M28 29v40m16-40v40m16-40v40m-44-20h64" fill="none"/>',
  verga: '<path d="M20 34h56v30H20z"/><path d="M20 44h56m-45-10v30m33-30v30" fill="none"/><path d="m20 34 10-8h55l-9 8m0 0 9-8v30l-9 8"/>'
};


const categoryDescriptions = {
  todos: 'Escolha os produtos para montar seu pedido. Valores, disponibilidade e entrega serão confirmados pela equipe pelo WhatsApp.',
  cobogos: 'Cobogós de concreto para valorizar fachadas, muros e ambientes. Consulte modelos e disponibilidade.',
  manilhas: 'Manilhas e acessórios de concreto para poços, fossas, cisternas e drenagem. Consulte medidas, quantidade e entrega.',
  estacas: 'Estacas retas e curvadas para diferentes aplicações. Confirme o modelo, a quantidade e as condições de entrega.',
  estrutura: 'Lajes, trilhos H8, EPS e passagens para portas e janelas. Consulte as dimensões e características da sua obra.',
  pisos: 'Pavers de concreto para calçadas, garagens e áreas externas. Fabricação própria; consulte disponibilidade, condições e entrega em Acopiara e região.',
  ferragens: 'Colunas armadas sob medida e sapatas para colunas. Consulte seu projeto e solicite orçamento à nossa equipe.',
  acabamentos: 'Pingadeiras de concreto para acabamento e proteção de muros e paredes. Consulte medidas, disponibilidade e orçamento.',
  breve: 'Novos produtos estão sendo preparados. Este item ainda não está disponível para inclusão em pedidos.'
};


const grid = document.querySelector('#product-grid');
const cartDialog = document.querySelector('#cart-dialog');
const cartItemsEl = document.querySelector('#cart-items');
const cartEmpty = document.querySelector('#cart-empty');
const cartDetails = document.querySelector('#cart-details');
const sendOrder = document.querySelector('#send-order');
const cartCount = document.querySelector('.cart-count');
const copyPixButton = document.querySelector('#copy-pix');
const confirmPixButton = document.querySelector('#confirm-pix');
const catalogCount = document.querySelector('.catalog-count');
const categoryNote = document.querySelector('#category-note');
let cart = loadCart();
let toastTimer;

function visibleProducts() {
  return products.filter(product => !product.hidden);
}
function findProduct(id) {
  return products.find(product => product.id === id);
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('lajes-cart') || '[]');
    return Array.isArray(saved) ? saved.filter(item => findProduct(item.id) && Number.isInteger(item.qty) && item.qty > 0) : [];
  } catch { return []; }
}
function saveCart() {
  localStorage.setItem('lajes-cart', JSON.stringify(cart));
  renderCart();
}
function renderProducts(filter = 'todos') {
  const allVisible = visibleProducts();
  const visible = allVisible.filter(product => filter === 'todos' || product.category === filter);
  grid.innerHTML = visible.map(product => {
    const shape = iconShapes[product.id] || iconShapes.manilha;
    const image = product.image && product.image.startsWith('assets/produtos/')
      ? `<img class="product-photo" src="${escapeHtml(product.image)}" alt="Foto de ${escapeHtml(product.name)}" loading="lazy" decoding="async">`
      : '';
    return `
      <article class="product-card">
        <div class="product-art${image ? ' has-product-photo' : ''}">
          <span class="product-code">LP / ${escapeHtml(product.code)}</span>
          ${product.comingSoon ? '<span class="product-status">EM BREVE</span>' : ''}
          <svg class="product-placeholder" viewBox="0 0 96 96" aria-hidden="true">${shape}</svg>
          ${image}
          <span class="product-type">${escapeHtml(product.type)}</span>
        </div>
        <div class="product-info"><span class="product-category">${escapeHtml(product.label)}</span><h3>${escapeHtml(product.name)}</h3><p>${escapeHtml(product.note)}</p><div class="product-foot"><span>${product.comingSoon ? 'Lançamento em preparação' : 'Preço e disponibilidade sob consulta'}</span>${product.comingSoon ? '<button class="add-product" type="button" disabled aria-disabled="true">Em breve</button>' : `<button class="add-product" type="button" data-add="${escapeHtml(product.id)}">Adicionar ao pedido +</button>`}</div></div>
      </article>`;
  }).join('');
  catalogCount.textContent = String(visible.length).padStart(2, '0');
  categoryNote.textContent = categoryDescriptions[filter] || categoryDescriptions.todos;
}
function addToCart(id, button) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += 1; else cart.push({ id, qty: 1 });
  saveCart();
  showToast('Adicionado ao pedido.');
  if (button) { const previous = button.innerHTML; button.innerHTML = 'Adicionado <span aria-hidden="true">✓</span>'; button.classList.add('added'); setTimeout(() => { button.innerHTML = previous; button.classList.remove('added'); }, 1200); }
}
function changeQuantity(id, difference) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.qty += difference;
  if (item.qty <= 0) cart = cart.filter(entry => entry.id !== id);
  saveCart();
}
function renderCart() {
  const quantity = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = String(quantity);
  cartEmpty.hidden = cart.length > 0;
  cartDetails.hidden = cart.length === 0;
  sendOrder.disabled = cart.length === 0;
  cartItemsEl.innerHTML = cart.map(item => {
    const product = findProduct(item.id);
    return `<article class="cart-item"><div><h3>${escapeHtml(product.name)}</h3><small>Solicitar preço e medidas</small><br><button class="remove-item" type="button" data-remove="${escapeHtml(product.id)}">Remover</button></div><div class="qty-controls"><button type="button" data-qty="${escapeHtml(product.id)}" data-change="-1" aria-label="Diminuir ${escapeHtml(product.name)}">−</button><output>${item.qty}</output><button type="button" data-qty="${escapeHtml(product.id)}" data-change="1" aria-label="Aumentar ${escapeHtml(product.name)}">+</button></div></article>`;
  }).join('');
}
function makeOrderMessage() {
  const name = document.querySelector('#cart-customer').value.trim();
  const city = document.querySelector('#cart-city').value.trim();
  const rows = cart.map(item => {
    const product = findProduct(item.id);
    return `• ${product.name} — quantidade: ${item.qty}`;
  });
  return ['Olá! Gostaria de solicitar um orçamento para os itens abaixo:', ...rows, '', name ? `Nome: ${name}` : '', city ? `Cidade da obra: ${city}` : '', 'Por favor, confirme valores, medidas disponíveis e opções de entrega. Sei que este pedido não é um pagamento; combinarei a forma de pagamento após receber o orçamento.'].filter(Boolean).join('\n');
}
function sendWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}

grid.addEventListener('error', event => {
  if (!event.target.matches('.product-photo')) return;
  const art = event.target.closest('.product-art');
  event.target.remove();
  art?.classList.remove('has-product-photo');
}, true);
grid.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (button) addToCart(button.dataset.add, button);
});
document.querySelector('.filter-list').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('active', chip === button));
  renderProducts(button.dataset.filter);
});
document.addEventListener('click', event => {
  const open = event.target.closest('[data-open-cart]');
  if (open) { renderCart(); cartDialog.showModal(); }
  const close = event.target.closest('[data-close-cart]');
  if (close) cartDialog.close();
  const remove = event.target.closest('[data-remove]');
  if (remove) { cart = cart.filter(item => item.id !== remove.dataset.remove); saveCart(); }
  const qty = event.target.closest('[data-qty]');
  if (qty) changeQuantity(qty.dataset.qty, Number(qty.dataset.change));
});
sendOrder.addEventListener('click', () => { if (cart.length) sendWhatsApp(makeOrderMessage()); });
copyPixButton.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(PIX_KEY); showToast('Chave Pix copiada. Use-a somente após confirmar o orçamento com a equipe.'); }
  catch { showToast(`Chave Pix: ${PIX_KEY}`); }
});
confirmPixButton.addEventListener('click', () => { if (!cart.length) return; sendWhatsApp(`${makeOrderMessage()}\n\nGostaria de conversar sobre o pagamento via Pix. Por favor, informe o total final antes que eu faça qualquer pagamento.`); });
document.querySelector('#quote-form').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const message = ['Olá! Gostaria de pedir um orçamento.', `Nome: ${formData.get('nome').trim()}`, formData.get('cidade').trim() ? `Cidade da obra: ${formData.get('cidade').trim()}` : '', `O que preciso: ${formData.get('mensagem').trim()}`].filter(Boolean).join('\n');
  sendWhatsApp(message);
});
document.querySelector('.menu-toggle').addEventListener('click', event => {
  const button = event.currentTarget;
  const nav = document.querySelector('#main-nav');
  const open = nav.classList.toggle('open');
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
document.querySelectorAll('#main-nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('#main-nav').classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = String(new Date().getFullYear());
renderProducts();
renderCart();
