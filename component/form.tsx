"use client";

import { useState } from "react";

export default function Loginform(){
     const [form,setForm]=useState({name:"", mail:""});

     async function formHandling(e:React.FormEvent){
          e.preventDefault();
          console.log("Form Submited");

          const x=await fetch("/api/login",{method:"POST",body:JSON.stringify({name:form.name, mail:form.mail})});
          const y=await x.json();
          console.log(y);
          
     }

     function handleChange(e:React.ChangeEvent<HTMLInputElement>){
          setForm({
               ...form,
               [e.target.name]: e.target.value,
          })
     }


     return (
            <form className="mt-3" onSubmit={formHandling}>
                        <div className="mb-3">
                          <label>Name: <input type="text" name="name" value={form.name} onChange={handleChange} required className="border p-2 shadow rounded"/></label>
                        </div>
                         <div className="mb-3">
                          <label>Email: <input type="email" name="mail" value={form.mail} onChange={handleChange} required className="border p-2 shadow rounded"/></label>
                        </div>
                         <div className="mb-3">
                            <button className="border p-2 shadow rounded">Submit</button>
                         </div>
                         <p>Name: {form.name}</p>
                         <p>Email: {form.mail}</p>
          </form>
     )
}