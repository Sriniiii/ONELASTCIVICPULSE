import React, { useState, useEffect } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Download, RefreshCw } from 'lucide-react'

export const PWAPrompt: React.FC = () => {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      // eslint-disable-next-line no-console
      console.log('Service Worker registered:', r)
    },
    onRegisterError(error) {
      // eslint-disable-next-line no-console
      console.log('Service Worker registration error:', error)
    },
  })

  const [installPrompt, setInstallPrompt] = useState<any>(null)

  useEffect(() => {
    const beforeInstallPromptHandler = (e: Event) => {
      e.preventDefault()
      setInstallPrompt(e)
    }
    window.addEventListener('beforeinstallprompt', beforeInstallPromptHandler)
    return () => window.removeEventListener('beforeinstallprompt', beforeInstallPromptHandler)
  }, [])

  const handleInstall = () => {
    if (installPrompt) {
      installPrompt.prompt()
      installPrompt.userChoice.then((choiceResult: { outcome: string }) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the install prompt')
        } else {
          console.log('User dismissed the install prompt')
        }
        setInstallPrompt(null)
      })
    }
  }

  const close = () => {
    setOfflineReady(false)
    setNeedRefresh(false)
  }

  if (offlineReady || needRefresh || installPrompt) {
    return (
      <div className="fixed bottom-4 right-4 z-[100]">
        <Card className="p-4 shadow-2xl">
          <div className="flex items-center space-x-4">
            { (offlineReady || needRefresh) && (
              <div className="text-left">
                { needRefresh
                  ? <span>New content available, click on reload button to update.</span>
                  : <span>App ready to work offline.</span>
                }
              </div>
            )}
            { needRefresh && (
              <Button onClick={() => updateServiceWorker(true)}>
                <RefreshCw size={16} className="mr-2"/>
                Reload
              </Button>
            )}
            { installPrompt && (
              <Button onClick={handleInstall}>
                <Download size={16} className="mr-2"/>
                Install App
              </Button>
            )}
            <Button variant="ghost" onClick={close}>Close</Button>
          </div>
        </Card>
      </div>
    )
  }

  return null
}
