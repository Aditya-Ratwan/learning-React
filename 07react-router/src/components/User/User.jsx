import React from 'react';
import { Link , NavLink} from 'react-router';
import { useParams } from "react-router";

export default function User(){
    const{id} = useParams();
    return(
        <>
        <h1>user : {id}</h1>
        </>
    )
}