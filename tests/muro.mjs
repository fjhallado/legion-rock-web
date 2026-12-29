import assert from 'node:assert/strict'
import {wall} from '../scripts/muro.mjs'
const item={number:1,title:'[Muro] Blues',body:'Ejercicio',author:{login:'test'},timelineItems:{nodes:[{label:{name:'muro-publicado'},actor:{login:'fjhallado'},createdAt:'2026-02-01'}]}}
assert.equal(wall([item])[0].title,'Blues')
assert.equal(wall([{...item,lastEditedAt:'2026-03-01'}]).length,0)
item.timelineItems.nodes[0].actor.login='test'
assert.equal(wall([item]).length,0)
