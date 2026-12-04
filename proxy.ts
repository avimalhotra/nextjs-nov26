import { NextResponse } from "next/server";
import { NextRequest } from "next/server";



export function proxy(request: NextRequest) {

  console.log(`Middleware executed at ${new Date().getTime()}`)

   if (new Date().getHours()<12) {
    return NextResponse.redirect( new URL("/error", request.url) );  // redirect to google.com if time is after 12 PM
  }


  return NextResponse.next();                               // success
  
}