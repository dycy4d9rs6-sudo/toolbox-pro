// ==================== 应用主逻辑 ====================

// 当前打开的工具
let currentTool = null;

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  renderToolGrid();
  setupSearch();
  setupOverlayClose();
  setupPaymentOverlayClose();
  setupKeyboardNav();
  loadSavedQRs();
});

// ==================== 渲染工具网格 ====================
function renderToolGrid(filter = '') {
  const grid = document.getElementById('tools-grid');
  if (!grid) return;

  const filtered = TOOLS.filter(t => {
    if (!filter) return true;
    const q = filter.toLowerCase();
    return t.name.toLowerCase().includes(q) ||
           t.desc.toLowerCase().includes(q) ||
           t.category.toLowerCase().includes(q);
  });

  grid.innerHTML = filtered.map(t => `
    <div class="tool-card" onclick="openTool('${t.id}')" data-id="${t.id}">
      <span class="tool-card-icon">${t.icon}</span>
      <h3>${t.name}</h3>
      <p>${t.desc}</p>
    </div>
  `).join('');

  document.getElementById('stat-tools').textContent = TOOLS.length;
}

// ==================== 搜索 ====================
function setupSearch() {
  const search = document.getElementById('tool-search');
  if (!search) return;
  search.addEventListener('input', () => {
    renderToolGrid(search.value);
  });
}

// ==================== 打开/关闭工具 ====================
function openTool(id) {
  const tool = TOOLS.find(t => t.id === id);
  if (!tool) return;

  currentTool = tool;
  document.getElementById('tool-panel-title').textContent = tool.icon + ' ' + tool.name;
  document.getElementById('tool-panel-body').innerHTML = '';

  const overlay = document.getElementById('tool-overlay');
  overlay.classList.add('active');

  // 渲染工具（延迟一点以确保 DOM 已更新）
  setTimeout(() => {
    const body = document.getElementById('tool-panel-body');
    body.innerHTML = '';
    tool.render(body);
  }, 50);

  // 阻止 body 滚动
  document.body.style.overflow = 'hidden';
}

function closeTool() {
  currentTool = null;
  document.getElementById('tool-overlay').classList.remove('active');
  document.getElementById('tool-panel-body').innerHTML = '';
  document.body.style.overflow = '';
}

// ==================== 点击遮罩关闭 ====================
function setupOverlayClose() {
  const overlay = document.getElementById('tool-overlay');
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeTool();
  });
}

// ==================== 键盘导航 ====================
function setupKeyboardNav() {
  document.addEventListener('keydown', (e) => {
    // ESC 关闭工具面板
    if (e.key === 'Escape' && currentTool) {
      closeTool();
    }
    // Ctrl+K / Ctrl+P 聚焦搜索
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      document.getElementById('tool-search')?.focus();
    }
  });
}

// ==================== 定时更新 ====================
setInterval(() => {
  if (currentTool?.id === 'timestamp') {
    updateTimestampNow();
  }
}, 1000);

// ==================== 支付系统 ====================
let paymentMode = 'pro'; // 'pro' or 'donate'

function openPayment() {
  paymentMode = 'pro';
  document.getElementById('payment-title').textContent = '💳 赞助 Pro 版 - ¥29';
  document.getElementById('wechat-amount').textContent = '¥29.00';
  document.getElementById('alipay-amount').textContent = '¥29.00';
  document.getElementById('payment-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function openDonate() {
  paymentMode = 'donate';
  document.getElementById('payment-title').textContent = '☕ 随缘打赏 - 任意金额';
  document.getElementById('wechat-amount').textContent = '¥任意';
  document.getElementById('alipay-amount').textContent = '¥任意';
  document.getElementById('payment-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePayment() {
  document.getElementById('payment-overlay').classList.remove('active');
  document.body.style.overflow = '';
  // 折叠所有支付详情
  document.querySelectorAll('.payment-detail').forEach(el => el.style.display = 'none');
}

function togglePaymentMethod(method) {
  const el = document.getElementById('pay-' + method);
  if (!el) return;
  const isOpen = el.style.display !== 'none';
  // 关闭所有
  document.querySelectorAll('.payment-detail').forEach(d => d.style.display = 'none');
  // 切换当前
  el.style.display = isOpen ? 'none' : 'block';
}

function uploadQR(method, input) {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const placeholder = document.getElementById(method + '-qr-placeholder');
    const img = document.getElementById(method + '-qr-img');
    if (placeholder) placeholder.style.display = 'none';
    if (img) {
      img.src = e.target.result;
      img.style.display = 'block';
    }
    // 显示"我已支付"按钮
    const paidBtn = document.getElementById(method + '-paid-btn');
    if (paidBtn) paidBtn.style.display = 'block';

    // 保存到 localStorage
    localStorage.setItem('qr_' + method, e.target.result);
    showToast('收款码已保存！', 'success');
  };
  reader.readAsDataURL(file);
}

function markPaid(method) {
  const email = 'dycy4d9rs6@proton.me';
  const subject = paymentMode === 'pro' ? 'ToolBox Pro 赞助' : 'ToolBox 打赏';
  const body = `支付方式: ${method}%0D%0A金额: ${paymentMode === 'pro' ? '¥29' : '任意'}%0D%0A时间: ${new Date().toLocaleString()}%0D%0A%0D%0A请在此粘贴支付截图...`;
  window.open(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${body}`);
  showToast('请发送支付截图到邮箱确认', 'success');
  setTimeout(closePayment, 2000);
}

// 页面加载时恢复保存的收款码
function loadSavedQRs() {
  ['wechat', 'alipay'].forEach(method => {
    const saved = localStorage.getItem('qr_' + method);
    if (saved) {
      const placeholder = document.getElementById(method + '-qr-placeholder');
      const img = document.getElementById(method + '-qr-img');
      if (placeholder) placeholder.style.display = 'none';
      if (img) {
        img.src = saved;
        img.style.display = 'block';
      }
      const paidBtn = document.getElementById(method + '-paid-btn');
      if (paidBtn) paidBtn.style.display = 'block';
    }
  });
}

// 合并到初始化
const origDOMContentLoaded = document.addEventListener('DOMContentLoaded', () => {
  // 会被下面的覆盖，所以改为在 setupOverlayClose 后面调用
});

// 支付弹窗点击遮罩关闭
function setupPaymentOverlayClose() {
  const overlay = document.getElementById('payment-overlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closePayment();
    });
  }
}

// ==================== 暴露全局函数 ====================
window.openTool = openTool;
window.closeTool = closeTool;
window.openPayment = openPayment;
window.openDonate = openDonate;
window.closePayment = closePayment;
window.togglePaymentMethod = togglePaymentMethod;
window.uploadQR = uploadQR;
window.markPaid = markPaid;

// JSON
window.formatJson = formatJson;
window.compressJson = compressJson;
window.validateJson = validateJson;
window.copyJsonResult = copyJsonResult;
window.clearJson = clearJson;

// Base64
window.base64Encode = base64Encode;
window.base64Decode = base64Decode;
window.copyBase64Result = copyBase64Result;

// URL
window.urlEncode = urlEncode;
window.urlDecode = urlDecode;
window.copyUrlResult = copyUrlResult;

// Password
window.generatePassword = generatePassword;
window.copyPwdResult = copyPwdResult;

// QR
window.generateQr = generateQr;
window.downloadQr = downloadQr;

// Color
window.onHexInput = onHexInput;
window.onRgbInput = onRgbInput;
window.onHslInput = onHslInput;

// UUID
window.generateUuids = generateUuids;
window.copyUuids = copyUuids;

// Diff
window.runDiff = runDiff;

// Image
window.compressImage = compressImage;
window.downloadCompressed = downloadCompressed;

// HTML
window.htmlEncode = htmlEncode;
window.htmlDecode = htmlDecode;
window.copyHtmlResult = copyHtmlResult;

// JWT
window.decodeJwt = decodeJwt;

// Timestamp
window.tsToDate = tsToDate;
window.dateToTs = dateToTs;
window.updateTimestampNow = updateTimestampNow;

// Regex
window.runRegex = runRegex;

// Toast
window.showToast = showToast;
