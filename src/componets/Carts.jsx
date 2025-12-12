import { Box, Button, Card, CardActions, CardContent, Grid2, Typography } from '@mui/material'
import React from 'react'
import { useSelector } from 'react-redux'

const Carts = () => {

  let { cartItems, cartItemCount } = useSelector((state) => state.cart)
  return (
    <>
       <Box sx={{ display: "flex", justifyContent: 'center', marginLeft: 35}}>
      <Grid2
                size={{
                    sm: 12,
                    md: 6,
                    lg: 3
                }} item key={data.id}>
                <Card sx={{
                    height: "100%",
                    width: "100%",
                    mb: 2
                }}>
                    <CardMedia
                        sx={{
                            height: 200,
                            width: 200,

                        }}
                        image={data.thumbnail}
                    />
                    <CardContent>
                        <Typography variant='h5' sx={{ font: 'message-box' }}>{data.title}</Typography>
                        <Typography variant='h5'>{data.category}</Typography>
                        <Typography variant='h5' color={data.price >15 ? 'error' :'primary'}>{"RS :"}{data.price}</Typography>
                    </CardContent>
                        <CardActions>
                        <Button variant='contained' color='error'>-</Button>
                        <Button variant='contained' color='success'>+</Button>

                        </CardActions>
                </Card>
            </Grid2>

            </Box>




    </>
  )
}

export default Carts