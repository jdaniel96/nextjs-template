import Link from 'next/link'

import { Button } from '@/components'

const HomePage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-3xl">Home Page</h1>

      <Button asChild className="animate-bounce">
        <Link href="/">Click me</Link>
      </Button>
    </div>
  )
}

export default HomePage
