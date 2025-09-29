import React, { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from './ui/Input'
import { Textarea } from './ui/Textarea'
import { Button } from './ui/Button'
import { Loader2, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import { Badge } from './ui/Badge'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

// No queries/mutations per Convex context, so only UI logic

const schema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  message: z.string().min(10, "Message required"),
  _gotcha: z.string().max(0, "Bot detected!")
});
type ContactFields = z.infer<typeof schema>;

export const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid }
  } = useForm<ContactFields>({
    resolver: zodResolver(schema),
    mode: "onBlur"
  });

  const recaptchaRef = useRef<HTMLDivElement>(null);

  async function onSubmit(data: ContactFields) {
    setStatus("sending");
    setErrorMsg(null);
    setSuccessMsg(null);
    // Simulate sending email (replace with backend integration)
    setTimeout(() => {
      setStatus("success");
      setSuccessMsg(
        "Thank you for reaching out! I'll get back to you within 24 hours."
      );
      reset();
    }, 1200);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 max-w-xl mx-auto"
      autoComplete="off"
      aria-label="Contact form"
    >
      <div className="flex gap-4">
        <Input
          {...register("name")}
          placeholder="Your Name"
          aria-label="Name"
          autoComplete="off"
        />
        <Input
          {...register("email")}
          placeholder="Your Email"
          type="email"
          aria-label="Email"
          autoComplete="off"
        />
      </div>
      <Textarea
        {...register("message")}
        rows={5}
        placeholder="Your Message"
        aria-label="Message"
        autoComplete="off"
      />
      <input
        type="text"
        style={{ display: "none" }}
        tabIndex={-1}
        aria-hidden="true"
        {...register("_gotcha")}
      />
      <div ref={recaptchaRef} className="hidden" />
      <div className="flex items-center gap-4">
        <Button
          type="submit"
          variant="primary"
          className="px-8"
          disabled={status === "sending"}
        >
          {status === "sending" ? (
            <>
              <Loader2 className="animate-spin mr-2" size={18} /> Sending...
            </>
          ) : (
            <>
              <Mail className="mr-2" size={18} /> Send Message
            </>
          )}
        </Button>
        <Badge color="accent2">Email: chukkakumar222@gmail.com</Badge>
      </div>
      <div aria-live="polite" className="min-h-[24px] mt-2">
        {errors.name && (
          <motion.div className="text-highlight text-sm">{errors.name.message}</motion.div>
        )}
        {errors.email && (
          <motion.div className="text-highlight text-sm">{errors.email.message}</motion.div>
        )}
        {errors.message && (
          <motion.div className="text-highlight text-sm">{errors.message.message}</motion.div>
        )}
        {errorMsg && (
          <div className="text-highlight font-medium">{errorMsg}</div>
        )}
        {successMsg && (
          <motion.div
            className="text-accent2 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {successMsg}
            </ReactMarkdown>
          </motion.div>
        )}
      </div>
    </form>
  );
};