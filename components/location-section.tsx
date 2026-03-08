"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  MapPin,
  Phone,
  Navigation,
  Loader2,
  Star,
  ExternalLink,
  RefreshCw,
  AlertTriangle,
  Stethoscope,
} from "lucide-react"

interface VetClinic {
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

interface LocationSectionProps {
  onClose?: () => void
}

export function LocationSection({ onClose }: LocationSectionProps) {
  const [clinics, setClinics] = useState<VetClinic[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [locationName, setLocationName] = useState<string>("Your Location")
  const [locationDetected, setLocationDetected] = useState(false)

  const fetchClinics = useCallback(async (lat: number, lng: number) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/vet-clinics?lat=${lat}&lng=${lng}&radius=15000`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch clinics")
      }

      setClinics(data.clinics || [])
      setLocationDetected(true)
    } catch (err) {
      console.error("Error fetching clinics:", err)
      setError(err instanceof Error ? err.message : "Failed to load vet clinics")
    } finally {
      setLoading(false)
    }
  }, [])

  const reverseGeocode = useCallback(async (lat: number, lng: number) => {
    try {
      const response = await fetch(`/api/geocode?lat=${lat}&lng=${lng}`)
      const data = await response.json()
      if (data.location) {
        setLocationName(data.location)
      }
    } catch {
      setLocationName("Your Location")
    }
  }, [])

  const detectLocation = () => {
    setLoading(true)
    setError(null)

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setUserLocation({ lat: latitude, lng: longitude })
          reverseGeocode(latitude, longitude)
          fetchClinics(latitude, longitude)
        },
        (err) => {
          console.error("Geolocation error:", err)
          setError("Unable to get your location. Please enable location services.")
          setLoading(false)
        },
        { enableHighAccuracy: true, timeout: 10000 }
      )
    } else {
      setError("Geolocation is not supported by your browser")
      setLoading(false)
    }
  }

  const handleRefresh = () => {
    if (userLocation) {
      fetchClinics(userLocation.lat, userLocation.lng)
    }
  }

  const openInMaps = (clinic: VetClinic) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.name)}&query_place_id=${clinic.placeId}`
    window.open(url, "_blank")
  }

  const openDirections = (clinic: VetClinic) => {
    if (userLocation) {
      const url = `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${clinic.lat},${clinic.lng}&destination_place_id=${clinic.placeId}`
      window.open(url, "_blank")
    }
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <MapPin className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2
              className="text-lg font-bold text-card-foreground"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Nearby Vet Clinics
            </h2>
            {locationDetected && (
              <p className="text-xs text-muted-foreground">{locationName}</p>
            )}
          </div>
        </div>
        {locationDetected && (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={loading}
              className="text-xs"
            >
              <RefreshCw className={`mr-1.5 h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            {onClose && (
              <Button variant="ghost" size="sm" onClick={onClose} className="text-xs">
                Close
              </Button>
            )}
          </div>
        )}
      </div>

      {!locationDetected && !loading && !error && (
        <div className="flex flex-col items-center justify-center py-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <Navigation className="h-7 w-7 text-primary" />
          </div>
          <div className="mt-4 text-center">
            <p className="text-sm font-medium text-card-foreground">
              Find veterinary clinics near you
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              We&apos;ll use your location to find the closest pet hospitals and clinics
            </p>
          </div>
          <Button
            onClick={detectLocation}
            disabled={loading}
            className="mt-5 gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <MapPin className="h-4 w-4" />
            Detect My Location
          </Button>
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="mt-3 text-sm text-muted-foreground">Finding vet clinics near you...</p>
        </div>
      )}

      {error && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle className="h-6 w-6 text-destructive" />
          </div>
          <p className="mt-3 text-sm font-medium text-destructive">{error}</p>
          <Button variant="outline" size="sm" onClick={detectLocation} className="mt-4">
            Try Again
          </Button>
        </div>
      )}

      {!loading && !error && locationDetected && clinics.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <MapPin className="h-10 w-10 text-muted-foreground/50" />
          <p className="mt-3 text-sm text-muted-foreground">
            No vet clinics found nearby. Try expanding your search area.
          </p>
        </div>
      )}

      {!loading && !error && locationDetected && clinics.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {clinics.map((clinic) => (
            <Card
              key={clinic.id}
              className={`border-border bg-background shadow-sm transition-all hover:shadow-md ${
                clinic.isEmergency ? "ring-2 ring-destructive/50" : ""
              }`}
            >
              <CardContent className="p-4">
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${clinic.isEmergency ? "bg-destructive/10" : "bg-primary/10"}`}>
                      <Stethoscope className={`h-4 w-4 ${clinic.isEmergency ? "text-destructive" : "text-primary"}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="line-clamp-2 text-sm font-semibold text-card-foreground">
                        {clinic.name}
                      </h3>
                      {clinic.isEmergency && (
                        <Badge variant="destructive" className="mt-1 text-[10px]">
                          24/7 Emergency
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Badge
                    variant={clinic.isOpen ? "default" : "secondary"}
                    className="shrink-0 text-[10px]"
                  >
                    {clinic.openNow}
                  </Badge>
                </div>

                <div className="mb-3 space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span className="line-clamp-2">{clinic.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Navigation className="h-3.5 w-3.5 shrink-0" />
                    <span>{clinic.distance} away</span>
                  </div>
                  {clinic.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 shrink-0" />
                      <a
                        href={`tel:${clinic.phone}`}
                        className="text-primary hover:underline"
                      >
                        {clinic.phone}
                      </a>
                    </div>
                  )}
                  {clinic.rating && (
                    <div className="flex items-center gap-2">
                      <Star className="h-3.5 w-3.5 shrink-0 fill-yellow-400 text-yellow-400" />
                      <span>
                        {clinic.rating.toFixed(1)} ({clinic.totalRatings} reviews)
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => openInMaps(clinic)}
                  >
                    <ExternalLink className="mr-1 h-3 w-3" />
                    View
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => openDirections(clinic)}
                  >
                    <Navigation className="mr-1 h-3 w-3" />
                    Directions
                  </Button>
                </div>

                {clinic.phone && (
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-2 w-full text-xs"
                    asChild
                  >
                    <a href={`tel:${clinic.phone}`}>
                      <Phone className="mr-1.5 h-3 w-3" />
                      Call Now
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {locationDetected && (
        <p className="mt-6 text-center text-[10px] text-muted-foreground">
          Data provided by Google Maps. For emergencies, call your nearest emergency vet immediately.
        </p>
      )}
    </section>
  )
}
