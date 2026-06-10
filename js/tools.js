// ==================== 工具定义 ====================
const TOOLS = [
  {
    id: 'json-formatter',
    name: 'JSON 格式化',
    icon: '{}',
    desc: '格式化、压缩和验证 JSON 数据',
    category: '开发',
    render: renderJsonFormatter,
  },
  {
    id: 'base64',
    name: 'Base64 编解码',
    icon: '64',
    desc: 'Base64 编码和解码工具',
    category: '开发',
    render: renderBase64,
  },
  {
    id: 'url-encode',
    name: 'URL 编解码',
    icon: '🔗',
    desc: 'URL encode 和 decode 转换',
    category: '开发',
    render: renderUrlEncode,
  },
  {
    id: 'password-gen',
    name: '密码生成器',
    icon: '🔑',
    desc: '生成高强度随机密码',
    category: '安全',
    render: renderPasswordGen,
  },
  {
    id: 'qr-code',
    name: '二维码生成',
    icon: '📱',
    desc: '在线生成可下载的二维码',
    category: '工具',
    render: renderQrCode,
  },
  {
    id: 'color-convert',
    name: '颜色转换器',
    icon: '🎨',
    desc: 'HEX / RGB / HSL 互相转换',
    category: '设计',
    render: renderColorConvert,
  },
  {
    id: 'uuid-gen',
    name: 'UUID 生成器',
    icon: '🆔',
    desc: '批量生成 UUID v4',
    category: '开发',
    render: renderUuidGen,
  },
  {
    id: 'markdown',
    name: 'Markdown 预览',
    icon: '📝',
    desc: '实时 Markdown 预览编辑器',
    category: '写作',
    render: renderMarkdown,
  },
  {
    id: 'text-diff',
    name: '文本对比',
    icon: '📊',
    desc: '对比两段文本的差异',
    category: '开发',
    render: renderTextDiff,
  },
  {
    id: 'image-compress',
    name: '图片压缩',
    icon: '🖼️',
    desc: '在线压缩图片，减小文件体积',
    category: '工具',
    render: renderImageCompress,
  },
  {
    id: 'word-counter',
    name: '字数统计',
    icon: '📏',
    desc: '统计字符数、单词数、行数',
    category: '写作',
    render: renderWordCounter,
  },
  {
    id: 'html-encode',
    name: 'HTML 实体编解码',
    icon: '< >',
    desc: 'HTML 特殊字符转义与反转义',
    category: '开发',
    render: renderHtmlEncode,
  },
  {
    id: 'jwt-decode',
    name: 'JWT 解码器',
    icon: '🔐',
    desc: '解码 JWT Token 查看内容',
    category: '开发',
    render: renderJwtDecode,
  },
  {
    id: 'timestamp',
    name: '时间戳转换',
    icon: '⏱️',
    desc: 'Unix 时间戳与日期互相转换',
    category: '开发',
    render: renderTimestamp,
  },
  {
    id: 'regex-test',
    name: '正则表达式测试',
    icon: '.*',
    desc: '在线测试正则表达式匹配',
    category: '开发',
    render: renderRegexTest,
  },
];

// ==================== JSON 格式化 ====================
function renderJsonFormatter(container) {
  container.innerHTML = `
    <div class="tool-row">
      <div class="col">
        <label class="label">输入 JSON</label>
        <textarea id="json-input" placeholder='{"hello": "world"}'></textarea>
      </div>
    </div>
    <div class="tool-row">
      <button class="btn btn-primary" onclick="formatJson()">✨ 格式化</button>
      <button class="btn btn-secondary" onclick="compressJson()">📦 压缩</button>
      <button class="btn btn-secondary" onclick="validateJson()">✓ 验证</button>
      <button class="btn btn-secondary" onclick="copyJsonResult()">📋 复制结果</button>
      <button class="btn btn-secondary" onclick="clearJson()">🗑️ 清空</button>
    </div>
    <div class="tool-row">
      <div class="col">
        <label class="label">输出</label>
        <div class="result-box" id="json-output" style="min-height:200px"></div>
      </div>
    </div>
  `;
}

function getJsonInput() { return document.getElementById('json-input')?.value || ''; }
function setJsonOutput(text, isError) {
  const el = document.getElementById('json-output');
  if (el) {
    el.textContent = text;
    el.style.color = isError ? 'var(--red)' : 'var(--text-primary)';
  }
}

function formatJson() {
  try {
    const obj = JSON.parse(getJsonInput());
    setJsonOutput(JSON.stringify(obj, null, 2));
    showToast('格式化成功', 'success');
  } catch(e) { setJsonOutput('错误: ' + e.message, true); showToast('JSON 格式错误', 'error'); }
}
function compressJson() {
  try {
    const obj = JSON.parse(getJsonInput());
    setJsonOutput(JSON.stringify(obj));
    showToast('压缩成功', 'success');
  } catch(e) { setJsonOutput('错误: ' + e.message, true); showToast('JSON 格式错误', 'error'); }
}
function validateJson() {
  try {
    JSON.parse(getJsonInput());
    setJsonOutput('✅ JSON 格式正确');
    showToast('验证通过', 'success');
  } catch(e) { setJsonOutput('❌ ' + e.message, true); showToast('验证失败', 'error'); }
}
function copyJsonResult() {
  const text = document.getElementById('json-output')?.textContent || '';
  copyToClipboard(text);
}
function clearJson() {
  const inp = document.getElementById('json-input');
  const out = document.getElementById('json-output');
  if (inp) inp.value = '';
  if (out) { out.textContent = ''; out.style.color = 'var(--text-primary)'; }
}

// ==================== Base64 ====================
function renderBase64(container) {
  container.innerHTML = `
    <div class="tool-row">
      <div class="col">
        <label class="label">输入文本</label>
        <textarea id="base64-input" placeholder="输入要编码/解码的文本..."></textarea>
      </div>
    </div>
    <div class="tool-row">
      <button class="btn btn-primary" onclick="base64Encode()">🔒 编码</button>
      <button class="btn btn-primary" onclick="base64Decode()">🔓 解码</button>
      <button class="btn btn-secondary" onclick="copyBase64Result()">📋 复制</button>
    </div>
    <div class="tool-row">
      <div class="col">
        <label class="label">结果</label>
        <div class="result-box" id="base64-output"></div>
      </div>
    </div>
  `;
}
function base64Encode() {
  try {
    const text = document.getElementById('base64-input')?.value || '';
    const result = btoa(unescape(encodeURIComponent(text)));
    document.getElementById('base64-output').textContent = result;
    showToast('编码成功', 'success');
  } catch(e) { showToast('编码失败', 'error'); }
}
function base64Decode() {
  try {
    const text = document.getElementById('base64-input')?.value || '';
    const result = decodeURIComponent(escape(atob(text)));
    document.getElementById('base64-output').textContent = result;
    showToast('解码成功', 'success');
  } catch(e) { showToast('解码失败: 输入可能不是有效的Base64', 'error'); }
}
function copyBase64Result() {
  copyToClipboard(document.getElementById('base64-output')?.textContent || '');
}

// ==================== URL 编解码 ====================
function renderUrlEncode(container) {
  container.innerHTML = `
    <div class="tool-row">
      <div class="col">
        <label class="label">输入</label>
        <textarea id="url-input" placeholder="输入 URL 或文本..."></textarea>
      </div>
    </div>
    <div class="tool-row">
      <button class="btn btn-primary" onclick="urlEncode()">编码</button>
      <button class="btn btn-primary" onclick="urlDecode()">解码</button>
      <button class="btn btn-secondary" onclick="copyUrlResult()">📋 复制</button>
    </div>
    <div class="tool-row">
      <div class="col">
        <label class="label">结果</label>
        <div class="result-box" id="url-output"></div>
      </div>
    </div>
  `;
}
function urlEncode() {
  const text = document.getElementById('url-input')?.value || '';
  document.getElementById('url-output').textContent = encodeURIComponent(text);
}
function urlDecode() {
  try {
    const text = document.getElementById('url-input')?.value || '';
    document.getElementById('url-output').textContent = decodeURIComponent(text);
  } catch(e) { showToast('解码失败', 'error'); }
}
function copyUrlResult() {
  copyToClipboard(document.getElementById('url-output')?.textContent || '');
}

// ==================== 密码生成器 ====================
function renderPasswordGen(container) {
  container.innerHTML = `
    <div class="tool-row gap">
      <div class="col-auto">
        <label class="label">密码长度</label>
        <input type="number" id="pwd-length" value="16" min="4" max="128" style="width:100px">
      </div>
      <div class="col-auto">
        <label class="label">&nbsp;</label>
        <button class="btn btn-primary" onclick="generatePassword()">🎲 生成</button>
      </div>
      <div class="col-auto" style="display:flex;align-items:flex-end;gap:12px;padding-bottom:2px">
        <label style="font-size:13px;cursor:pointer"><input type="checkbox" id="pwd-upper" checked> 大写</label>
        <label style="font-size:13px;cursor:pointer"><input type="checkbox" id="pwd-lower" checked> 小写</label>
        <label style="font-size:13px;cursor:pointer"><input type="checkbox" id="pwd-digits" checked> 数字</label>
        <label style="font-size:13px;cursor:pointer"><input type="checkbox" id="pwd-symbols"> 符号</label>
      </div>
    </div>
    <div class="tool-row">
      <div class="col">
        <label class="label">生成的密码</label>
        <div class="result-box" id="pwd-result" style="font-size:20px;text-align:center;letter-spacing:2px"></div>
      </div>
    </div>
    <div class="tool-row">
      <button class="btn btn-secondary" onclick="copyPwdResult()">📋 复制</button>
      <span id="pwd-strength" style="font-size:13px;color:var(--text-secondary)"></span>
    </div>
  `;
}
function generatePassword() {
  const len = parseInt(document.getElementById('pwd-length')?.value) || 16;
  let chars = '';
  if (document.getElementById('pwd-upper')?.checked) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (document.getElementById('pwd-lower')?.checked) chars += 'abcdefghijklmnopqrstuvwxyz';
  if (document.getElementById('pwd-digits')?.checked) chars += '0123456789';
  if (document.getElementById('pwd-symbols')?.checked) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

  if (!chars) { showToast('请至少选择一种字符类型', 'error'); return; }

  const array = new Uint32Array(len);
  crypto.getRandomValues(array);
  let pwd = '';
  for (let i = 0; i < len; i++) pwd += chars[array[i] % chars.length];

  document.getElementById('pwd-result').textContent = pwd;

  let strength = '弱';
  if (len >= 12 && chars.length > 40) strength = '强 🔒';
  else if (len >= 8 && chars.length > 26) strength = '中 🟡';
  document.getElementById('pwd-strength').textContent = '强度: ' + strength;
  showToast('密码已生成', 'success');
}
function copyPwdResult() {
  copyToClipboard(document.getElementById('pwd-result')?.textContent || '');
}

// ==================== 二维码生成 ====================
function renderQrCode(container) {
  container.innerHTML = `
    <div class="tool-row">
      <div class="col">
        <label class="label">输入文本或URL</label>
        <input type="url" id="qr-input" placeholder="https://example.com 或任意文本">
      </div>
    </div>
    <div class="tool-row">
      <button class="btn btn-primary" onclick="generateQr()">📱 生成二维码</button>
      <button class="btn btn-secondary" id="btn-download-qr" style="display:none" onclick="downloadQr()">💾 下载PNG</button>
    </div>
    <div class="tool-row" style="justify-content:center">
      <div id="qr-result" style="min-height:200px;display:flex;align-items:center;justify-content:center"></div>
    </div>
  `;
}
function generateQr() {
  const text = document.getElementById('qr-input')?.value?.trim();
  if (!text) { showToast('请输入内容', 'error'); return; }

  const container = document.getElementById('qr-result');
  container.innerHTML = '';
  const canvas = document.createElement('canvas');
  // 使用 qrcode-generator 库（通过 CDN 动态加载）
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js';
  script.onload = () => {
    try {
      const qr = qrcode(0, 'M');
      qr.addData(text);
      qr.make();
      const size = Math.min(280, container.parentElement.clientWidth - 48);
      const cellSize = Math.floor(size / qr.getModuleCount());
      canvas.width = qr.getModuleCount() * cellSize;
      canvas.height = qr.getModuleCount() * cellSize;
      const ctx = canvas.getContext('2d');
      for (let row = 0; row < qr.getModuleCount(); row++) {
        for (let col = 0; col < qr.getModuleCount(); col++) {
          ctx.fillStyle = qr.isDark(row, col) ? '#e6edf3' : '#0d1117';
          ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
        }
      }
      canvas.style.borderRadius = '8px';
      container.appendChild(canvas);
      document.getElementById('btn-download-qr').style.display = 'inline-flex';
      showToast('二维码已生成', 'success');
    } catch(e) { showToast('生成失败', 'error'); }
  };
  document.head.appendChild(script);
}
function downloadQr() {
  const canvas = document.querySelector('#qr-result canvas');
  if (!canvas) return;
  const link = document.createElement('a');
  link.download = 'qrcode.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('下载中...', 'success');
}

// ==================== 颜色转换器 ====================
function renderColorConvert(container) {
  container.innerHTML = `
    <div class="tool-row gap">
      <div class="col">
        <label class="label">HEX</label>
        <input type="text" id="color-hex" placeholder="#58a6ff" oninput="onHexInput()">
      </div>
      <div class="col">
        <label class="label">RGB</label>
        <input type="text" id="color-rgb" placeholder="rgb(88, 166, 255)" oninput="onRgbInput()">
      </div>
      <div class="col">
        <label class="label">HSL</label>
        <input type="text" id="color-hsl" placeholder="hsl(210, 100%, 67%)" oninput="onHslInput()">
      </div>
      <div class="col-auto" style="display:flex;align-items:flex-end;padding-bottom:2px">
        <div class="color-swatch" id="color-swatch" style="background:#58a6ff"></div>
      </div>
    </div>
  `;
}
function hexToRgb(hex) {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? { r: parseInt(r[1],16), g: parseInt(r[2],16), b: parseInt(r[3],16) } : null;
}
function rgbToHex(r,g,b) { return '#' + [r,g,b].map(x => x.toString(16).padStart(2,'0')).join(''); }
function rgbToHsl(r,g,b) {
  r/=255; g/=255; b/=255;
  const max=Math.max(r,g,b), min=Math.min(r,g,b);
  let h=0, s=0, l=(max+min)/2;
  if(max!==min){
    const d=max-min;
    s=l>0.5?d/(2-max-min):d/(max+min);
    h=max===r?((g-b)/d+(g<b?6:0)):max===g?((b-r)/d+2):((r-g)/d+4);
    h/=6;
  }
  return {h:Math.round(h*360), s:Math.round(s*100), l:Math.round(l*100)};
}
function hslToRgb(h,s,l) {
  h/=360; s/=100; l/=100;
  let r,g,b;
  if(s===0) r=g=b=l;
  else {
    const hue2rgb = (p,q,t) => { if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p; };
    const q=l<0.5?l*(1+s):l+s-l*s, p=2*l-q;
    r=hue2rgb(p,q,h+1/3); g=hue2rgb(p,q,h); b=hue2rgb(p,q,h-1/3);
  }
  return {r:Math.round(r*255),g:Math.round(g*255),b:Math.round(b*255)};
}
function updateColorFromRgb(r,g,b) {
  document.getElementById('color-hex').value = rgbToHex(r,g,b);
  document.getElementById('color-rgb').value = `rgb(${r}, ${g}, ${b})`;
  const hsl = rgbToHsl(r,g,b);
  document.getElementById('color-hsl').value = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
  document.getElementById('color-swatch').style.background = rgbToHex(r,g,b);
}
function onHexInput() {
  const hex = document.getElementById('color-hex').value;
  const rgb = hexToRgb(hex);
  if (rgb) updateColorFromRgb(rgb.r, rgb.g, rgb.b);
}
function onRgbInput() {
  const m = document.getElementById('color-rgb').value.match(/(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
  if (m) updateColorFromRgb(parseInt(m[1]), parseInt(m[2]), parseInt(m[3]));
}
function onHslInput() {
  const m = document.getElementById('color-hsl').value.match(/(\d+)[,\s]+(\d+)%?[,\s]+(\d+)%?/);
  if (m) {
    const rgb = hslToRgb(parseInt(m[1]), parseInt(m[2]), parseInt(m[3]));
    updateColorFromRgb(rgb.r, rgb.g, rgb.b);
  }
}

// ==================== UUID 生成器 ====================
function renderUuidGen(container) {
  container.innerHTML = `
    <div class="tool-row gap">
      <div class="col-auto">
        <label class="label">生成数量</label>
        <input type="number" id="uuid-count" value="5" min="1" max="100" style="width:100px">
      </div>
      <div class="col-auto" style="display:flex;align-items:flex-end">
        <label style="font-size:13px;cursor:pointer;padding-bottom:4px"><input type="checkbox" id="uuid-upper" checked> 大写</label>
        <label style="font-size:13px;cursor:pointer;padding-bottom:4px;margin-left:8px"><input type="checkbox" id="uuid-dash"> 无连字符</label>
      </div>
      <div class="col-auto" style="display:flex;align-items:flex-end">
        <button class="btn btn-primary" onclick="generateUuids()">🎲 批量生成</button>
      </div>
    </div>
    <div class="tool-row">
      <div class="col">
        <label class="label">UUID 列表</label>
        <div class="result-box" id="uuid-result"></div>
      </div>
    </div>
    <button class="btn btn-secondary" onclick="copyUuids()">📋 全部复制</button>
  `;
}
function generateUuids() {
  const count = parseInt(document.getElementById('uuid-count')?.value) || 5;
  const upper = document.getElementById('uuid-upper')?.checked;
  const noDash = document.getElementById('uuid-dash')?.checked;

  const uuids = [];
  for (let i = 0; i < count; i++) {
    let uuid = crypto.randomUUID();
    if (upper) uuid = uuid.toUpperCase();
    if (noDash) uuid = uuid.replace(/-/g, '');
    uuids.push(uuid);
  }
  document.getElementById('uuid-result').textContent = uuids.join('\n');
}
function copyUuids() {
  copyToClipboard(document.getElementById('uuid-result')?.textContent || '');
}

// ==================== Markdown 预览 ====================
function renderMarkdown(container) {
  container.innerHTML = `
    <div class="tool-row" style="gap:16px">
      <div class="col">
        <label class="label">Markdown 源码</label>
        <textarea id="md-input" placeholder="# 标题&#10;&#10;**粗体** *斜体*&#10;&#10;- 列表项&#10;- 列表项2&#10;&#10;[链接](https://example.com)&#10;&#10;> 引用文字" style="min-height:350px"></textarea>
      </div>
      <div class="col">
        <label class="label">预览</label>
        <div id="md-preview" class="result-box" style="min-height:350px;font-family:var(--font-sans);white-space:normal"></div>
      </div>
    </div>
  `;
  // 动态加载 marked
  if (!window.marked) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/marked/marked.min.js';
    script.onload = () => setupMdLive();
    document.head.appendChild(script);
  } else {
    setupMdLive();
  }
}
function setupMdLive() {
  const input = document.getElementById('md-input');
  const preview = document.getElementById('md-preview');
  if (!input || !preview) return;
  const update = () => {
    try {
      preview.innerHTML = marked.parse(input.value || '');
    } catch(e) { preview.innerHTML = '<span style="color:var(--red)">解析错误</span>'; }
  };
  input.addEventListener('input', update);
  update();
}

// ==================== 文本对比 ====================
function renderTextDiff(container) {
  container.innerHTML = `
    <div class="tool-row" style="gap:16px">
      <div class="col">
        <label class="label">原始文本</label>
        <textarea id="diff-left" placeholder="粘贴原始文本..."></textarea>
      </div>
      <div class="col">
        <label class="label">修改后文本</label>
        <textarea id="diff-right" placeholder="粘贴修改后文本..."></textarea>
      </div>
    </div>
    <button class="btn btn-primary" onclick="runDiff()">🔍 对比</button>
    <div class="tool-row">
      <div class="col">
        <label class="label">差异结果</label>
        <div class="result-box" id="diff-result" style="font-family:var(--font-mono);font-size:13px"></div>
      </div>
    </div>
  `;
}
function runDiff() {
  const left = (document.getElementById('diff-left')?.value || '').split('\n');
  const right = (document.getElementById('diff-right')?.value || '').split('\n');
  const result = document.getElementById('diff-result');
  if (!result) return;

  // 简易 LCS diff
  const m = left.length, n = right.length;
  const dp = Array.from({length: m+1}, () => new Array(n+1).fill(0));
  for (let i=1; i<=m; i++)
    for (let j=1; j<=n; j++)
      dp[i][j] = left[i-1]===right[j-1] ? dp[i-1][j-1]+1 : Math.max(dp[i-1][j], dp[i][j-1]);

  let html = '';
  let i=m, j=n;
  const lines = [];
  while (i>0 || j>0) {
    if (i>0 && j>0 && left[i-1]===right[j-1]) { lines.unshift({t:'same', l:left[i-1]}); i--; j--; }
    else if (j>0 && (i===0 || dp[i][j-1]>=dp[i-1][j])) { lines.unshift({t:'add', l:right[j-1]}); j--; }
    else { lines.unshift({t:'del', l:left[i-1]}); i--; }
  }
  for (const line of lines) {
    if (line.t === 'same') html += `  ${escapeHtml(line.l)}\n`;
    else if (line.t === 'add') html += `<span style="background:rgba(63,185,80,0.15);color:#3fb950">+ ${escapeHtml(line.l)}</span>\n`;
    else html += `<span style="background:rgba(248,81,73,0.15);color:#f85149">- ${escapeHtml(line.l)}</span>\n`;
  }
  result.innerHTML = html || '文本完全相同';
}

// ==================== 图片压缩 ====================
function renderImageCompress(container) {
  container.innerHTML = `
    <div class="tool-row">
      <div class="col">
        <label class="label">上传图片</label>
        <input type="file" id="img-file" accept="image/*" onchange="compressImage(event)" style="padding:40px;text-align:center;border:2px dashed var(--border);cursor:pointer">
      </div>
    </div>
    <div class="tool-row gap">
      <div class="col-auto">
        <label class="label">质量 (0-100)</label>
        <input type="number" id="img-quality" value="70" min="1" max="100" style="width:100px">
      </div>
    </div>
    <div class="tool-row" id="img-compare" style="display:none;gap:16px">
      <div class="col" style="text-align:center">
        <label class="label">原图</label>
        <img id="img-original" style="max-width:100%;max-height:250px;border-radius:8px">
        <div style="font-size:12px;color:var(--text-secondary);margin-top:4px" id="img-original-size"></div>
      </div>
      <div class="col" style="text-align:center">
        <label class="label">压缩后</label>
        <img id="img-compressed" style="max-width:100%;max-height:250px;border-radius:8px">
        <div style="font-size:12px;color:var(--green);margin-top:4px" id="img-compressed-size"></div>
      </div>
    </div>
    <button class="btn btn-primary" id="btn-download-img" style="display:none" onclick="downloadCompressed()">💾 下载压缩图</button>
  `;
}
function compressImage(e) {
  const file = e.target.files[0];
  if (!file) return;

  document.getElementById('img-original').src = URL.createObjectURL(file);
  document.getElementById('img-original-size').textContent = formatBytes(file.size);
  document.getElementById('img-compare').style.display = 'flex';

  const quality = parseInt(document.getElementById('img-quality')?.value || 70) / 100;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        document.getElementById('img-compressed').src = url;
        document.getElementById('img-compressed-size').textContent = formatBytes(blob.size);
        document.getElementById('btn-download-img').style.display = 'inline-flex';
        // 保存供下载
        document.getElementById('btn-download-img').dataset.blobUrl = url;
        const ratio = Math.round((1 - blob.size / file.size) * 100);
        showToast(`压缩完成，减小 ${ratio}%`, 'success');
      }, 'image/jpeg', quality);
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}
function downloadCompressed() {
  const url = document.getElementById('btn-download-img')?.dataset?.blobUrl;
  if (!url) return;
  const a = document.createElement('a');
  a.href = url;
  a.download = 'compressed.jpg';
  a.click();
}
function formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return (bytes/1024).toFixed(1) + ' KB';
  return (bytes/1048576).toFixed(1) + ' MB';
}

// ==================== 字数统计 ====================
function renderWordCounter(container) {
  container.innerHTML = `
    <div class="tool-row">
      <div class="col">
        <textarea id="wc-input" placeholder="输入文本..." style="min-height:250px"></textarea>
      </div>
    </div>
    <div class="tool-row gap" style="flex-wrap:wrap">
      <div class="stat"><span class="stat-num" id="wc-chars">0</span><span class="stat-label">字符数</span></div>
      <div class="stat"><span class="stat-num" id="wc-chars-ns">0</span><span class="stat-label">不含空格</span></div>
      <div class="stat"><span class="stat-num" id="wc-words">0</span><span class="stat-label">单词数</span></div>
      <div class="stat"><span class="stat-num" id="wc-lines">0</span><span class="stat-label">行数</span></div>
      <div class="stat"><span class="stat-num" id="wc-paras">0</span><span class="stat-label">段落数</span></div>
    </div>
  `;
  document.getElementById('wc-input').addEventListener('input', function() {
    const text = this.value;
    document.getElementById('wc-chars').textContent = text.length;
    document.getElementById('wc-chars-ns').textContent = text.replace(/\s/g,'').length;
    document.getElementById('wc-words').textContent = text.trim() ? text.trim().split(/\s+/).length : 0;
    document.getElementById('wc-lines').textContent = text ? text.split('\n').length : 0;
    document.getElementById('wc-paras').textContent = text.trim() ? text.trim().split(/\n\s*\n/).length : 0;
  });
}

// ==================== HTML 实体编解码 ====================
function renderHtmlEncode(container) {
  container.innerHTML = `
    <div class="tool-row">
      <div class="col">
        <label class="label">输入</label>
        <textarea id="html-input" placeholder="<div>Hello &amp; Welcome</div>"></textarea>
      </div>
    </div>
    <div class="tool-row">
      <button class="btn btn-primary" onclick="htmlEncode()">编码</button>
      <button class="btn btn-primary" onclick="htmlDecode()">解码</button>
      <button class="btn btn-secondary" onclick="copyHtmlResult()">📋 复制</button>
    </div>
    <div class="tool-row">
      <div class="col">
        <label class="label">结果</label>
        <div class="result-box" id="html-result"></div>
      </div>
    </div>
  `;
}
function htmlEncode() {
  const text = document.getElementById('html-input')?.value || '';
  const el = document.getElementById('html-result');
  el.textContent = text.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function htmlDecode() {
  const text = document.getElementById('html-input')?.value || '';
  const el = document.getElementById('html-result');
  const txt = document.createElement('textarea');
  txt.innerHTML = text;
  el.textContent = txt.value;
}
function copyHtmlResult() {
  copyToClipboard(document.getElementById('html-result')?.textContent || '');
}

// ==================== JWT 解码器 ====================
function renderJwtDecode(container) {
  container.innerHTML = `
    <div class="tool-row">
      <div class="col">
        <label class="label">JWT Token</label>
        <textarea id="jwt-input" placeholder="eyJhbGciOiJIUzI1NiIs..." style="font-size:12px"></textarea>
      </div>
    </div>
    <button class="btn btn-primary" onclick="decodeJwt()">🔓 解码</button>
    <div class="tool-row">
      <div class="col">
        <label class="label">Header</label>
        <div class="result-box" id="jwt-header" style="min-height:40px"></div>
      </div>
      <div class="col">
        <label class="label">Payload</label>
        <div class="result-box" id="jwt-payload" style="min-height:40px"></div>
      </div>
    </div>
  `;
}
function decodeJwt() {
  const token = (document.getElementById('jwt-input')?.value || '').trim();
  try {
    const parts = token.split('.');
    if (parts.length !== 3) throw new Error('无效的 JWT 格式');
    const header = JSON.parse(atob(parts[0]));
    const payload = JSON.parse(atob(parts[1]));
    document.getElementById('jwt-header').textContent = JSON.stringify(header, null, 2);
    document.getElementById('jwt-payload').textContent = JSON.stringify(payload, null, 2);
    // 检查过期
    if (payload.exp) {
      const expDate = new Date(payload.exp * 1000);
      const isExpired = expDate < new Date();
      const note = document.createElement('div');
      note.style.cssText = `margin-top:8px;font-size:13px;color:${isExpired?'var(--red)':'var(--green)'}`;
      note.textContent = `${isExpired?'⚠️ 已过期':'✅ 有效'} — 过期时间: ${expDate.toLocaleString()}`;
      document.getElementById('jwt-payload').appendChild(note);
    }
    showToast('解码成功', 'success');
  } catch(e) { showToast('解码失败: ' + e.message, 'error'); }
}

// ==================== 时间戳转换 ====================
function renderTimestamp(container) {
  container.innerHTML = `
    <div class="tool-row gap">
      <div class="col">
        <label class="label">Unix 时间戳 (秒)</label>
        <input type="text" id="ts-input" placeholder="1700000000" oninput="tsToDate()">
      </div>
      <div class="col">
        <label class="label">日期时间</label>
        <input type="text" id="ts-date" placeholder="2023-11-15 00:00:00" oninput="dateToTs()">
      </div>
    </div>
    <div class="tool-row">
      <div class="col">
        <label class="label">当前时间</label>
        <div class="result-box" id="ts-now"></div>
      </div>
    </div>
  `;
  updateTimestampNow();
}
function tsToDate() {
  const ts = parseInt(document.getElementById('ts-input')?.value);
  if (isNaN(ts)) return;
  const d = new Date(ts * 1000);
  document.getElementById('ts-date').value = formatDate(d);
}
function dateToTs() {
  const str = document.getElementById('ts-date')?.value;
  if (!str) return;
  const d = new Date(str);
  if (isNaN(d.getTime())) return;
  document.getElementById('ts-input').value = Math.floor(d.getTime() / 1000);
}
function updateTimestampNow() {
  const now = new Date();
  const el = document.getElementById('ts-now');
  if (el) el.textContent = `Unix: ${Math.floor(now.getTime()/1000)}  |  ${formatDate(now)} (本地时间)`;
}
function formatDate(d) {
  return d.getFullYear() + '-' +
    String(d.getMonth()+1).padStart(2,'0') + '-' +
    String(d.getDate()).padStart(2,'0') + ' ' +
    String(d.getHours()).padStart(2,'0') + ':' +
    String(d.getMinutes()).padStart(2,'0') + ':' +
    String(d.getSeconds()).padStart(2,'0');
}

// ==================== 正则表达式测试 ====================
function renderRegexTest(container) {
  container.innerHTML = `
    <div class="tool-row gap">
      <div class="col-auto" style="min-width:200px">
        <label class="label">正则表达式</label>
        <input type="text" id="regex-pattern" placeholder="/pattern/flags" style="font-family:var(--font-mono)">
      </div>
      <div class="col-auto">
        <label class="label">修饰符</label>
        <div style="display:flex;gap:12px;padding-top:10px">
          <label style="font-size:13px;cursor:pointer"><input type="checkbox" id="regex-g" checked> g (全局)</label>
          <label style="font-size:13px;cursor:pointer"><input type="checkbox" id="regex-i"> i (忽略大小写)</label>
          <label style="font-size:13px;cursor:pointer"><input type="checkbox" id="regex-m"> m (多行)</label>
        </div>
      </div>
    </div>
    <div class="tool-row">
      <div class="col">
        <label class="label">测试文本</label>
        <textarea id="regex-text" placeholder="输入要匹配的文本..."></textarea>
      </div>
    </div>
    <button class="btn btn-primary" onclick="runRegex()">🔍 测试</button>
    <div class="tool-row">
      <div class="col">
        <label class="label">匹配结果</label>
        <div class="result-box" id="regex-result"></div>
      </div>
    </div>
  `;
}
function runRegex() {
  const pattern = document.getElementById('regex-pattern')?.value || '';
  let flags = '';
  if (document.getElementById('regex-g')?.checked) flags += 'g';
  if (document.getElementById('regex-i')?.checked) flags += 'i';
  if (document.getElementById('regex-m')?.checked) flags += 'm';
  const text = document.getElementById('regex-text')?.value || '';
  const result = document.getElementById('regex-result');

  try {
    const regex = new RegExp(pattern, flags);
    const matches = [...text.matchAll(regex)];
    if (matches.length === 0) {
      result.innerHTML = '<span style="color:var(--text-muted)">没有匹配项</span>';
      return;
    }
    let html = `<div style="color:var(--green);margin-bottom:8px">找到 ${matches.length} 个匹配</div>`;
    matches.forEach((m, i) => {
      html += `<div style="margin-bottom:8px;padding:8px;background:var(--bg-tertiary);border-radius:4px">`;
      html += `<span style="color:var(--accent)">[${i+1}]</span> `;
      html += `<span style="background:rgba(88,166,255,0.2);padding:2px 4px;border-radius:2px">${escapeHtml(m[0])}</span>`;
      if (m.index !== undefined) html += ` <span style="color:var(--text-muted);font-size:12px">位置: ${m.index}</span>`;
      if (m.groups) html += `<div style="color:var(--purple);font-size:12px;margin-top:4px">命名组: ${JSON.stringify(m.groups)}</div>`;
      html += `</div>`;
    });
    result.innerHTML = html;
  } catch(e) {
    result.innerHTML = `<span style="color:var(--red)">正则表达式错误: ${escapeHtml(e.message)}</span>`;
  }
}

// ==================== 辅助函数 ====================
function escapeHtml(text) {
  const d = document.createElement('div');
  d.textContent = text;
  return d.innerHTML;
}

function copyToClipboard(text) {
  if (!text) { showToast('没有可复制的内容', 'error'); return; }
  navigator.clipboard.writeText(text).then(() => showToast('已复制到剪贴板', 'success'))
    .catch(() => showToast('复制失败', 'error'));
}

function showToast(msg, type) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 2000);
}
