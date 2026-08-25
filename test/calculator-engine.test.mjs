import test from 'node:test';
import assert from 'node:assert/strict';
import { convert } from '../src/lib/conversions.mjs';
import { applyWaste, roundResult, runCalculation } from '../src/lib/calculator-engine.mjs';

test('convierte longitud, volumen y masa',()=>{
  assert.equal(convert(100,'cm','m'),1);
  assert.ok(Math.abs(convert(12,'in','m')-.3048)<1e-8);
  assert.equal(convert(1,'gal','l').toFixed(3),'3.785');
  assert.equal(convert(1000,'g','kg'),1);
});

test('aplica desperdicio y redondeo de compra',()=>{
  assert.equal(applyWaste(10,15),11.5);
  assert.equal(roundResult(5.01,'ceil'),6);
  assert.equal(roundResult(5.555,'decimal'),5.56);
});

test('valida vacíos, negativos, máximos y división por cero',()=>{
  const definition={fields:[{id:'cantidad',unit:'unidad',min:.01,max:100}],calculate:v=>10/v.cantidad};
  assert.ok(runCalculation(definition,{cantidad:{value:'',unit:'unidad'}}).errors.cantidad);
  assert.ok(runCalculation(definition,{cantidad:{value:-1,unit:'unidad'}}).errors.cantidad);
  assert.ok(runCalculation(definition,{cantidad:{value:101,unit:'unidad'}}).errors.cantidad);
  assert.ok(runCalculation(definition,{cantidad:{value:0,unit:'unidad'}}).errors.cantidad);
});

test('calcula pintura con unidades normalizadas',()=>{
  const definition={fields:[{id:'largo',unit:'m',min:.01},{id:'ancho',unit:'m',min:.01},{id:'alto',unit:'m',min:.01},{id:'aberturas',unit:'m²',min:0},{id:'manos',unit:'unidad',min:1}],waste:{enabled:true},rounding:'decimal',calculate:v=>((2*(v.largo+v.ancho)*v.alto-v.aberturas)*v.manos)/10};
  const values={largo:{value:400,unit:'cm'},ancho:{value:3,unit:'m'},alto:{value:240,unit:'cm'},aberturas:{value:2,unit:'m²'},manos:{value:2,unit:'unidad'}};
  assert.equal(runCalculation(definition,values,10).result,6.95);
});
