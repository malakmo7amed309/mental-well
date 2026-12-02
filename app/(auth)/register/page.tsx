'use client'
import React from 'react'
import {
Field,
FieldError,
FieldGroup,
FieldLabel,
FieldSet,
} from "@/components/ui/field"

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import z from "zod"
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { apiPost, startSession, nextPath } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { useState } from "react";
import { Eye, EyeOff, Lock } from 'lucide-react';

export default function Register() {
const [showPassword, setShowPassword] = useState(false);

const Route = useRouter()

const RegisterSchema = z.object({
    FullName : z.string().nonempty("Name Required").min(2,"Full name must be at least 2 character."),
    email : z.email().nonempty("Email Required"),
    // Matches what the server actually accepts: 5+ characters, one capital, one number.
    password : z.string().nonempty("Password Required").min(5, "Use at least 5 characters.").regex(/^(?=.*[A-Z])(?=.*\d).*$/, "Include a capital letter and a number.")
})
    const RegisterForm = useForm({
        defaultValues:{
        FullName : "",
        email: "",
        password: ""
        },
        resolver:zodResolver(RegisterSchema)
    })

    const handleRegister = async (data: any) => {
        const r = await apiPost("register", data, "The server could not create your account right now. Please try again in a moment.");
        if (!r.ok) {
            toast.error(r.error, { position: "top-center" });
            return;
        }
        if (r.data && typeof r.data === "object" && r.data.token) {
            const s = startSession(data.email ?? "", r.data);
            toast.success(`Account created. Welcome, ${s.name}`, { position: "top-center" });
            Route.push(nextPath("/"));
        } else {
            toast.success("Account created. Please sign in.", { position: "top-center" });
            const n = nextPath("");
            Route.push(n ? `/login?next=${encodeURIComponent(n)}` : "/login");
        }
    };

    return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-b from-[#E6ECE7] via-[#C4CBC5] to-[#7F9B88] px-4 py-12'>

        <div className='rounded-[1.75rem] bg-white p-4 shadow-xl ring-1 ring-black/5'>
            <Image className='h-16 w-16 mix-blend-multiply' src={"/logo/icon.jpeg"} alt="Mental Well logo" width={100} height={100}/>
        </div>

        <div className='text-center'>
            <h2 className='text-3xl font-extrabold text-[#276a5a]'>Sign Up</h2>
            <p className='mt-2 text-sm text-[#42534e]'>Create an account to put your name on your reports.</p>
        </div>

        <div className='w-full max-w-md rounded-3xl border border-white/70 bg-white/80 p-7 shadow-xl backdrop-blur'>
    <form onSubmit={RegisterForm.handleSubmit(handleRegister)}>
    <FieldSet>
    <FieldGroup>
        <Controller
        name = "FullName"
        control={RegisterForm.control}
        render={({field , fieldState}) => (
        <Field>
        <FieldLabel htmlFor="full name" className='font-semibold text-[#276a5a]'>Full name</FieldLabel>
        <Input {...field} id="full name" type='text' autoComplete="name" className='h-12 w-full rounded-xl border bg-white px-4'/>
        {
            fieldState.invalid && (
                <FieldError errors={[fieldState.error]}/>
            )
        }
    </Field>
        )}
        />
    <Controller
    name="email"
    control={RegisterForm.control}
    render={({field,fieldState}) => (
    <Field>
        <FieldLabel htmlFor="email" className='font-semibold text-[#276a5a]'>Email</FieldLabel>
        <Input {...field} id="email" type='email' autoComplete="email" className='h-12 w-full rounded-xl border bg-white px-4'/>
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
    control={RegisterForm.control}
    render={({field,fieldState}) => (
    <Field>
        <FieldLabel htmlFor="password" className='font-semibold text-[#276a5a]'>Password</FieldLabel>
        <div className="relative w-full">
        <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#276a5a]/70"/>
        <Input {...field} id="password" type={showPassword ? "text" : "password"} autoComplete="new-password" className='h-12 w-full rounded-xl border bg-white pl-10 pr-11' />
        <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#276a5a]/70 transition hover:text-[#276a5a]">
            {showPassword ? <EyeOff className="h-4 w-4"/> : <Eye className="h-4 w-4"/>}
        </button>
        </div>
        <p className='text-xs text-[#42534e]/80'>At least 5 characters, with a capital letter and a number. Longer is better.</p>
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
        <Button type='submit' className='mt-4 h-12 w-full rounded-xl border border-[#2f7d6b] bg-[#2f7d6b] px-4 font-semibold text-white transition hover:bg-[#457a60]'>
        Sign Up
        </Button>
    </Field>
    </form>
    </div>

    <p className='text-sm text-[#42534e]'>
        Already have an account?{' '}
        <Link href="/login" className='font-semibold text-[#276a5a] underline underline-offset-4'>Sign in</Link>
    </p>
    </div>
)
}
