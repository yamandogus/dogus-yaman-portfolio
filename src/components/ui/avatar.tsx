"use client"

import * as React from "react"
import Image from "next/image"

import { cn } from "@/lib/utils"

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    glow?: boolean
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
    ({ className, glow = false, ...props }, ref) => (
        <div
            ref={ref}
            className={cn(
                "relative flex shrink-0 overflow-hidden rounded-full",
                glow && "ring-2 ring-primary/50 ring-offset-2 ring-offset-background animate-glow",
                className
            )}
            {...props}
        />
    )
)
Avatar.displayName = "Avatar"

interface AvatarImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    asChild?: boolean
}

const AvatarImage = React.forwardRef<HTMLImageElement, AvatarImageProps>(
    ({ className, src, alt, ...props }, ref) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            ref={ref}
            src={src}
            alt={alt || "Avatar"}
            className={cn("aspect-square h-full w-full object-cover", className)}
            {...props}
        />
    )
)
AvatarImage.displayName = "AvatarImage"

interface AvatarFallbackProps extends React.HTMLAttributes<HTMLDivElement> { }

const AvatarFallback = React.forwardRef<HTMLDivElement, AvatarFallbackProps>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={cn(
                "flex h-full w-full items-center justify-center rounded-full bg-muted",
                className
            )}
            {...props}
        />
    )
)
AvatarFallback.displayName = "AvatarFallback"

// Next.js optimized Avatar Image
interface NextAvatarImageProps {
    src: string
    alt: string
    className?: string
    fill?: boolean
    width?: number
    height?: number
    priority?: boolean
}

const NextAvatarImage = ({ src, alt, className, fill = true, priority = false, ...props }: NextAvatarImageProps) => (
    <Image
        src={src}
        alt={alt}
        fill={fill}
        priority={priority}
        className={cn("object-cover", className)}
        {...props}
    />
)
NextAvatarImage.displayName = "NextAvatarImage"

export { Avatar, AvatarImage, AvatarFallback, NextAvatarImage }
