import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getIssues, subscribeToAllIssues } from '@/services/issueService'
import { IssueWithDetails, IssueCategory } from '@/types'
import { IssueCard } from '@/components/issues/IssueCard'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Search, SlidersHorizontal, ArrowDownUp } from 'lucide-react'
import { SkeletonLoader } from '@/components/ui/SkeletonLoader'

const filterCategories: IssueCategory[] = ['Pothole', 'Garbage', 'Streetlight', 'Water Supply', 'Other']

const IssuesListPage: React.FC = () => {
  const [issues, setIssues] = useState<IssueWithDetails[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState<IssueCategory | 'All'>('All')

  useEffect(() => {
    const fetchIssues = async () => {
      const { data } = await getIssues()
      if (data) {
        setIssues(data)
      }
      setIsLoading(false)
    }
    fetchIssues()

    const channel = subscribeToAllIssues((payload) => {
      console.log('Real-time update:', payload)
      // Simple refetch on any change. For a production app, you'd handle specific events.
      fetchIssues()
    })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const filteredIssues = activeCategory === 'All'
    ? issues
    : issues.filter(issue => issue.category === activeCategory)

  return (
    <div className="page-padding space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-heading text-text-primary">Community Issues</h1>
        <p className="text-text-secondary">Browse, filter, and track issues reported by the community.</p>
      </motion.div>

      <div className="sticky top-[68px] bg-background/80 backdrop-blur-sm py-4 z-10">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <Input
              placeholder="Search by keyword, location..."
              className="pr-12"
              icon={<Search size={18} />}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 md:flex-none">
              <SlidersHorizontal size={16} className="mr-2" />
              Filters
            </Button>
            <Button variant="outline" className="flex-1 md:flex-none">
              <ArrowDownUp size={16} className="mr-2" />
              Sort
            </Button>
          </div>
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto scrollbar-hide">
          <Button
            variant={activeCategory === 'All' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setActiveCategory('All')}
          >
            All
          </Button>
          {filterCategories.map(category => (
            <Button
              key={category}
              variant={activeCategory === category ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => <SkeletonLoader key={i} height={192} />)
        ) : (
          <AnimatePresence>
            {filteredIssues.map(issue => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </AnimatePresence>
        )}
        {!isLoading && filteredIssues.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold">No issues found</h3>
            <p className="text-text-secondary">Try a different filter or be the first to report an issue!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default IssuesListPage
