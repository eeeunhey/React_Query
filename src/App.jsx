
import { Outlet, Link } from 'react-router'



function App() {


  return (
    <div >
      <header className='flex gap-10 items-center justify-center h-16 bg-amber-100' >
        <Link to="/">Home</Link>
        <Link to="query">ReactQuery</Link> 
      </header>
    <main>
    <Outlet />
    </main>

    </div>

  )
}

export default App
