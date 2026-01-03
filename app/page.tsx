import React from 'react'
import Hello from './components/hello'

const Home = () => {

  console.log('where is i am actually ?')
  return (
    <main>
     <Hello/>
    <div className='text-5xl underline'>Welcome to Next.js !!</div>  
    </main>
    
  )
}

export default Home