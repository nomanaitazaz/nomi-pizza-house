const assert = require('node:assert/strict')
const {total,decide}=require('./order')
const row=require('./demo.json')
const items=[{size:'Small',quantity:1},{size:'Large',quantity:2}]
assert.equal(total(items,'Delivery'),4550)
assert.equal(total(items,'Pickup'),4400)
assert.equal(total(row.Order_Items,row.Delivery_Type),row.Total_Price)
assert.throws(()=>total([{size:'Medium',quantity:0}],'Delivery'))
const id=row.Order_ID
assert.equal(decide([row],id,'ACCEPT',false),false)
assert.equal(decide([row,{...row}],id,'ACCEPT',true),false)
const copy={...row}
assert.equal(decide([copy],id,'ACCEPT',true),true)
assert.equal(copy.Owner_Approval,'Approved')
assert.equal(decide([row],'\t'+id,'REJECT',true),true)
assert.equal(decide([row],id,'REJECT',true),false)
assert.equal(decide([row],id,'ACCEPT',true),false)
assert.deepEqual([row.Order_Status,row.Owner_Approval,row.Payment_Status],['Rejected','Rejected','Unpaid'])
console.log('12 assertions passed')
