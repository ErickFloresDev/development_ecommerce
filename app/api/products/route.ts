// app/api/products/route.ts
import { NextRequest, NextResponse } from "next/server"

const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_PRODUCTS_API_URL

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const ruta = searchParams.get("ruta")
    const id = searchParams.get("id")

    if (!GOOGLE_SCRIPT_URL) {
      return NextResponse.json(
        { success: false, error: "API URL not configured" },
        { status: 500 }
      )
    }

    let url = `${GOOGLE_SCRIPT_URL}?ruta=${ruta}`
    if (id) {
      url += `&id=${id}`
    }

    const response = await fetch(url, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })

    const data = await response.json()

    return NextResponse.json(data)
  } catch (error) {
    console.error("Error in proxy:", error)
    return NextResponse.json(
      { success: false, error: "Proxy error" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const ruta = searchParams.get("ruta")
    const body = await request.json()

    if (!GOOGLE_SCRIPT_URL) {
      return NextResponse.json(
        { success: false, error: "API URL not configured" },
        { status: 500 }
      )
    }

    const url = `${GOOGLE_SCRIPT_URL}?ruta=${ruta}`

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })

    const data = await response.json()

    return NextResponse.json(data)
  } catch (error) {
    console.error("Error in proxy:", error)
    return NextResponse.json(
      { success: false, error: "Proxy error" },
      { status: 500 }
    )
  }
}