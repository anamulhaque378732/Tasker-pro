import './App.css'
import Footer from './Component/Footer/Footer'
import Header from './Component/Header/Header'
import Hero from './Component/Hero/Hero'
import TaskBoard from './Component/TaskBoard/TaskBoard'

function App() {


  return (

    <>
      <div className='w-full'>
        <Header></Header>
        <div className="flex mx-auto flex-col justify-center items-center">
          <Hero></Hero>
          <TaskBoard></TaskBoard>
        </div>
        <Footer></Footer>
      </div>

    </>
  )
}



export default App
