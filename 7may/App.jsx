import React, { useState } from "react"
const App=() => {
    const [data,setForData] = useState({username:"",email:"",password:""});
    return{
        <div>
            <h2>Registration Form</h2>
            <form>
            <input type="text" name="username" id="username" value="username" placeholder="Enter your Name" />
            <input type="email" name="email" id="email" value="email" placeholder="Enter the Email" />
            <input type="password" name="password" id="password" value="password" placeholder="Enter the Password" />

            </form>
        </div>
    }
};