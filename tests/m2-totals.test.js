import test from 'node:test'
import assert from 'node:assert/strict'
import {evaluate} from '../engines/m/index.js'
import '../m.js'

const count=extra=>evaluate({active:'q',queries:[{name:'q',code:'Table.RowCount(Excel.CurrentWorkbook(){[Name="t"]}[Content])'}]},globalThis.quoinModel.hostFor([{id:'t',c:['x'],r:[[1]],...extra}]))

test('Excel.CurrentWorkbook includes a table total row',()=>{
 assert.equal(count({totals:[['Total']]}),2)
 assert.equal(count(),1)
})
