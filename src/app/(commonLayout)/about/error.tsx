"use client"
import { Button } from '@/components/ui/button'
import React from 'react'

export default function AboutError({ error, reset }: { error: Error & { digest?: string }, reset: () => void }) {
    return (
        <div>
            <h1>Something went wrong!</h1>
            <p>{error.message}</p>
            <Button variant={'outline'} onClick={reset}>Try again</Button>
        </div>
    )
}
