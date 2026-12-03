import Nav from "@/component/nav";
import Footer from "@/component/footer";
import CarsAPI from "@/component/carapi";
import { Suspense } from "react";
import Loginform from "@/component/form";

export default function Home() {

  

  return (
      <div className="container mx-auto">
          <h1 className="font-bold text-4xl">Hello Next JS</h1>

          <Nav></Nav>
         
          <main>
            <h2>Main</h2>
            {/* <p>{process.version}</p> */}
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste reprehenderit ab illo, accusantium neque vero sunt est tempore atque laudantium aliquam placeat cupiditate debitis. Expedita eos tempore eius est possimus?</p>
            <hr />

          

            {/* <Suspense fallback={<p>Loading...</p>}>
              <CarsAPI></CarsAPI>
            </Suspense> */}

            <Loginform></Loginform>

          </main>

          <Footer></Footer>

      </div>
  );
}