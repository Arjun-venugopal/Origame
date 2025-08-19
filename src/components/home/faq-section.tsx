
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
          question: "What makes Origame different from other agencies?",
          answer: "Our core philosophy is 'intentional design.' Like origami, we believe every fold—every decision in the design and development process—must have a purpose. We combine this meticulous approach with a deep empathy for your users to create experiences that are not only beautiful but also highly effective and aligned with your business goals."
        },
        {
          question: "What is your typical project timeline?",
          answer: "Project timelines vary based on scope and complexity, but a standard website project often takes 6-12 weeks from discovery to launch. We'll provide a detailed project plan with clear milestones after our initial consultation."
        },
        {
          question: "How do you handle project communication and collaboration?",
          answer: "We use a collaborative approach with regular check-ins, transparent communication channels (like Slack or Teams), and a dedicated project manager to ensure you're always informed and involved in the process."
        },
        {
          question: "Do you offer support after the project is launched?",
          answer: "Yes, we offer a range of ongoing support and maintenance packages to ensure your digital assets remain secure, updated, and optimized for performance. We're your long-term partner for digital success."
        }
      ];

    return (
        <section id="faq" className="py-20 md:py-32 bg-secondary">
            <div className="container">
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-1 text-center md:text-left">
                        <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold tracking-tight">Frequently Asked Questions</motion.h2>
                        <motion.p variants={itemVariants} className="mt-4 text-muted-foreground">Your questions, answered. Here’s what you need to know about partnering with us.</motion.p>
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
