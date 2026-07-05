import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, GraduationCap, Users, Stethoscope, Building2, BookOpen, Clock, Check, Star, HeartPulse } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        {/* HERO SECTION */}
<section className="relative overflow-hidden bg-primary/5 pt-4 pb-16 md:pt-6 md:pb-24 lg:pt-8 lg:pb-32">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6 relative z-10">
              <div>
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary border-0 rounded-full px-4 py-1.5 mb-6 text-xs font-semibold tracking-wide">
                  ADMISSIONS OPEN 2026-27
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-4 leading-[1.1]">
                  Your Journey to Becoming a <span className="text-primary">Healthcare Professional</span> Starts Here
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-[600px]">
                  Astha Para Medical College provides quality education, practical training, and excellent opportunities for a successful career in healthcare.
                </p>
              </div>

              <ul className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-sm font-medium text-foreground/80 mt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" /> Quality Education
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" /> Practical Training
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" /> Experienced Faculty
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <Link href="/apply">
                  <Button size="lg" className="h-12 px-8 text-base w-full sm:w-auto">Apply for Admission</Button>
                </Link>
                <a href="#courses">
                  <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-white w-full sm:w-auto">Explore Courses</Button>
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative">
                <img 
                  src="/images/hero-students.jpeg" 
                  alt="Nursing students" 
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              
              {/* Floating Card */}
              <Card className="absolute -bottom-6 -left-6 md:-left-12 p-4 md:p-6 shadow-xl border-0 w-64 md:w-72 bg-white/95 backdrop-blur animate-in slide-in-from-bottom-8 duration-700">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full shrink-0">
                    <HeartPulse className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm md:text-base text-foreground leading-tight mb-1">Building Careers. Creating Caregivers.</h4>
                    <p className="text-xs text-muted-foreground">Changing Lives.</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* STATS BAR */}
        <section className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-primary-foreground/20 text-center">
              <div className="px-4">
                <div className="text-3xl md:text-4xl font-bold mb-2">500+</div>
                <div className="text-sm md:text-base text-primary-foreground/80">Students Enrolled</div>
              </div>
              <div className="px-4">
                <div className="text-3xl md:text-4xl font-bold mb-2">25+</div>
                <div className="text-sm md:text-base text-primary-foreground/80">Experienced Faculty</div>
              </div>
              <div className="px-4">
                <div className="text-3xl md:text-4xl font-bold mb-2">95%</div>
                <div className="text-sm md:text-base text-primary-foreground/80">Placement Support</div>
              </div>
              <div className="px-4">
                <div className="text-3xl md:text-4xl font-bold mb-2">15+</div>
                <div className="text-sm md:text-base text-primary-foreground/80">Years of Excellence</div>
              </div>
            </div>
          </div>
        </section>

        {/* COURSES OFFERED */}
        <section id="courses" className="py-20 md:py-32 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Courses Offered</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-foreground">Choose Your Path in Healthcare</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Course 1 */}
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="h-48 bg-primary/10 relative flex items-center justify-center">
                    <img 
                  src="/images/anm.jpeg" 
                  alt="Nursing students" 
                  className="object-cover w-full h-full"
                />
                  </div>
                  <div className="p-8">
                    <h4 className="text-xl font-bold mb-2">Auxiliary Nurse Midwife</h4>
                    <div className="flex flex-col gap-4 mb-8 mt-6 text-sm">
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <Clock className="w-5 h-5 text-primary" />
                        <span className="font-medium text-foreground">Duration:</span> 2 Years
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <GraduationCap className="w-5 h-5 text-primary" />
                        <span className="font-medium text-foreground">Eligibility:</span> 10+2 (Any Stream)
                      </div>
                    </div>
                    
                    <ul className="space-y-3 mb-8">
                      {["Practical Training", "Community Healthcare", "Bright Career Opportunities"].map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    
                    <Button variant="outline" className="w-full">Learn More</Button>
                  </div>
                </CardContent>
              </Card>

              {/* Course 2 */}
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="h-48 bg-secondary/10 relative flex items-center justify-center">
                    <img 
                  src="/images/nursing.jpeg" 
                  alt="Nursing students" 
                  className="object-cover w-full h-full"
                />
                  </div>
                  <div className="p-8">
                    <h4 className="text-xl font-bold mb-2">Bachelor of Science in Nursing</h4>
                    <div className="flex flex-col gap-4 mb-8 mt-6 text-sm">
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <Clock className="w-5 h-5 text-secondary" />
                        <span className="font-medium text-foreground">Duration:</span> 4 Years
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <GraduationCap className="w-5 h-5 text-secondary" />
                        <span className="font-medium text-foreground">Eligibility:</span> 10+2 (PCB)
                      </div>
                    </div>
                    
                    <ul className="space-y-3 mb-8">
                      {["Hospital Based Training", "Research Oriented Learning", "Excellent Career Opportunities"].map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Check className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    
                    <Button variant="outline" className="w-full">Learn More</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section id="about" className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Why Choose Astha Para Medical College?</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-foreground">Excellence in Every Step</h3>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                { icon: Users, title: "Experienced Faculty", desc: "Learn from highly qualified and dedicated faculty" },
                { icon: Stethoscope, title: "Practical Learning", desc: "Hands-on training in labs and hospitals for real-world experience" },
                { icon: Building2, title: "Modern Infrastructure", desc: "Well-equipped labs, smart classrooms and comfortable campus" },
                { icon: HeartPulse, title: "Clinical Training", desc: "Exposure to hospitals and healthcare facilities" },
                { icon: GraduationCap, title: "Career Guidance", desc: "Placement support and guidance for a bright future" },
                { icon: CheckCircle2, title: "Holistic Development", desc: "Focus on overall growth, values and personality development" },
              ].map((feature, i) => (
                <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/20 hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 text-primary">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LEARNING EXPERIENCE */}
        <section id="campus" className="py-20 md:py-32 bg-slate-950 text-white overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">LEARNING EXPERIENCE</h2>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white leading-tight">Learn. Practice. Serve.</h3>
                <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                  We believe healthcare education is best delivered through a balance of classroom learning, laboratory sessions, practical demonstrations and real-world clinical exposure.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { img: "/images/lab.jpeg", label: "Advanced Labs" },
                    { img: "/images/clinic.jpg", label: "Clinical Practice" },
                    { img: "/images/library.jpeg", label: "Library & Study" },
                    { img: "/images/classroom.jpeg", label: "Smart Classrooms" },
                  ].map((facility, i) => (
                    <div key={i} className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-900 border border-slate-800">
                      <img src={facility.img} alt={facility.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                        <span className="font-semibold text-sm text-white">{facility.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative h-full min-h-[500px] hidden lg:block rounded-2xl overflow-hidden">
                <img src="/images/girls.jpeg" alt="Clinical Training" className="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* ADMISSION PROCESS */}
        <section id="admissions" className="py-20 md:py-32 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Admission Process</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-foreground">Simple Steps to Join Astha Para Medical College</h3>
            </div>

            <div className="max-w-5xl mx-auto relative">
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                {[
                  { step: "1", title: "Apply Online", desc: "Submit your application form" },
                  { step: "2", title: "Document Verification", desc: "We verify your documents" },
                  { step: "3", title: "Admission Confirmation", desc: "Get your admission confirmation" },
                  { step: "4", title: "Begin Your Journey", desc: "Start your journey towards success" }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center text-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl flex items-center justify-center mb-6 shadow-lg">
                      {item.step}
                    </div>
                    <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Students Say</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                { name: "Neha Sharma", role: "B.Sc Nursing Student", quote: "The supportive environment and excellent faculty here have truly shaped my confidence and skills.", img: "/images/avatar-1.jpg" },
                { name: "Pooja Verma", role: "ANM Student", quote: "The practical training provided by the college gave me the real-world exposure I needed to excel.", img: "/images/avatar4.jpg" },
                { name: "Riya Singh", role: "B.Sc Nursing Student", quote: "I am grateful for the modern labs and constant guidance from my teachers that made learning so effective.", img: "/images/avatar-3.webp" },
              ].map((testimonial, i) => (
                <Card key={i} className="border-0 shadow-lg bg-slate-50/50">
                  <CardContent className="p-8">
                    <div className="flex gap-1 mb-6 text-amber-400">
                      {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                    </div>
                    <p className="text-foreground/80 italic mb-8 leading-relaxed text-sm md:text-base">"{testimonial.quote}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200">
                        <img src={testimonial.img} alt={testimonial.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm">{testimonial.name}</h5>
                        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="bg-primary py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">Begin Your Journey in Healthcare Today!</h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-10">
              Take the first step towards a rewarding career in nursing with Astha Para Medical College
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/apply">
                <Button size="lg" className="bg-white text-primary hover:bg-slate-100 h-14 px-8 text-base w-full sm:w-auto">
                  Apply Now
                </Button>
              </Link>
              <Link href="/apply">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 h-14 px-8 text-base w-full sm:w-auto">
                  Contact Admissions
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
