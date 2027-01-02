import test from 'node:test'
import assert from 'node:assert/strict'
import {evaluate} from '../engines/m/index.js'
import '../m.js'

const url='https://example.invalid/data'
const run=(code,extra)=>evaluate({active:'q',queries:[{name:'q',code}]},globalThis.quoinModel.hostFor([{id:'a',c:['x'],r:[[1]],path:url,...extra}]))

test('Json.Document keeps the shape of a mapped web body',()=>{
 const raw='\uFEFF{"data":[{"x":2}]}'
 assert.equal(run(`Json.Document(Web.Contents("${url}"))[data]{0}[x]`,{raw}),2)
})

test('Json.Document falls back to rows without a body',()=>{
 assert.equal(run(`Json.Document(Web.Contents("${url}")){0}[x]`),1)
})
