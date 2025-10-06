import { useMutation, useQuery } from '@apollo/client';
import React, { useState } from 'react'
import { DELETE_USER, GET_USERS, UPDATE_USER } from '../graphql/queries';
import { Link } from 'react-router-dom';

const User = () => {

  const {loading,error,data,refetch}=useQuery(GET_USERS);
  const [deleteUser]=useMutation(DELETE_USER);
  const [updateUser]=useMutation(UPDATE_USER);

  const [editingId,setEditingId]=useState(null);
  const[formData,setFormData]=useState({name:"",email:"",role:""});

  const handleDelete=async(id)=>
  {
    await deleteUser({variables:{id}});
    refetch();
  }

  const handleEdit=(user)=>
  {
    setEditingId(user.id);
    setFormData({name:user.name,email:user.email,role:user.role});
  }

  const handleUpdate=async(e)=>
  {
    e.preventDefault();
    await updateUser({variables:{id:editingId,input :formData}});
    setEditingId(null);
    refetch();
  }

  if(loading)
  {
    return <h3>Loading...</h3>
  }
  
  if(error)
  {
    return <h3>Error:{error.message}</h3>
  }

  return (
    <div>
        <h2>Users</h2>
        <table cellPadding="8" border="1">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Update</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
            {data.getUsers.map(user=>
                <tr key={user.id}>
                {editingId===user.id ?(
                    <>

                    <td colSpan="2">
                        <input type='text' 
                        value={formData.name}
                        placeholder='update the name' 
                        onChange={(e)=>setFormData({...formData,name:e.target.value})}/>
                    </td>

                     <td>
                        <input type='email' 
                        value={formData.email}
                        placeholder='update the email' 
                        onChange={(e)=>setFormData({...formData,email:e.target.value})}/>
                    </td>

                    <td>
                        <select
                        value={formData.role}
                        onChange={(e)=>setFormData({...formData,role:e.target.value})}
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                            <option value="manager">Manager</option>
                        </select>
                    </td>

                    <td>
                        <button onClick={handleUpdate}>Update</button>
                    </td>
                    <td>
                        <button onClick={() => setEditingId(null)}>Cancel</button>
                    </td>

                    </>
                ):(

                    <>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td><Link to={`/users/${user.id}`}>{user.email}</Link></td>
                    <td>{user.role}</td>
                    <td><button onClick={() => handleEdit(user)}>Edit</button></td>
                    <td><button onClick={() => handleDelete(user.id)}>Delete</button></td>
                    </>
                )}
                </tr>
            )}
            </tbody>
        </table>
      
    </div>
  )
}

export default User;
