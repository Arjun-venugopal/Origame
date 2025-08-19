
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
import { ArrowUpRight, Check, Facebook, Instagram, Twitter } from 'lucide-react';
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
})

export default function ContactClientPage() {
    const { toast } = useToast()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values)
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
    <section className="bg-black text-white py-32 md:py-44">
        <div className="container relative">
            <h1 className="absolute inset-x-0 top-1 -translate-y-1/2 text-center text-[20vw] lg:text-[13vw] font-extrabold text-white/5 pointer-events-none uppercase">
                Contact Us
            </h1>

            <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
                <div className="space-y-10">
                    <h2 className="text-5xl md:text-6xl font-bold flex items-center bg-gradient-to-r from-white to-gray-400 text-transparent bg-clip-text">
                      Reach out <ArrowUpRight className="w-12 h-12 ml-4 text-white" />
                    </h2>
                    <p className="text-gray-400 max-w-md text-lg">
                      Have a question or need assistance? Reach out to our dedicated support team. We're here to help with any inquiries you may have.
                    </p>
                    <ul className="space-y-4">
                        {features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                                    <Check className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-gray-300">{feature.text}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="flex items-center gap-4 pt-4">
                        <Link href="#">
                            <Button variant="outline" size="icon" className="bg-white/10 border-white/20 hover:bg-white/20 text-white rounded-lg">
                                <Twitter className="w-5 h-5" />
                            </Button>
                        </Link>
                        <Link href="#">
                            <Button variant="outline" size="icon" className="bg-white/10 border-white/20 hover:bg-white/20 text-white rounded-lg">
                                <Facebook className="w-5 h-5" />
                            </Button>
                        </Link>
                         <Link href="#">
                            <Button variant="outline" size="icon" className="bg-white/10 border-white/20 hover:bg-white/20 text-white rounded-lg">
                                <Instagram className="w-5 h-5" />
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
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
                                                    placeholder="Name" 
                                                    {...field} 
                                                    className="bg-black/20 border-white/20 rounded-lg h-12 placeholder:text-gray-400 focus:ring-primary focus:border-primary"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormControl>
                                                <Input 
                                                    placeholder="Email" 
                                                    {...field} 
                                                    className="bg-black/20 border-white/20 rounded-lg h-12 placeholder:text-gray-400 focus:ring-primary focus:border-primary"
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormControl>
                                            <Textarea 
                                                placeholder="Message" 
                                                {...field} 
                                                rows={6}
                                                className="bg-black/20 border-white/20 rounded-lg placeholder:text-gray-400 focus:ring-primary focus:border-primary"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" size="lg" className="w-full bg-white text-black font-bold h-14 text-lg rounded-full hover:bg-gray-200 transition-all duration-300">
                                Submit
                            </Button>
                        </form>
                    </Form>
                </div>
            </div>
        </div>
    </section>
  )
}
