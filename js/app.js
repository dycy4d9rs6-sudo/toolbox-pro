// ==================== 应用主逻辑 ====================

// 当前打开的工具
let currentTool = null;

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  renderToolGrid();
  setupSearch();
  setupOverlayClose();
  setupKeyboardNav();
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

// ==================== Pro 购买 ====================
function handleBuyPro() {
  // 这里后续接入支付（Stripe / PayPal / 爱发电）
  showToast('支付功能即将上线！敬请期待。', 'success');
  // 可以用以下方式：
  // window.open('https://你的收款链接', '_blank');
}

// ==================== 暴露全局函数 ====================
window.openTool = openTool;
window.closeTool = closeTool;
window.handleBuyPro = handleBuyPro;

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
