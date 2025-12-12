import React from 'react'
import { Box, Button, Card, CardActions, CardContent, CardMedia, Grid2, Typography } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { data } from 'react-router-dom'
import { decrementQty, incrementQty, removeItem,calculateTotal } from '../reduxwork/Cartslice'
const Aboutus = () => {
  const { cartItem, cartItemCount ,cartTotalAmout} = useSelector((state) => state.cart)
  let dispatcher=useDispatch()
  dispatcher(calculateTotal())
  return (

    <>
      <Box sx={{ display: "flex", justifyContent: 'center', marginLeft: 35 }}>
        <Grid2 sx={{ width: "100%" }} container spacing={3} padding={2} >
          {
            
            cartItem.map((prod) => {
              let pId=prod.id
              return (
                <Grid2 size={{
                  sm: 12,
                  md: 6,
                  lg: 3

                }}item key={prod.id}>
                  <Card sx={{ width: "100%", height: "100%", mb: 2 }}>
                    <CardMedia
                      sx={{
                        height: 200,
                        width: 200,
                        

                      }}
                      image={prod.thumbnail}
                    />
                    
                      <CardContent sx={{ lineHeight: 1.6 }}>
                        <Typography variant='h5' sx={{ font: 'message-box' }}>{prod.title}</Typography>
                        <Typography variant='h5'>{prod.category}</Typography>
                        <Typography variant='h5' color={prod.price > 15 ? 'error' : 'primary'}>{"RS :"}{data.price}</Typography>
                      </CardContent>
                     
                      <CardActions>
                        <Button 
                        onClick={()=>{
                          dispatcher(decrementQty({pId}))
                        }}
                        variant='contained' color='error'>-</Button>
                        {prod.qty}
                        <Button 
                        onClick={()=>{
                          dispatcher(incrementQty({pId}))
                        }}
                        variant='contained' color='success'>+</Button>
                        <Button 
                        onClick={()=>{
                        dispatcher(removeItem({pId}))
                        }}
                        variant='contained' color='error'>Remove</Button>
                        
                        </CardActions>
                    
                  </Card>
                </Grid2>
              )
            })
          }
        </Grid2>

      </Box>
          <Typography>Total:{cartTotalAmout}</Typography>
    </>
  )
}

export default Aboutus
