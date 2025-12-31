'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()
  
  useEffect(() => {
    // Use replace instead of push to avoid adding to history
    router.replace('/welcome')
  }, [router])
  
  return null
}
