"use client";

import { useEffect, useState } from "react";
import { fetchRequests } from "@/lib/api";
import { CATEGORY_OPTIONS } from "@/lib/categories";
import { SORT_OPTIONS, type SortOrder } from "@/lib/searchAndSort";
import { SelectField, TextField } from "./Field";
import { RequestResults, type LoadState } from "./RequestResults";

export function RequestBoard() {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [category, setCategory] = useState(""); // "" means all categories
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [attempt, setAttempt] = useState(1); // changing it loads the list again

  // Only the category and "Try again" call the API. Search and sort use the loaded list.
  useEffect(() => {
    let ignore = false; // true once a newer load has started

    fetchRequests(category)
      .then((requests) => {
        if (!ignore) setState({ status: "ready", requests, category });
      })
      .catch(() => {
        if (!ignore) setState({ status: "error" });
      });

    return () => {
      ignore = true;
    };
  }, [category, attempt]);

  function tryAgain() {
    setState({ status: "loading" });
    setAttempt(attempt + 1);
  }

  return (
    <div className="mt-6 space-y-5">
      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-[2fr_1fr_1fr]">
        <TextField
          name="search"
          label="Search by title or city"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <SelectField
          name="filter"
          label="Category"
          emptyLabel="All"
          options={CATEGORY_OPTIONS}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        />
        <SelectField
          name="sort"
          label="Sort by"
          options={SORT_OPTIONS}
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value as SortOrder)}
        />
      </div>

      <RequestResults
        state={state}
        category={category}
        search={search}
        sortOrder={sortOrder}
        onTryAgain={tryAgain}
      />
    </div>
  );
}
