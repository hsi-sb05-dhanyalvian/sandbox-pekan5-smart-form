//- components/waitlist-form.tsx

'use client';

import { WaitlistFormValues, waitlistSchema } from "@/libs/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { LoaderCircle, MailPlus } from 'lucide-react';
import Link from "next/link";
import { ErrMsg, NotifMsg } from "./messages";
import { useState } from "react";

const WaitlistForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<WaitlistFormValues>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: { email: "", acceptTerms: false }
  });
  const [successMessage, setSuccessMessage] = useState("");

  const onSubmit = async (data: WaitlistFormValues) => {
    console.log("Data form valid:", data);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setSuccessMessage(`Email "${data.email}" telah berhasil didaftarkan.`);
    setTimeout(() => setSuccessMessage(''), 5000);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="gap-2 w-full max-w-md mx-auto"
    >
      {successMessage && (<NotifMsg message={successMessage} />)}

      <div className="py-4">
        <input
          id="email"
          type="email"
          placeholder="Masukkan email anda..."
          tabIndex={1}
          className="form-input-text lowercase"
          disabled={isSubmitting}
          {...register("email")}
        />
        {errors.email && (<ErrMsg type="info" message={errors.email.message} />)}
      </div>

      <div className="py-4">
        <input
          type="checkbox"
          id="acceptTerms"
          tabIndex={2}
          className="h-4 w-4 text-secondary border border-gray-200 rounded focus:ring-blue-500"
          disabled={isSubmitting}
          {...register("acceptTerms")}
        />
        <label htmlFor="acceptTerms" className="ml-3 text-secondary">
          Setuju dengan semua <Link href="/" className="font-semibold text-secondary hover:text-primary hover:underline" tabIndex={3}>Syarat & Ketentuan</Link>
        </label>
        {errors.acceptTerms && (<ErrMsg type="info" message={errors.acceptTerms.message} />)}
      </div>

      <div className="py-4 flex justify-center items-center">
        <button
          type="submit"
          tabIndex={4}
          className="flex flex-row items-center gap-2 bg-form-button-submit hover:bg-form-button-submit-hover text-white px-6 py-3 rounded-full font-semibold transition-colors cursor-pointer disabled:bg-form-button-submit-disabled disabled:cursor-not-allowed shadow-xl"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? (<><LoaderCircle size={18} className="animate-spin" /><span className="ml-2">Memeriksa...</span></>)
            : (<><MailPlus size={18} /><span className="ml-2">Daftarkan Email</span></>)}
        </button>
      </div>
    </form>
  );
};

export default WaitlistForm;
