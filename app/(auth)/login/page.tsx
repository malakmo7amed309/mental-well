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
import  Link  from 'next/link';






// type FormValues = z.infer< typeof LoginSchema>;

export default function Login() {

const [showPassword, setShowPassword] = useState(false);

const Route = useRouter()

const LoginSchema = z.object({

    email : z.email().nonempty("Email Required"),
    password : z.string().nonempty("Password Required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/ , "Enter Valid Password")
})
    const LoginForm = useForm({
        defaultValues:{

        email: "",
        password: ""
        },
        resolver:zodResolver(LoginSchema)
    })





    const handleLogin = async (data: any) => {
        try {
        const response = await fetch(
        "https://mentallwell.runasp.net/api/auth/login",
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
    
        toast.success("Logined Successfully",{position:"top-center"});
        Route.push("/")
    } catch (error: any) {
        console.log(error);
    
    
        toast.error(error.message,{position:"top-center"});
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
        <h2 className='text-[#518D70] font-extrabold text-3xl' >Sign In</h2>
        <div className='w-full max-w-md  p-6 shadow-sm border rounded-2xl'>
    <form onSubmit={LoginForm.handleSubmit(handleLogin)}>
    <FieldSet>
    <FieldGroup>

    <Controller
    name="email"
    control={LoginForm.control}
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
    <Controller
    name="password"
    control={LoginForm.control}
    render={({field,fieldState}) => (
    <Field>
        <FieldLabel htmlFor="password" className='text-[#518D70] font-extrabold '>Enter Your Password</FieldLabel>
        <div className="relative w-full max-w-md mb-4">
  <i className="fa-solid fa-lock absolute left-3 top-1/2 -translate-y-1/2"></i>

  <Input
    {...field}
    id="password"
    type={showPassword ? "text" : "password"}
    autoComplete="off"
    className="bg-white w-full max-w-md h-12 px-4 rounded-3xl border pl-10 pr-10"
  />

<i
  className={`fa-solid ${
    showPassword ? "fa-eye-slash" : "fa-eye"
  } absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer`}
  onClick={() => setShowPassword(!showPassword)}
></i>

        </div>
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
<Link href="/forgetpassword" className='m-3 text-[#42534e] font-extrabold '>Forget Password</Link>
    <Field orientation="vertical">
        <Button type='submit' className='mt-4 bg-[#518D70] font-width w-full max-w-md h-12 px-4 rounded-xl border '>
        Sign In
        </Button>
    </Field>
    </form>





    </div>
    </div>
    
)
}