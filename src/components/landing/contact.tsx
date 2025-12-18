"use client";

import { useEffect, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { submitContactForm } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Send Message
    </Button>
  );
}

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const initialState = { message: "", errors: null, isSpam: undefined, reason: null };
  const [state, formAction] = useFormState(submitContactForm, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.isSpam === true) {
        toast({
          variant: "destructive",
          title: "Spam Detected",
          description: state.reason || "Your message was flagged as spam and was not sent.",
        });
      } else if (state.isSpam === false && !state.errors) {
        toast({
          title: "Success!",
          description: state.message,
        });
        formRef.current?.reset();
      }
    }
  }, [state, toast]);

  return (
    <section id="contact" className="container py-20 md:py-24">
      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl md:text-4xl font-headline font-bold">Contact Us</CardTitle>
          <CardDescription>
            Have a question or want to work with us? Drop a message below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your Name" required aria-describedby="name-error" />
              <div id="name-error" aria-live="polite" className="text-sm font-medium text-destructive">
                {state.errors?.name?.[0]}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="your@email.com" required aria-describedby="email-error" />
              <div id="email-error" aria-live="polite" className="text-sm font-medium text-destructive">
                {state.errors?.email?.[0]}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" placeholder="Your message..." required minLength={10} aria-describedby="message-error" rows={5}/>
              <div id="message-error" aria-live="polite" className="text-sm font-medium text-destructive">
                {state.errors?.message?.[0]}
              </div>
            </div>
            <SubmitButton />
             {state.message && state.isSpam === undefined && state.errors === undefined && (
                <p className="text-sm font-medium text-destructive">{state.message}</p>
              )}
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
