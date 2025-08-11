'use client';
import React,{ useState } from "react";
import { insertData } from "../serverFunctions";

const Input=()=>{
    const[data,setData]=useState({name:"",age:0,email:""});
    
    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{        
        setData({...data,[e.target.name]:e.target.value});
    }

    const handleSave=()=>{    

        const saveData=async()=>{
        await insertData(data.name,data.age,data.email);
        console.log("data has been inserted");
        setData({name:"",age:0,email:""});
        }
        saveData();
    }
    return(
        <>
            <h2>Input</h2>
            <div>
                Name : <input type="text" name="name" value={data.name} onChange={handleChange} /><br />
                Age : <input type="number" name="age" value={data.age} onChange={handleChange} /><br />
                Email : <input type="email" name="email" value={data.email} onChange={handleChange} /><br />
                <input type="button" value="Save data" onClick={handleSave} />
            </div>
        </>
    );
}
export default Input;