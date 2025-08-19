
"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowRight, Check, Facebook, Instagram, Twitter } from 'lucide-react';
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    companyName: z.string().optional(),
    email: z.string().email("Invalid email address."),
    subject: z.string().min(5, "Subject must be at least 5 characters."),
    message: z.string().min(10, "Message must be at least 10 characters."),
})

export default function ContactClientPage() {
    const { toast } = useToast()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            companyName: "",
            email: "",
            subject: "",
            message: "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        // The form data is no longer logged to the console.
        // In a real application, you would send this data to a server.
        toast({
            title: "Message Sent!",
            description: "Thanks for reaching out. We'll get back to you soon.",
        })
        form.reset();
    }

    const features = [
        { text: "Personalized assistance" },
        { text: "Timely response" },
        { text: "Comprehensive support" },
    ]

    return (
        <section className="bg-background text-foreground py-20 md:py-32">
            <div className="container">
                <div className="grid md:grid-cols-2 gap-16 items-start">
                    <div className="space-y-10">
                        <h1 className="text-5xl md:text-6xl font-bold tracking-tighter">
                            Let's create your <br /> brand that shines!
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-md">
                            Whether you're interested in collaborating with us on your next project or simply want to reach out for a conversation.
                        </p>
                        <div className="space-y-4 text-lg">
                            <ul className="space-y-4">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                                            <Check className="w-4 h-4 text-primary" />
                                        </div>
                                        <span className="text-muted-foreground">{feature.text}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="flex items-center gap-4 pt-4">
                                <Link href="#">
                                    <Button variant="outline" size="icon" className="bg-secondary border-transparent hover:bg-primary/50 text-foreground rounded-lg">
                                        <Twitter className="w-5 h-5" />
                                    </Button>
                                </Link>
                                <Link href="#">
                                    <Button variant="outline" size="icon" className="bg-secondary border-transparent hover:bg-primary/50 text-foreground rounded-lg">
                                        <Facebook className="w-5 h-5" />
                                    </Button>
                                </Link>
                                <Link href="#">
                                    <Button variant="outline" size="icon" className="bg-secondary border-transparent hover:bg-primary/50 text-foreground rounded-lg">
                                        <Instagram className="w-5 h-5" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="border p-6 rounded-lg shadow-md">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Your name"
                                                        {...field}
                                                        className="bg-secondary border-transparent rounded-lg h-14 placeholder:text-muted-foreground"
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="companyName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Company name"
                                                        {...field}
                                                        className="bg-secondary border-transparent rounded-lg h-14 placeholder:text-muted-foreground"
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter your e-mail address"
                                                    {...field}
                                                    className="bg-secondary border-transparent rounded-lg h-14 placeholder:text-muted-foreground"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="subject"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormControl>
                                                <Input
                                                    placeholder="What is the subject of your query?"
                                                    {...field}
                                                    className="bg-secondary border-transparent rounded-lg h-14 placeholder:text-muted-foreground"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="message"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormControl>
                                                <Textarea
                                                    placeholder="Describe about your project"
                                                    {...field}
                                                    rows={6}
                                                    className="bg-secondary border-transparent rounded-lg placeholder:text-muted-foreground"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit" size="lg" className="rounded-full bg-foreground text-background hover:bg-foreground/80 px-8 h-14 font-bold group">
                                    Submit <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </form>
                        </Form>
                    </div>
                </div>
            </div>
        </section>
    )
}
