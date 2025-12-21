"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface GitHubStats {
    public_repos: number;
    followers: number;
    following: number;
    avatar_url: string;
    login: string;
    html_url: string;
}

const StatItem = ({ value, label }: { value: number; label: string }) => (
    <div className="text-center">
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-xs uppercase tracking-wider text-muted-foreground">
            {label}
        </p>
    </div>
);

export default function GitHubProfile() {
    const [stats, setStats] = useState<GitHubStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        fetch("https://api.github.com/users/yamandogus")
            .then((res) => {
                if (!res.ok) throw new Error("Failed to fetch");
                return res.json();
            })
            .then((data) => {
                setStats(data);
                setLoading(false);
            })
            .catch(() => {
                setError(true);
                setLoading(false);
            });
    }, []);

    if (error) return null;

    return (
        <section className="w-full py-12">
            <div className="max-w-4xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <Card variant="glass" className="overflow-visible">
                        <CardContent className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 sm:p-8">
                            {loading ? (
                                <div className="w-full flex justify-center py-4">
                                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                                </div>
                            ) : (
                                <>
                                    {/* Profile */}
                                    <div className="flex items-center gap-4">
                                        <div className="relative">
                                            <Avatar className="w-20 h-20 border-2 border-border">
                                                <AvatarImage src={stats?.avatar_url} alt="Profile" />
                                                <AvatarFallback>DY</AvatarFallback>
                                            </Avatar>
                                            <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 rounded-full border-2 border-background" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-foreground">
                                                @{stats?.login}
                                            </h3>
                                            <p className="text-muted-foreground text-sm">
                                                Full Stack Developer
                                            </p>
                                        </div>
                                    </div>

                                    {/* Stats */}
                                    <div className="flex gap-8">
                                        <StatItem value={stats?.public_repos || 0} label="Repositories" />
                                        <StatItem value={stats?.followers || 0} label="Followers" />
                                        <StatItem value={stats?.following || 0} label="Following" />
                                    </div>

                                    {/* Button */}
                                    <Button variant="default" asChild className="gap-2">
                                        <Link
                                            href={stats?.html_url || "https://github.com/yamandogus"}
                                            target="_blank"
                                            className="flex flex-row items-center gap-2"
                                        >
                                            View Profile
                                            <ExternalLink className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    );
}
