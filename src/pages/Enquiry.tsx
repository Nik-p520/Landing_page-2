import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, GraduationCap, Phone, Mail, MapPin } from "lucide-react";

export default function Enquiry() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [course, setCourse] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: "Enquiry submitted",
      description: "Thank you! Our admissions team will contact you shortly.",
    });
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-primary/5 py-16 md:py-20">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary bg-primary/10 rounded-full px-4 py-1.5 mb-6">
              Admissions 2026-27
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4 leading-tight">
              Apply for Admission
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Fill out this short enquiry form and our admissions team will get in touch with you to guide you through the next steps.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
              <div className="lg:col-span-3">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 md:p-10">
                    {submitted ? (
                      <div className="flex flex-col items-center text-center py-12">
                        <div className="bg-primary/10 rounded-full p-4 mb-6">
                          <CheckCircle2 className="w-10 h-10 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3">Enquiry Received!</h3>
                        <p className="text-muted-foreground max-w-sm mb-8">
                          Thank you for your interest in Astha Para Medical College. Our admissions team will reach out to you shortly.
                        </p>
                        <Link href="/">
                          <Button size="lg">Back to Home</Button>
                        </Link>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div className="grid sm:grid-cols-2 gap-6">
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="fullName">Full Name</Label>
                            <Input id="fullName" placeholder="Your full name" required data-testid="input-full-name" />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input id="phone" type="tel" placeholder="+91 00000 00000" required data-testid="input-phone" />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-6">
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input id="email" type="email" placeholder="you@example.com" required data-testid="input-email" />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="course">Course Interested In</Label>
                            <Select value={course} onValueChange={setCourse} required>
                              <SelectTrigger id="course" data-testid="select-course">
                                <SelectValue placeholder="Select a course" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="anm">ANM (Auxiliary Nurse Midwife)</SelectItem>
                                <SelectItem value="bsc-nursing">B.Sc Nursing</SelectItem>
                                <SelectItem value="not-sure">Not sure yet</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <Label htmlFor="qualification">Highest Qualification</Label>
                          <Input id="qualification" placeholder="e.g. 10+2 (PCB)" data-testid="input-qualification" />
                        </div>

                        <div className="flex flex-col gap-2">
                          <Label htmlFor="message">Message (optional)</Label>
                          <Textarea id="message" placeholder="Tell us a bit about yourself or any questions you have" rows={4} data-testid="input-message" />
                        </div>

                        <Button type="submit" size="lg" className="h-12 text-base mt-2" data-testid="button-submit-enquiry">
                          Submit Enquiry
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-2 flex flex-col gap-6">
                <Card className="border-0 shadow-lg bg-primary text-primary-foreground">
                  <CardContent className="p-8">
                    <GraduationCap className="w-10 h-10 mb-4" />
                    <h3 className="text-xl font-bold mb-2">Why Apply?</h3>
                    <ul className="flex flex-col gap-3 mt-4 text-sm">
                      {[
                        "500+ students already enrolled",
                        "95% placement support",
                        "15+ years of excellence",
                        "Hands-on clinical training",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8">
                    <h3 className="text-lg font-bold mb-4">Contact Admissions</h3>
                    <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <Phone className="w-5 h-5 text-primary shrink-0" />
                        <span>+91 98765 43210<br />+91 12345 67890</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-primary shrink-0" />
                        <span>admissions@asthacollege.edu.in</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-primary shrink-0" />
                        <span className="leading-relaxed">Astha Campus, Medical College Road, Healthcare City, India 400001</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
