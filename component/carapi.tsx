"use client";

import { useEffect, useState } from "react";

export default function CarsAPI(){

     const [cars,setCars]=useState([{name:""}]);
     const [error,setError]=useState(false);
     const [loading,setLoading]=useState(true);

     async function fetchCars(){
         try{
           const x=await fetch("/api/cars", {cache:"default"} );
          //  const x=await fetch("/api/cars", {cache:"no-cache"} );
          //  const x=await fetch("/api/cars", {cache:"force-cache"} );
          //  const x=await fetch("/api/cars", {next: {revalidate:60}} );
          // const x=await fetch("https://techaltum.com/node/api");
          
          if(!x.ok){ throw new Error(`Request failed: ${x.status} ${x.statusText}`) }

          const y=await x.json();
          setCars(y);
         }
         catch(err){
          setError(true);
         }
         finally{
          setLoading(false);
         }
     }

     useEffect(()=>{
          fetchCars();
     },[])

     if(error){ return <p>{error}</p> }

     return (
          <>
               { loading && <p>Loading Data</p> }
               <h2 className="text-3xl font-bold">Cars API</h2>
               <p>{process.env.NEXT_PUBLIC_API_KEY}</p>
               <ol className="list-decimal list-inside">
                    {
                         cars.map((elem,ind)=>(
                              <li key={ind}>{elem.name}</li>
                         ))
                    }
               </ol>

          </>
     )
}