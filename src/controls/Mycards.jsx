import { Button, Card, CardActions, CardContent, CardMedia, Chip, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Grid2, Stack, Typography } from '@mui/material'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../reduxwork/Cartslice'
import { useNavigate } from 'react-router-dom'


const Mycards = ({data}) => {
    let navigotor=useNavigate()
    let dispatcher=useDispatch()
   const [isopen, setisopen] = useState(false)
   const [seletctedproduct, setseletctedproduct] = useState(null)
       
    let handleopendialog=()=>{
        setisopen(true)
    }
    let handleclosedialog=()=>{
        setisopen(false)
    }
    return (
        <>
    
    <Dialog open ={isopen}
            onClose={handleclosedialog}
            >
                <DialogTitle sx={{textAlign:'center'}}>
                    Product detail
                </DialogTitle>
                    <DialogContent>
                       <DialogContentText sx={{textAlign:'center'}}>
                        
                       <Typography variant='h5'>{"Id :"} {seletctedproduct?.id}</Typography>
                        <Typography variant='h5'>{"Title :"} {seletctedproduct?.title}</Typography>
                        <Typography variant='h5'>{"Category :"} {seletctedproduct?.category}</Typography>
                        <Typography variant='h5'>{"Pricde :"}{seletctedproduct?.price}</Typography>
                       </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={()=>{handleclosedialog()}} variant='text' color='error'>
                            close
                        </Button>
                    </DialogActions>
                
            </Dialog>
            <Grid2
                size={{
                    sm: 12,
                    md: 6,
                    lg: 3
                }} item key={data.id}>
                <Card sx={{
                    height: "100%",
                    width: "100%",
                    mb: 2,
            
                }}>
                    <CardMedia
                        sx={{
                            height: 200,
                            width: 200,
                            marginLeft:3
                        }}
                        image={data.thumbnail}
                    />
                    <CardContent>
                        <Typography variant='h5' sx={{ font: 'message-box' }}>{data.title}</Typography>
                        <Typography variant='h5'>{data.category}</Typography>
                        <Typography variant='h5' color={data.price >15 ? 'error' :'primary'}>{"RS :"}{data.price}</Typography>
                    </CardContent>
                    <CardActions>
                        <Button 
                         onClick={()=>{dispatcher(addItem(data))
                            alert('added')
                         }}
                        variant='outlined' color='success'> Add To Cart</Button>
                        <Button variant='outlined' color='success' onClick={() => {
                              navigotor('/pruductdetails', { state: data })

                        //    setseletctedproduct(data)
                        //     handleopendialog()
                        }}
                     
                        > view detail</Button>
                    </CardActions>
                </Card>
            </Grid2>
        </>
    )
}

export default Mycards
