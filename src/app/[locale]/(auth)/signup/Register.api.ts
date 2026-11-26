'use server'

import type { RegisterValues } from "./Register.schema";

export async function registerapi(data: RegisterValues) {
    const res =await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/signup`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    const resdata = await res.json();
    console.log(resdata);
    
    return resdata;
}
