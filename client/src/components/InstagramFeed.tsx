import { Button } from "@/components/ui/button";
import { Instagram, Heart, MessageCircle } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Cafe Photos (all uniform square framing)
import imgBaklava from "@assets/carousel/baklava_sq.jpg";
import imgMenemen from "@assets/carousel/menemen_acacia_tray.png";
import imgBenedict from "@assets/carousel/benedict_sq.jpg";
import imgTurkey from "@assets/carousel/turkey_sq.jpg";
import imgTartine from "@assets/carousel/tartine_new_sq.jpg";
import imgCilbir from "@assets/carousel/cilbir_acacia_tray_clean.png";
import imgBrazilianOmelette from "@assets/brazilian_omelette_1786638409212.png";
import imgSucuk from "@assets/carousel/sucuk_acacia_tray.png";
import imgTurkishTea from "@assets/carousel/turkish_tea_sq.jpg";
import imgTurkishCoffee from "@assets/turkish_coffee_delight.png";
import imgWafflesNew from "@assets/carousel/waffles_sq.jpg";
import imgAcai from "@assets/acai_bowl_bright_bg.png";
import imgTurkishSausageSand from "@assets/carousel/turkish_sausage_sq.jpg";

const instagramPosts = [
  { id: 16, image: imgAcai, caption: "Açaí bowl #acai #themixercafe", objectPosition: "center" },
  { id: 1, image: imgBaklava, caption: "Fresh pistachio baklava — a Turkish sweet treat! 🇹🇷 #baklava #turkishdessert #themixercafe", objectPosition: "center" },
  { id: 2, image: imgMenemen, caption: "Turkish scrambled eggs done right 🍳🇹🇷 #menemen #turkishbreakfast #themixercafe", objectPosition: "center" },
  { id: 4, image: imgBenedict, caption: "Dear Benedict — poached eggs, Hollandaise & Canadian bacon on a croissant 🥚🥐 #brunch #themixercafe", objectPosition: "center" },
  { id: 6, image: imgTurkey, caption: "Turkey sandwich on multigrain — fresh, clean & delicious 🥪 #sandwich #themixercafe", objectPosition: "center" },
  { id: 8, image: imgTartine, caption: "Croissant Tartine — two eggs, bacon, Swiss cheese, jam & butter 🥐🍳 #croissanttartine #frenchbreakfast #themixercafe", objectPosition: "center" },
  { id: 9, image: imgCilbir, caption: "Çılbır — two poached eggs on garlic yogurt with butter spice sauce 🍳🇹🇷 #cilbir #turkishbreakfast #themixercafe", objectPosition: "center" },
  { id: 10, image: imgBrazilianOmelette, caption: "Brazilian omelette stuffed with ham, cheese & green onion 🇧🇷🍳 #brazilianbreakfast #omelette #themixercafe", objectPosition: "center" },
  { id: 11, image: imgSucuk, caption: "Sucuk Yumurta — Turkish sausage with two eggs cooked in a skillet 🇹🇷🍳 #sucuk #turkishbreakfast #themixercafe", objectPosition: "center" },
  { id: 12, image: imgTurkishTea, caption: "Turkish çay — served the traditional way in a tulip glass ☕🇹🇷 #turkishtea #cay #themixercafe", objectPosition: "center" },
  { id: 13, image: imgTurkishCoffee, caption: "Turkish coffee with Turkish delight on the side — elegance in every sip ☕✨ #turkishcoffee #themixercafe", objectPosition: "center" },
  { id: 14, image: imgWafflesNew, caption: "Belgian waffles with Nutella, fresh fruit, whipped cream & maple syrup #waffles #themixercafe", objectPosition: "center" },
  { id: 15, image: imgTurkishSausageSand, caption: "Turkish Sausage sandwich — Sucuk, tomatoes, arugula & Swiss on multigrain 🇹🇷🥪 #sucuk #turkishsausage #themixercafe", objectPosition: "center" },
];

export default function InstagramFeed() {
  return (
    <section className="py-10 bg-secondary relative overflow-hidden">
       {/* Background accent */}
       <div className="absolute inset-0 bg-secondary/5 -skew-y-3 transform origin-top-left scale-110 z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
             <div className="bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-0.5 rounded-full">
                <div className="bg-white p-1.5 rounded-full">
                  <Instagram className="w-6 h-6 text-[#E1306C]" />
                </div>
             </div>
             <span className="font-serif text-xl font-bold text-primary">@themixercafe</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            Follow Our Journey
          </h2>
          
          <Button 
            variant="outline"
            className="rounded-full border-[#E1306C] text-[#E1306C] hover:bg-[#E1306C] hover:text-white transition-all mb-10"
            onClick={() => window.open('https://www.instagram.com/themixercafe', '_blank')}
          >
            Follow on Instagram
          </Button>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {instagramPosts.map((post) => (
              <CarouselItem key={post.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="group relative overflow-hidden rounded-xl bg-zinc-900 shadow-lg hover:shadow-xl transition-all duration-300 aspect-square">
                  <img
                    src={post.image}
                    alt={post.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    style={post.objectPosition ? { objectPosition: post.objectPosition } : undefined}
                  />
                  
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-white text-center cursor-pointer"
                       onClick={() => window.open('https://www.instagram.com/themixercafe', '_blank')}
                  >
                    <p className="text-sm font-medium line-clamp-3 mb-4">{post.caption}</p>
                    <div className="flex gap-6">
                      <div className="flex items-center gap-1">
                        <Heart className="w-5 h-5 fill-white" />
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
}
