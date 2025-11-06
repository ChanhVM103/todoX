import React from 'react'
import AddTask from '../components/AddTask'
import Header from '../components/Header'
import StartAndFilter from '../components/StartAndFilter'
function HomePage() {
  return (
    <div className='contain pt-8 mx-auto'> 
    <div className='w-full max-w-2xl pd-6 mx-auto'>

     <Header/>


     <AddTask/>


     
     <StartAndFilter/>
     

     // phan trang va loc theo Date
     
     <div className='flex flex-col items-center justify-between gap-6 sm:flex-row'>
      
     </div>
    </div>
    </div>
    
  )
}

export default HomePage