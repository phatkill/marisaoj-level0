(function () {
  'use strict';

  const STORAGE_PROGRESS = 'marisa_l0_progress_v1';
  const STORAGE_THEME = 'marisa_l0_theme_v1';

  const modules = window.MARISA_MODULES || [];
  const theoryMap = window.MARISA_THEORY || {};
  const solutions = {};

  function mergeSolutions(obj) {
    if (!obj) return;
    Object.keys(obj).forEach((k) => {
      solutions[String(k)] = obj[k];
    });
  }

  mergeSolutions(window.MARISA_SOLUTIONS_M1);
  mergeSolutions(window.MARISA_SOLUTIONS_M2);
  mergeSolutions(window.MARISA_SOLUTIONS_M3);
  mergeSolutions(window.MARISA_SOLUTIONS_M63);
  mergeSolutions(window.MARISA_SOLUTIONS_M4);
  mergeSolutions(window.MARISA_SOLUTIONS_M6);

  // Build flat problem index
  const problemIndex = new Map();
  const allProblems = [];
  modules.forEach((mod) => {
    mod.problems.forEach((p, idx) => {
      const entry = {
        ...p,
        moduleId: mod.id,
        moduleTitle: mod.title,
        moduleEnTitle: mod.enTitle,
        moduleIcon: mod.icon,
        indexInModule: idx,
        prev: idx > 0 ? mod.problems[idx - 1] : null,
        next: idx < mod.problems.length - 1 ? mod.problems[idx + 1] : null
      };
      problemIndex.set(String(p.id), entry);
      allProblems.push(entry);
    });
  });

  // Progress state
  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_PROGRESS) || '{}');
    } catch {
      return {};
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(progress));
  }

  function isDone(pid) {
    return !!progress[String(pid)];
  }

  function toggleDone(pid) {
    const key = String(pid);
    if (progress[key]) delete progress[key];
    else progress[key] = true;
    saveProgress();
    updateGlobalProgress();
    renderSidebar();
  }

  function countDoneInModule(mod) {
    return mod.problems.reduce((acc, p) => acc + (isDone(p.id) ? 1 : 0), 0);
  }

  function countSolvedContent() {
    return allProblems.reduce((acc, p) => acc + (solutions[String(p.id)] ? 1 : 0), 0);
  }

  function countSolvedInModule(mod) {
    return mod.problems.reduce((acc, p) => acc + (solutions[String(p.id)] ? 1 : 0), 0);
  }

  function updateGlobalProgress() {
    const doneTotal = allProblems.reduce((acc, p) => acc + (isDone(p.id) ? 1 : 0), 0);
    const el = document.getElementById('globalProgressText');
    if (el) el.textContent = `${doneTotal} / ${allProblems.length} bài`;
  }

  // HTML escaping
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Lightweight offline C++ syntax highlighter
  function highlightCpp(code) {
    const src = String(code || '');
    const tokenRe = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|^\s*#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:include|define|using|namespace|return|if|else|switch|case|default|break|continue|for|while|do|const|static|struct|class|public|private|true|false|and|or|not|typedef|auto)\b|\b(?:int|long|short|char|bool|float|double|void|string|vector|pair|map|set|unordered_map|unordered_set|size_t|ll|ld|ull)\b|\b\d+(?:\.\d+)?(?:LL|ll|ULL|ull|f|F)?\b|\b(?:cin|cout|cerr|getline|endl|main|min|max|swap|sort|reverse|abs|sqrt|pow|floor|ceil|round|fixed|setprecision|push_back|pop_back|size|empty|clear|find|substr|length|tolower|toupper|isdigit|isalpha|isupper|islower|isspace|gcd|lcm|__gcd|stoi|stoll|to_string|max_element|min_element|accumulate)\b)/gm;

    let out = '';
    let last = 0;
    let m;
    while ((m = tokenRe.exec(src)) !== null) {
      out += esc(src.slice(last, m.index));
      const tok = m[0];
      let cls = '';
      if (tok.startsWith('//') || tok.startsWith('/*')) cls = 'tok-cmt';
      else if (tok.trimStart().startsWith('#')) cls = 'tok-pp';
      else if (tok.startsWith('"') || tok.startsWith("'")) cls = 'tok-str';
      else if (/^\d/.test(tok)) cls = 'tok-num';
      else if (/^(include|define|using|namespace|return|if|else|switch|case|default|break|continue|for|while|do|const|static|struct|class|public|private|true|false|and|or|not|typedef|auto)$/.test(tok)) cls = 'tok-kw';
      else if (/^(int|long|short|char|bool|float|double|void|string|vector|pair|map|set|unordered_map|unordered_set|size_t|ll|ld|ull)$/.test(tok)) cls = 'tok-type';
      else cls = 'tok-fn';
      out += `<span class="${cls}">${esc(tok)}</span>`;
      last = tokenRe.lastIndex;
    }
    out += esc(src.slice(last));
    return out;
  }

  function renderCodeBlock(code, label) {
    const id = 'code_' + Math.random().toString(36).slice(2, 9);
    const rawAttr = encodeURIComponent(code);
    return `
      <div class="code-block">
        <div class="code-header">
          <span>${esc(label || 'C++ (C++17 / C++20)')}</span>
          <button class="copy-btn" data-copy="${rawAttr}" type="button">Sao chép</button>
        </div>
        <pre id="${id}"><code>${highlightCpp(code)}</code></pre>
      </div>
    `;
  }

  // Expose helper for theory/content if needed
  window.__renderCodeBlock = renderCodeBlock;

  function renderBlocks(blocks) {
    if (!blocks || !blocks.length) return '';
    return blocks.map((b) => {
      if (typeof b === 'string') return `<p>${b}</p>`;
      switch (b.type) {
        case 'h2': return `<h2>${b.text}</h2>`;
        case 'h3': return `<h3>${b.text}</h3>`;
        case 'p': return `<p>${b.html || esc(b.text)}</p>`;
        case 'ul': return `<ul>${b.items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
        case 'ol': return `<ol>${b.items.map((i) => `<li>${i}</li>`).join('')}</ol>`;
        case 'callout':
          return `<div class="callout ${b.variant || ''}"><strong>${b.title || 'Lưu ý'}</strong>${b.html || esc(b.text)}</div>`;
        case 'code':
          return renderCodeBlock(b.code, b.label);
        case 'table':
          return `
            <div class="table-wrap">
              <table>
                <thead><tr>${b.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
                <tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            </div>
          `;
        case 'card':
          return `<div class="card">${renderBlocks(b.children)}</div>`;
        default:
          return '';
      }
    }).join('');
  }

  // Render Sidebar
  function renderSidebar() {
    const container = document.getElementById('sidebarModules');
    if (!container) return;
    const hash = location.hash || '#home';

    document.querySelectorAll('.nav-section .nav-link').forEach((a) => {
      const nav = a.getAttribute('data-nav');
      a.classList.toggle('active', hash === '#' + nav || (hash === '' && nav === 'home'));
    });

    const groups = {};
    modules.forEach((m) => {
      if (!groups[m.section]) groups[m.section] = [];
      groups[m.section].push(m);
    });

    let html = '';
    Object.keys(groups).forEach((sec) => {
      html += `<div class="nav-group-label">${sec === 'Basic' ? 'Kiến thức nền tảng' : 'Tổng hợp'}</div>`;
      groups[sec].forEach((m) => {
        const done = countDoneInModule(m);
        const isActiveMod = hash === `#module/${m.id}` || hash === `#theory/${m.id}`;
        const inProblem = hash.startsWith('#problem/') && problemIndex.get(hash.split('/')[1])?.moduleId === m.id;
        const expanded = isActiveMod || inProblem;

        html += `
          <a href="#module/${m.id}" class="nav-link ${isActiveMod ? 'active' : ''}">
            <span class="nav-link-left">
              <span>${m.icon}</span>
              <span title="${esc(m.title)}">${esc(m.title)}</span>
            </span>
            <span class="nav-count">${done}/${m.problems.length}</span>
          </a>
        `;
        if (expanded) {
          html += `
            <div class="nav-sub">
              <a href="#theory/${m.id}" class="${hash === `#theory/${m.id}` ? 'active' : ''}">📘 Lý thuyết C++</a>
              <a href="#module/${m.id}" class="${hash === `#module/${m.id}` ? 'active' : ''}">📝 Danh sách ${m.problems.length} bài</a>
            </div>
          `;
        }
      });
    });

    container.innerHTML = html;
  }

  // Render Home
  function renderHome() {
    const doneTotal = allProblems.reduce((acc, p) => acc + (isDone(p.id) ? 1 : 0), 0);
    const solvedContentTotal = countSolvedContent();
    const pct = allProblems.length ? Math.round((doneTotal / allProblems.length) * 100) : 0;

    const moduleCards = modules.map((m) => {
      const done = countDoneInModule(m);
      const solvedCnt = countSolvedInModule(m);
      const mpct = Math.round((done / m.problems.length) * 100);
      return `
        <div class="module-card">
          <div class="module-card-head">
            <div style="display:flex; gap:12px; align-items:flex-start;">
              <span class="module-icon">${m.icon}</span>
              <div>
                <h3>${esc(m.title)}</h3>
                <small style="color:var(--text-soft);">${esc(m.enTitle)}</small>
              </div>
            </div>
            <span class="badge ${solvedCnt === m.problems.length ? 'badge-success' : solvedCnt > 0 ? 'badge-info' : 'badge-muted'}">
              ${solvedCnt === m.problems.length ? 'Đủ lời giải' : `${solvedCnt}/${m.problems.length} lời giải`}
            </span>
          </div>
          <p>${esc(m.description)}</p>
          <div>
            <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${mpct}%"></div></div>
            <div class="module-meta" style="margin-top:6px;">
              <span>Hoàn thành: <strong>${done}/${m.problems.length}</strong> bài (${mpct}%)</span>
              <a href="${m.url}" target="_blank" rel="noopener">Mở trên MarisaOJ ↗</a>
            </div>
          </div>
          <div class="module-card-actions">
            <a href="#theory/${m.id}" class="btn btn-primary btn-sm">📘 Học lý thuyết</a>
            <a href="#module/${m.id}" class="btn btn-secondary btn-sm">📝 Xem ${m.problems.length} bài tập</a>
          </div>
        </div>
      `;
    }).join('');

    return `
      <section class="hero">
        <span class="hero-tag">Lộ trình MarisaOJ • Level 0</span>
        <h1>Ôn Tập Lập Trình Thi Đấu C++<br/>Từ Con Số 0</h1>
        <p>Tài liệu học tập dành cho học sinh: lý thuyết C++ cô đọng, dễ hiểu, đủ kiến thức giải trọn 103 bài tập Level 0 — kèm gợi ý tư duy, phân tích bẫy thường gặp và code mẫu sạch chuẩn thi đấu.</p>
        <div class="hero-actions">
          <a href="#theory/1" class="btn btn-white">Bắt đầu học Bài 1 →</a>
          <a href="#cheatsheet" class="btn btn-ghost-white">⚡ Bảng tra nhanh C++</a>
        </div>
      </section>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">${modules.length}</div>
          <div class="stat-label">Chuyên đề (Module)</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${allProblems.length}</div>
          <div class="stat-label">Tổng số bài Level 0</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${solvedContentTotal}</div>
          <div class="stat-label">Bài đã biên soạn lời giải</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${pct}%</div>
          <div class="stat-label">Tiến độ của bạn (${doneTotal}/${allProblems.length})</div>
        </div>
      </div>

      <h2 class="section-title">📚 Lộ trình 6 chuyên đề Level 0</h2>
      <div class="module-grid">${moduleCards}</div>

      <div class="card" style="margin-top:22px;">
        <h2>💡 Cách học hiệu quả cho học sinh</h2>
        <ol>
          <li><strong>Đọc lý thuyết trước khi code:</strong> Mỗi chuyên đề đều có phần lý thuyết ngắn gọn, ví dụ chạy thử và các <em>lỗi hay gặp</em>.</li>
          <li><strong>Tự làm bài trên MarisaOJ trước:</strong> Đọc đề gốc, tự suy nghĩ ít nhất 10–15 phút. Nếu bí, mở phần <strong>Gợi ý tư duy</strong> trước khi xem code.</li>
          <li><strong>Chú ý ràng buộc (Constraints):</strong> Luôn kiểm tra xem cần dùng <code>int</code> hay <code>long long</code>, số thực cần in bao nhiêu chữ số thập phân.</li>
          <li><strong>Đánh dấu tiến độ:</strong> Bấm nút <em>Đánh dấu đã làm</em> — trình duyệt sẽ tự lưu tiến độ học của bạn.</li>
        </ol>
      </div>
    `;
  }

  // Render Cheatsheet
  function renderCheatsheet() {
    return `
      <div class="breadcrumb">
        <a href="#home">Trang chủ</a> <span>/</span> <span>Bảng tra nhanh C++</span>
      </div>
      <div class="page-header">
        <h1>⚡ Bảng tra nhanh C++ cho Lập Trình Thi Đấu</h1>
        <p>Tổng hợp toàn bộ cú pháp, kiểu dữ liệu, hàm thư viện và mẹo hay dùng trong suốt Level 0.</p>
      </div>

      <div class="card">
        <h2>1. Khung chương trình chuẩn (Template)</h2>
        ${renderCodeBlock(`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // Code của bạn ở đây

    return 0;
}`, 'Template C++ thi đấu')}
        <div class="callout tip">
          <strong>Mẹo:</strong> Hai dòng <code>ios::sync_with_stdio(false); cin.tie(nullptr);</code> giúp nhập xuất nhanh gấp nhiều lần. Lưu ý khi đã dùng hai dòng này thì không trộn <code>cin/cout</code> với <code>scanf/printf</code>.
        </div>
      </div>

      <div class="card">
        <h2>2. Kiểu dữ liệu & giới hạn thường gặp</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Kiểu dữ liệu</th><th>Phạm vi giá trị</th><th>Khi nào nên dùng?</th></tr>
            </thead>
            <tbody>
              <tr><td><code>int</code></td><td>-2×10<sup>9</sup> → 2×10<sup>9</sup></td><td>Số nguyên nhỏ (|x| ≤ 10<sup>9</sup>), biến đếm, chỉ số mảng</td></tr>
              <tr><td><code>long long</code></td><td>-9×10<sup>18</sup> → 9×10<sup>18</sup></td><td>Tổng lớn, tích hai số <code>int</code>, giai thừa, Fibonacci</td></tr>
              <tr><td><code>double</code></td><td>~15 chữ số có nghĩa</td><td>Số thực, phép chia lấy thập phân, căn bậc 2, hình học</td></tr>
              <tr><td><code>char</code></td><td>1 ký tự (mã ASCII)</td><td>Ký tự đơn như <code>'a'</code>, <code>'0'</code>, <code>'+'</code></td></tr>
              <tr><td><code>bool</code></td><td><code>true</code> / <code>false</code></td><td>Đánh dấu trạng thái đúng/sai</td></tr>
              <tr><td><code>string</code></td><td>Chuỗi ký tự động</td><td>Văn bản, tên, xử lý số rất lớn (như tổng chữ số)</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>3. In số thực cố định chữ số thập phân</h2>
        ${renderCodeBlock(`double x = 7.5;
cout << fixed << setprecision(2) << x << '\\n'; // In: 7.50`, 'iomanip')}
      </div>

      <div class="card">
        <h2>4. Các hàm có sẵn cực hữu ích</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Hàm / Cú pháp</th><th>Công dụng</th><th>Ví dụ</th></tr></thead>
            <tbody>
              <tr><td><code>min(a, b)</code> / <code>max(a, b)</code></td><td>Tìm nhỏ nhất / lớn nhất (nhiều số dùng <code>{a, b, c}</code>)</td><td><code>max({a, b, c})</code></td></tr>
              <tr><td><code>swap(a, b)</code></td><td>Hoán đổi giá trị 2 biến</td><td><code>swap(x, y);</code></td></tr>
              <tr><td><code>abs(x)</code></td><td>Giá trị tuyệt đối</td><td><code>abs(-5) == 5</code></td></tr>
              <tr><td><code>sqrt(x)</code></td><td>Căn bậc hai</td><td><code>sqrt(16) == 4</code></td></tr>
              <tr><td><code>sort(a, a + n)</code></td><td>Sắp xếp mảng tăng dần</td><td><code>sort(v.begin(), v.end());</code></td></tr>
              <tr><td><code>reverse(a, a + n)</code></td><td>Đảo ngược mảng / xâu</td><td><code>reverse(s.begin(), s.end());</code></td></tr>
              <tr><td><code>gcd(a, b)</code></td><td>Ước chung lớn nhất (C++17)</td><td><code>gcd(12, 18) == 6</code></td></tr>
              <tr><td><code>lcm(a, b)</code></td><td>Bội chung nhỏ nhất (C++17)</td><td><code>lcm(4, 6) == 12</code></td></tr>
              <tr><td><code>getline(cin, s)</code></td><td>Đọc cả dòng có dấu cách</td><td>Dùng <code>cin >> ws;</code> nếu trước đó có <code>cin >></code></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>5. 5 lỗi sai "kinh điển" ở Level 0</h2>
        <ul>
          <li><strong>Tràn số (Overflow):</strong> Nhân hai số <code>int</code> cỡ 10<sup>5</sup> bị tràn khi chưa ép sang <code>1LL * a * b</code>.</li>
          <li><strong>Chia nguyên nhầm:</strong> <code>5 / 2</code> ra <code>2</code> chứ không phải <code>2.5</code>. Muốn chia thực phải viết <code>(double)5 / 2</code> hoặc <code>5.0 / 2</code>.</li>
          <li><strong>So sánh <code>if (a = b)</code> thay vì <code>if (a == b)</code>:</strong> Một dấu <code>=</code> là gán, hai dấu <code>==</code> là so sánh bằng.</li>
          <li><strong>Quên xử lý dấu xuống dòng trước <code>getline</code>:</strong> Đọc số bằng <code>cin >> n;</code> rồi gọi ngay <code>getline(cin, s);</code> sẽ đọc trúng chuỗi rỗng. Hãy viết <code>getline(cin >> ws, s);</code> hoặc <code>cin.ignore();</code>.</li>
          <li><strong>Sai điều kiện biên:</strong> Quên trường hợp <code>n = 0</code>, <code>n = 1</code>, số âm, hoặc chia cho 0.</li>
        </ul>
      </div>
    `;
  }

  // Render Module Page
  let currentFilter = 'all';
  function renderModule(modId) {
    const mod = modules.find((m) => m.id === String(modId));
    if (!mod) return renderNotFound();

    const done = countDoneInModule(mod);
    const solvedCnt = countSolvedInModule(mod);
    const pct = Math.round((done / mod.problems.length) * 100);

    const filtered = mod.problems.filter((p) => {
      if (currentFilter === 'done') return isDone(p.id);
      if (currentFilter === 'todo') return !isDone(p.id);
      if (currentFilter === 'solved') return !!solutions[String(p.id)];
      return true;
    });

    const rows = filtered.map((p, i) => {
      const hasSol = !!solutions[String(p.id)];
      const probDone = isDone(p.id);
      const sol = solutions[String(p.id)];
      return `
        <tr>
          <td class="prob-id">#${p.id}</td>
          <td>
            <a href="#problem/${p.id}" class="prob-title-link">${esc(p.title)}</a>
            ${sol && sol.viTitle ? `<div style="font-size:12px;color:var(--text-soft);">${esc(sol.viTitle)}</div>` : ''}
          </td>
          <td>
            ${hasSol
              ? `<span class="badge badge-success">✓ Đã có lời giải</span>`
              : `<span class="badge badge-muted">Đang cập nhật</span>`}
          </td>
          <td>
            <button type="button" class="status-btn ${probDone ? 'done' : ''}" data-toggle-done="${p.id}">
              ${probDone ? '✓ Đã làm' : '○ Chưa làm'}
            </button>
          </td>
          <td style="white-space:nowrap;">
            <a href="#problem/${p.id}" class="btn btn-sm ${hasSol ? 'btn-primary' : 'btn-secondary'}">
              ${hasSol ? 'Xem giải' : 'Chi tiết'}
            </a>
            <a href="${p.url}" target="_blank" rel="noopener" class="btn btn-sm btn-secondary" title="Mở đề gốc trên MarisaOJ">↗</a>
          </td>
        </tr>
      `;
    }).join('');

    const modIdx = modules.findIndex((m) => m.id === mod.id);
    const prevMod = modIdx > 0 ? modules[modIdx - 1] : null;
    const nextMod = modIdx < modules.length - 1 ? modules[modIdx + 1] : null;

    return `
      <div class="breadcrumb">
        <a href="#home">Trang chủ</a> <span>/</span> <span>${esc(mod.title)}</span>
      </div>
      <div class="page-header">
        <h1>${mod.icon} ${esc(mod.title)}</h1>
        <p>${esc(mod.description)} • <a href="${mod.url}" target="_blank" rel="noopener">Xem trên MarisaOJ ↗</a></p>
      </div>

      <div class="card" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:16px;">
        <div style="flex:1; min-width:240px;">
          <div style="font-size:13.5px; color:var(--text-muted); margin-bottom:6px;">
            Tiến độ của bạn: <strong>${done}/${mod.problems.length}</strong> bài (${pct}%) • Đã có lời giải: <strong>${solvedCnt}/${mod.problems.length}</strong>
          </div>
          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <a href="#theory/${mod.id}" class="btn btn-primary">📘 Đọc lý thuyết chuyên đề này</a>
        </div>
      </div>

      <div class="card">
        <div class="filter-bar">
          <button type="button" class="filter-chip ${currentFilter === 'all' ? 'active' : ''}" data-filter="all">Tất cả (${mod.problems.length})</button>
          <button type="button" class="filter-chip ${currentFilter === 'solved' ? 'active' : ''}" data-filter="solved">Đã có lời giải (${solvedCnt})</button>
          <button type="button" class="filter-chip ${currentFilter === 'todo' ? 'active' : ''}" data-filter="todo">Chưa làm (${mod.problems.length - done})</button>
          <button type="button" class="filter-chip ${currentFilter === 'done' ? 'active' : ''}" data-filter="done">Đã xong (${done})</button>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th style="width:70px;">Mã bài</th>
                <th>Tên bài tập</th>
                <th style="width:150px;">Tài liệu</th>
                <th style="width:130px;">Trạng thái</th>
                <th style="width:150px;">Hành động</th>
              </tr>
            </thead>
            <tbody>
              ${rows || `<tr><td colspan="5" style="text-align:center;color:var(--text-soft);padding:24px;">Không có bài tập nào khớp bộ lọc.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>

      <div class="pager">
        ${prevMod ? `<a href="#module/${prevMod.id}"><small>← Chuyên đề trước</small><strong>${prevMod.icon} ${esc(prevMod.title)}</strong></a>` : `<span></span>`}
        ${nextMod ? `<a href="#module/${nextMod.id}" class="next"><small>Chuyên đề tiếp →</small><strong>${nextMod.icon} ${esc(nextMod.title)}</strong></a>` : `<span></span>`}
      </div>
    `;
  }

  // Render Theory Page
  function renderTheory(modId) {
    const mod = modules.find((m) => m.id === String(modId));
    if (!mod) return renderNotFound();
    const theory = theoryMap[String(modId)];

    const modIdx = modules.findIndex((m) => m.id === mod.id);
    const nextMod = modIdx < modules.length - 1 ? modules[modIdx + 1] : null;

    return `
      <div class="breadcrumb">
        <a href="#home">Trang chủ</a> <span>/</span>
        <a href="#module/${mod.id}">${esc(mod.title)}</a> <span>/</span>
        <span>Lý thuyết C++</span>
      </div>

      <div class="page-header">
        <h1>📘 Lý thuyết: ${esc(mod.title)}</h1>
        <p>${esc(theory ? theory.subtitle : mod.description)}</p>
      </div>

      ${theory ? renderBlocks(theory.blocks) : `<div class="card"><p>Nội dung lý thuyết cho chuyên đề này đang được bổ sung.</p></div>`}

      <div class="pager">
        <a href="#module/${mod.id}"><small>Thực hành ngay</small><strong>📝 Danh sách ${mod.problems.length} bài tập</strong></a>
        ${nextMod ? `<a href="#theory/${nextMod.id}" class="next"><small>Lý thuyết tiếp theo →</small><strong>${nextMod.icon} ${esc(nextMod.title)}</strong></a>` : `<span></span>`}
      </div>
    `;
  }

  // Render Problem Page
  function renderProblem(pid) {
    const entry = problemIndex.get(String(pid));
    if (!entry) return renderNotFound();
    const sol = solutions[String(pid)];
    const probDone = isDone(pid);

    let bodyHtml = '';
    if (sol) {
      const sampleHtml = (sol.samples || []).map((s, idx) => `
        <div style="margin-bottom:10px;">
          ${(sol.samples.length > 1) ? `<div style="font-size:12px;font-weight:700;color:var(--text-soft);margin-bottom:4px;">Ví dụ ${idx + 1}</div>` : ''}
          <div class="sample-grid">
            <div class="sample-box">
              <div class="sample-box-head">Input</div>
              <pre>${esc(s.input)}</pre>
            </div>
            <div class="sample-box">
              <div class="sample-box-head">Output</div>
              <pre>${esc(s.output)}</pre>
            </div>
          </div>
          ${s.note ? `<div style="font-size:12.5px;color:var(--text-soft);"><em>Giải thích:</em> ${s.note}</div>` : ''}
        </div>
      `).join('');

      bodyHtml = `
        <div class="card">
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:12px;">
            ${sol.difficulty ? `<span class="badge ${sol.difficulty === 'Dễ' ? 'badge-success' : sol.difficulty === 'Trung bình' ? 'badge-warning' : 'badge-info'}">Độ khó: ${esc(sol.difficulty)}</span>` : ''}
            ${sol.complexity ? `<span class="badge badge-info">Độ phức tạp: ${esc(sol.complexity)}</span>` : ''}
            ${(sol.tags || []).map((t) => `<span class="badge badge-muted">${esc(t)}</span>`).join('')}
          </div>
          <h2>📌 Tóm tắt đề bài</h2>
          <p>${sol.summary}</p>
          ${sol.input ? `<h3>Đầu vào (Input)</h3><p>${sol.input}</p>` : ''}
          ${sol.output ? `<h3>Đầu ra (Output)</h3><p>${sol.output}</p>` : ''}
          ${sol.constraints ? `<h3>Giới hạn (Constraints)</h3><p>${sol.constraints}</p>` : ''}
          ${sampleHtml ? `<h3>Ví dụ minh họa</h3>${sampleHtml}` : ''}
        </div>

        ${sol.hint ? `
          <details class="spoiler">
            <summary>💡 Gợi ý tư duy (bấm để mở nếu bạn đang bí)</summary>
            <div class="spoiler-body">${sol.hint}</div>
          </details>
        ` : ''}

        <details class="spoiler" open>
          <summary>✅ Phân tích & Lời giải C++ chi tiết</summary>
          <div class="spoiler-body">
            <h3>Ý tưởng giải quyết</h3>
            ${sol.explanation}
            ${sol.pitfall ? `<div class="callout warn"><strong>Lỗi hay gặp:</strong>${sol.pitfall}</div>` : ''}
            <h3>Code mẫu C++</h3>
            ${renderCodeBlock(sol.code, `MarisaOJ #${entry.id} — ${entry.title}`)}
          </div>
        </details>
      `;
    } else {
      bodyHtml = `
        <div class="card">
          <h2>📝 Lời giải đang được biên soạn</h2>
          <p>Bài tập <strong>#${entry.id} — ${esc(entry.title)}</strong> đã có trong lộ trình nhưng chưa được lấy đề chi tiết để biên soạn lời giải chuẩn xác 100%.</p>
          <p>Bạn có thể mở đề bài gốc trên MarisaOJ, đồng thời ôn trước phần <a href="#theory/${entry.moduleId}">lý thuyết ${esc(entry.moduleTitle)}</a>.</p>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:14px;">
            <a href="${entry.url}" target="_blank" rel="noopener" class="btn btn-primary">Mở đề bài trên MarisaOJ ↗</a>
            <a href="#theory/${entry.moduleId}" class="btn btn-secondary">📘 Xem lý thuyết chuyên đề</a>
          </div>
        </div>
      `;
    }

    return `
      <div class="breadcrumb">
        <a href="#home">Trang chủ</a> <span>/</span>
        <a href="#module/${entry.moduleId}">${esc(entry.moduleTitle)}</a> <span>/</span>
        <span>#${entry.id} ${esc(entry.title)}</span>
      </div>

      <div class="page-header" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:12px;">
        <div>
          <h1>#${entry.id} — ${esc(entry.title)}</h1>
          <p>${sol && sol.viTitle ? esc(sol.viTitle) + ' • ' : ''}Thuộc chuyên đề <a href="#module/${entry.moduleId}">${esc(entry.moduleTitle)}</a></p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="status-btn ${probDone ? 'done' : ''}" data-toggle-done="${entry.id}" style="padding:8px 14px; font-size:13px;">
            ${probDone ? '✓ Đã làm xong' : '○ Đánh dấu đã làm'}
          </button>
          <a href="${entry.url}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Mở đề gốc ↗</a>
        </div>
      </div>

      ${bodyHtml}

      <div class="pager">
        ${entry.prev ? `<a href="#problem/${entry.prev.id}"><small>← Bài trước</small><strong>#${entry.prev.id} ${esc(entry.prev.title)}</strong></a>` : `<a href="#theory/${entry.moduleId}"><small>Ôn lại kiến thức</small><strong>📘 Lý thuyết ${esc(entry.moduleTitle)}</strong></a>`}
        ${entry.next ? `<a href="#problem/${entry.next.id}" class="next"><small>Bài tiếp theo →</small><strong>#${entry.next.id} ${esc(entry.next.title)}</strong></a>` : `<a href="#module/${entry.moduleId}" class="next"><small>Hoàn thành danh sách</small><strong>Về chuyên đề ${esc(entry.moduleTitle)}</strong></a>`}
      </div>
    `;
  }

  function renderNotFound() {
    return `
      <div class="card">
        <h2>Không tìm thấy trang</h2>
        <p>Đường dẫn bạn truy cập không tồn tại.</p>
        <a href="#home" class="btn btn-primary">Quay về trang chủ</a>
      </div>
    `;
  }

  // Router
  function renderRoute() {
    const hash = (location.hash || '#home').replace(/^#/, '');
    const parts = hash.split('/');
    const main = document.getElementById('mainContent');
    if (!main) return;

    let html = '';
    if (parts[0] === '' || parts[0] === 'home') html = renderHome();
    else if (parts[0] === 'cheatsheet') html = renderCheatsheet();
    else if (parts[0] === 'module' && parts[1]) html = renderModule(parts[1]);
    else if (parts[0] === 'theory' && parts[1]) html = renderTheory(parts[1]);
    else if (parts[0] === 'problem' && parts[1]) html = renderProblem(parts[1]);
    else html = renderNotFound();

    html += `
      <div class="footer-note">
        <span>Trang ôn tập lập trình thi đấu C++ • Dựa trên lộ trình <a href="https://marisaoj.com/level/0" target="_blank" rel="noopener">MarisaOJ Level 0</a>.</span>
        <span>Tiến độ học tập được lưu tự động trên trình duyệt của bạn.</span>
      </div>
    `;

    main.innerHTML = html;
    renderSidebar();
    updateGlobalProgress();
    window.scrollTo({ top: 0, behavior: 'instant' });
    closeMobileSidebar();
  }

  // Event delegation
  document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      const code = decodeURIComponent(copyBtn.getAttribute('data-copy'));
      navigator.clipboard?.writeText(code).then(() => {
        const old = copyBtn.textContent;
        copyBtn.textContent = 'Đã chép ✓';
        setTimeout(() => (copyBtn.textContent = old), 1400);
      });
      return;
    }

    const toggleBtn = e.target.closest('[data-toggle-done]');
    if (toggleBtn) {
      const pid = toggleBtn.getAttribute('data-toggle-done');
      toggleDone(pid);
      renderRoutePreserveScroll();
      return;
    }

    const filterBtn = e.target.closest('[data-filter]');
    if (filterBtn) {
      currentFilter = filterBtn.getAttribute('data-filter');
      renderRoutePreserveScroll();
      return;
    }

    if (!e.target.closest('.search-box')) {
      document.getElementById('searchResults')?.classList.add('hidden');
    }
  });

  function renderRoutePreserveScroll() {
    const y = window.scrollY;
    renderRoute();
    window.scrollTo({ top: y, behavior: 'instant' });
  }

  // Search
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  if (searchInput && searchResults) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        searchResults.classList.add('hidden');
        return;
      }
      const matches = allProblems.filter((p) => {
        const sol = solutions[String(p.id)];
        return (
          String(p.id).includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.moduleTitle.toLowerCase().includes(q) ||
          (sol && sol.viTitle && sol.viTitle.toLowerCase().includes(q))
        );
      }).slice(0, 12);

      if (!matches.length) {
        searchResults.innerHTML = `<div class="search-item" style="color:var(--text-soft);">Không tìm thấy bài phù hợp</div>`;
      } else {
        searchResults.innerHTML = matches.map((p) => `
          <a href="#problem/${p.id}" class="search-item">
            <span><strong>#${p.id}</strong> ${esc(p.title)}</span>
            <small>${p.moduleIcon} ${esc(p.moduleTitle)}</small>
          </a>
        `).join('');
      }
      searchResults.classList.remove('hidden');
    });
  }

  // Theme toggle
  const savedTheme = localStorage.getItem(STORAGE_THEME) || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  function updateThemeIcon() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const icon = document.getElementById('themeIcon');
    if (!icon) return;
    icon.innerHTML = isDark
      ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
      : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  }
  updateThemeIcon();

  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_THEME, next);
    updateThemeIcon();
  });

  // Mobile sidebar
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  function closeMobileSidebar() {
    sidebar?.classList.remove('open');
    backdrop?.classList.add('hidden');
  }
  document.getElementById('menuToggle')?.addEventListener('click', () => {
    sidebar?.classList.toggle('open');
    backdrop?.classList.toggle('hidden');
  });
  backdrop?.addEventListener('click', closeMobileSidebar);

  window.addEventListener('hashchange', () => {
    currentFilter = 'all';
    renderRoute();
  });

  // Init
  renderRoute();
})();
