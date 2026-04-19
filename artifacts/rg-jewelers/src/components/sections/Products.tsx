import { useState } from "react";
import Img1 from "@assets/Gemini_Generated_Image_8cti9z8cti9z8cti_1776602848456.png";
import Img2 from "@assets/Gemini_Generated_Image_khbkzjkhbkzjkhbk_(1)_1776602848456.png";

const products = [
  {
    id: 1,
    name: "Luminous Halo Ring",
    price: "$12,500",
    category: "Trending Now",
    image: Img1,
  },
  {
    id: 2,
    name: "Golden Cascade Necklace",
    price: "$8,200",
    category: "What's New",
    image: Img2,
  },
  {
    id: 3,
    name: "Eternity Diamond Bracelet",
    price: "$24,000",
    category: "Trending Now",
    image: Img1,
  },
  {
    id: 4,
    name: "Sapphire Drop Earrings",
    price: "$6,800",
    category: "Gifting",
    image: Img2,
  },
  {
    id: 5,
    name: "Regal Crown Pendant",
    price: "$9,400",
    category: "What's New",
    image: Img1,
  },
  {
    id: 6,
    name: "Classic Solitaire",
    price: "$18,500",
    category: "Gifting",
    image: Img2,
  },
];

export function Products() {
  const [activeTab, setActiveTab] = useState("Trending Now");
  const tabs = ["Trending Now", "What's New", "Gifting"];

  const filteredProducts = products.filter(p => p.category === activeTab);

  return (
    <section id="trending" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-[0.3em] uppercase text-sm mb-4 block">
            Collections
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-10">
            Curated For You
          </h2>
          
          <div className="flex flex-wrap justify-center gap-8 border-b border-border pb-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm tracking-widest uppercase font-medium transition-colors pb-4 relative ${
                  activeTab === tab ? "text-primary" : "text-foreground/50 hover:text-foreground"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-6 bg-secondary/20 aspect-[4/5]">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-background text-foreground px-6 py-3 text-xs tracking-widest uppercase font-bold shadow-lg">
                    View Details
                  </span>
                </div>
              </div>
              <div className="text-center">
                <h3 className="font-serif text-xl font-medium mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-foreground/70 font-light tracking-wide">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div id="new" className="h-0" />
        <div id="gifting" className="h-0" />
      </div>
    </section>
  );
}
