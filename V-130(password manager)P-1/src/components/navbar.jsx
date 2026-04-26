import React from 'react'

const navbar = () => {
  return (
    <nav className='bg-purple-200 flex justify-between px-2 md:px-5 items-center h-14'>
      <div className="logo font-bold text-purple text-1xl sm:text-2xl md:text-3xl lg:text-4xl">
        <span className=' text-purple-400'> &lt; </span>
        Pass
        <span className=' text-purple-400'> World / &gt; </span>
      </div>
      <lord-icon
        src="https://cdn.lordicon.com/eodeknny.json"
        trigger="hover"
        style={{ "width": "18px", "height": "18px", "paddingTop": "4px" }}>
      </lord-icon>
      <ul>
        <li className=' flex gap-1 sm:gap-2 md:gap-4'>
          <a className=' hover:font-bold text-sm sm:text-base md:text-lg' href="#">Home</a>
          <a className=' hover:font-bold text-sm sm:text-base md:text-lg' href="#">About</a>
          <a className=' hover:font-bold text-sm sm:text-base md:text-lg' href="#">Contact</a>
        </li>
      </ul>
    </nav>
  )
}

export default navbar
