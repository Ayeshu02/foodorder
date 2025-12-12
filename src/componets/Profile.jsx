import { Box, Button, TextField, Typography } from '@mui/material'
import React from 'react'
import { useDispatch } from 'react-redux'
import { data, useNavigate } from 'react-router-dom'
import { login } from '../reduxwork/UserSlice'

const Profile = () => {
  let navigate = useNavigate()
  let dispatcher=useDispatch()
  let submitFormData = (event) => {
    let formEntries = new FormData(event.target)
    let formDataObject = Object.fromEntries(formEntries.entries())
    console.log("Data", formDataObject)
  
    dispatcher(login(formDataObject))
    // navigate('')
    // if (formDataObject.userEmail == "jay123" && formDataObject.userPassword == "jay@123") {
      navigate('/order')
    // }
   
  }
  return (
    <>

      <Box sx={{ width: "100%", height: "100vh", display: "flex", justifyContent: 'center', alignItems: "center" }}>

        <Box component="form"
          onSubmit={(e) => submitFormData(e)}
          sx={{ display: "flex", flexDirection: "column", gap: 3, textAlign: "center" }}>
          <Typography variant='h6'>Login</Typography>
          <TextField type='text' label="Enter User Name" variant='outlined' name='userEmail'></TextField>
          <TextField type='password' autoComplete="password" label="Enter the password" variant='outlined' name='userPassword'></TextField>

          <Button 
          
          type="submit" variant='contained' color='success'>Login</Button>
          <Button variant='text' color='primary' onClick={() => navigate('/register')}>
          Create an Account
        </Button>
        </Box>

      </Box>
    </>
  )
}

export default Profile
