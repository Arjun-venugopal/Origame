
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
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, MapPin, Clock } from 'lucide-react';
import { useToast } from "@/hooks/use-toast"

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  company: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters.").max(250, "Message must be at most 250 characters."),
})

export default function ContactPage() {
    const { toast } = useToast()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            company: "",
            budget: "",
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

  return (
    <section className="py-24 md:py-32">
        <div className="container">
            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-12">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Let's build an awesome project together!</h1>
                    </div>
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <Phone className="w-6 h-6 text-primary mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Call us</h3>
                                <p className="text-muted-foreground">+1 (234) 999 888 7</p>
                                <p className="text-muted-foreground">+1 (987) 111 222 3</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <MapPin className="w-6 h-6 text-primary mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Find us</h3>
                                <p className="text-muted-foreground">4140 Parker Rd. New York, New York 31134</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Clock className="w-6 h-6 text-primary mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Visit us</h3>
                                <p className="text-muted-foreground">Monday - Friday</p>
                                <p className="text-muted-foreground">9AM - 5PM</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-secondary p-8 md:p-12 rounded-lg">
                    <h2 className="text-2xl font-bold mb-6">Get in touch.</h2>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-6">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Your name *</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter name" {...field} />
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
                                        <FormLabel>Your email *</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter email" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="company"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Your company</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Company name" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="budget"
                                    render={({ field }) => (
                                        <FormItem>
                                        <FormLabel>Budget Range</FormLabel>
                                        <FormControl>
                                            <Input placeholder="In USD" {...field} />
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
                                    <FormLabel>Message</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Type here..." {...field} rows={5} />
                                    </FormControl>
                                    <FormMessage />
                                     <p className="text-xs text-muted-foreground text-right">{field.value.length}/250</p>
                                    </FormItem>
                                )}
                            />
                            <div className="text-right">
                                <Button type="submit">Send</Button>
                            </div>
                        </form>
                    </Form>
                </div>
            </div>
        </div>
    </section>
  )
}
