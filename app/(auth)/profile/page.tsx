'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from '@/components/ui/field';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

/* ---------------- SCHEMAS ---------------- */

const profileSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Weak password'),
    confirmPassword: z.string().min(1, 'Confirm password required'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type ProfileFormData = z.infer<typeof profileSchema>;
type PasswordFormData = z.infer<typeof passwordSchema>;

export default function Profile() {
  const [avatarPreview, setAvatarPreview] = useState('/logo/icon.jpeg');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const profileForm = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: '',
      email: '',
    },
  });

  const passwordForm = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  /* ---------------- LOAD FROM LOCALSTORAGE ---------------- */

  useEffect(() => {
    const saved = localStorage.getItem('profile');

    if (saved) {
      const data = JSON.parse(saved);

      profileForm.reset({
        fullName: data.fullName ,
      });

      if (data.avatar) {
        setAvatarPreview(data.avatar);
      }
    }
  }, []);

  /* ---------------- HANDLERS ---------------- */

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setAvatarPreview(imageUrl);

    const old = JSON.parse(localStorage.getItem('profile') || '{}');

    const updated = {
      ...old,
      fullName: profileForm.getValues('fullName'),
      email: profileForm.getValues('email'),
      avatar: imageUrl,
    };

    localStorage.setItem('profile', JSON.stringify(updated));

    toast.success('Profile saved');
  };



  const onProfileSubmit = (data: ProfileFormData) => {
    const updated = {
      fullName: data.fullName,
      email: data.email,
      avatar: avatarPreview,
    };
  
    localStorage.setItem('profile', JSON.stringify(updated));
  
    toast.success('Profile updated successfully');
  };






  const onPasswordSubmit = (data: PasswordFormData) => {
    console.log(data);
    toast.success('Password updated (demo only)');
    passwordForm.reset();
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">

      <h1 className="text-3xl font-bold">My Profile</h1>

      {/* ---------------- AVATAR ---------------- */}
      <div className="bg-white shadow rounded-xl p-6 space-y-4">
        <h2 className="text-xl font-semibold">Profile Picture</h2>

        <div className="flex items-center gap-4">
          <Image
            src={avatarPreview}
            alt="avatar"
            width={100}
            height={100}
            className="rounded-full border object-cover"
          />

          <input
            type="file"
            hidden
            ref={fileInputRef}
            accept="image/*"
            onChange={handleImageChange}
          />

          <Button onClick={() => fileInputRef.current?.click()}>
            Change Photo
          </Button>
        </div>
      </div>

      {
/* ---------------- PROFILE FORM ---------------- */}
      <form
        onSubmit={profileForm.handleSubmit(onProfileSubmit)}
        className="bg-white shadow rounded-xl p-6 space-y-5"
      >
        <h2 className="text-xl font-semibold">
          Personal Information
        </h2>

        <FieldGroup>
          <Field>
            <FieldLabel>Full Name</FieldLabel>
            <Input {...profileForm.register('fullName')} />
            <FieldError>
              {profileForm.formState.errors.fullName?.message}
            </FieldError>
          </Field>

          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input {...profileForm.register('email')} />
            <FieldError>
              {profileForm.formState.errors.email?.message}
            </FieldError>
          </Field>
        </FieldGroup>

        <Button type="submit">
          Save Changes
        </Button>
      </form>

      {/* ---------------- PASSWORD FORM ---------------- */}
      <form
        onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}
        className="bg-white shadow rounded-xl p-6 space-y-5"
      >
        <h2 className="text-xl font-semibold">
          Change Password
        </h2>

        <FieldGroup>
          <Field>
            <FieldLabel>Current Password</FieldLabel>
            <Input
              type="password"
              {...passwordForm.register('currentPassword')}
            />
            <FieldError>
              {passwordForm.formState.errors.currentPassword?.message}
            </FieldError>
          </Field>

          <Field>
            <FieldLabel>New Password</FieldLabel>
            <Input
              type="password"
              {...passwordForm.register('newPassword')}
            />
            <FieldError>
              {passwordForm.formState.errors.newPassword?.message}
            </FieldError>
          </Field>

          <Field>
            <FieldLabel>Confirm Password</FieldLabel>
            <Input
              type="password"
              {...passwordForm.register('confirmPassword')}
            />
            <FieldError>
              {passwordForm.formState.errors.confirmPassword?.message}
            </FieldError>
          </Field>
        </FieldGroup>

        <Button className='mt-4 bg-[#518D70] '>
        
          Change Password
        </Button>
      </form>
    </div>
  );
}