import { Link } from "wouter";
import { Utensils, Star, MapPin, Phone, ArrowRight, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const Home = () => {
  const popularDishes = [
    {
      name: "Special Bulalo",
      description: "Our signature beef marrow soup, slow-cooked for hours with fresh vegetables and corn.",
      price: "₱350.00",
      image: "https://media.easy-peasy.ai/1992db37-5d62-4175-8971-b7cae5e85f1a/1ec5cb93-a289-4d90-8aae-ec842cdcf5ee.png",
      tag: "Signature"
    },
    {
      name: "Pork Sisig",
      description: "Crispy chopped pork parts seasoned with calamansi, onions, and chili, served sizzling.",
      price: "₱280.00",
      image: "https://media.easy-peasy.ai/1992db37-5d62-4175-8971-b7cae5e85f1a/510b11bb-ad99-4f75-bf90-ad07408e8efd.png",
      tag: "Popular"
    },
    {
      name: "Lechon Kawali",
      description: "Tender and crispy deep-fried pork belly, served with traditional liver sauce.",
      price: "₱320.00",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1760&auto=format&fit=crop",
      tag: "Best Seller"
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[85vh] w-full overflow-hidden bg-black text-white">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://media.easy-peasy.ai/1992db37-5d62-4175-8971-b7cae5e85f1a/1ec5cb93-a289-4d90-8aae-ec842cdcf5ee.png" 
              alt="Steaming Bulalo"
              className="h-full w-full object-cover object-center opacity-70 animate-in fade-in duration-1000"
            />
          </div>
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          
          <div className="container relative z-20 flex h-full flex-col items-center justify-center space-y-8 text-center md:items-start md:text-left">
            <div className="max-w-3xl space-y-6">
              <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-foreground border border-primary/30 backdrop-blur-sm animate-in slide-in-from-bottom duration-700">
                Taste the Best Bulalo in Infanta
              </span>
              <h1 className="font-serif text-5xl font-extrabold tracking-tight sm:text-7xl md:text-8xl animate-in slide-in-from-bottom duration-700 delay-100">
                Marquez <br /> <span className="text-secondary">Bulalohan</span>
              </h1>
              <p className="max-w-xl text-lg text-white/90 leading-relaxed md:text-xl animate-in slide-in-from-bottom duration-700 delay-200">
                Authentic Filipino home cooking served warm. Experience the richness of our slow-cooked bone marrow soup amidst the fresh air of Quezon.
              </p>
              
              <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0 animate-in slide-in-from-bottom duration-700 delay-300">
                <Button size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-transform hover:scale-105 active:scale-95" asChild>
                  <Link href="/menu">View Full Menu <Utensils className="ml-2 h-5 w-5" /></Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full border-white text-white hover:bg-white hover:text-black transition-transform hover:scale-105 active:scale-95" asChild>
                  <Link href="/contact">Visit Us Today <MapPin className="ml-2 h-5 w-5" /></Link>
                </Button>
              </div>
            </div>
            
            <div className="absolute bottom-10 left-0 right-0 hidden justify-center md:flex animate-bounce">
              <div className="h-10 w-6 rounded-full border-2 border-white/30 p-1 flex justify-center items-start">
                <div className="h-2 w-1 rounded-full bg-white/50 mt-1"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Features / Stats Section */}
        <section className="bg-white py-12 border-b border-border/50">
          <div className="container">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
              <div className="flex items-center space-x-4">
                <div className="rounded-2xl bg-primary/10 p-4 text-primary">
                  <Star className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold">4.6 / 5.0</h3>
                  <p className="text-sm text-muted-foreground">216+ Google Reviews</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="rounded-2xl bg-primary/10 p-4 text-primary">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold">Quality Ingredients</h3>
                  <p className="text-sm text-muted-foreground">Fresh from local markets</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="rounded-2xl bg-primary/10 p-4 text-primary">
                  <Utensils className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold">Dine-in & Takeout</h3>
                  <p className="text-sm text-muted-foreground">Flexible dining options</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="rounded-2xl bg-primary/10 p-4 text-primary">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold">Call to Order</h3>
                  <p className="text-sm text-muted-foreground">0998 849 5546</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Dishes Section */}
        <section className="py-24 bg-muted/30">
          <div className="container">
            <div className="mb-16 text-center">
              <span className="text-sm font-semibold uppercase tracking-widest text-primary mb-2 inline-block">Our Specialties</span>
              <h2 className="font-serif text-4xl font-bold md:text-5xl text-foreground">Savor the Flavors</h2>
              <div className="mx-auto mt-4 h-1 w-24 bg-secondary"></div>
            </div>
            
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              {popularDishes.map((dish, index) => (
                <div key={index} className="group relative overflow-hidden rounded-3xl bg-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img 
                      src={dish.image} 
                      alt={dish.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <span className="rounded-full bg-secondary/90 px-3 py-1 text-xs font-bold text-secondary-foreground shadow-lg backdrop-blur-sm">
                        {dish.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-serif text-2xl font-bold text-foreground">{dish.name}</h3>
                      <span className="font-sans text-xl font-bold text-primary">{dish.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {dish.description}
                    </p>
                    <Button variant="link" className="p-0 text-primary font-bold group" asChild>
                      <Link href="/menu">
                        Explore Full Menu <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <Button size="lg" className="rounded-full bg-foreground text-background hover:bg-primary transition-colors" asChild>
                <Link href="/menu">See More Dishes</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-24">
          <div className="container grid grid-cols-1 gap-16 md:grid-cols-2 items-center">
            <div className="relative">
              <div className="aspect-square w-full rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=100059728196159" 
                  alt="Restaurant Vibe"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 h-48 w-48 rounded-3xl border-8 border-white bg-primary p-6 text-white shadow-xl hidden md:block">
                <p className="font-serif text-3xl font-bold">Authentic</p>
                <p className="text-sm opacity-80 mt-2 italic">Marquez Bulalohan brings the soul of Filipino cuisine to Infanta, Quezon.</p>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-sm font-semibold uppercase tracking-widest text-primary">About Marquez Bulalohan</span>
                <h2 className="font-serif text-4xl font-bold md:text-5xl">Traditional Recipes, <span className="text-primary italic">Modern Heart.</span></h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Located at Km.94.3 Little Baguio, Magsaysay, Marcos Hwy, Infanta, Quezon, we are more than just a restaurant. We are a destination for families and travelers seeking comfort in a bowl.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="h-2 w-2 rounded-full bg-secondary"></div>
                  <p className="text-sm font-medium">Slow-cooked beef marrow for rich flavor</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="h-2 w-2 rounded-full bg-secondary"></div>
                  <p className="text-sm font-medium">Fresh local ingredients from Quezon province</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="h-2 w-2 rounded-full bg-secondary"></div>
                  <p className="text-sm font-medium">Warm, friendly service in a cozy atmosphere</p>
                </div>
              </div>
              <Button className="rounded-full px-8 py-6 h-auto text-lg" asChild>
                <Link href="/contact">Visit Us Today</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="bg-primary text-primary-foreground py-24 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-20 opacity-10">
            <Utensils className="h-64 w-64" />
          </div>
          <div className="container relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <div className="flex justify-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-secondary text-secondary" />
                ))}
              </div>
              <blockquote className="font-serif text-3xl font-medium italic leading-relaxed md:text-4xl">
                "Came here for jan 1 breakfast, ordered bulalo and sisig. Sisig did not disappoint, they have free soup. Ample sitting area, parking space is also plenty. Longer serving time. But it was okay."
              </blockquote>
              <div className="pt-4">
                <p className="font-bold text-xl">Happy Customer</p>
                <p className="text-sm opacity-70">Google Local Guide Review</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 text-center">
          <div className="container">
            <div className="max-w-3xl mx-auto space-y-8 bg-muted rounded-[3rem] p-12 md:p-20 shadow-inner">
              <h2 className="font-serif text-4xl font-bold md:text-5xl">Craving for some warm Bulalo?</h2>
              <p className="text-lg text-muted-foreground">
                We're open every day to serve you. Call us for takeout or visit our cozy location in Infanta, Quezon.
              </p>
              <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0 justify-center">
                <Button size="lg" className="rounded-full bg-primary text-primary-foreground px-10" asChild>
                  <a href="tel:09988495546">Call: 0998 849 5546</a>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full border-primary text-primary px-10" asChild>
                  <Link href="/contact">Get Directions</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
