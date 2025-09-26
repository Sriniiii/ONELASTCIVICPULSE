import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Trophy } from 'lucide-react'

const leaderboardData = [
  { rank: 1, name: 'Ravi Kumar', points: 1250, avatar: 'https://i.pravatar.cc/150?u=ravi' },
  { rank: 2, name: 'Priya Sharma', points: 1100, avatar: 'https://i.pravatar.cc/150?u=priya' },
  { rank: 3, name: 'Amit Singh', points: 980, avatar: 'https://i.pravatar.cc/150?u=amit' },
  { rank: 4, name: 'Ananya Rao', points: 950, avatar: 'https://i.pravatar.cc/150?u=ananya' },
  { rank: 5, name: 'Suresh Gupta', points: 820, avatar: 'https://i.pravatar.cc/150?u=suresh' },
]

const LeaderboardPage: React.FC = () => {
  return (
    <div className="page-padding space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center space-x-3">
          <Trophy size={32} className="text-warning-500" />
          <h1 className="text-3xl font-bold font-heading text-text-primary">Community Leaderboard</h1>
        </div>
        <p className="text-text-secondary">See who's making the biggest impact in the community.</p>
      </motion.div>

      <Card className="p-0 overflow-hidden">
        <div className="divide-y divide-gray-100">
          {leaderboardData.map((user, index) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 flex items-center space-x-4 hover:bg-gray-50"
            >
              <span className="text-xl font-bold text-text-secondary w-8 text-center">{user.rank}</span>
              <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
              <div className="flex-1">
                <p className="font-bold text-text-primary">{user.name}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg text-primary-500">{user.points}</p>
                <p className="text-xs text-text-secondary">Points</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default LeaderboardPage
