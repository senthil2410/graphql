import { useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import React from 'react';
import { GET_USER } from '../graphql/queries';

const UserDetails=()=>
{
    const {id}=useParams();
    const { loading, error, data }=useQuery(GET_USER,{
        variables: { id }
    })

    if(loading)
    {
        return <p>Loading...</p>
    }

    if(error)
    {
         return <h3>Error:{error.message}</h3>
    }

    return(
        <>
        <h2>User Details</h2>
        <p>Id:{data.getUser.id}</p>
        <p>Name:{data.getUser.name}</p>
        <p>Email:{data.getUser.email}</p>
        <p>Role:{data.getUser.role}</p>
        </>
    )

}

export default UserDetails;