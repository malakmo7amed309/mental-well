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
import { useRouter } from 'next/navigation';
import { apiPost, startSession, getSession, nextPath } from '@/lib/auth';
import { useEffect, useState } from "react";
import { Eye, EyeOff, Lock } from 'lucide-react';
import { useLang } from '@/lib/i18n';

export default function Login() {
const { t } = useLang();

const [showPassword, setShowPassword] = useState(false);
const [remember, setRemember] = useState(false);
const [alreadyIn, setAlreadyIn] = useState(false);

const Route = useRouter()

// Someone who is already signed in has no business on the sign-in form.
useEffect(() => {
    const s = getSession();
    if (s) {
        setAlreadyIn(true);
        const t = setTimeout(() => Route.replace(nextPath("/")), 1200);
        return () => clearTimeout(t);
    }
}, [Route])

const LoginSchema = z.object({
    email : z.email(t("lg.invalidEmail")).nonempty(t("lg.emailRequired")),
    password : z.string().nonempty(t("lg.passwordRequired"))
})
    const LoginForm = useForm({
        defaultValues:{
        email: "",
        password: ""
        },
        resolver:zodResolver(LoginSchema)
    })

    const handleLogin = async (data: any) => {
        const r = await apiPost("login", data, "The server could not sign you in right now. Please try again in a moment.");
        if (!r.ok) {
            toast.error(r.error, { position: "top-center" });
            return;
        }
        const s = startSession(data.email ?? data.Email ?? "", r.data, remember);
        toast.success(`${t("lg.welcomeBack")} ${s.name}`, { position: "top-center" });
        Route.push(nextPath("/"));
    };

    return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-b from-[#E6ECE7] via-[#C4CBC5] to-[#7F9B88] px-4 py-12'>

        <div className='rounded-[1.75rem] bg-white p-4 shadow-xl ring-1 ring-black/5'>
            <Image className='h-16 w-16 mix-blend-multiply' src={"/logo/icon.jpeg"} alt="Mental Well logo" width={100} height={100}/>
        </div>

        {alreadyIn && (
            <div className='w-full max-w-md rounded-2xl border border-[#2f7d6b]/30 bg-white/90 p-4 text-center text-sm text-[#1f3a33] shadow'>
                {t("lg.alreadyIn")}
            </div>
        )}
        <div className='text-center'>
            <h2 className='text-3xl font-extrabold text-[#276a5a]'>{t("lg.title")}</h2>
            <p className='mt-2 text-sm text-[#42534e]'>{t("lg.sub")}</p>
        </div>

        <div className='w-full max-w-md rounded-3xl border border-white/70 bg-white/80 p-7 shadow-xl backdrop-blur'>
    <form onSubmit={LoginForm.handleSubmit(handleLogin)}>
    <FieldSet>
    <FieldGroup>

    <Controller
    name="email"
    control={LoginForm.control}
    render={({field,fieldState}) => (
    <Field>
        <FieldLabel htmlFor="email" className='font-semibold text-[#276a5a]'>{t("lg.email")}</FieldLabel>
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
    control={LoginForm.control}
    render={({field,fieldState}) => (
    <Field>
        <FieldLabel htmlFor="password" className='font-semibold text-[#276a5a]'>{t("lg.password")}</FieldLabel>
        <div className="relative w-full">
        <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#276a5a]/70"/>
        <Input {...field} id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" className='h-12 w-full rounded-xl border bg-white pl-10 pr-11' />
        <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? t("lg.hidePassword") : t("lg.showPassword")} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#276a5a]/70 transition hover:text-[#276a5a]">
            {showPassword ? <EyeOff className="h-4 w-4"/> : <Eye className="h-4 w-4"/>}
        </button>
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
    <label htmlFor="remember" className='mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-[#2f7d6b]/25 bg-white/70 p-3'>
        <input
            id="remember"
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className='mt-0.5 h-4 w-4 shrink-0 rounded border-[#2f7d6b] accent-[#2f7d6b]'
        />
        <span>
            <span className='block text-sm font-semibold text-[#42534e]'>{t("lg.keep")}</span>
            <span className='block text-xs text-[#5b6b64]'>{t("lg.keepHint")}</span>
        </span>
    </label>
    <div className='mb-1 mt-3 text-right'>
        <Link href="/forgetpassword" className='text-sm font-semibold text-[#42534e] underline underline-offset-4'>{t("lg.forgot")}</Link>
    </div>
    <Field orientation="vertical">
        <Button type='submit' className='mt-1 h-12 w-full rounded-xl border border-[#2f7d6b] bg-[#2f7d6b] px-4 font-semibold text-white transition hover:bg-[#457a60]'>
        {t("lg.submit")}
        </Button>
    </Field>
    </form>
    </div>

    <p className='text-sm text-[#42534e]'>
        {t("lg.newHere")}{' '}
        <Link href={typeof window !== "undefined" && nextPath("") ? `/register?next=${encodeURIComponent(nextPath("/"))}` : "/register"} className='font-semibold text-[#276a5a] underline underline-offset-4'>{t("lg.create")}</Link>
    </p>
    </div>
)
}
