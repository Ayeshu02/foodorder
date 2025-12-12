import { SatelliteAlt } from "@mui/icons-material";
import { createSlice } from "@reduxjs/toolkit";



const initialState={
    userdata:{},
    users:[]

}

let UserSlice=createSlice({
    name:"user",
    initialState,
    reducers:{
        register:(state,actions)=>{
            
            // state.userdata={...actions.payload}
            state.users=[...state.users,actions.payload]
            
        },
        logout:(state)=>{
            state.userdata={}
        },
        login:(state,actions)=>{
            
    
            let {userEmail,userPassword}=actions.payload
            let user=state.users.find((usr)=>usr.userEmail==userEmail)
            if(!user){
                alert('not register')
            }
            if(user.userPassword==userPassword){
                state.userdata=user
            }

        }
    }
})
export const {register,logout,login}=UserSlice.actions

export default UserSlice.reducer
