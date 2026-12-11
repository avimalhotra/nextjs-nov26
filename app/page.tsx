import Nav from "@/component/nav";
import Footer from "@/component/footer";
import CarsAPI from "@/component/carapi";
import { Suspense } from "react";
import Loginform from "@/component/form";
import { redirect } from "next/navigation";


export default function Home() {

  async function serverAction(formData:FormData){
      "use server";

   
      const name=formData.get("name");
      const mail=formData.get("mail");

      console.log( name, mail );

      // redirect("/thanks");

  }

  

  return (
      <div className="container mx-auto">
          <h1 className="font-bold text-4xl">Hello Next JS</h1>

          <Nav></Nav>
         
          <main>
            <h2>Main</h2>
            {/* <p>{process.version}</p> */}
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste reprehenderit ab illo, accusantium neque vero sunt est tempore atque laudantium aliquam placeat cupiditate debitis. Expedita eos tempore eius est possimus?</p>
            <hr />

            <p>{process.version}</p>
            <p>{process.env.API_KEY}</p>
          

            <Suspense fallback={<p>Loading...</p>}>
              <CarsAPI></CarsAPI>
            </Suspense>

            {/* <Loginform></Loginform> */}

            <h2>Server Action</h2>

             <form className="mt-3" action={serverAction}>
                        <div className="mb-3">
                          <label>Name: <input type="text" name="name" required className="border p-2 shadow rounded"/></label>
                        </div>
                         <div className="mb-3">
                          <label>Email: <input type="email" name="mail" required className="border p-2 shadow rounded"/></label>
                        </div>
                         <div className="mb-3">
                            <button className="border p-2 shadow rounded">Submit</button>
                           
                         </div>

          </form>

          </main>

          <Footer></Footer>

      </div>
  );
}