import { NextResponse } from "next/server";

const QUOTE_API_URL = process.env.QUOTE_API_URL || "https://devportal.voguetechnics.co.uk";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const response = await fetch(QUOTE_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-API-USER": process.env.QUOTE_API_USER || "",
        "X-API-KEY": process.env.QUOTE_API_KEY || "",
      },
      body: JSON.stringify({
        ...body,
        website_slug: process.env.QUOTE_WEBSITE_SLUG || "wick-recovery",
      }),
    });

    const data = await response.json().catch(() => null);
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Quote proxy error:", error);
    return NextResponse.json(
      { message: "Failed to submit quote request." },
      { status: 500 }
    );
  }
}