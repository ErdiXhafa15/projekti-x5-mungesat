const vm=require('vm'),fs=require('fs'),assert=require('assert/strict');
class Element {
 constructor(){this.value='';this.textContent='';this.children=[];this.handlers={};this.hidden=false;this.validity={badInput:false}}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(){this.children=[]}
 addEventListener(n,f){this.handlers[n]=f}
 focus(){}
 reset(){for(const id of ['student','subject','date','period'])elements[id].value='';elements.status.value='paarsyetuar'}
}
const elements={};
const store={};
let confirmValue=true;
const context={document:{getElementById:id=>elements[id]??=new Element(),createElement:()=>new Element()},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v},confirm:()=>confirmValue};
function init(){for(const k of Object.keys(elements))delete elements[k];for(const k of ['student','subject','date','period','status','search','filter'])context.document.getElementById(k);elements.status.value='paarsyetuar';let c=vm.createContext({...context});vm.runInContext(fs.readFileSync('js/app.js','utf8'),c);return c}
let c;const results=[];
function test(id,fn){for(const k of Object.keys(store))delete store[k];c=init();try{fn();results.push([id,'Kaloi']);}catch(e){results.push([id,'Dështoi: '+e.message]);}}
const run=s=>vm.runInContext(s,c);
const value=(id,v)=>elements[id].value=String(v);
function fill(period,date='2026-12-18'){value('student',1);value('subject','Matematikë');value('date',date);value('period',period);value('status','paarsyetuar')}
const submit=()=>elements['absence-form'].handlers.submit({preventDefault(){}});
const eq=(id,v)=>assert.equal(String(elements[id].textContent),String(v));
test('TC01',()=>{eq('total',5);eq('justified',2);eq('unjustified',3);});
test('TC02',()=>{fill(1);submit();eq('total',6);});
test('TC03',()=>{fill(0);submit();assert.match(elements.message.textContent,/1 deri në 8/);eq('total',5);});
test('TC04',()=>{fill(9);submit();assert.match(elements.message.textContent,/1 deri në 8/);eq('total',5);});
test('TC05',()=>{fill(1,'2026-12-14');submit();assert.match(elements.message.textContent,/regjistruar më parë/);});
test('TC06',()=>{run('startEdit(records[0])');value('status','paarsyetuar');submit();eq('justified',1);eq('unjustified',4);});
test('TC07',()=>{confirmValue=false;run('remove(1)');eq('total',5);confirmValue=true;run('remove(1)');eq('total',4);});
test('TC08',()=>{value('search','era');value('filter','paarsyetuar');run('render()');assert.equal(elements.rows.children.length,1);value('filter','arsyetuar');run('render()');assert.equal(elements.rows.children.length,0);assert.equal(elements.empty.hidden,false);});
test('TC09',()=>{fill(8);submit();c=init();eq('total',6);});
test('TC10',()=>{submit();assert.match(elements.message.textContent,/Plotëso/);eq('total',5);});
console.log(results);
if(results.some(x=>x[1]!=='Kaloi'))process.exitCode=1;
