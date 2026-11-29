'use client'
import React from 'react'
import {
Field,
FieldContent,
FieldDescription,
FieldError,
FieldGroup,
FieldLabel,
FieldLegend,
FieldSeparator,
FieldSet,
FieldTitle,
} from "@/components/ui/field"

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import  Image  from 'next/image';
import z from "zod"
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useState } from "react";





// type FormValues = z.infer< typeof ForgetPasswordScheme>;

export default function ForgetPassword() {

const [showPassword, setShowPassword] = useState(false);

const Route = useRouter()

const ForgetPasswordScheme = z.object({

    email : z.email().nonempty("Email Required"),
})
    const ForgetPassForm = useForm({
        defaultValues:{

        email: "",

        },
        resolver:zodResolver(ForgetPasswordScheme)
    })





    const handleForgetPassword = async (data: any) => {
        try {
        const response = await fetch(
        "https://mentallwell.runasp.net/api/auth/",
        {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        }
        );
    
    
        const result = await response.json();
    
    
        if (!response.ok) {
        throw new Error(result.message || result.Message);
        }
    
        console.log(result);
    
        // toast.success("Logined Successfully",{position:"top-center"});
        // Route.push("/")
    } catch (error: any) {
        console.log(error);
    
    
        // toast.error(error.message,{position:"top-center"});
    }
    };
    return (
    <div className='flex min-h-screen items-center justify-center space-y-12 flex-col 
    bg-gradient-to-b from-[#E6ECE7] via-[#C4CBC5] to-[#7F9B88]'>
        
        <Image className='mx-auto mb-6 w-50'
        src={"/logo/icon.jpeg"}
        alt="mental well logo"
        width={100}
        height={100}/>
        <h2 className='text-[#518D70] font-extrabold text-3xl' >Forget Password</h2>
        <div className='w-full max-w-md  p-6 shadow-sm border rounded-2xl'>
    <form onSubmit={ForgetPassForm.handleSubmit(handleForgetPassword)}>
    <FieldSet>
    <FieldGroup>

    <Controller
    name="email"
    control={ForgetPassForm.control}
    render={({field,fieldState}) => (
    <Field>
        <FieldLabel htmlFor="email" className='text-[#518D70] font-extrabold'>Enter Your Email</FieldLabel>
        <Input {...field} id="email" type='email' autoComplete="off"  className='bg-white w-full max-w-md h-12 px-4 rounded-3xl border'/>

        {
            fieldState.invalid && (
                <FieldError errors={[fieldState.error]}/>
            )
        }
    </Field>
    )}
    />
    
    
    
    
    
    
</FieldGroup>
</FieldSet>
    <Field orientation="vertical">
        <Button type='submit' className='mt-4 bg-[#518D70] font-width w-full max-w-md h-12 px-4 rounded-xl border '>
        Send Email
        </Button>
    </Field>
    </form>





    </div>
    </div>
    
)
}