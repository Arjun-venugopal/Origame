
"use client"

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
import { motion } from "framer-motion"
import { itemVariants } from "../home-page"
  
  export default function FaqSection() {
    const faqs = [
        {
          question: "What services do you offer?",
          answer: "We offer a wide range of services including website development, social media promotion and management, and creative design. You can find more details on our services page."
        },
        {
          question: "How long does a project typically take?",
          answer: "The timeline for each project varies depending on its scope and complexity. We work closely with you to establish a clear timeline during the discovery phase."
        },
        {
          question: "What is your design process?",
          answer: "Our design process is collaborative and iterative. We start with discovery and strategy, move to concept and design, and finish with development and execution, ensuring your vision is realized."
        },
        {
          question: "How much does it cost to work with you?",
          answer: "Project costs depend on the specific services required. We provide a detailed proposal after our initial consultation to give you a clear understanding of the investment."
        }
      ];

    return (
        <section id="faq" className="py-20 md:py-32 bg-secondary">
            <div className="container">
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-1 text-center md:text-left">
                        <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold tracking-tight">Frequently Asked Questions</motion.h2>
                        <motion.p variants={itemVariants} className="mt-4 text-muted-foreground">Find answers to common questions about our services and process.</motion.p>
                    </div>
                    <motion.div variants={itemVariants} className="md:col-span-2">
                        <Accordion type="single" collapsible className="w-full space-y-4">
                            {faqs.map((faq, index) => (
                                <AccordionItem key={index} value={`item-${index + 1}`} className="bg-background border-border/50 rounded-xl px-4 sm:px-6 transition-all hover:border-primary/50">
                                    <AccordionTrigger className="text-left text-base sm:text-lg font-semibold hover:no-underline">{faq.question}</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground pt-2 pb-4 text-sm sm:text-base">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </motion.div>
                </div>
            </div>
        </section>
    )
  }
