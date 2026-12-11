import { NextResponse, NextRequest } from "next/server";


export async function GET(request:NextRequest){

     const cars = [
        { id: 1, name: "Swift" },
        { id: 2, name: "Baleno" },
        { id: 3, name: "Alto" },
        { id: 4, name: "Dzire" },
    ];

     return NextResponse.json(cars);
}