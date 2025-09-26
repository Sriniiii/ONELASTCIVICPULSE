import React from 'react'
import {
  WhatsappShareButton,
  WhatsappIcon,
  TelegramShareButton,
  TelegramIcon,
  TwitterShareButton,
  TwitterIcon,
  FacebookShareButton,
  FacebookIcon,
} from 'react-share'
import { Button } from '@/components/ui/Button'
import { Copy } from 'lucide-react'
import toast from 'react-hot-toast'

interface ShareButtonsProps {
  url: string
  title: string
}

export const ShareButtons: React.FC<ShareButtonsProps> = ({ url, title }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(url)
    toast.success('Link copied to clipboard!')
  }

  return (
    <div className="flex items-center space-x-2">
      <WhatsappShareButton url={url} title={title}>
        <WhatsappIcon size={32} round />
      </WhatsappShareButton>
      <TelegramShareButton url={url} title={title}>
        <TelegramIcon size={32} round />
      </TelegramShareButton>
      <TwitterShareButton url={url} title={title}>
        <TwitterIcon size={32} round />
      </TwitterShareButton>
      <FacebookShareButton url={url} title={title}>
        <FacebookIcon size={32} round />
      </FacebookShareButton>
      <Button variant="ghost" size="sm" onClick={copyToClipboard} className="!p-2 h-8 w-8 rounded-full">
        <Copy size={16} />
      </Button>
    </div>
  )
}
