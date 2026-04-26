import { Stack } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'
import { logo } from '../utils/constant'
import SearchBar from './SearchBar'

const Navbar = () => {
  return (
    <Stack direction='row' alignItems="center" p={2} sx={{ backgroundColor: '#000',position:'sticky', top:0,justifyContent:'space-between' }}>
      <Link to='/' style={{ textDecoration: 'none', color: '#fff' }}>
        <img src={logo} alt="YouTube" style={{ width: '50px', height: '50px' }} />
      </Link>
      <SearchBar />
    </Stack>
  )
}

export default Navbar