import Navbar from './components/navbar'
import Manager from './components/manager'
import Footer from './components/footer'
import './App.css'

function App() {

  return (
    <div className="flex flex-col min-h-screen justify-between">
      <Navbar/>
      <div className='flex-grow'>
        <Manager/>
      </div>
      <Footer/>
    </div>
  )
}

export default App