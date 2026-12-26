const prices = new Map([['Small',800],['Medium',1200],['Large',1800]])
function total(items, method) {
  if (!items.length || !['Delivery','Pickup'].includes(method)) throw Error('Invalid order')
  return items.reduce((sum,{size,quantity})=>{
    if (!prices.has(size) || !Number.isSafeInteger(quantity) || quantity<1) throw Error('Invalid item')
    return sum + prices.get(size)*quantity
  },method==='Delivery'?150:0)
}
function decide(rows, id, action, verifiedOwner) {
  if (verifiedOwner !== true || !['ACCEPT','REJECT'].includes(action)) return false
  const matches=rows.filter(row=>row.Order_ID.trim()===id.trim())
  if(matches.length!==1) return false
  const row=matches[0]
  if(row.Order_Status!=='Pending_Owner_Approval'||row.Owner_Approval!=='Pending') return false
  row.Order_Status=action==='ACCEPT'?'Accepted':'Rejected'
  row.Owner_Approval=action==='ACCEPT'?'Approved':'Rejected'
  return true
}
module.exports={total,decide}
