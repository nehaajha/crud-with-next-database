'use client';
import { useState,useEffect } from "react";
import Link from "next/link";
import { deleteData, selectData } from "../serverFunctions";
import postgres from "postgres";



const Show=()=>{   
    const[students,setStudents]=useState<postgres.Row[]>([]);
    useEffect(()=>{
        const getStudents=async()=>{
            const result=await selectData();
            //console.log(result);
            if(result)
            {
                setStudents(result);
            }
        }
        getStudents();
    },[]);
    
    const handleDelete = (id: number) =>{
         deleteData(id);
         setStudents(prev => prev.filter(students => students.id !== id)); 
        console.log("data has been deleted");
    }

    return(
        <>
            <h2>Show</h2>
            {
                students.map(student=>{return(
                    <div key={student.id} className="box">
                        <h3>{student.name}</h3>
                        <p>
                            {student.age} <br />
                            {student.email}
                        </p>
                        <input type="button" value="X" onClick={() => handleDelete(student.id)}/>&nbsp;&nbsp;&nbsp;
                         <Link href={`/edit/${student.id}`}>edit</Link>
                    </div>
                )})
            }                           
        </>
    );
}
export default Show;