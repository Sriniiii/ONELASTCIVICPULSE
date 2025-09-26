import React, { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { LatLngExpression } from 'leaflet'
import { motion } from 'framer-motion'
import { getIssues } from '@/services/issueService'
import { IssueWithDetails } from '@/types'
import { Button } from '@/components/ui/Button'
import { BottomSheet } from '@/components/ui/BottomSheet'
import { IssueCard } from '@/components/issues/IssueCard'
import { Layers, LocateFixed, Search } from 'lucide-react'
import { SkeletonLoader } from '@/components/ui/SkeletonLoader'

const MapPage: React.FC = () => {
  const [issues, setIssues] = useState<IssueWithDetails[]>([])
  const [selectedIssue, setSelectedIssue] = useState<IssueWithDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const initialPosition: LatLngExpression = [28.6139, 77.2090] // Delhi

  useEffect(() => {
    const fetchIssues = async () => {
      const { data } = await getIssues()
      if (data) {
        setIssues(data)
      }
      setIsLoading(false)
    }
    fetchIssues()
  }, [])

  const parseLocation = (location: unknown): LatLngExpression | null => {
    if (typeof location !== 'string') return null
    const parts = location.replace('POINT(', '').replace(')', '').split(' ')
    if (parts.length === 2) {
      const lng = parseFloat(parts[0])
      const lat = parseFloat(parts[1])
      if (!isNaN(lat) && !isNaN(lng)) {
        return [lat, lng]
      }
    }
    return null
  }

  if (isLoading) {
    return <SkeletonLoader className="h-[calc(100vh-68px)] lg:h-screen w-full" />
  }

  return (
    <div className="relative h-[calc(100vh-68px)] lg:h-screen">
      <MapContainer center={initialPosition} zoom={12} scrollWheelZoom={true} className="h-full w-full z-0">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {issues.map(issue => {
          const position = parseLocation(issue.location)
          if (!position) return null
          return (
            <Marker
              key={issue.id}
              position={position}
              eventHandlers={{
                click: () => setSelectedIssue(issue),
              }}
            >
              <Popup>{issue.title}</Popup>
            </Marker>
          )
        })}
      </MapContainer>

      <div className="absolute top-4 right-4 z-10 space-y-2">
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button variant="secondary" size="md" className="shadow-lg !p-3">
            <Search size={20} />
          </Button>
        </motion.div>
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button variant="secondary" size="md" className="shadow-lg !p-3">
            <Layers size={20} />
          </Button>
        </motion.div>
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button variant="secondary" size="md" className="shadow-lg !p-3">
            <LocateFixed size={20} />
          </Button>
        </motion.div>
      </div>

      <BottomSheet isOpen={!!selectedIssue} onClose={() => setSelectedIssue(null)}>
        {selectedIssue && (
          <div className="p-4">
            <IssueCard issue={selectedIssue} />
          </div>
        )}
      </BottomSheet>
    </div>
  )
}

export default MapPage
