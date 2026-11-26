// 🐞 BUG 1 (Home page, wrong prop value, found with a log inside JSX): the Home page went blank,
//   with a red error in the Console:
//     Uncaught TypeError: Cannot read properties of undefined (reading 'split')
//         at Greeting (Greeting.jsx)
//   Log trail : the error names Greeting and 'split', so the thing before .split is undefined. That is name.
//               In Greeting.jsx, put a log inside the JSX, ABOVE the line that crashes:
//                 <p className="greeting">
//                   {console.log('name:', name)}      // name: undefined
//                   Welcome back, <strong>{name.split(' ')[0]}</strong>!
//               Greeting did not get a name. So what does Home pass? In Home.jsx, log above the Greeting line:
//                 {console.log('currentUser:', currentUser)}
//                 // {id: 7, fullName: 'Aisha Rahman', role: 'Gold Member'}   there is no name key, only fullName
//   Root cause: Home passes currentUser.name, but the data field is fullName, so the value is undefined.
//   Fix       : <Greeting name={currentUser.fullName} />
import Greeting from '../components/Greeting.jsx'
import { currentUser } from '../data/currentUser.js'

function Home() {
  return (
    <section className="card">
      <h2>Home</h2>
      <Greeting name={currentUser.fullName} />
      <p className="muted">Now showing tonight:</p>
      <ul className="film-list">
        <li><span>The Last Monsoon</span><span>7:30 PM</span></li>
        <li><span>Neon Harbour</span><span>8:15 PM</span></li>
        <li><span>Paper Lanterns</span><span>9:00 PM</span></li>
      </ul>
    </section>
  )
}

export default Home
