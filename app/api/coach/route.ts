import { NextResponse } from "next/server";
import {
  generateCoachResponse,
  getInvalidCoachResponse,
  isValidCoachRequest,
} from "@/lib/coachServer";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as unknown;

    if (!isValidCoachRequest(payload)) {
      return NextResponse.json(getInvalidCoachResponse(), { status: 400 });
    }

    const response = await generateCoachResponse(payload);
    return NextResponse.json(response);
  } catch {
    return NextResponse.json(getInvalidCoachResponse(), { status: 500 });
  }
}
