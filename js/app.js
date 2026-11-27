// UI: hash-routed tabs rendering content from knowledge-data.js plus the two calculators.
import * as K from './knowledge-data.js';
import { calcImportTax, INCOTERM_ADJUST } from './tax-calc.js';
import { calcChargeable } from './freight-calc.js';

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const vnd = (n) => new Intl.NumberFormat('vi-VN').format(Math.round(n)) + ' đ';
const num = (n, d = 2) => new Intl.NumberFormat('vi-VN', { maximumFractionDigits: d }).format(n);

// Browser storage is a convenience only; every access is guarded.
const store = {
  get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};

const table = (head, rows) => `<div class="tbl"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;

// ---------------- Tabs ----------------
const TABS = [
  ['lo-trinh', '🗓 Lộ trình 30 ngày', renderRoadmap],
  ['quy-trinh', '🔁 Quy trình', renderWorkflow],
  ['tinh-thue', '🧮 Tính thuế', renderTax],
  ['tinh-cuoc', '⚖️ Tính cước', renderFreight],
  ['loai-hinh', '🏷 Mã loại hình', renderLoaiHinh],
  ['vnaccs', '💻 VNACCS/ECUS', renderVnaccs],
  ['incoterms', '🚢 Incoterms 2020', renderIncoterms],
  ['chung-tu', '📄 Chứng từ & C/O', renderDocs],
  ['phi', '💲 Phí & phụ phí', renderFees],
  ['thuat-ngu', '📚 Thuật ngữ', renderGlossary],
  ['on-tap', '🎯 Ôn tập', renderPractice],
  ['luu-y', '⚠️ Lưu ý & nguồn', renderErrata],
];

function route() {
  const id = location.hash.slice(1) || TABS[0][0];
  const tab = TABS.find((t) => t[0] === id) || TABS[0];
  $('#tabs').innerHTML = TABS.map(([k, label]) => `<a href="#${k}" class="${k === tab[0] ? 'on' : ''}">${label}</a>`).join('');
  $('#tabs a.on')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  $('#view').innerHTML = '';
  tab[2]($('#view'));
  window.scrollTo(0, 0);
}

// ---------------- Roadmap ----------------
function renderRoadmap(el) {
  const done = store.get('roadmap-done', {});
  const total = K.ROADMAP.reduce((s, w) => s + w.days.length, 0);
  let day = 0;
  el.innerHTML = `<h2>Lộ trình 30 ngày đi làm được việc</h2>
    <p class="lead">Mỗi ngày 1 việc nhỏ, đánh dấu khi xong. Tiến độ được lưu trên trình duyệt của bạn.</p>
    <div class="card"><div class="small muted" id="pct"></div><div class="progress"><i id="bar"></i></div></div>
    ${K.ROADMAP.map((w) => `<div class="card"><h3>${esc(w.week)}</h3>${w.days.map((d) => { day++; return `
      <label class="day ${done[day] ? 'done' : ''}"><input type="checkbox" data-day="${day}" ${done[day] ? 'checked' : ''}><span><b>Ngày ${day}.</b> ${esc(d)}</span></label>`; }).join('')}</div>`).join('')}
    <div class="card small muted">Mẹo: học xong lý thuyết thì luôn tìm 1 lô hàng thật ở công ty để đối chiếu. Kiến thức XNK nhớ lâu nhất khi gắn với bộ chứng từ cụ thể.</div>`;
  const update = () => {
    const n = Object.values(done).filter(Boolean).length;
    $('#pct').textContent = `Đã xong ${n}/${total} ngày (${Math.round((n / total) * 100)}%)`;
    $('#bar').style.width = `${(n / total) * 100}%`;
  };
  el.addEventListener('change', (e) => {
    const d = e.target.dataset.day; if (!d) return;
    done[d] = e.target.checked; store.set('roadmap-done', done);
    e.target.closest('.day').classList.toggle('done', e.target.checked); update();
  });
  update();
}

// ---------------- Workflow ----------------
function renderWorkflow(el) {
  el.innerHTML = `<h2>Quy trình làm hàng</h2><p class="lead">6 bước chung cho một lô hàng, ai làm gì.</p>
    <div class="card"><ol class="steps">${K.WORKFLOW.map(([t, who, d]) => `<li><b>${esc(t.replace(/^\d+\.\s*/, ''))}</b> <span class="pill">${esc(who)}</span><div class="small">${esc(d)}</div></li>`).join('')}</ol></div>
    <h3>Phân luồng tờ khai</h3><div class="grid">${K.LANES.map((l) => `<div class="card lane ${l.color}"><b>${esc(l.lane)}</b><div class="small">${esc(l.desc)}</div></div>`).join('')}</div>
    <h3>Quy trình theo loại hình</h3>${K.FLOWS_BY_TYPE.map(([t, d]) => `<div class="card"><b>${esc(t)}</b><div class="small">${esc(d)}</div></div>`).join('')}
    <h3>Quy trình nhập khẩu đường biển (FCL) — từng bước</h3>
    <div class="card"><ol class="steps">
      <li>Nhận Arrival Notice, đối chiếu với Invoice, P/L, B/L.</li>
      <li>Kiểm tra chính sách mặt hàng: giấy phép, kiểm tra chuyên ngành, HS code, thuế suất, C/O.</li>
      <li>Thanh toán local charges, lấy D/O (bản điện tử hoặc giấy).</li>
      <li>Khai IDA trên ECUS → kiểm tra → khai IDC.</li>
      <li>Nộp thuế; xử lý theo luồng xanh / vàng / đỏ.</li>
      <li>Thông quan → thanh lý, đăng ký lấy container tại cảng.</li>
      <li>Kéo hàng về kho, rút hàng, trả vỏ container rỗng đúng hạn (tránh DEM/DET).</li>
    </ol></div>`;
}

// ---------------- Tax calculator ----------------
function renderTax(el) {
  const saved = store.get('tax-form', { invoiceValue: 10000, incoterm: 'FOB', exchangeRate: 25000, freight: 800, insurance: 30, importRate: 10, vatRate: 8 });
  const field = (name, label, attrs = '') => `<label>${label}<input name="${name}" type="number" step="any" min="0" value="${esc(saved[name] ?? '')}" ${attrs}></label>`;
  el.innerHTML = `<h2>Tính thuế nhập khẩu</h2>
    <p class="lead">Nhập số liệu từ Invoice / Debit Note. Kết quả hiện từng bước kèm công thức để bạn học cách tính.</p>
    <form class="card form" id="tf">
      ${field('invoiceValue', 'Giá trên Invoice (ngoại tệ)')}
      <label>Điều kiện Incoterms<select name="incoterm">${Object.keys(INCOTERM_ADJUST).map((t) => `<option ${saved.incoterm === t ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      ${field('exchangeRate', 'Tỷ giá tính thuế (VND)')}
      ${field('freight', 'Cước vận tải quốc tế', 'data-show="addFreight"')}
      ${field('insurance', 'Phí bảo hiểm', 'data-show="addInsurance"')}
      ${field('preCarriage', 'Chi phí nội địa nước XK (EXW)', 'data-show="addPreCarriage"')}
      ${field('afterArrival', 'Chi phí sau cửa khẩu nhập (được trừ)', 'data-show="deductAfterArrival"')}
      ${field('otherAdd', 'Khoản cộng khác (hoa hồng, bản quyền…)')}
      ${field('importRate', 'Thuế suất NK (%)')}
      ${field('exciseRate', 'Thuế suất TTĐB (%)')}
      ${field('envTax', 'Thuế BVMT (VND, nếu có)')}
      <label>Thuế suất GTGT (%)<select name="vatRate">${[0, 5, 8, 10].map((r) => `<option value="${r}" ${Number(saved.vatRate) === r ? 'selected' : ''}>${r}%</option>`).join('')}</select></label>
    </form>
    <div class="card" id="tr"></div>
    <div class="card small muted">GTGT 8%: nhiều mặt hàng đang được giảm từ 10% xuống 8% đến hết 31/12/2026, trừ danh mục loại trừ. Phí bảo hiểm: chỉ cộng khi thực tế có mua bảo hiểm.</div>`;
  const form = $('#tf');
  const run = () => {
    const data = Object.fromEntries(new FormData(form));
    store.set('tax-form', data);
    const rule = INCOTERM_ADJUST[data.incoterm];
    form.querySelectorAll('[data-show]').forEach((inp) => { inp.closest('label').style.display = rule[inp.dataset.show] ? '' : 'none'; });
    const r = calcImportTax(data);
    $('#tr').innerHTML = `<h3 style="margin-top:0">Kết quả</h3>${table(['Bước', 'Công thức', 'Số tiền'], [
      ...r.lines.map((l) => `<tr><td>${esc(l.label)}</td><td class="formula">ngoại tệ</td><td>${num(l.foreign)}</td></tr>`),
      `<tr><td><b>Trị giá tính thuế</b></td><td class="formula">${num(r.customsForeign)} × ${num(data.exchangeRate, 0)}</td><td><b>${vnd(r.customsValue)}</b></td></tr>`,
      `<tr><td>Thuế nhập khẩu</td><td class="formula">trị giá × ${num(data.importRate || 0)}%</td><td>${vnd(r.importDuty)}</td></tr>`,
      `<tr><td>Thuế TTĐB</td><td class="formula">(trị giá + NK) × ${num(data.exciseRate || 0)}%</td><td>${vnd(r.excise)}</td></tr>`,
      `<tr><td>Thuế BVMT</td><td class="formula">số lượng × mức thuế</td><td>${vnd(r.envTax)}</td></tr>`,
      `<tr><td>Thuế GTGT</td><td class="formula">(${vnd(r.vatBase)}) × ${data.vatRate}%</td><td>${vnd(r.vat)}</td></tr>`,
      `<tr class="total"><td>Tổng thuế phải nộp</td><td></td><td>${vnd(r.total)}</td></tr>`,
    ])}`;
    $('#tr table').parentElement.classList.add('result');
  };
  form.addEventListener('input', run); run();
}

// ---------------- Freight calculator ----------------
function renderFreight(el) {
  el.innerHTML = `<h2>Tính trọng lượng tính cước</h2>
    <p class="lead">Hãng vận chuyển thu cước theo con số lớn hơn giữa trọng lượng thực và trọng lượng thể tích.</p>
    <form class="card form" id="ff">
      <label>Phương thức<select name="mode"><option value="air">Hàng không (cargo) ÷ 6000</option><option value="express">Chuyển phát nhanh ÷ 5000</option><option value="sea">Đường biển hàng lẻ (W/M)</option></select></label>
      <label>Dài (cm)<input name="lengthCm" type="number" min="0" step="any" value="120"></label>
      <label>Rộng (cm)<input name="widthCm" type="number" min="0" step="any" value="80"></label>
      <label>Cao (cm)<input name="heightCm" type="number" min="0" step="any" value="100"></label>
      <label>Số kiện<input name="pieces" type="number" min="1" step="1" value="2"></label>
      <label>Tổng trọng lượng thực GW (kg)<input name="grossKg" type="number" min="0" step="any" value="300"></label>
    </form><div class="card" id="fr"></div>`;
  const form = $('#ff');
  const run = () => {
    const r = calcChargeable(Object.fromEntries(new FormData(form)));
    $('#fr').innerHTML = r.mode === 'sea'
      ? `<p>Thể tích: <b>${num(r.cbm, 3)} CBM</b> · Trọng lượng: <b>${num(r.tonnes, 3)} tấn</b></p><p>Tính cước: <b>${num(r.chargeable, 3)} ${r.unit}</b> <span class="pill">${r.basis}</span></p><p class="formula">CBM = D×R×C (m) × số kiện; so sánh với số tấn, lấy số lớn hơn.</p>`
      : `<p>Trọng lượng thể tích: <b>${num(r.volumeKg)} kg</b> · Trọng lượng thực: <b>${num(r.grossKg)} kg</b></p><p>Tính cước: <b>${num(r.chargeable)} kg</b> <span class="pill">${r.basis}</span></p><p class="formula">VW = D×R×C (cm) × số kiện ÷ ${r.divisor}</p>`;
  };
  form.addEventListener('input', run); run();
}

// ---------------- Codes ----------------
function renderLoaiHinh(el) {
  el.innerHTML = `<h2>Mã loại hình xuất nhập khẩu</h2>
    <p class="lead">Theo Quyết định 1357/QĐ-TCHQ. Khai sai loại hình không sửa được, nên phải chọn đúng từ đầu.</p>
    <div class="toolbar"><input id="q" placeholder="Tìm mã hoặc từ khoá: gia công, DNCX, tạm nhập…"><select id="side"><option value="">Nhập & Xuất</option><option>Nhập</option><option>Xuất</option></select></div>
    <div id="lh"></div>
    <h3>Các cặp nhập – xuất đi cùng nhau</h3>
    ${table(['Nhập/Xuất trước', 'Đi cặp với', 'Nghiệp vụ'], K.PAIRS.map(([a, b, n]) => `<tr><td class="code">${a}</td><td class="code">${b}</td><td>${esc(n)}</td></tr>`))}`;
  const draw = () => {
    const q = $('#q').value.trim().toLowerCase(); const side = $('#side').value;
    const rows = K.LOAI_HINH.filter((r) => (!side || r.side === side) && (!q || `${r.code} ${r.name} ${r.use}`.toLowerCase().includes(q)));
    $('#lh').innerHTML = rows.length ? table(['Mã', 'Chiều', 'Tên', 'Dùng khi'], rows.map((r) => `<tr><td class="code">${r.code}</td><td>${r.side}</td><td>${esc(r.name)}</td><td class="small">${esc(r.use)}</td></tr>`)) : '<p class="muted">Không tìm thấy.</p>';
  };
  el.addEventListener('input', draw); draw();
}

function renderVnaccs(el) {
  el.innerHTML = `<h2>Nghiệp vụ VNACCS trên ECUS</h2>
    <p class="lead">Nhập khẩu bắt đầu bằng <b>I</b>, xuất khẩu bắt đầu bằng <b>E</b>. Luồng chuẩn: khai nháp → kiểm tra → đăng ký.</p>
    <div class="card"><b>Sơ đồ nhớ nhanh (nhập khẩu)</b><div class="formula" style="margin-top:6px">IDA (khai nháp) → [sai? IDB gọi lại sửa] → IDC (đăng ký) → phân luồng → thông quan<br>Sau đăng ký mà sai: IDD → IDA01 → IDE</div></div>
    ${table(['Mã', 'Chiều', 'Tên', 'Ghi chú'], K.VNACCS_OPS.map((o) => `<tr><td class="code">${o.code}</td><td>${o.side}</td><td>${esc(o.name)}</td><td class="small">${esc(o.note)}</td></tr>`))}
    <h3>Cần nhớ</h3><div class="card"><ul>${K.OPS_TIPS.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
}

function renderIncoterms(el) {
  el.innerHTML = `<h2>Incoterms 2020</h2>
    <p class="lead">Nhóm E/F: người mua trả cước chính. Nhóm C: người bán trả cước nhưng rủi ro chuyển ở nước xuất. Nhóm D: người bán chịu rủi ro đến nơi đến.</p>
    ${table(['Điều kiện', 'Phương thức', 'Chuyển rủi ro', 'Cước chính', 'Bảo hiểm', 'Ghi chú'], K.INCOTERMS.map((t) => `<tr><td class="code">${t.term}<div class="small muted" style="font-weight:400">${esc(t.name)}</div></td><td>${esc(t.mode)}</td><td class="small">${esc(t.risk)}</td><td>${esc(t.main)}</td><td class="small">${esc(t.ins)}</td><td class="small">${esc(t.note)}</td></tr>`))}`;
}

function renderDocs(el) {
  el.innerHTML = `<h2>Bộ chứng từ, C/O, thanh toán</h2>
    <h3>Bộ hồ sơ hải quan</h3><div class="grid">${K.DOC_SETS.map(([t, d]) => `<div class="card"><b>${esc(t)}</b><div class="small">${esc(d)}</div></div>`).join('')}</div>
    <div class="card small"><b>Kiểm tra chéo trước khi khai:</b> tên hàng, số lượng, trọng lượng, số kiện, trị giá phải khớp giữa Invoice – P/L – Bill; tên người nhập/xuất khớp hợp đồng; Incoterms khớp giữa hợp đồng và Invoice.</div>
    <h3>Các loại C/O thường gặp</h3>${table(['Form', 'Hiệp định / phạm vi', 'Loại'], K.CO_FORMS.map(([f, s, t]) => `<tr><td class="code">${esc(f)}</td><td>${esc(s)}</td><td>${esc(t)}</td></tr>`))}
    <h3>Phương thức thanh toán quốc tế</h3>${table(['Phương thức', 'Cách hoạt động', 'Rủi ro'], K.PAYMENTS.map(([a, b, c]) => `<tr><td><b>${esc(a)}</b></td><td class="small">${esc(b)}</td><td class="small">${esc(c)}</td></tr>`))}`;
}

function renderFees(el) {
  el.innerHTML = `<h2>Phí & phụ phí vận chuyển</h2><p class="lead">Gặp trên Debit Note, báo giá của hãng tàu / forwarder.</p>
    ${table(['Phí', 'Ý nghĩa'], K.FEES.map(([a, b]) => `<tr><td class="code">${esc(a)}</td><td>${esc(b)}</td></tr>`))}`;
}

function renderGlossary(el) {
  el.innerHTML = `<h2>Thuật ngữ</h2><div class="toolbar"><input id="gq" placeholder="Tìm thuật ngữ…"></div><div id="gl"></div>`;
  const draw = () => {
    const q = $('#gq').value.trim().toLowerCase();
    const rows = K.GLOSSARY.filter(([t, d]) => !q || `${t} ${d}`.toLowerCase().includes(q));
    $('#gl').innerHTML = table(['Thuật ngữ', 'Giải thích'], rows.map(([t, d]) => `<tr><td class="code">${esc(t)}</td><td>${esc(d)}</td></tr>`));
  };
  el.addEventListener('input', draw); draw();
}

// ---------------- Practice ----------------
function shuffle(a) { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

function renderPractice(el) {
  const decks = {
    terms: K.GLOSSARY.map(([t, d]) => [t, d]),
    codes: K.LOAI_HINH.map((r) => [r.code, `${r.name}. ${r.use}`]),
    ops: K.VNACCS_OPS.map((o) => [o.code, `${o.name}. ${o.note}`]),
    inco: K.INCOTERMS.map((t) => [t.term, `${t.name}. Rủi ro: ${t.risk}. Cước chính: ${t.main}.`]),
    fees: K.FEES,
  };
  el.innerHTML = `<h2>Ôn tập</h2>
    <h3>1. Chọn đúng loại hình</h3><div class="card" id="quiz"></div>
    <h3>2. Thẻ ghi nhớ</h3>
    <div class="toolbar"><select id="deck"><option value="codes">Mã loại hình</option><option value="ops">Nghiệp vụ VNACCS</option><option value="inco">Incoterms</option><option value="fees">Phí & phụ phí</option><option value="terms">Thuật ngữ</option></select><button class="btn" id="next" type="button">Thẻ tiếp ▶</button></div>
    <div class="card flash" id="card"></div>`;

  // Scenario quiz: 4 options from the declaration-type list.
  let score = store.get('quiz-score', { right: 0, total: 0 });
  const ask = () => {
    const [q, answer] = K.SCENARIOS[Math.floor(Math.random() * K.SCENARIOS.length)];
    const opts = shuffle([answer, ...shuffle(K.LOAI_HINH.map((r) => r.code).filter((c) => c !== answer)).slice(0, 3)]);
    $('#quiz').innerHTML = `<p><b>${esc(q)}</b></p>${opts.map((o) => `<button class="quiz-opt" type="button" data-o="${o}">${o} — ${esc(K.LOAI_HINH.find((r) => r.code === o).name)}</button>`).join('')}
      <p class="small muted">Điểm: ${score.right}/${score.total}</p>`;
    $('#quiz').onclick = (e) => {
      const b = e.target.closest('.quiz-opt'); if (!b || $('#quiz').dataset.done) return;
      $('#quiz').dataset.done = '1';
      const ok = b.dataset.o === answer;
      score = { right: score.right + (ok ? 1 : 0), total: score.total + 1 }; store.set('quiz-score', score);
      $('#quiz').querySelectorAll('.quiz-opt').forEach((x) => { if (x.dataset.o === answer) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
      $('#quiz').insertAdjacentHTML('beforeend', `<p>${ok ? '✅ Chính xác!' : `❌ Đáp án đúng: <b>${answer}</b>`}</p><button class="btn primary" type="button" id="again">Câu tiếp</button>`);
      $('#again').onclick = () => { delete $('#quiz').dataset.done; ask(); };
    };
  };
  ask();

  let deck = []; let flipped = false;
  const show = () => {
    if (!deck.length) deck = shuffle(decks[$('#deck').value]);
    const [front, back] = deck[0];
    $('#card').innerHTML = flipped ? `<div>${esc(back)}<small>(bấm để lật lại)</small></div>` : `<div><b>${esc(front)}</b><small>Bấm để xem đáp án</small></div>`;
  };
  $('#card').onclick = () => { flipped = !flipped; show(); };
  $('#next').onclick = () => { deck.shift(); flipped = false; show(); };
  $('#deck').onchange = () => { deck = []; flipped = false; show(); };
  show();
}

function renderErrata(el) {
  el.innerHTML = `<h2>Lưu ý khi đọc tài liệu cũ</h2>
    <p class="lead">Nhiều tài liệu đào tạo XNK lưu hành được soạn từ 2015–2021. Những điểm sau đã thay đổi hoặc hay bị nhầm:</p>
    ${K.ERRATA.map(([t, d]) => `<div class="card warn-box"><b>${esc(t)}</b><div class="small">${esc(d)}</div></div>`).join('')}
    <h3>Nguồn tham khảo</h3><div class="card"><ul>${K.SOURCES.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul></div>`;
}

// ---------------- Theme ----------------
const applyTheme = (t) => { if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; };
applyTheme(store.get('theme', ''));
$('#theme').onclick = () => {
  const dark = document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
  const next = dark ? 'light' : 'dark'; applyTheme(next); store.set('theme', next);
};

addEventListener('hashchange', route);
route();
