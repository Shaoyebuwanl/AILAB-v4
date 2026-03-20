import type { CoachRequest, CoachResponse } from "@/lib/coach";

export async function requestCoachResponse(
  request: CoachRequest
): Promise<CoachResponse> {
  const response = await fetch("/api/coach", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Coach request failed");
  }

  return (await response.json()) as CoachResponse;
}
