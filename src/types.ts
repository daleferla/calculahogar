export type Unit = 'm'|'cm'|'mm'|'in'|'ft'|'m²'|'m³'|'l'|'gal'|'kg'|'g'|'unidad'|'%'|'cm²';
export type Field = { id: string; label: string; unit: Unit; units?: Unit[]; defaultValue: number; min?: number; max?: number; step?: number; hint?: string; required?: boolean };
export type FAQ = { question: string; answer: string };
export type Calculator = {
  slug: string; name: string; shortName: string; category: string; icon: string; description: string;
  intro: string; fields: Field[]; resultLabel: string; resultUnit: string; formula: string; formulaExplanation: string;
  calculate: (values: Record<string, number>) => number; example: string; faqs: FAQ[]; related: string[];
  seo?: { title: string; description: string }; waste?: { enabled: boolean; defaultValue?: 5|10|15|20; label?: string }; rounding?: 'ceil'|'whole'|'decimal';
};
