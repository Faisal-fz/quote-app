"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { createRequest, type FieldErrors, type NewRequest } from "@/lib/api";
import { CATEGORY_OPTIONS } from "@/lib/categories";
import { parseBudget } from "@/lib/format";
import { SelectField, TextField } from "./Field";
import { useToast } from "./ToastProvider";

type FormValues = Record<keyof NewRequest, string>;

const EMPTY_FORM: FormValues = {
  title: "",
  category: "",
  customCategory: "",
  budget: "",
  city: "",
};

export function RequestForm() {
  const router = useRouter();
  const showToast = useToast();
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSaving, setIsSaving] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: undefined });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page
    const form = event.currentTarget;
    setIsSaving(true);
    showToast(null); // close the message from an earlier try

    try {
      const newErrors = await createRequest(toNewRequest(values));

      if (!newErrors) {
        showToast({ kind: "success", text: "Request created" });
        router.push("/");
        return; // the button stays disabled until the list page opens
      }

      setErrors(newErrors);
      focusFirstError(form, newErrors);
    } catch {
      // The typed values stay in the form
      showToast({ kind: "error", text: "Something went wrong, please try again" });
    }

    setIsSaving(false);
  }

  // Everything a field needs to show its value and error
  function fieldProps(name: keyof NewRequest) {
    return { name, value: values[name], error: errors[name], onChange: handleChange };
  }

  return (
    // noValidate: the API checks the data, so all messages look the same
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8"
    >
      <TextField {...fieldProps("title")} label="Title" placeholder="Fix the kitchen sink" />
      <SelectField
        {...fieldProps("category")}
        label="Category"
        emptyLabel="Choose a category"
        options={CATEGORY_OPTIONS}
      />
      {values.category === "OTHER" && (
        <TextField
          {...fieldProps("customCategory")}
          label="Your category"
          placeholder="Pool maintenance"
        />
      )}
      <TextField
        {...fieldProps("budget")}
        label="Budget in AED"
        placeholder="300"
        inputMode="decimal"
      />
      <TextField {...fieldProps("city")} label="City" placeholder="Dubai" />

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href="/"
          onClick={() => showToast(null)}
          className="flex min-h-12 items-center justify-center rounded-lg border border-slate-400 px-6 font-medium hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isSaving}
          className="min-h-12 cursor-pointer rounded-lg bg-blue-600 px-6 font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-wait disabled:bg-slate-500"
        >
          {isSaving ? "Creating request…" : "Create request"}
        </button>
      </div>
    </form>
  );
}

function toNewRequest({ customCategory, budget, ...values }: FormValues): NewRequest {
  return {
    ...values,
    budget: parseBudget(budget),
    ...(values.category === "OTHER" && { customCategory }),
  };
}

function focusFirstError(form: HTMLFormElement, errors: FieldErrors) {
  const fields = Array.from(form.elements) as HTMLInputElement[];
  fields.find((field) => field.name in errors)?.focus();
}
