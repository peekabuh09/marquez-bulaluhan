import { useState } from "react";
import { Link } from "wouter";
import { MapPin, Phone, Clock, Mail, Send, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1 py-16 md:py-24">
        <div className="container">
          <div className="mb-20 text-center space-y-6">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Get in Touch</span>
            <h1 className="font-serif text-5xl font-extrabold tracking-tight md:text-7xl">Visit Us in <span className="text-primary italic">Quezon</span></h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Have questions or want to make a reservation? Reach out to us or drop by our cozy location along the Marcos Highway.
            </p>
            <div className="mx-auto h-1 w-24 bg-secondary"></div>
          </div>

          <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 items-start">
            {/* Contact Info & Map */}
            <div className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4 p-8 bg-white rounded-3xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold">Location</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Km.94.3 Little Baguio, Magsaysay, Marcos Hwy, Infanta, Quezon
                  </p>
                </div>
                <div className="space-y-4 p-8 bg-white rounded-3xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Phone className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold">Phone</h3>
                  <p className="text-sm text-muted-foreground">
                    0998 849 5546
                  </p>
                </div>
                <div className="space-y-4 p-8 bg-white rounded-3xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Clock className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold">Hours</h3>
                  <p className="text-sm text-muted-foreground">
                    Daily: 6:00 AM - 9:00 PM
                  </p>
                </div>
                <div className="space-y-4 p-8 bg-white rounded-3xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold">Email</h3>
                  <p className="text-sm text-muted-foreground">
                    hello@marquezbulalohan.com
                  </p>
                </div>
              </div>

              {/* Mock Map Placeholder */}
              <div className="aspect-[16/9] w-full rounded-3xl bg-muted overflow-hidden relative shadow-lg group">
                <div className="absolute inset-0 bg-cover bg-center grayscale transition-all duration-700 group-hover:grayscale-0" style={{backgroundImage: "url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?q=80&w=2006&auto=format&fit=crop')"}}></div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-700"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-md px-8 py-4 rounded-full flex items-center space-x-3 shadow-2xl border border-white/50 group-hover:scale-110 transition-transform">
                    <MapPin className="h-6 w-6 text-primary" />
                    <span className="font-bold text-foreground">Find us on Google Maps</span>
                    <a 
                      href="https://www.google.com/maps/dir//Marquez+Bulalohan+HF7X%2B77+Infanta,+Quezon" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="absolute inset-0"
                    ></a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-border/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-64 w-64 bg-primary/5 rounded-full -mr-32 -mt-32"></div>
              
              {submitted ? (
                <div className="flex flex-col items-center justify-center space-y-8 py-20 text-center animate-in zoom-in duration-500">
                  <div className="h-24 w-24 rounded-full bg-primary/20 flex items-center justify-center text-primary border-4 border-primary animate-bounce">
                    <CheckCircle2 className="h-12 w-12" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="font-serif text-3xl font-bold text-foreground">Message Sent!</h2>
                    <p className="text-lg text-muted-foreground max-w-sm">
                      Thank you for reaching out. We've received your message and will get back to you soon.
                    </p>
                  </div>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full px-10">Send Another Message</Button>
                </div>
              ) : (
                <div className="space-y-10 relative z-10">
                  <div className="space-y-4">
                    <h2 className="font-serif text-3xl font-bold text-foreground">Send a Message</h2>
                    <p className="text-muted-foreground">We value your feedback and inquiries. Tell us what's on your mind.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-sm font-semibold text-foreground uppercase tracking-widest px-1">Full Name</label>
                        <Input placeholder="Juan Dela Cruz" className="h-14 rounded-2xl bg-muted/30 border-none focus:ring-2 focus:ring-primary/50 transition-all px-6" required />
                      </div>
                      <div className="space-y-3">
                        <label className="text-sm font-semibold text-foreground uppercase tracking-widest px-1">Email Address</label>
                        <Input type="email" placeholder="juan@example.com" className="h-14 rounded-2xl bg-muted/30 border-none focus:ring-2 focus:ring-primary/50 transition-all px-6" required />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-semibold text-foreground uppercase tracking-widest px-1">Subject</label>
                      <Input placeholder="Inquiry about catering" className="h-14 rounded-2xl bg-muted/30 border-none focus:ring-2 focus:ring-primary/50 transition-all px-6" required />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-semibold text-foreground uppercase tracking-widest px-1">Message</label>
                      <Textarea 
                        placeholder="Write your message here..." 
                        className="min-h-[180px] rounded-[2rem] bg-muted/30 border-none focus:ring-2 focus:ring-primary/50 transition-all p-8 text-lg" 
                        required 
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full h-16 rounded-full text-lg font-bold bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]">
                      Send Message <Send className="ml-3 h-5 w-5" />
                    </Button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
