'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('script.js','utf8').split(/\r?\n/);
const functions=['formatCsvMoney','exportReportCSV'].map(name=>{
  const line=source.find(l=>l.startsWith('function '+name+'('));
  assert.ok(line, 'Função ausente: '+name);
  return line;
}).join('\n');
function exportar(data){
  let captured='';
  const scope={
    getReportData:()=>data,
    Blob:class {constructor(parts){captured=parts.join('');}},
    URL:{createObjectURL:()=> 'blob:demo',revokeObjectURL:()=>{}},
    document:{createElement:()=>({click(){}})}
  };
  vm.runInNewContext(functions+'\nexportReportCSV();',scope,{timeout:1000});
  return captured.split('\n');
}
test('CSV mantém uma vírgula decimal e nenhum separador de milhar',()=>{
  const lines=exportar({items:[{label:'Exemplo "A"',value:1234.56},{label:'Zero',value:0},{label:'Ajuste',value:-12.5}],total:1222.06});
  assert.deepEqual(lines,['Categoria;Valor','"Exemplo ""A""";1234,56','"Zero";0,00','"Ajuste";-12,50','"Total Geral";"1222,06"']);
});
