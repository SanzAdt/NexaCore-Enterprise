"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
const schema = z.object({
  name: z.string().min(2, "Masukkan nama Anda"),
  company: z.string().min(2, "Masukkan nama perusahaan"),
  position: z.string().min(2, "Masukkan posisi Anda"),
  email: z.string().email("Email belum valid"),
  phone: z.string().min(8, "Nomor telepon belum valid"),
  requirement: z.string(),
  budget: z.string(),
  message: z.string().min(10, "Ceritakan kebutuhan Anda sedikit lebih lengkap"),
});
type Values = z.infer<typeof schema>;
const fields = [
  ["name", "Nama"],
  ["company", "Perusahaan"],
  ["position", "Position"],
  ["email", "Email"],
  ["phone", "Phone"],
];
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema) });
  if (sent)
    return (
      <div className="rounded-xl bg-security/10 p-8 text-center text-sm font-semibold text-security">
        Terima kasih. Tim kami akan menghubungi Anda dalam 1 hari kerja.
      </div>
    );
  return (
    <form
      onSubmit={handleSubmit(() => setSent(true))}
      className="grid gap-4 sm:grid-cols-2"
    >
      {fields.map(([key, label]) => (
        <label key={key} className="text-xs font-bold text-slate-700">
          {label}
          <input
            {...register(key as keyof Values)}
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm font-normal outline-none focus:border-tech"
          />
          {errors[key as keyof Values] && (
            <span className="mt-1 block text-[11px] text-red-500">
              {errors[key as keyof Values]?.message}
            </span>
          )}
        </label>
      ))}
      <label className="text-xs font-bold text-slate-700">
        Technology Requirement
        <select
          {...register("requirement")}
          className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm font-normal"
        >
          <option>Cloud Infrastructure</option>
          <option>Enterprise Website</option>
          <option>Network & Security</option>
          <option>Managed IT</option>
        </select>
      </label>
      <label className="text-xs font-bold text-slate-700">
        Budget Range
        <select
          {...register("budget")}
          className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm font-normal"
        >
          <option>Discuss with us</option>
          <option>Under 100m</option>
          <option>100m - 500m</option>
          <option>Above 500m</option>
        </select>
      </label>
      <label className="text-xs font-bold text-slate-700 sm:col-span-2">
        Message
        <textarea
          {...register("message")}
          rows={3}
          className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm font-normal outline-none focus:border-tech"
        />
        {errors.message && (
          <span className="mt-1 block text-[11px] text-red-500">
            {errors.message.message}
          </span>
        )}
      </label>
      <button className="rounded-lg bg-tech px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 sm:col-span-2">
        Discuss Your Technology Needs
      </button>
    </form>
  );
}
