import React from 'react'

const navbar = () => {
  return (


    <footer class="  shadow bg-purple-700">
      <div class="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
        <span class="text-sm text-black sm:text-center ">© 2023 <a href="https://flowbite.com/" class="hover:underline"> PassWorld </a>. All Rights Reserved.
        </span>
        <ul class="flex flex-wrap items-center mt-3 text-sm font-medium text-black sm:mt-0">
          <li>
            <a href="#" class="hover:underline me-4 md:me-6">Privacy Policy</a>
          </li>
          <li>
            <a href="#" class="hover:underline me-4 md:me-6">Licensing</a>
          </li>
          <li>
            <a href="#" class="hover:underline">Contact us</a>
          </li>
        </ul>
      </div>
    </footer>

  )
}

export default navbar
