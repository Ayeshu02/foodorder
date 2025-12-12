import { Box, Card, CardContent, CardMedia, Grid2, Paper, Typography } from '@mui/material'

import { useLocation } from 'react-router-dom'

const Productdetail = () => {
    let prudctdata = useLocation().state
    return (
        <>
            <Box sx={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", mb: 3, marginTop: 5 }}>

                <Typography variant='h4' fontFamily={"initial"}>Product-Detail </Typography>
                <Box sx={{ display: "flex", border: 'ActiveBorder', borderStyle: 'solid', padding: 3, borderRadius: 3, mb: 2, boxShadow: '10' }}>
                    <CardMedia
                        sx={{
                            height: 200,
                            width: 200,

                        }}
                        image={prudctdata.thumbnail}>
                    </CardMedia>
                    <Box sx={{ marginTop: 7, textAlign: 'center' }}>
                        <Typography variant='h6'>ID: {prudctdata.id} </Typography>
                        <Typography variant='h6'>Category:{prudctdata.category} </Typography>
                        <Typography variant='h6'>Price:{prudctdata.price} </Typography>
                        <Typography variant='h6'>Discount:{prudctdata.discountPercentage} </Typography>
                    </Box>
                </Box>

                <Typography variant='h6' color='red'>Title:{prudctdata.title} </Typography>
                <Typography variant='h6' sx={{ width: "40%" }}>Description:{prudctdata.description} </Typography>




            </Box>
            <Box sx={{ display: "flex", justifyContent: 'center', marginLeft: 35}}>
                <Grid2 sx={{ width: "100%" }} container spacing={3}>
                    {
                        prudctdata.reviews.map((rev) => {
                            return (
                                <Grid2 size={{
                                    sm: 12,
                                        md: 6,
                                        lg: 3
                                    
                                }}>
                                    <Card sx={{ width:"100%",height:"100%"}}>
                                        <CardContent sx={{lineHeight:1.6}}>
                                            <Typography variant='inherit' fontStyle={"italic"}>Rating:{rev.rating}</Typography>
                                            <Typography variant='inherit'>Name:{rev.reviewerName}</Typography>
                                            <Typography variant='inherit'>Comment:{rev.comment}</Typography>
                                            <Typography variant='inherit'fontStyle={"oblique"}>Date:{rev.date}</Typography>
                                        </CardContent>
                                    </Card>
                                </Grid2>
                            )
                        })
                    }
                </Grid2>

            </Box>

        </>

    )
}

export default Productdetail
