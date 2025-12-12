import { Box, Typography } from '@mui/material'
import React from 'react'

const Home = () => {
  return (
    <>
    <Box sx={{
             width: "100%",
             height: "100vh",
             display: "flex",
             justifyContent: "center",
             alignItems: "center",
             backgroundImage: "url('/src/assets/pexels-minan1398-1482803.jpg')",
             backgroundSize: "cover",
             backgroundPosition: "cover",
             color: "white",
             textAlign: "center",
            
    }}>
    <Typography fontSize={50} fontFamily={"revert"} color=''>Welcome to HomePage</Typography> 
    
    </Box>
    </>
  )
}

export default Home
