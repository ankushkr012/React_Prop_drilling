import React, { useState } from 'react'
import Header from './Header'
import Footer from './Footer'

export default function Home() {
    let [count, setCount] = useState(1)
  return (
    <div>
        <Header count={count} setCount={setCount}/>
      <h1>Hello welcome to My Page {count}</h1>
      <Footer/>
    </div>
  )
}
