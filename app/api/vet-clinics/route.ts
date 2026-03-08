import { NextRequest, NextResponse } from "next/server"

export interface VetClinic {
  id: string
  name: string
  address: string
  distance: string
  phone: string | null
  rating: number | null
  totalRatings: number
  isOpen: boolean | null
  openNow: string
  lat: number
  lng: number
  placeId: string
  photos: string[]
  types: string[]
  isEmergency: boolean
}

interface PlaceResult {
  place_id: string
  name: string
  vicinity: string
  geometry: {
    location: {
      lat: number
      lng: number
    }
  }
  rating?: number
  user_ratings_total?: number
  opening_hours?: {
    open_now: boolean
  }
  photos?: Array<{
    photo_reference: string
  }>
  types?: string[]
}

interface PlaceDetails {
  formatted_phone_number?: string
  opening_hours?: {
    open_now: boolean
    weekday_text?: string[]
  }
}

function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371 // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`
  }
  return `${km.toFixed(1)} km`
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const lat = searchParams.get("lat")
  const lng = searchParams.get("lng")
  const radius = searchParams.get("radius") || "10000" // Default 10km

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
    // Search for veterinary clinics using Places API
    const searchUrl = new URL(
      "https://maps.googleapis.com/maps/api/place/nearbysearch/json"
    )
    searchUrl.searchParams.set("location", `${lat},${lng}`)
    searchUrl.searchParams.set("radius", radius)
    searchUrl.searchParams.set("type", "veterinary_care")
    searchUrl.searchParams.set("key", apiKey)

    const searchResponse = await fetch(searchUrl.toString())
    const searchData = await searchResponse.json()

    if (searchData.status !== "OK" && searchData.status !== "ZERO_RESULTS") {
      console.error("Google Places API error:", searchData.status, searchData.error_message)
      return NextResponse.json(
        { error: `Places API error: ${searchData.status}` },
        { status: 500 }
      )
    }

    const places: PlaceResult[] = searchData.results || []

    // Get details for each place (phone numbers, etc.)
    const clinics: VetClinic[] = await Promise.all(
      places.slice(0, 10).map(async (place) => {
        // Fetch place details for phone number
        let phone: string | null = null
        let detailedOpeningHours: PlaceDetails["opening_hours"] | undefined

        try {
          const detailsUrl = new URL(
            "https://maps.googleapis.com/maps/api/place/details/json"
          )
          detailsUrl.searchParams.set("place_id", place.place_id)
          detailsUrl.searchParams.set("fields", "formatted_phone_number,opening_hours")
          detailsUrl.searchParams.set("key", apiKey)

          const detailsResponse = await fetch(detailsUrl.toString())
          const detailsData = await detailsResponse.json()

          if (detailsData.status === "OK" && detailsData.result) {
            const details: PlaceDetails = detailsData.result
            phone = details.formatted_phone_number || null
            detailedOpeningHours = details.opening_hours
          }
        } catch (err) {
          console.error("Error fetching place details:", err)
        }

        const distance = calculateDistance(
          parseFloat(lat),
          parseFloat(lng),
          place.geometry.location.lat,
          place.geometry.location.lng
        )

        const isOpen = detailedOpeningHours?.open_now ?? place.opening_hours?.open_now ?? null

        // Check if it's likely an emergency/24-hour clinic
        const nameLC = place.name.toLowerCase()
        const isEmergency =
          nameLC.includes("emergency") ||
          nameLC.includes("24 hour") ||
          nameLC.includes("24-hour") ||
          nameLC.includes("24hr") ||
          (place.types?.includes("hospital") ?? false)

        return {
          id: place.place_id,
          name: place.name,
          address: place.vicinity,
          distance: formatDistance(distance),
          phone,
          rating: place.rating || null,
          totalRatings: place.user_ratings_total || 0,
          isOpen,
          openNow: isOpen === true ? "Open Now" : isOpen === false ? "Closed" : "Hours N/A",
          lat: place.geometry.location.lat,
          lng: place.geometry.location.lng,
          placeId: place.place_id,
          photos: place.photos
            ? place.photos.slice(0, 1).map(
                (p) =>
                  `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photo_reference=${p.photo_reference}&key=${apiKey}`
              )
            : [],
          types: place.types || [],
          isEmergency,
        }
      })
    )

    // Sort by distance
    clinics.sort((a, b) => {
      const distA = parseFloat(a.distance.replace(/[^\d.]/g, ""))
      const distB = parseFloat(b.distance.replace(/[^\d.]/g, ""))
      return distA - distB
    })

    return NextResponse.json({ clinics, count: clinics.length })
  } catch (error) {
    console.error("Error fetching vet clinics:", error)
    return NextResponse.json(
      { error: "Failed to fetch vet clinics" },
      { status: 500 }
    )
  }
}
