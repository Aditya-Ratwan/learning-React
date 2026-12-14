import React,{useEffect,useState} from 'react';
import { NavLink,Link } from "react-router";
import { useLoaderData } from 'react-router';
export default function Footer() {
    // const [info,setInfo] = useState([]);
    // useEffect(()=>{
    //     fetch("https://api.github.com/users/hiteshchoudhary")
    //     .then((data)=>data.json())
    //     .then((data)=>setInfo(data))
    // },[info])
    const info = useLoaderData();
    return (
        <>
        <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>Github Followers: {info["followers"]}</div>
        <img src={info.avatar_url} alt="" />
        </>
    )
}

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/hiteshchoudhary')
    return response.json()
}