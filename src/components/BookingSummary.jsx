// 🐞 BUG 2 (Booking page, inside a function): the Booking page went blank, with a red error in the Console:
//     Uncaught TypeError: Cannot read properties of undefined (reading 'toLowerCase')
//         at applyMemberDiscount (BookingSummary.jsx)
//   Log trail : the error names applyMemberDiscount and 'toLowerCase', so member.role is undefined.
//               Log inside the function, on the first line (before the line that crashes):
//                 function applyMemberDiscount(member, subtotal) {
//                   console.log('member:', member)       // member: 104.5   (a number, not the member!)
//                   console.log('subtotal:', subtotal)   // subtotal: {id: 7, fullName: 'Aisha Rahman', ...}
//               The two values are swapped. Look at where the function is called.
//   Root cause: the function is defined as (member, subtotal) but called as (subtotal, member).
//   Fix       : applyMemberDiscount(member, subtotal)   // total becomes RM 94.05
function getSubtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0)
}

function applyMemberDiscount(member, subtotal) {
  if (member.role.toLowerCase() === 'gold member') {
    return subtotal - subtotal * 10 / 100
  }
  return subtotal
}

function BookingSummary({ items, member }) {
  const subtotal = getSubtotal(items)
  const total = applyMemberDiscount(member, subtotal)

  return (
    <section className="card">
      <h2>Your booking</h2>
      <ul className="order-list">
        {items.map(item => (
          <li key={item.id}>
            <span>
              {item.qty} × {item.name}
            </span>
            <span>RM {(item.price * item.qty).toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <p className="subtotal">Subtotal: RM {subtotal.toFixed(2)}</p>
      <p className="total">
        Total after 10% Gold Member discount: <strong>RM {total.toFixed(2)}</strong>
      </p>
    </section>
  )
}

export default BookingSummary
