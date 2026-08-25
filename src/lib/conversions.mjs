const units = {
  m: { group: 'length', factor: 1 }, cm: { group: 'length', factor: .01 }, mm: { group: 'length', factor: .001 }, in: { group: 'length', factor: .0254 }, ft: { group: 'length', factor: .3048 },
  'm²': { group: 'area', factor: 1 }, 'cm²': { group: 'area', factor: .0001 },
  'm³': { group: 'volume', factor: 1 }, l: { group: 'volume', factor: .001 }, gal: { group: 'volume', factor: .00378541 },
  kg: { group: 'mass', factor: 1 }, g: { group: 'mass', factor: .001 }, unidad: { group: 'count', factor: 1 }, '%': { group: 'percent', factor: .01 }
};
export function convert(value, from, to) { if (!Number.isFinite(value)) return NaN; if (!units[from] || !units[to] || units[from].group !== units[to].group) return NaN; return value * units[from].factor / units[to].factor; }
export function toBase(value, unit) { return Number(value) * (units[unit]?.factor ?? 1); }
export function unitLabel(unit) { return unit === 'in' ? 'pulgadas' : unit === 'ft' ? 'pies' : unit; }
