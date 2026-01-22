import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { updateUser } from "./userReducer";
 



const Update = () => {
  const { id } = useParams();
  const users = useSelector((state) => state.users);
  const existingUser = users.find((f) => f.id == id);
  const [uname, setUname] = useState(existingUser.name);
  const [uemail, setUemail] = useState(existingUser.email);

  const dispatch=useDispatch();
  const navigate=useNavigate();

  const handleSubmit=(e)=>{
    e.preventDefault();
    dispatch(updateUser({
        id:id,
        name:uname,
        email:uemail,
    }))
    navigate("/");
  }




  return (
    <div className="d-flex w-100 vh-100 justify-content-center align-items-center">
    
      <div className="w-50 border bg-secondary text-white p-5">
  
        <h2>Update User</h2>
        <form onSubmit={handleSubmit}>
         
          <div>
          
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="enter your name"
              value={uname}
              onChange={(e)=>setUname(e.target.value)}
            />
          </div>
          <div>
            
            <label htmlFor="name">Email:</label>
            <input
              type="text"
              name="email"
              className="form-control"
              placeholder="enter your email"
              value={uemail}
              onChange={(e)=>setUemail(e.target.value)}
            />
          </div>
          <button className="btn btn-info mt-3">Update</button>
        </form>
      </div>
    </div>
  );
};
export default Update;
