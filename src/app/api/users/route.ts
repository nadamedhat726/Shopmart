import { NextResponse } from "next/server"

export async function GET(){
    const users = {
        message:'success',
        users:[
            {id:123, name:'ziad' ,age:22 },
            {id:111, name:'nada' ,age:20 },
            {id:246, name:'mohamed' ,age:24 },
        ]
    }
    return NextResponse.json(users)
}