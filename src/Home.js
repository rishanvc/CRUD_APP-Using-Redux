import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import {Link} from 'react-router-dom';
import {deleteUser} from './userReducer';



const Home = () => {
    const users=useSelector((state)=>state.users);
    const dispatch=useDispatch();

    const handleDelete=(id)=>{
        dispatch(deleteUser({id:id}))
    }


  return (
    <div className='container'>
        <h2>Crud App with Json Server</h2>
        <Link to="/create" className='btn btn-success my-3'>Create +</Link>
        <table className='table'>
            
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>EMAIL</th>
                    <th>ACTION</th>
                </tr>
            </thead>
            <tbody>
                {users.map((usr)=>(
                    <tr key={usr.id}>
                    <td>{usr.id}</td>
                    <td>{usr.name}</td>
                    <td>{usr.email}</td>
                    <td>
                        <Link to={`/edit/${usr.id}`} className='btn btn-primary btn-sm'>Edit</Link>
                        <button onClick={()=>handleDelete(usr.id)} className='btn btn-danger btn-sm ms-2'>Delete</button>
                    </td>
                    </tr>
                ))}
            </tbody>
            
            </table>      
    </div>
  )
}

export default Home
