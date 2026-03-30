import { Link } from "wouter";
import { Utensils, Star, MapPin, Phone, ArrowRight, CheckCircle, Coffee } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const MenuPage = () => {
  const categories = [
    {
      name: "Specialties",
      items: [
        { name: "Special Bulalo", price: "₱350.00", description: "Our signature slow-cooked beef marrow soup with local vegetables and corn.", tag: "House Special" },
        { name: "Lechon Kawali", price: "₱320.00", description: "Deep-fried crispy pork belly served with liver sauce and pickles.", tag: "Best Seller" },
        { name: "Bistek with Rice", price: "₱280.00", description: "Filipino-style beef steak marinated in soy sauce and calamansi, served with steamed rice." },
        { name: "Beef Steak", price: "₱300.00", description: "Tender beef slices with onions in a savory citrusy soy sauce." },
      ]
    },
    {
      name: "Sizzling & Rice Meals",
      items: [
        { name: "Pork Sisig", price: "₱280.00", description: "Chopped grilled pork bits served on a sizzling plate with onions and chili.", tag: "Popular" },
        { name: "Beef Tapa", price: "₱260.00", description: "Cured beef slices, pan-fried and served with garlic rice and egg." },
        { name: "Pork Silog", price: "₱250.00", description: "Pork chop served with Sinangag (garlic rice) and Itlog (egg)." },
      ]
    },
    {
      name: "Noodles & Comfort Food",
      items: [
        { name: "Pansit Canton", price: "₱220.00", description: "Stir-fried flour noodles with meat, seafood, and colorful vegetables." },
        { name: "Pansit Bihon Guisado", price: "₱220.00", description: "Rice vermicelli stir-fry with a savory mix of ingredients." },
        { name: "Lomi", price: "₱240.00", description: "Thick egg noodles in a rich, creamy starch-thickened soup with various toppings." },
      ]
    },
    {
      name: "Drinks",
      items: [
        { name: "Tablea Chocolate Drip Coffee", price: "₱120.00", description: "Traditional Filipino dark chocolate combined with aromatic drip coffee.", icon: <Coffee className="h-4 w-4" /> },
      ]
    }
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1 py-16 md:py-24">
        <div className="container">
          <div className="mb-16 text-center space-y-4">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Our Menu</span>
            <h1 className="font-serif text-5xl font-extrabold tracking-tight md:text-7xl">Deliciously <span className="text-primary">Authentic</span></h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Experience the true taste of Filipino comfort food. Each dish is prepared with passion and the freshest local ingredients.
            </p>
            <div className="mx-auto h-1 w-32 bg-secondary"></div>
          </div>

          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            {categories.map((category, catIndex) => (
              <div key={catIndex} className="space-y-10">
                <div className="relative">
                  <h2 className="font-serif text-3xl font-bold pb-2 border-b-2 border-primary/20 flex items-center">
                    <Utensils className="mr-3 h-8 w-8 text-primary opacity-50" />
                    {category.name}
                  </h2>
                  <div className="absolute -bottom-[2px] left-0 h-1 w-24 bg-primary"></div>
                </div>

                <div className="grid grid-cols-1 gap-8">
                  {category.items.map((item: any, itemIndex) => (
                    <div key={itemIndex} className="group relative bg-white p-6 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-all duration-300">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-serif text-xl font-bold group-hover:text-primary transition-colors">{item.name}</h3>
                          {'tag' in item && item.tag && (
                            <span className="bg-secondary/20 text-secondary-foreground text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border border-secondary/30">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <span className="font-sans font-bold text-primary">{item.price}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 p-12 bg-primary rounded-[3rem] text-primary-foreground relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-10">
              <Utensils className="h-48 w-48" />
            </div>
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="font-serif text-4xl font-bold">Planning a Party?</h2>
                <p className="text-lg opacity-90">
                  We offer party trays and catering services for all occasions. Bring the flavors of Marquez Bulalohan to your celebration.
                </p>
                <div className="flex space-x-4">
                  <Button size="lg" variant="secondary" className="rounded-full px-8" asChild>
                    <a href="tel:09988495546">Call for Catering</a>
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square bg-white/10 rounded-3xl flex items-center justify-center p-6 text-center border border-white/20">
                  <p className="font-serif text-lg font-bold">Party Trays</p>
                </div>
                <div className="aspect-square bg-white/10 rounded-3xl flex items-center justify-center p-6 text-center border border-white/20">
                  <p className="font-serif text-lg font-bold">Buffet Style</p>
                </div>
                <div className="aspect-square bg-white/10 rounded-3xl flex items-center justify-center p-6 text-center border border-white/20">
                  <p className="font-serif text-lg font-bold">Packed Meals</p>
                </div>
                <div className="aspect-square bg-white/10 rounded-3xl flex items-center justify-center p-6 text-center border border-white/20">
                  <p className="font-serif text-lg font-bold">Custom Menu</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MenuPage;
