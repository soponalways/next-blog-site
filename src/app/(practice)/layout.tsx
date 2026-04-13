"use client"

import { Accordion } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { NavigationMenu, NavigationMenuList } from '@/components/ui/navigation-menu'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { Menu } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

type MenuItem = {
    label: string
    href?: string
    children?: MenuItem[]
}

const menu: MenuItem[] = [
    { label: "Marketing", href: "/marketing" },
    { label: "Settings", href: "/marketing/setting" },
    {
        label: "Development",
        href: "/development",
    },
    {
        label: "Freelancing",
        href: "/freelancing",
    },
    {
        label: "Test Route",
        href: '/test'
    }
]


export function PracticeNavbar() {
    return (
        <div>
            <section className={cn("py-4")}>
                <div className="container">
                    {/* Desktop Menu */}
                    <nav className="hidden items-center justify-between lg:flex">
                        <div className="flex items-center gap-6">

                            <div className="flex items-center">
                                <NavigationMenu>
                                    <NavigationMenuList>
                                        {menu.map((item) => <div key={item.href} className='flex gap-2'>
                                            <Button asChild variant={"outline"}>
                                                <Link href={item.href as string}>{item.label}</Link>
                                            </Button>
                                        </div>)}
                                    </NavigationMenuList>
                                </NavigationMenu>
                            </div>
                        </div>
                    </nav>

                    {/* Mobile Menu */}
                    <div className="block lg:hidden">
                        <div className="flex items-center justify-between">

                            <Sheet>
                                <SheetTrigger asChild>
                                    <Button variant="outline" size="icon">
                                        <Menu className="size-4" />
                                    </Button>
                                </SheetTrigger>
                                <SheetContent className="overflow-y-auto">

                                    <div className="flex flex-col gap-6 p-4">
                                        <Accordion
                                            type="single"
                                            collapsible
                                            className="flex w-full flex-col gap-4"
                                        >
                                            {menu.map(() => "Hello")}
                                        </Accordion>
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}


export default function PracticeLayout({ children, freelancing, marketing }:
    {
        children: React.ReactNode,
        freelancing: React.ReactNode,
        marketing: React.ReactNode
    }) {
    return (
        <div>
            <PracticeNavbar />
            <div className='grid grid-cols-2 gap-4'>
                {
                    freelancing
                }
                {
                    marketing
                }
                {
                    children
                }
            </div>
        </div>
    )
}
