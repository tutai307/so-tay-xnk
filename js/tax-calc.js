// Import tax calculation (pure functions, shared by the browser UI and node tests).
// Formulas follow Vietnam import rules:
//   Trị giá tính thuế (customs value) = giá thực tế phải trả đến cửa khẩu nhập đầu tiên (≈ CIF)
//   Thuế NK   = trị giá tính thuế × thuế suất NK
//   Thuế TTĐB = (trị giá tính thuế + thuế NK) × thuế suất TTĐB
//   Thuế BVMT = số lượng × mức thuế tuyệt đối (nhập sẵn số tiền)
//   Thuế GTGT = (trị giá tính thuế + NK + TTĐB + BVMT) × thuế suất GTGT

/**
 * Which cost items must be added to (or deducted from) the invoice price to reach
 * the value at the first port of entry, per Incoterms 2020 term.
 */
export const INCOTERM_ADJUST = {
  EXW: { addFreight: true, addInsurance: true, addPreCarriage: true },
  FCA: { addFreight: true, addInsurance: true },
  FAS: { addFreight: true, addInsurance: true },
  FOB: { addFreight: true, addInsurance: true },
  CFR: { addInsurance: true },
  CPT: { addInsurance: true },
  CIF: {},
  CIP: {},
  DAP: { deductAfterArrival: true },
  DPU: { deductAfterArrival: true },
  DDP: { deductAfterArrival: true },
};

const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const round = (n) => Math.round(n);

/**
 * @param {object} i
 * @param {number} i.invoiceValue   giá trên hoá đơn (ngoại tệ)
 * @param {string} i.incoterm       EXW…DDP
 * @param {number} i.exchangeRate   tỷ giá tính thuế (VND / 1 ngoại tệ)
 * @param {number} [i.freight]      phí vận tải quốc tế (ngoại tệ)
 * @param {number} [i.insurance]    phí bảo hiểm (ngoại tệ)
 * @param {number} [i.preCarriage]  chi phí nội địa nước XK đến cảng xếp (EXW, ngoại tệ)
 * @param {number} [i.otherAdd]     khoản điều chỉnh cộng khác (ngoại tệ): hoa hồng, phí bản quyền…
 * @param {number} [i.afterArrival] chi phí sau cửa khẩu nhập được trừ (DAP/DPU/DDP, ngoại tệ)
 * @param {number} [i.importRate]   % thuế NK
 * @param {number} [i.exciseRate]   % thuế TTĐB
 * @param {number} [i.envTax]       thuế BVMT (VND, số tiền)
 * @param {number} [i.vatRate]      % thuế GTGT
 */
export function calcImportTax(i) {
  const term = INCOTERM_ADJUST[i.incoterm] ? i.incoterm : 'CIF';
  const rule = INCOTERM_ADJUST[term];
  const rate = num(i.exchangeRate);

  const lines = [{ label: `Giá hoá đơn (${term})`, foreign: num(i.invoiceValue) }];
  if (rule.addPreCarriage && num(i.preCarriage)) lines.push({ label: '+ Chi phí nội địa nước xuất khẩu', foreign: num(i.preCarriage) });
  if (rule.addFreight) lines.push({ label: '+ Cước vận tải quốc tế', foreign: num(i.freight) });
  if (rule.addInsurance) lines.push({ label: '+ Phí bảo hiểm', foreign: num(i.insurance) });
  if (num(i.otherAdd)) lines.push({ label: '+ Khoản điều chỉnh cộng khác', foreign: num(i.otherAdd) });
  if (rule.deductAfterArrival && num(i.afterArrival)) lines.push({ label: '− Chi phí sau cửa khẩu nhập', foreign: -num(i.afterArrival) });

  const customsForeign = Math.max(0, lines.reduce((s, l) => s + l.foreign, 0));
  const customsValue = round(customsForeign * rate);
  const importDuty = round(customsValue * num(i.importRate) / 100);
  const excise = round((customsValue + importDuty) * num(i.exciseRate) / 100);
  const envTax = round(num(i.envTax));
  const vatBase = customsValue + importDuty + excise + envTax;
  const vat = round(vatBase * num(i.vatRate) / 100);

  return {
    incoterm: term,
    lines,
    customsForeign,
    customsValue,
    importDuty,
    excise,
    envTax,
    vatBase,
    vat,
    total: importDuty + excise + envTax + vat,
  };
}
