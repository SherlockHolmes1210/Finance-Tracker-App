/* =====================================================
   VAULT — Finance Tracker · script.js
   ===================================================== */

/* ── SEED DATA ───────────────────────────────────────── */
const BANKS = [
  { id:'hdfc',   name:'HDFC Bank',    type:'Savings & Current', logo:'🏦', color:'#1a5fb4' },
  { id:'sbi',    name:'State Bank',   type:'Savings Account',   logo:'🏛️', color:'#1e6b3c' },
  { id:'icici',  name:'ICICI Bank',   type:'Savings & Credit',  logo:'🏪', color:'#b02a37' },
  { id:'axis',   name:'Axis Bank',    type:'Savings Account',   logo:'💳', color:'#c0392b' },
  { id:'kotak',  name:'Kotak Mahindra', type:'811 Digital',     logo:'📱', color:'#e67e22' },
  { id:'paytm',  name:'Paytm Payments', type:'Wallet & Bank',   logo:'💰', color:'#2980b9' },
];

const CAT_CONFIG = {
  'Food & Dining':      { icon:'🍔', color:'#f59e0b', bg:'rgba(245,158,11,0.12)' },
  'Transport':          { icon:'🚗', color:'#60a5fa', bg:'rgba(96,165,250,0.12)' },
  'Shopping':           { icon:'🛍️', color:'#f472b6', bg:'rgba(244,114,182,0.12)' },
  'Entertainment':      { icon:'🎬', color:'#a78bfa', bg:'rgba(167,139,250,0.12)' },
  'Health':             { icon:'💊', color:'#34d399', bg:'rgba(52,211,153,0.12)' },
  'Bills & Utilities':  { icon:'⚡', color:'#fbbf24', bg:'rgba(251,191,36,0.12)' },
  'Salary':             { icon:'💼', color:'#34d399', bg:'rgba(52,211,153,0.12)' },
  'Investments':        { icon:'📈', color:'#2dd4bf', bg:'rgba(45,212,191,0.12)' },
  'Other':              { icon:'📦', color:'#94a3b8', bg:'rgba(148,163,184,0.12)' },
};

const SEED_TRANSACTIONS = [
  // March 2025
  { id:'tx1',  desc:'Salary Credit',         cat:'Salary',          type:'income',  amount:85000, date:'2025-03-01', account:'HDFC Savings' },
  { id:'tx2',  desc:'Zepto Grocery',          cat:'Food & Dining',   type:'expense', amount:2340,  date:'2025-03-02', account:'HDFC Savings' },
  { id:'tx3',  desc:'Uber Ride',              cat:'Transport',       type:'expense', amount:180,   date:'2025-03-02', account:'Paytm' },
  { id:'tx4',  desc:'Netflix Subscription',  cat:'Entertainment',   type:'expense', amount:649,   date:'2025-03-03', account:'ICICI Bank' },
  { id:'tx5',  desc:'Apollo Pharmacy',        cat:'Health',          type:'expense', amount:820,   date:'2025-03-04', account:'HDFC Savings' },
  { id:'tx6',  desc:'Zomato Order',           cat:'Food & Dining',   type:'expense', amount:435,   date:'2025-03-05', account:'Paytm' },
  { id:'tx7',  desc:'Flipkart Order',         cat:'Shopping',        type:'expense', amount:1299,  date:'2025-03-06', account:'ICICI Bank' },
  { id:'tx8',  desc:'BESCOM Electricity',     cat:'Bills & Utilities',type:'expense',amount:1850,  date:'2025-03-07', account:'HDFC Savings' },
  { id:'tx9',  desc:'Ola Ride',               cat:'Transport',       type:'expense', amount:240,   date:'2025-03-08', account:'Paytm' },
  { id:'tx10', desc:'Swiggy Instamart',       cat:'Food & Dining',   type:'expense', amount:560,   date:'2025-03-09', account:'HDFC Savings' },
  { id:'tx11', desc:'Amazon Purchase',        cat:'Shopping',        type:'expense', amount:2199,  date:'2025-03-10', account:'ICICI Bank' },
  { id:'tx12', desc:'MF Dividend',            cat:'Investments',     type:'income',  amount:3200,  date:'2025-03-11', account:'HDFC Savings' },
  { id:'tx13', desc:'Dominos Pizza',          cat:'Food & Dining',   type:'expense', amount:625,   date:'2025-03-12', account:'Paytm' },
  { id:'tx14', desc:'PVR Cinemas',            cat:'Entertainment',   type:'expense', amount:800,   date:'2025-03-13', account:'ICICI Bank' },
  { id:'tx15', desc:'BigBasket',              cat:'Food & Dining',   type:'expense', amount:1890,  date:'2025-03-14', account:'HDFC Savings' },
  { id:'tx16', desc:'Rapido Bike',            cat:'Transport',       type:'expense', amount:65,    date:'2025-03-15', account:'Paytm' },
  { id:'tx17', desc:'Myntra Sale',            cat:'Shopping',        type:'expense', amount:3450,  date:'2025-03-16', account:'ICICI Bank' },
  { id:'tx18', desc:'Jio Recharge',           cat:'Bills & Utilities',type:'expense',amount:299,   date:'2025-03-17', account:'Paytm' },
  { id:'tx19', desc:'Freelance Payment',      cat:'Salary',          type:'income',  amount:15000, date:'2025-03-18', account:'HDFC Savings' },
  { id:'tx20', desc:'Haldirams Snacks',       cat:'Food & Dining',   type:'expense', amount:320,   date:'2025-03-19', account:'Paytm' },
  { id:'tx21', desc:'SIP Investment',         cat:'Investments',     type:'expense', amount:5000,  date:'2025-03-20', account:'HDFC Savings' },
  { id:'tx22', desc:'Cult.fit Membership',    cat:'Health',          type:'expense', amount:1499,  date:'2025-03-21', account:'ICICI Bank' },
  { id:'tx23', desc:'Swiggy Dineout',         cat:'Food & Dining',   type:'expense', amount:1250,  date:'2025-03-22', account:'Paytm' },
];

const SEED_BUDGETS = [
  { cat:'Food & Dining',    limit:8000  },
  { cat:'Transport',        limit:2000  },
  { cat:'Shopping',         limit:5000  },
  { cat:'Entertainment',    limit:2500  },
  { cat:'Health',           limit:3000  },
  { cat:'Bills & Utilities',limit:3500  },
];

const ACCOUNTS = [
  { name:'HDFC Savings', balance:148320, color:'#2dd4bf' },
  { name:'ICICI Bank',   balance:42800,  color:'#a78bfa' },
  { name:'Paytm Wallet', balance:3240,   color:'#f472b6' },
];

/* ── STATE ───────────────────────────────────────────── */
let state = {
  transactions: [],
  budgets: [],
  selectedBank: null,
  addingType: 'expense',
};

/* ── INIT ────────────────────────────────────────────── */
function load() {
  const raw = localStorage.getItem('vault_state');
  if (raw) {
    const parsed = JSON.parse(raw);
    state.transactions = parsed.transactions || SEED_TRANSACTIONS;
    state.budgets      = parsed.budgets      || SEED_BUDGETS;
  } else {
    state.transactions = SEED_TRANSACTIONS;
    state.budgets      = SEED_BUDGETS;
  }
}

function save() {
  localStorage.setItem('vault_state', JSON.stringify({
    transactions: state.transactions,
    budgets:      state.budgets,
  }));
}

/* ── SCREEN NAVIGATION ───────────────────────────────── */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(`screen-${id}`).classList.add('active');
}

/* ── GREETING ────────────────────────────────────────── */
function setGreeting() {
  const h = new Date().getHours();
  const g = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  const el = document.getElementById('greeting');
  if (el) el.textContent = g;
}

/* ── TOAST ───────────────────────────────────────────── */
function toast(msg, type = 'info') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast show ${type}`;
  clearTimeout(t._t);
  t._t = setTimeout(() => t.className = 'toast', 2800);
}

/* ── FMT ─────────────────────────────────────────────── */
function fmt(n) {
  if (n >= 100000) return '₹' + (n/100000).toFixed(1) + 'L';
  if (n >= 1000)   return '₹' + (n/1000).toFixed(1) + 'K';
  return '₹' + n.toLocaleString('en-IN');
}

function fmtFull(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN');
}

function fmtDate(d) {
  return new Date(d).toLocaleDateString('en-IN', { day:'numeric', month:'short' });
}

function fmtDateFull(d) {
  return new Date(d).toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short' });
}

/* ── BANKS LIST ──────────────────────────────────────── */
function renderBanks(filter = '') {
  const list = document.getElementById('bankList');
  const filtered = BANKS.filter(b => b.name.toLowerCase().includes(filter.toLowerCase()));
  list.innerHTML = filtered.map(b => `
    <div class="bank-item" onclick="selectBank('${b.id}')">
      <div class="bank-logo" style="background:${b.color}22;color:${b.color}">${b.logo}</div>
      <div>
        <div class="bank-name">${b.name}</div>
        <div class="bank-type">${b.type}</div>
      </div>
      <div class="bank-arrow">›</div>
    </div>
  `).join('');
}

function selectBank(id) {
  state.selectedBank = BANKS.find(b => b.id === id);
  showScreen('syncing');
  startSync();
}

/* ── SYNC ANIMATION ──────────────────────────────────── */
const SYNC_STEPS = [
  'Establishing encrypted connection…',
  'Verifying credentials…',
  'Fetching account details…',
  'Importing transactions…',
  'Categorising transactions…',
  'Calculating insights…',
  'All done!',
];

function startSync() {
  const steps   = document.getElementById('syncSteps');
  const bar     = document.getElementById('syncBar');
  const title   = document.getElementById('syncTitle');
  const sub     = document.getElementById('syncSub');
  const bank    = state.selectedBank;

  title.textContent = `Connecting to ${bank?.name || 'Bank'}…`;
  steps.innerHTML = SYNC_STEPS.map((s,i) => `
    <div class="sync-step" id="ss-${i}">
      <div class="ss-dot"></div>
      <span>${s}</span>
    </div>
  `).join('');

  SYNC_STEPS.forEach((s, i) => {
    setTimeout(() => {
      // Mark prev as done
      if (i > 0) {
        const prev = document.getElementById(`ss-${i-1}`);
        if (prev) { prev.classList.remove('active'); prev.classList.add('done'); prev.querySelector('.ss-dot').textContent = ''; }
      }
      const cur = document.getElementById(`ss-${i}`);
      if (cur) cur.classList.add('active');
      sub.textContent = s;
      bar.style.width = ((i+1) / SYNC_STEPS.length * 100) + '%';

      if (i === SYNC_STEPS.length - 1) {
        const last = document.getElementById(`ss-${i}`);
        if (last) { last.classList.remove('active'); last.classList.add('done'); }
        title.textContent = 'Connected! 🎉';
        setTimeout(() => {
          showScreen('main');
          renderAll();
          toast(`${bank?.name} connected successfully`, 'success');
        }, 700);
      }
    }, i * 600);
  });
}

/* ── RENDER ALL ──────────────────────────────────────── */
function renderAll() {
  setGreeting();
  renderHome();
  renderTransactionsTab('all');
  renderBudgetTab();
  renderInsightsTab();
}

/* ── HOME TAB ────────────────────────────────────────── */
let spendChart = null;

function renderHome() {
  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;

  const mTxns   = state.transactions.filter(t => t.date.startsWith(thisMonth));
  const income  = mTxns.filter(t => t.type === 'income').reduce((a,t) => a+t.amount, 0);
  const expense = mTxns.filter(t => t.type === 'expense' && t.cat !== 'Investments').reduce((a,t) => a+t.amount, 0);
  const saved   = income - expense;

  const total = ACCOUNTS.reduce((a,ac) => a+ac.balance, 0);

  document.getElementById('totalBalance').textContent = fmtFull(total);
  document.getElementById('monthIncome').textContent  = fmt(income);
  document.getElementById('monthExpense').textContent = fmt(expense);
  document.getElementById('monthSaved').textContent   = fmt(Math.max(0,saved));

  // Accounts row
  const row = document.getElementById('accountsRow');
  row.innerHTML = ACCOUNTS.map(ac => `
    <div class="account-pill">
      <div class="ap-dot" style="background:${ac.color}"></div>
      <span class="ap-amount">${fmt(ac.balance)}</span>
      <span class="ap-label">${ac.name.split(' ')[0]}</span>
    </div>
  `).join('');

  renderSpendingChart('week');

  // Recent txns
  const recent = [...state.transactions].sort((a,b) => new Date(b.date)-new Date(a.date)).slice(0,5);
  renderTxnList(document.getElementById('recentTxns'), recent);
}

function renderSpendingChart(period) {
  const ctx = document.getElementById('spendingChart');
  if (!ctx) return;
  if (spendChart) spendChart.destroy();

  let labels, data;

  if (period === 'week') {
    labels = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    data   = [1840, 650, 2340, 890, 3100, 4200, 1600];
  } else if (period === 'month') {
    labels = ['W1','W2','W3','W4'];
    data   = [8400, 12300, 9800, 7200];
  } else {
    labels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    data   = [32000,28000,41000,35000,29000,44000,38000,31000,42000,36000,28000,45000];
  }

  spendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        data,
        borderColor: '#2dd4bf',
        backgroundColor: (context) => {
          const g = context.chart.ctx.createLinearGradient(0,0,0,200);
          g.addColorStop(0, 'rgba(45,212,191,0.25)');
          g.addColorStop(1, 'rgba(45,212,191,0)');
          return g;
        },
        borderWidth: 2.5,
        fill: true,
        tension: 0.45,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: '#2dd4bf',
        pointHoverBorderColor: '#0a0c12',
        pointHoverBorderWidth: 2,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      interaction: { mode:'index', intersect:false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1e2336',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          titleColor: '#8a8fa8',
          bodyColor: '#e8eaf2',
          bodyFont: { family:'Outfit', weight:'700' },
          callbacks: { label: ctx => ' ₹' + ctx.parsed.y.toLocaleString('en-IN') }
        }
      },
      scales: {
        x: {
          grid: { color:'rgba(255,255,255,0.04)', drawBorder:false },
          ticks: { color:'#4a4f68', font:{size:10,family:'Outfit'} }
        },
        y: {
          grid: { color:'rgba(255,255,255,0.04)', drawBorder:false },
          ticks: {
            color:'#4a4f68',
            font:{size:10,family:'Outfit'},
            callback: v => '₹'+(v/1000)+'K'
          },
          beginAtZero: true,
        }
      }
    }
  });
}

/* ── TRANSACTIONS TAB ────────────────────────────────── */
function renderTransactionsTab(filter = 'all') {
  const container = document.getElementById('txnGrouped');
  if (!container) return;

  let txns = [...state.transactions].sort((a,b) => new Date(b.date)-new Date(a.date));
  if (filter === 'income')  txns = txns.filter(t => t.type === 'income');
  if (filter === 'expense') txns = txns.filter(t => t.type === 'expense');

  const search = document.getElementById('txnSearch')?.value?.toLowerCase() || '';
  if (search) txns = txns.filter(t => t.desc.toLowerCase().includes(search) || t.cat.toLowerCase().includes(search));

  // Group by date
  const groups = {};
  txns.forEach(t => {
    const key = t.date;
    if (!groups[key]) groups[key] = [];
    groups[key].push(t);
  });

  const sortedKeys = Object.keys(groups).sort((a,b) => new Date(b)-new Date(a));

  if (!sortedKeys.length) {
    container.innerHTML = `<div style="text-align:center;padding:40px 20px;color:var(--text3)">
      <div style="font-size:2rem;margin-bottom:8px">⇄</div>
      <p style="font-size:0.85rem">No transactions found</p>
    </div>`;
    return;
  }

  container.innerHTML = sortedKeys.map(date => {
    const dayTxns  = groups[date];
    const dayTotal = dayTxns.reduce((s,t) => t.type==='expense' ? s-t.amount : s+t.amount, 0);
    return `<div class="txn-date-group">
      <div class="tdg-label">${fmtDateFull(date)} · <span style="color:${dayTotal>=0?'var(--green)':'var(--red)'}">${dayTotal>=0?'+':''}${fmtFull(Math.abs(dayTotal))}</span></div>
      <div class="tdg-items">${dayTxns.map(t => buildTxnItem(t)).join('')}</div>
    </div>`;
  }).join('');
}

function buildTxnItem(t) {
  const cfg = CAT_CONFIG[t.cat] || CAT_CONFIG['Other'];
  const sign = t.type === 'income' ? '+' : '';
  return `<div class="txn-item" onclick="openTxnDetail('${t.id}')">
    <div class="txn-icon" style="background:${cfg.bg}">${cfg.icon}</div>
    <div class="txn-info">
      <div class="txn-name">${t.desc}</div>
      <div class="txn-meta">${t.cat} · ${t.account}</div>
    </div>
    <div class="txn-amount ${t.type}">${sign}${fmtFull(t.amount)}</div>
  </div>`;
}

function renderTxnList(container, txns) {
  if (!container) return;
  container.innerHTML = txns.map(t => buildTxnItem(t)).join('');
}

/* ── BUDGET TAB ──────────────────────────────────────── */
let budgetDonutChart = null;

function renderBudgetTab() {
  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;

  document.getElementById('budgetMonth').textContent =
    now.toLocaleDateString('en-IN', { month:'long', year:'numeric' });

  const mExpenses = state.transactions.filter(t =>
    t.type === 'expense' && t.date.startsWith(thisMonth) && t.cat !== 'Investments'
  );

  const totalBudget = state.budgets.reduce((s,b) => s+b.limit, 0);
  const totalSpent  = mExpenses.reduce((s,t) => s+t.amount, 0);
  const pct = totalBudget ? Math.round(totalSpent/totalBudget*100) : 0;

  document.getElementById('budgetOverall').textContent = `${pct}% of monthly budget used`;
  document.getElementById('dcSpent').textContent  = fmt(totalSpent);
  document.getElementById('dcTotal').textContent  = 'of ' + fmt(totalBudget);

  // Donut chart
  const ctx = document.getElementById('budgetDonut');
  if (ctx) {
    if (budgetDonutChart) budgetDonutChart.destroy();
    const catTotals = state.budgets.map(b => {
      const spent = mExpenses.filter(t => t.cat === b.cat).reduce((s,t) => s+t.amount, 0);
      return { cat:b.cat, spent, limit:b.limit };
    });

    budgetDonutChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: catTotals.map(c => c.cat),
        datasets: [{
          data: catTotals.map(c => c.spent || 0.1),
          backgroundColor: catTotals.map(c => CAT_CONFIG[c.cat]?.color || '#888'),
          borderWidth: 3,
          borderColor: '#0a0c12',
          hoverOffset: 6,
        }]
      },
      options: {
        cutout: '68%',
        responsive: false,
        plugins: {
          legend: { display:false },
          tooltip: {
            backgroundColor: '#1e2336',
            borderColor: 'rgba(255,255,255,0.1)',
            borderWidth: 1,
            titleColor: '#8a8fa8',
            bodyColor: '#e8eaf2',
            callbacks: { label: ctx => ' ₹' + ctx.parsed.toLocaleString('en-IN') }
          }
        }
      }
    });
  }

  // Category bars
  const catsContainer = document.getElementById('budgetCategories');
  if (!catsContainer) return;

  catsContainer.innerHTML = state.budgets.map(b => {
    const spent = mExpenses.filter(t => t.cat === b.cat).reduce((s,t) => s+t.amount, 0);
    const pct   = b.limit ? Math.min(Math.round(spent/b.limit*100), 100) : 0;
    const over  = spent > b.limit;
    const cfg   = CAT_CONFIG[b.cat] || CAT_CONFIG['Other'];
    return `<div class="budget-cat-item">
      <div class="bci-top">
        <div class="bci-name"><span>${cfg.icon}</span> ${b.cat}</div>
        <div class="bci-amounts"><span>${fmtFull(spent)}</span> / ${fmtFull(b.limit)}</div>
      </div>
      <div class="bci-bar">
        <div class="bci-fill" style="width:${pct}%;background:${over ? 'var(--red)' : cfg.color}"></div>
      </div>
      ${over ? `<div class="bci-over">⚠ Over budget by ${fmtFull(spent-b.limit)}</div>` : ''}
    </div>`;
  }).join('');
}

/* ── INSIGHTS TAB ────────────────────────────────────── */
let categoryChartInst = null;

function renderInsightsTab() {
  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  const mExpenses = state.transactions.filter(t =>
    t.type === 'expense' && t.date.startsWith(thisMonth) && t.cat !== 'Investments'
  );

  // Category chart
  const catTotals = {};
  mExpenses.forEach(t => { catTotals[t.cat] = (catTotals[t.cat]||0) + t.amount; });
  const sortedCats = Object.entries(catTotals).sort((a,b) => b[1]-a[1]);

  const ctx = document.getElementById('categoryChart');
  if (ctx) {
    if (categoryChartInst) categoryChartInst.destroy();
    categoryChartInst = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: sortedCats.map(c => c[0].split(' ')[0]),
        datasets: [{
          data: sortedCats.map(c => c[1]),
          backgroundColor: sortedCats.map(c => (CAT_CONFIG[c[0]]?.color || '#888') + '99'),
          borderColor:     sortedCats.map(c =>  CAT_CONFIG[c[0]]?.color || '#888'),
          borderWidth: 1.5,
          borderRadius: 6,
          borderSkipped: false,
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display:false },
          tooltip: {
            backgroundColor:'#1e2336', borderColor:'rgba(255,255,255,0.1)', borderWidth:1,
            titleColor:'#8a8fa8', bodyColor:'#e8eaf2',
            callbacks: { label: ctx => ' ₹' + ctx.parsed.y.toLocaleString('en-IN') }
          }
        },
        scales: {
          x: { grid:{ color:'rgba(255,255,255,0.04)', drawBorder:false }, ticks:{ color:'#4a4f68', font:{size:10} } },
          y: { grid:{ color:'rgba(255,255,255,0.04)', drawBorder:false }, ticks:{ color:'#4a4f68', font:{size:10}, callback: v=>'₹'+(v/1000)+'K' }, beginAtZero:true }
        }
      }
    });
  }

  // Top merchants
  const merchants = {};
  mExpenses.forEach(t => {
    if (!merchants[t.desc]) merchants[t.desc] = { total:0, count:0, cat:t.cat };
    merchants[t.desc].total += t.amount;
    merchants[t.desc].count++;
  });
  const topM = Object.entries(merchants).sort((a,b) => b[1].total-a[1].total).slice(0,5);

  const mList = document.getElementById('merchantsList');
  if (mList) {
    mList.innerHTML = topM.map(([name, d]) => {
      const cfg = CAT_CONFIG[d.cat] || CAT_CONFIG['Other'];
      return `<div class="merchant-item">
        <div class="mi-icon">${cfg.icon}</div>
        <div class="mi-info">
          <div class="mi-name">${name}</div>
          <div class="mi-count">${d.count} transaction${d.count>1?'s':''}</div>
        </div>
        <div class="mi-amount">${fmtFull(d.total)}</div>
      </div>`;
    }).join('');
  }

  // Insights
  const totalSpent = mExpenses.reduce((s,t) => s+t.amount, 0);
  const topCat    = sortedCats[0];
  const foodSpent = catTotals['Food & Dining'] || 0;
  const INSIGHTS  = [
    {
      icon:'🔥', color:'rgba(248,113,113,0.12)', iconColor:'#f87171',
      title:`₹${fmtFull(totalSpent).replace('₹','')} spent this month`,
      desc:`Your biggest category is ${topCat?.[0]} at ${fmtFull(topCat?.[1] || 0)}.`,
      badge:'Spending', badgeColor:'rgba(248,113,113,0.15)', badgeText:'#f87171',
    },
    {
      icon:'🍔', color:'rgba(245,158,11,0.12)', iconColor:'#f59e0b',
      title:'Food spending is high',
      desc:`You spent ${fmtFull(foodSpent)} on food this month. That's ${Math.round(foodSpent/totalSpent*100)}% of your total spending.`,
      badge:'Tip', badgeColor:'rgba(245,158,11,0.15)', badgeText:'#f59e0b',
    },
    {
      icon:'💡', color:'rgba(96,165,250,0.12)', iconColor:'#60a5fa',
      title:'You could save ₹2,340/month',
      desc:`Reducing dining out twice a week could save you ₹28,000 annually. Try meal prepping on weekends!`,
      badge:'Insight', badgeColor:'rgba(96,165,250,0.15)', badgeText:'#60a5fa',
    },
    {
      icon:'📈', color:'rgba(52,211,153,0.12)', iconColor:'#34d399',
      title:'SIP on track',
      desc:`Your ₹5,000 monthly SIP investment is consistent. At 12% annual returns, you'll have ₹11.6L in 10 years.`,
      badge:'Investing', badgeColor:'rgba(52,211,153,0.15)', badgeText:'#34d399',
    },
  ];

  const insightsList = document.getElementById('insightsList');
  if (insightsList) {
    insightsList.innerHTML = INSIGHTS.map((ins, i) => `
      <div class="insight-card" style="animation-delay:${i*0.1}s">
        <div class="ic-icon" style="background:${ins.color};color:${ins.iconColor}">${ins.icon}</div>
        <div class="ic-body">
          <div class="ic-title">${ins.title}</div>
          <div class="ic-desc">${ins.desc}</div>
          <span class="ic-badge" style="background:${ins.badgeColor};color:${ins.badgeText}">${ins.badge}</span>
        </div>
      </div>
    `).join('');
  }
}

/* ── ADD TRANSACTION ─────────────────────────────────── */
function openAddTxn() {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('txnDate').value    = today;
  document.getElementById('txnAmount').value  = '';
  document.getElementById('txnDesc').value    = '';
  document.getElementById('addTxnModal').classList.add('open');
}

function saveTransaction() {
  const amount = parseFloat(document.getElementById('txnAmount').value);
  const desc   = document.getElementById('txnDesc').value.trim();
  if (!amount || !desc) { toast('Please fill amount and description', 'error'); return; }

  const txn = {
    id:      'tx' + Date.now(),
    desc,
    cat:     document.getElementById('txnCategory').value,
    type:    state.addingType,
    amount:  Math.abs(amount),
    date:    document.getElementById('txnDate').value,
    account: document.getElementById('txnAccount').value,
  };

  state.transactions.unshift(txn);
  save();
  document.getElementById('addTxnModal').classList.remove('open');
  renderAll();
  toast('Transaction added!', 'success');
}

/* ── ADD BUDGET ──────────────────────────────────────── */
function openAddBudget() {
  document.getElementById('addBudgetModal').classList.add('open');
}

function saveBudget() {
  const cat   = document.getElementById('budgetCat').value;
  const limit = parseFloat(document.getElementById('budgetLimit').value);
  if (!limit) { toast('Please enter a budget limit', 'error'); return; }

  const idx = state.budgets.findIndex(b => b.cat === cat);
  if (idx !== -1) {
    state.budgets[idx].limit = limit;
  } else {
    state.budgets.push({ cat, limit });
  }

  save();
  document.getElementById('addBudgetModal').classList.remove('open');
  renderBudgetTab();
  toast(`Budget updated for ${cat}!`, 'success');
}

/* ── TRANSACTION DETAIL ──────────────────────────────── */
function openTxnDetail(id) {
  const t = state.transactions.find(tx => tx.id === id);
  if (!t) return;
  const cfg = CAT_CONFIG[t.cat] || CAT_CONFIG['Other'];
  toast(`${cfg.icon} ${t.desc} · ${t.type === 'income' ? '+' : ''}${fmtFull(t.amount)}`, 'info');
}

/* ── EVENT LISTENERS ─────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  load();

  // Onboarding
  document.getElementById('obConnectBtn')?.addEventListener('click', () => {
    showScreen('bank');
    renderBanks();
  });

  document.getElementById('obDemoBtn')?.addEventListener('click', () => {
    state.selectedBank = { name:'Demo Mode' };
    showScreen('main');
    renderAll();
    toast('Demo mode loaded with sample data', 'info');
  });

  // Bank screen back
  document.querySelectorAll('.back-btn').forEach(btn => {
    btn.addEventListener('click', () => showScreen(btn.dataset.screen));
  });

  // Bank search
  document.getElementById('bankSearch')?.addEventListener('input', e => {
    renderBanks(e.target.value);
  });

  // Main tabs + bottom nav
  function switchTab(tabName) {
    document.querySelectorAll('.mtab, .bn-item').forEach(b => {
      b.classList.toggle('active', b.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach(p => {
      p.classList.toggle('active', p.id === `tab-${tabName}`);
    });
    if (tabName === 'home')         renderHome();
    if (tabName === 'transactions') renderTransactionsTab('all');
    if (tabName === 'budget')       renderBudgetTab();
    if (tabName === 'insights')     renderInsightsTab();
  }

  document.querySelectorAll('.mtab, .bn-item').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // "See all" links
  document.querySelectorAll('.sc-link[data-tab]').forEach(link => {
    link.addEventListener('click', () => switchTab(link.dataset.tab));
  });

  // Period toggle (spending chart)
  document.querySelectorAll('.ptab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.ptab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSpendingChart(btn.dataset.period);
    });
  });

  // Filter chips
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      renderTransactionsTab(chip.dataset.filter);
    });
  });

  // Txn search
  document.getElementById('txnSearch')?.addEventListener('input', () => {
    const active = document.querySelector('.filter-chip.active')?.dataset.filter || 'all';
    renderTransactionsTab(active);
  });

  // FAB
  document.getElementById('addTxnBtn')?.addEventListener('click', openAddTxn);

  // Txn type toggle
  document.getElementById('typeExpense')?.addEventListener('click', () => {
    state.addingType = 'expense';
    document.getElementById('typeExpense').classList.add('active');
    document.getElementById('typeIncome').classList.remove('active');
  });
  document.getElementById('typeIncome')?.addEventListener('click', () => {
    state.addingType = 'income';
    document.getElementById('typeIncome').classList.add('active');
    document.getElementById('typeExpense').classList.remove('active');
  });

  // Save txn
  document.getElementById('saveTxnBtn')?.addEventListener('click', saveTransaction);
  document.getElementById('closeAddTxn')?.addEventListener('click', () => {
    document.getElementById('addTxnModal').classList.remove('open');
  });

  // Budget
  document.getElementById('addBudgetBtn')?.addEventListener('click', openAddBudget);
  document.getElementById('saveBudgetBtn')?.addEventListener('click', saveBudget);
  document.getElementById('closeAddBudget')?.addEventListener('click', () => {
    document.getElementById('addBudgetModal').classList.remove('open');
  });

  // Close modal on overlay click
  document.querySelectorAll('.modal-overlay').forEach(ov => {
    ov.addEventListener('click', e => {
      if (e.target === ov) ov.classList.remove('open');
    });
  });

  // Notif btn
  document.getElementById('notifBtn')?.addEventListener('click', () => {
    toast('3 new spending alerts', 'info');
  });
});
