'use server';
import sql from "./db";

export const insertData=async(name:string,age:number,email:string)=>{
    await sql `insert into students(name,age,email) values(${name},${age},${email})`;        
}


export const selectData=async()=>{
    const data=await sql `select * from students`;
    return data;
}


export const updateData=async(updatedName: string, updatedAge: number, updatedEmail: string, id: number)=>{
    await sql `update students set name=${updatedName},age=${updatedAge},email=${updatedEmail} where id=${id}`;    
}


export const deleteData=async(id:number)=>{
    await sql `delete from students where id=${id}`;
}

export const getDataById = async(id: number)=>{
const studentData = await sql `select * from students where id=${id}`;
return studentData
}