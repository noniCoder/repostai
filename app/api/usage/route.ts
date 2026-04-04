import { NextResponse } from "next/server";
import {auth} from '@clerk/nextjs/server'
import { getUsageCount, getUserPlan } from "@/lib/usage";
import { error } from "console";
import next from "next";

export async function GET() {
    try{
        const {userId} = auth()

        if(!userId){
            return NextResponse.json({error : 'Unauthorized'},{status : 401})
        }

        const count = await getUsageCount(userId)
        const usage  = await getUserPlan(userId)

        return NextResponse.json({count, usage})
    }catch(error){
        console.error('Usage error: ', error)
        return NextResponse.json({error: "Failed to get usage"}, {status: 500})
    }
}