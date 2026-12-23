import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { isAxiosError } from "axios";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Mail, MapPin, Clock, Send, Loader2 } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { toast, Zoom, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import api from "../api/api";
import { useTheme } from "@/components/theme-provider";

const contactSchema = z.object({
  firstName: z.string().trim().min(2, "Informe seu primeiro nome (mínimo 2 caracteres)"),
  lastName: z.string().trim().min(2, "Informe seu sobrenome (mínimo 2 caracteres)"),
  email: z.string().trim().email("Informe um endereço de e-mail válido"),
  message: z.string().trim().min(10, "A mensagem deve ter pelo menos 10 caracteres"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [isPending, setIsPending] = useState(false);
  const { theme } = useTheme();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsPending(true);

    const sendMessage = {
      name: `${data.firstName.trim()} ${data.lastName.trim()}`,
      email: data.email.trim(),
      message: data.message.trim(),
    };

    const promise = api.post("/send", sendMessage);

    toast.promise(promise, {
      pending: {
        render: "Enviando mensagem...",
        position: "top-center",
        transition: Zoom,
      },
      success: {
        render: "Mensagem enviada com sucesso!",
        position: "top-center",
        autoClose: 3500,
        transition: Zoom,
      },
      error: {
        render: ({ data: err }) => {
          const message = isAxiosError<{ message?: string }>(err)
            ? err.response?.data?.message || err.message
            : err instanceof Error
            ? err.message
            : "Tente novamente mais tarde";
          return `Erro ao enviar: ${message}`;
        },
        position: "top-center",
        transition: Zoom,
      },
    });

    try {
      await promise;
      form.reset();
    } catch (error) {
      console.error(error);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-card">
      <ToastContainer theme={theme} />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-4">
            Entre em contato
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Tem um projeto em mente ou quer colaborar? Adoraria ouvir de você.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3"
          >
            <Card className="p-6 md:p-8 bg-card/40 backdrop-blur-xl border-border/50 shadow-lg shadow-primary/5">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Primeiro nome</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Seu primeiro nome"
                              autoComplete="given-name"
                              {...field}
                              disabled={isPending}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sobrenome</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Seu sobrenome"
                              autoComplete="family-name"
                              {...field}
                              disabled={isPending}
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
                        <FormLabel>E-mail</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="voce@exemplo.com"
                            autoComplete="email"
                            {...field}
                            disabled={isPending}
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
                        <FormLabel>Mensagem</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Conte um pouco sobre seu projeto ou oportunidade..."
                            className="resize-none min-h-32"
                            {...field}
                            disabled={isPending}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isPending}
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Enviar
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 space-y-6"
          >
            <Card className="p-6 bg-card/40 backdrop-blur-xl border-border/50 shadow-lg shadow-primary/5 hover:border-primary/30 transition-all duration-300">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 ring-1 ring-primary/20">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">E-mail</h3>
                  <a
                    href="mailto:emerson.sineziio@gmail.com"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors break-all"
                  >
                    emerson.sineziio@gmail.com
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card/40 backdrop-blur-xl border-border/50 shadow-lg shadow-primary/5 hover:border-primary/30 transition-all duration-300">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 ring-1 ring-primary/20">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Localização</h3>
                  <p className="text-sm text-muted-foreground">
                    Fortaleza - CE
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card/40 backdrop-blur-xl border-border/50 shadow-lg shadow-primary/5 hover:border-primary/30 transition-all duration-300">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 ring-1 ring-primary/20">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Tempo de Resposta</h3>
                  <p className="text-sm text-muted-foreground">
                    Geralmente em 24-48 horas
                  </p>
                </div>
              </div>
            </Card>

            <div className="flex justify-center gap-4 pt-2">
              <a
                href="https://github.com/EmersonSinezio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted-foreground hover:text-primary hover:-translate-y-0.5 hover:shadow-[0_0_20px_hsl(var(--primary)/0.35)] transition-all duration-300 p-2.5 rounded-full"
              >
                <FaGithub className="w-7 h-7" />
              </a>
              <a
                href="https://www.linkedin.com/in/emerson-sineziio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted-foreground hover:text-primary hover:-translate-y-0.5 hover:shadow-[0_0_20px_hsl(var(--primary)/0.35)] transition-all duration-300 p-2.5 rounded-full"
              >
                <FaLinkedinIn className="w-7 h-7" />
              </a>
              <a
                href="mailto:emerson.sineziio@gmail.com"
                aria-label="Enviar e-mail"
                className="text-muted-foreground hover:text-primary hover:-translate-y-0.5 hover:shadow-[0_0_20px_hsl(var(--primary)/0.35)] transition-all duration-300 p-2.5 rounded-full"
              >
                <IoIosMail className="w-7 h-7" />
              </a>
              <a
                href="https://wa.me/5585992846060"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-muted-foreground hover:text-primary hover:-translate-y-0.5 hover:shadow-[0_0_20px_hsl(var(--primary)/0.35)] transition-all duration-300 p-2.5 rounded-full"
              >
                <FaWhatsapp className="w-7 h-7" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
