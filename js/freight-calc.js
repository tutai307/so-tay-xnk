// Chargeable weight / freight basis (pure functions).
// Air cargo: volume weight = D×R×C(cm) / 6000; express courier: / 5000. Charge = max(GW, VW).
// Sea LCL: compare CBM vs gross weight in tonnes (W/M) — the larger is the freight ton.

const pos = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : 0; };

/** @param {{lengthCm,widthCm,heightCm,pieces,grossKg,mode:'air'|'express'|'sea'}} i */
export function calcChargeable(i) {
  const pieces = Math.max(1, Math.floor(pos(i.pieces)) || 1);
  const cm3 = pos(i.lengthCm) * pos(i.widthCm) * pos(i.heightCm) * pieces;
  const gross = pos(i.grossKg);

  if (i.mode === 'sea') {
    const cbm = cm3 / 1e6;
    const tonnes = gross / 1000;
    return { mode: 'sea', cbm, tonnes, chargeable: Math.max(cbm, tonnes), unit: 'RT (W/M)', basis: cbm >= tonnes ? 'Thể tích (CBM)' : 'Trọng lượng (tấn)' };
  }
  const divisor = i.mode === 'express' ? 5000 : 6000;
  const volumeKg = cm3 / divisor;
  return { mode: i.mode === 'express' ? 'express' : 'air', divisor, volumeKg, grossKg: gross, chargeable: Math.max(volumeKg, gross), unit: 'kg', basis: volumeKg > gross ? 'Trọng lượng thể tích' : 'Trọng lượng thực (GW)' };
}
