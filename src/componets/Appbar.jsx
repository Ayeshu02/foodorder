import { AppBar, Badge, Box, Button, IconButton, List, ListItem, ListItemText, Toolbar, Typography } from '@mui/material'
import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
const Appbar = () => {
  let navigate = useNavigate()
  
  const {cartItemCount}=useSelector((state)=>state.cart)
  return (

    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" sx={{ backgroundColor: "orangered" }}>
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >

            </IconButton>
            <Typography variant='h4' fontFamily={"fantasy"}>FooD</Typography>
            <Box sx={{ display: "flex", width: "100%", justifyContent: "center" }}>
              <List sx={{ display: "flex", cursor: "pointer", width: "80%", gap: 1 }}>
                <ListItem onClick={() => navigate("/home")}>
                  <ListItemText>Home</ListItemText>
                </ListItem>
                <ListItem onClick={() => navigate("/userprofile")}>
                  <ListItemText>profile</ListItemText>
                </ListItem>
                <ListItem onClick={() => navigate("/aboutus")}>
                  <ListItemText>Add to Cart</ListItemText>
                  <Badge badgeContent={cartItemCount} color="primary">
                    <ShoppingCartIcon/>
                  </Badge>
                </ListItem>
                <ListItem onClick={() => navigate("/ourfood")}>
                  <ListItemText>OurFoods</ListItemText>
                </ListItem>
                <ListItem onClick={() => navigate("/profile")}>
                  <ListItemText>Login</ListItemText>
                </ListItem>
                {<ListItem onClick={() => navigate("/order")}>
                  <ListItemText>Order</ListItemText>
                </ListItem>}
                <ListItem onClick={() => navigate("/ourlocation")}>
                  <ListItemText>OurLocation</ListItemText>
                </ListItem>
                {/* <ListItem  onClick={()=>navigate("/carts")}>
                    <ListItemText>Cart</ListItemText>
                </ListItem> */}
                {/* <ListItem  onClick={()=>navigate("/register")}>
                    <ListItemText>Register</ListItemText>
                </ListItem> */}
              </List>
            </Box>

            <Button variant='contained' color="success">Login</Button>
          </Toolbar>
        </AppBar>

      </Box>
    </>
  )
}

export default Appbar
