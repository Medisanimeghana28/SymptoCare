import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const lat = searchParams.get("lat")
  const lng = searchParams.get("lng")

  if (!lat || !lng) {
    return NextResponse.json(
      { error: "Latitude and longitude are required" },
      { status: 400 }
    )
  }

  const apiKey = process.env.GOOGLE_MAPS_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: "Google Maps API key not configured" },
      { status: 500 }
    )
  }

  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}`
    )
    const data = await response.json()

    if (data.status !== "OK") {
      return NextResponse.json({ location: "Your Location" })
    }

    if (data.results && data.results[0]) {
      const components = data.results[0].address_components
      const city = components.find((c: { types: string[] }) =>
        c.types.includes("locality")
      )?.long_name
      const sublocality = components.find((c: { types: string[] }) =>
        c.types.includes("sublocality_level_1")
      )?.long_name
      const state = components.find((c: { types: string[] }) =>
        c.types.includes("administrative_area_level_1")
      )?.short_name

      let location = "Your Location"
      if (city && state) {
        location = `${city}, ${state}`
      } else if (sublocality && state) {
        location = `${sublocality}, ${state}`
      } else if (city) {
        location = city
      } else {
        location = data.results[0].formatted_address.split(",").slice(0, 2).join(",")
      }

      return NextResponse.json({ location })
    }

    return NextResponse.json({ location: "Your Location" })
  } catch (error) {
    console.error("Geocoding error:", error)
    return NextResponse.json({ location: "Your Location" })
  }
}
