"use client";

import { useQuery } from "@tanstack/react-query";

import { getRuns } from "@/services/api/runs-api";

export function useRuns() {
  return useQuery({
    queryKey: ["runs"],
    queryFn: ({ signal }) => getRuns(signal),
  });
}
