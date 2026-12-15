import React , {useContext}from 'react'
import userContext from '../context/userContext'

function Profile() {
    const {user} = useContext(userContext); 
    if(!user){
        return(<><h1>please login</h1></>)
    }
    else{
        return(
            <><h1>hello {user.username}</h1></>
        )
    }
}

export default Profile