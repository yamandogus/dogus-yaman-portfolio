"use client";

import Link from "next/link";
import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const socialLinks = [
    {
        href: "https://github.com/yamandogus",
        icon: Github,
        label: "GitHub",
    },
    {
        href: "https://www.linkedin.com/in/dogusyaman/",
        icon: Linkedin,
        label: "LinkedIn",
    },
    {
        href: "mailto:yamandogus251@gmail.com",
        icon: Mail,
        label: "Email",
    },
];

const navLinks = [
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#tech-stack", label: "Tech Stack" },
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer id="contact" className="mt-16">
            <div className="max-w-6xl mx-auto px-4">
                <Separator gradient className="mb-12" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {/* Brand */}
                    <div className="space-y-4 text-center md:text-left">
                        <Link href="/" className="inline-block">
                            <span className="text-muted-foreground font-semibold">
                                <span className="text-primary text-lg font-bold">&lt;</span>
                                FRONT
                                <span className="text-secondary text-lg font-bold">/</span>
                                END
                                <span className="text-primary text-lg font-bold">&gt;</span>
                            </span>
                        </Link>
                        <p className="text-muted-foreground text-sm max-w-xs mx-auto md:mx-0">
                            Doğuş Yaman - Junior Frontend Developer. Modern web teknolojileri
                            ile kullanıcı dostu uygulamalar geliştiriyorum.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="text-center">
                        <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-muted-foreground hover:text-primary transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="text-center md:text-right">
                        <h3 className="font-semibold text-foreground mb-4">Connect</h3>
                        <div className="flex items-center justify-center md:justify-end gap-4">
                            {socialLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    target={link.href.startsWith("mailto") ? undefined : "_blank"}
                                    className="p-2 rounded-full glass glass-hover text-muted-foreground hover:text-primary transition-all"
                                    aria-label={link.label}
                                >
                                    <link.icon className="h-5 w-5" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-border py-6 text-center">
                    <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
                        © {currentYear} Doğuş Yaman. Made with{" "}
                        <Heart className="h-4 w-4 text-red-500 fill-red-500" /> using Next.js
                        & Shadcn/UI
                    </p>
                </div>
            </div>
        </footer>
    );
}
