"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { text } from "stream/consumers"

export function Navbar() {
  const MenuItem: { path: string; content: string }[] = [
    { path: "/assessment", content: "Assessment" },
    { path: "/assessment/result", content: "Result" },
  ]

  const MenuAuthItem: { path: string; content: string }[] = [
    { path: "/login", content: "Sign in" },
    { path: "/register", content: "Sign up" },
    { path: "/profile", content: "Profile" },
  ]

  return (
    <NavigationMenu className="max-w-full justify-between shadow-2xl p-5 bg-[#518D70] ">
      <NavigationMenuList className="items-center">
        <NavigationMenuItem>
          <NavigationMenuLink
            asChild
            className={`${navigationMenuTriggerStyle()} bg-transparent hover:bg-transparent focus:bg-transparent active:bg-transparent `}
          >
            <Link href="/" 
            className="flex items-center justify-center "
            >
             
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {MenuItem.map((item) => (
          <NavigationMenuItem key={item.path}>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle() }
               
            >
              <Link href={item.path}>{item.content}</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>

      <NavigationMenuList>
        {MenuAuthItem.map((item) => (
          <NavigationMenuItem key={item.path}>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link href={item.path}>{item.content}</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}

        <NavigationMenuItem>
          <NavigationMenuLink
            className={navigationMenuTriggerStyle()}
          >
            Logout
            
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}