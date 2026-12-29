import type { Metadata } from "next";
import { RequestForm } from "@/components/RequestForm";

export const metadata: Metadata = { title: "New request | Request a Quote" };

export default function NewRequestPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-3xl font-semibold">What do you need done?</h1>
      <p className="mt-1 text-slate-600">Fill in every field to post your request.</p>
      <RequestForm />
    </main>
  );
}
