"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Form, FormControl, FormField, FormItem, FormMessage } from "./ui/form";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { useRef, useState } from "react";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const ContactForm = () => {
    const [sucessForm, setSucessForm] = useState(false)
    const [errorForm, setErrorForm] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const botcheckRef = useRef<HTMLInputElement>(null)

    const formSchema = z.object({
        username: z.string().min(2).max(50),
        company: z.string().max(100).optional(),
        email: z.string().email(),
        projectType: z.string().min(1, "Selecciona un tipo de proyecto"),
        budget: z.string().max(100).optional(),
        message: z.string()
    })

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: "",
            company: "",
            email: "",
            projectType: "",
            budget: "",
            message: ""
        }
    })

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        setIsSubmitting(true)
        setErrorForm(null)
        try {
            if (botcheckRef.current?.checked) {
                setSucessForm(true)
                return
            }

            const response = await fetch(WEB3FORMS_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
                    subject: "Nuevo mensaje - JhonOrozco.com",
                    name: values.username,
                    company: values.company || "No especificada",
                    email: values.email,
                    project_type: values.projectType,
                    budget: values.budget || "No especificado",
                    message: values.message,
                })
            })
            const data = await response.json()

            if (!response.ok || !data.success) {
                setErrorForm(data.message || "Ocurrió un error al enviar el formulario. Por favor, intenta de nuevo.")
                return
            }

            setSucessForm(true)
        } catch (error) {
            setErrorForm("Error de conexión. Por favor, verifica tu internet.")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Form {...form}>
            {sucessForm ? (
                <h4>¡El formulario se ha enviado con éxito! ✌🏽</h4>
            ) : (
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <input
                        type="checkbox"
                        ref={botcheckRef}
                        name="botcheck"
                        tabIndex={-1}
                        autoComplete="off"
                        className="hidden"
                        aria-hidden="true"
                    />
                    <FormField
                        control={form.control}
                        name="username"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input
                                        placeholder="Nombre"
                                        {...field}
                                        className="dark:bg-slate-800"
                                    />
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
                                <FormControl>
                                    <Input
                                        placeholder="Empresa (opcional)"
                                        {...field}
                                        className="dark:bg-slate-800"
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
                                        placeholder="Correo"
                                        {...field}
                                        className="dark:bg-slate-800"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="projectType"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <select
                                        {...field}
                                        className="flex h-10 w-full rounded-md border border-input bg-background dark:bg-slate-800 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <option value="" disabled>Tipo de proyecto</option>
                                        <option value="Integración de sistemas">Integración de sistemas</option>
                                        <option value="Automatización">Automatización</option>
                                        <option value="Desarrollo de software">Desarrollo de software</option>
                                        <option value="E-commerce">E-commerce</option>
                                        <option value="Otro">Otro</option>
                                    </select>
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
                                <FormControl>
                                    <Input
                                        placeholder="Presupuesto aproximado (opcional)"
                                        {...field}
                                        className="dark:bg-slate-800"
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
                                        placeholder="Escribe un mensaje..."
                                        {...field}
                                        className="dark:bg-slate-800"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Enviando..." : "Enviar"}
                    </Button>
                    {errorForm && (
                        <p className="text-red-500 text-sm font-medium mt-2">{errorForm}</p>
                    )}
                </form>
            )}
        </Form>
    );
}

export default ContactForm;