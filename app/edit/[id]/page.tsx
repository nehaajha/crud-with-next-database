'use client';

import React, { useState, useEffect, use } from "react";
import { getDataById, updateData } from "../../serverFunctions";
import postgres from "postgres";

interface Student {
  name: string;
  age: number;
  email: string;
  id:number;
}

export default function Edit({ params }:  { params: Promise<{ id: number }> }
 ) {
  //const { id } = params;
  const { id } = use(params);


 const [data, setData] = useState<postgres.Row>({
  name: "",
  age: 0,
  email: ""
});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      await updateData(data.name, data.age, data.email, id);
      console.log("Data has been updated:");
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  useEffect(() => {
  const fetchStudent = async () => {
    try {
      const studentData = await getDataById(id);
      //setData(studentData);
      if (Array.isArray(studentData) && studentData.length > 0) {
        setData(prev => ({
        ...prev, // keep defaults
        ...studentData[0] // overwrite only provided values
      }));
      } else {
        setData(studentData); // if it's already an object
      }
    } catch (error) {
      console.error("Failed to fetch student:", error);
    }
  };
  fetchStudent();
}, [id]);

  return (
    <>
      <h2>Edit</h2>
      <div>
        Name:
        <input
          type="text"
          name="name"
          value={data.name}
          onChange={handleChange}
        />
        <br />
        Age:
        <input
          type="number"
          name="age"
          value={data.age}
          onChange={handleChange}
        />
        <br />
        Email:
        <input
          type="email"
          name="email"
          value={data.email}
          onChange={handleChange}
        />
        <br />
        <input type="button" value="Update data" onClick={handleUpdate} />
      </div>
    </>
  );
}


