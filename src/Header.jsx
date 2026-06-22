import React from 'react'

export default function Header({count, setCount}) {
  return (
    <div>
      <h2>Header Section <button onClick={() => setCount(count+1)}>Change Count</button></h2>
    </div>
  )
}
