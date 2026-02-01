import React, { use, useState } from 'react';
import { Form, Link } from 'react-router';

const Users = ({usersPromise}) => {
const initialUsers = use(usersPromise);
console.log(initialUsers);

const [users, setUsers] = useState(initialUsers)

    const handleAddUser = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        console.log(name, email);
        const newUser = { name, email };

        // save data to db
        fetch('http://localhost:3000/users', {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify(newUser)
        })
            .then(res => res.json())
            .then(data => {
                console.log('after saving users api', data)
                if (data.insertedId) {
                    alert('Users Added Successfully')
                    newUser._id = data.insertedId;
                    // newUser._id = data.insertedId.toString();
                    const newUsers = [...users, newUser];
                    setUsers(newUsers);
                    e.target.reset();
                }
            })
    }
    const handleDeleteUser=(id)=>{
        console.log('delete a user',id);
        fetch(`http://localhost:3000/users/${id}`,{
            method: "DELETE"
        })
        .then(res=>res.json())
        .then(data=>{
            console.log('after delete',data)
            if(data.deletedCount){
                alert('deleted successfully');
                const remaining = users.filter(user=>user._id !==id);
                setUsers(remaining);
            }
        })
    }
    return (
        <div>
            <h3>USers: {users.length}</h3>
            <form onSubmit={handleAddUser} className='mb-4' action="">
                <input type="text" name="name" id="name" /> <br />
                <input type="email" name="email" id="email" /> <br />
                <input type="submit" value="Add User" />
            </form>
            <p className='text-2xl font-bold text-black'>Show Data</p>
            <div>
                {
                    users.map((user)=> <p key={user._id}> {user.name} : {user.email} <br />
                    <Link to={`/users/${user._id}`}>View Details</Link> <br />
                
                    <Link to={`/update/${user._id}`}>Edit</Link>

                    {/* <Link to="/update">Edit</Link> */}
                    <button onClick={()=>handleDeleteUser(user._id)}>Delete</button></p>)
          
                   
                }
            </div>
        </div>
    );
};

export default Users;
