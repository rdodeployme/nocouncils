"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { calculateRating } from "@/lib/report-utils";

export function RatingForm() {
  const [removed, setRemoved] = useState(true);
  const [response, setResponse] = useState(4);
  const [outcome, setOutcome] = useState(5);
  const [comment, setComment] = useState("");
  const rating = calculateRating(removed, response, outcome);

  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="label">Resident rating</p>
          <h2 className="mt-2 text-2xl font-black">Close the loop</h2>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-junk-green px-3 py-2 font-black">
          <Star className="h-4 w-4 fill-junk-black" />
          {rating}/5
        </div>
      </div>
      <div className="mt-5 space-y-4">
        <label className="flex items-center justify-between gap-4 rounded-md border border-zinc-200 p-4 font-bold">
          Was the rubbish removed?
          <input className="h-6 w-6 accent-junk-green" type="checkbox" checked={removed} onChange={(e) => setRemoved(e.target.checked)} />
        </label>
        <label className="block">
          <span className="label">Response time satisfaction</span>
          <input className="mt-2 w-full accent-junk-green" type="range" min="1" max="5" value={response} onChange={(e) => setResponse(Number(e.target.value))} />
        </label>
        <label className="block">
          <span className="label">Final outcome satisfaction</span>
          <input className="mt-2 w-full accent-junk-green" type="range" min="1" max="5" value={outcome} onChange={(e) => setOutcome(Number(e.target.value))} />
        </label>
        <textarea className="input min-h-24" placeholder="Optional comment" value={comment} onChange={(e) => setComment(e.target.value)} />
        <button className="btn-dark w-full" type="button">Save Rating</button>
      </div>
    </div>
  );
}
