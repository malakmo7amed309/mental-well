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
import { useLang } from '@/lib/i18n';

export default function ForgetPassword() {
const { t } = useLang();

const ForgetPasswordScheme = z.object({
    email : z.email(t("lg.invalidEmail")).nonempty(t("fg.emailRequired")),
})
    const ForgetPassForm = useForm({
        defaultValues:{
        email: "",
        },
        resolver:zodResolver(ForgetPasswordScheme)
    })

    const handleForgetPassword = async (_data: any) => {
        // The server has no password-reset endpoint yet, so be honest instead of failing silently.
        toast.info(t("fg.notAvailable"), { position: "top-center" });
    };

    return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-b from-[#E6ECE7] via-[#C4CBC5] to-[#7F9B88] px-4 py-12'>

        <div className='rounded-[1.75rem] bg-white p-4 shadow-xl ring-1 ring-black/5'>
            <Image className='h-16 w-16 mix-blend-multiply' src={"/logo/icon.jpeg"} alt="Mental Well logo" width={100} height={100}/>
        </div>

        <div className='max-w-md text-center'>
            <h2 className='text-3xl font-extrabold text-[#276a5a]'>{t("fg.title")}</h2>
            <p className='mt-2 text-sm text-[#42534e]'>{t("fg.sub")}</p>
        </div>

        <div className='w-full max-w-md rounded-3xl border border-white/70 bg-white/80 p-7 shadow-xl backdrop-blur'>
    <form onSubmit={ForgetPassForm.handleSubmit(handleForgetPassword)}>
    <FieldSet>
    <FieldGroup>
    <Controller
    name="email"
    control={ForgetPassForm.control}
    render={({field,fieldState}) => (
    <Field>
        <FieldLabel htmlFor="email" className='font-semibold text-[#276a5a]'>{t("fg.email")}</FieldLabel>
        <Input {...field} id="email" type='email' autoComplete="email" className='h-12 w-full rounded-xl border bg-white px-4'/>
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
        {t("fg.submit")}
        </Button>
    </Field>
    </form>
    </div>

    <p className='text-sm text-[#42534e]'>
        <Link href="/login" className='font-semibold text-[#276a5a] underline underline-offset-4'>{t("fg.back")}</Link>
    </p>
    </div>
)
}
