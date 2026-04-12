import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
    title: 'Not Found',
    description: 'The page you are looking for does not exist.',
}

export default function GlobalNotFound() {
    return (
        <html lang="en">
            <body>
                <div>
                    <h1>Not Found</h1>
                    <p>The page you are looking for does not exist.</p>
                </div>
                <Button variant={"outline"} asChild>
                    <Link href={'/'}>Go back to Home</Link>
                </Button>
            </body>
        </html>
    )
}