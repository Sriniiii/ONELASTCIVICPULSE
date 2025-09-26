export type IssueStatus = 'Reported' | 'In Progress' | 'Resolved' | 'Rejected'
export type IssuePriority = 'Low' | 'Medium' | 'High'
export type IssueCategory = 'Pothole' | 'Garbage' | 'Streetlight' | 'Water Supply' | 'Other'

export interface Issue {
  id: string
  title: string
  category: IssueCategory
  description: string
  location: {
    address: string
    lat: number
    lng: number
  }
  status: IssueStatus
  priority: IssuePriority
  createdAt: string
  updatedAt: string
  reporter: {
    name: string
    avatar: string
  }
  upvotes: number
  commentsCount: number
  images: string[]
}

export const mockIssues: Issue[] = [
  {
    id: '1',
    title: 'Massive Pothole on MG Road',
    category: 'Pothole',
    description: 'A very large and dangerous pothole near the main intersection. It has already caused a few accidents. Needs immediate attention.',
    location: {
      address: 'MG Road, Sector 14, Gurugram',
      lat: 28.4595,
      lng: 77.0266,
    },
    status: 'In Progress',
    priority: 'High',
    createdAt: '2025-07-20T10:00:00Z',
    updatedAt: '2025-07-21T14:30:00Z',
    reporter: {
      name: 'Ravi Kumar',
      avatar: 'https://i.pravatar.cc/150?u=ravi',
    },
    upvotes: 128,
    commentsCount: 12,
    images: [
      'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/FF6F00/FFFFFF?text=Pothole+1',
      'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/FF6F00/FFFFFF?text=Pothole+2',
    ],
  },
  {
    id: '2',
    title: 'Garbage Overflow near Park Street',
    category: 'Garbage',
    description: 'The community dustbin is overflowing for the past 3 days. It is causing a foul smell and is a health hazard.',
    location: {
      address: 'Park Street, Sector 8, Noida',
      lat: 28.584,
      lng: 77.313,
    },
    status: 'Reported',
    priority: 'Medium',
    createdAt: '2025-07-21T09:15:00Z',
    updatedAt: '2025-07-21T09:15:00Z',
    reporter: {
      name: 'Priya Sharma',
      avatar: 'https://i.pravatar.cc/150?u=priya',
    },
    upvotes: 45,
    commentsCount: 5,
    images: [
      'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/1976D2/FFFFFF?text=Garbage+1',
    ],
  },
  {
    id: '3',
    title: 'Broken Streetlight on Church Road',
    category: 'Streetlight',
    description: 'Streetlight number P-123 is not working. It is very dark at night and feels unsafe.',
    location: {
      address: 'Church Road, Sector 12, Delhi',
      lat: 28.6304,
      lng: 77.2177,
    },
    status: 'Resolved',
    priority: 'Low',
    createdAt: '2025-07-19T22:00:00Z',
    updatedAt: '2025-07-20T18:00:00Z',
    reporter: {
      name: 'Amit Singh',
      avatar: 'https://i.pravatar.cc/150?u=amit',
    },
    upvotes: 22,
    commentsCount: 3,
    images: [
      'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/2E7D32/FFFFFF?text=Light+1',
      'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/2E7D32/FFFFFF?text=Resolved',
    ],
  },
  {
    id: '4',
    title: 'Irregular Water Supply',
    category: 'Water Supply',
    description: 'Water supply in our area is very irregular and the pressure is very low. This has been happening for over a week.',
    location: {
      address: '12th Main, Indiranagar, Bengaluru',
      lat: 12.9716,
      lng: 77.5946,
    },
    status: 'Reported',
    priority: 'High',
    createdAt: '2025-07-22T08:00:00Z',
    updatedAt: '2025-07-22T08:00:00Z',
    reporter: {
      name: 'Ananya Rao',
      avatar: 'https://i.pravatar.cc/150?u=ananya',
    },
    upvotes: 98,
    commentsCount: 21,
    images: [
      'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/FFC107/FFFFFF?text=Water+Tap',
    ],
  },
]
