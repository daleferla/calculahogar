import { toBase } from './conversions.mjs';

export function validate(definition, values) {
  const errors = {};
  for (const field of definition.fields) {
    const value = Number(values[field.id]?.value ?? values[field.id]);
    if (!Number.isFinite(value) || (field.required !== false && String(values[field.id]?.value ?? values[field.id] ?? '') === '')) errors[field.id] = 'Ingresa un valor válido.';
    else if (value < (field.min ?? 0)) errors[field.id] = `El valor debe ser mayor o igual a ${field.min ?? 0}.`;
    else if (field.max !== undefined && value > field.max) errors[field.id] = `El valor máximo permitido es ${field.max}.`;
  }
  return errors;
}
export function normalizedValues(definition, values) { return Object.fromEntries(definition.fields.map(f => { const raw=values[f.id]; return [f.id, toBase(Number(raw?.value ?? raw), raw?.unit ?? f.unit)]; })); }
export function applyWaste(value, waste) { return value * (1 + Number(waste || 0) / 100); }
export function roundResult(value, rounding='decimal') { if (!Number.isFinite(value)) return NaN; if (rounding === 'ceil') return Math.ceil(value); if (rounding === 'whole') return Math.round(value); return Math.round(value * 100) / 100; }
export function runCalculation(definition, values, waste=0) { const errors=validate(definition,values); if(Object.keys(errors).length) return { errors, result: null, baseResult: null }; const baseResult=definition.calculate(normalizedValues(definition,values)); if(!Number.isFinite(baseResult) || baseResult < 0) return { errors:{form:'No fue posible calcular el resultado. Revisa los valores ingresados.'},result:null,baseResult:null }; return { errors:{}, baseResult, result:roundResult(definition.waste?.enabled ? applyWaste(baseResult,waste) : baseResult,definition.rounding) }; }
