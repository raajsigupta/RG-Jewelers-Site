import Img1 from "@assets/Gemini_Generated_Image_8cti9z8cti9z8cti_1776602848456.png";
import Img2 from "@assets/Gemini_Generated_Image_khbkzjkhbkzjkhbk_(1)_1776602848456.png";

const products = [
  {
    id: 1,
    name: "Rose Gold Diamond Bracelet",
    price: "Contact for prices",
    category: "Trending Now",
    image: Img1,
  },
  {
    id: 2,
    name: "Heart Gold Necklace",
    price: "Contact for prices",
    category: "What's New",
    image: Img2,
  },
  {
    id: 3,
    name: "Eternity Diamond Bracelet",
    price: "Contact for prices",
    category: "Trending Now",
    image: Img1,
  },
  {
    id: 4,
    name: "Anniversary Heart Pendant",
    price: "Contact for prices",
    category: "Gifting",
    image: Img2,
  },
  {
    id: 5,
    name: "New Season Gold Keepsake",
    price: "Contact for prices",
    category: "What's New",
    image: Img2,
  },
  {
    id: 6,
    name: "Wedding Day Diamond Bracelet",
    price: "Contact for prices",
    category: "Gifting",
    image: Img1,
  },
];

export function Products() {
  const sections = [
    {
      id: "trending",
      eyebrow: "Trending Now",
      title: "Most Loved Pieces",
      description: "Customer favorites chosen for brilliance, comfort, and everyday elegance.",
    },
    {
      id: "new",
      eyebrow: "What's New",
      title: "Latest Arrivals",
      description: "Fresh designs and new keepsakes for the season, marked by warm gold and refined detail.",
    },
    {
      id: "gifting",
      eyebrow: "Gifting",
      title: "For Every Occasion",
      description: "Thoughtful suggestions for weddings, birthdays, anniversaries, and lasting memories.",
    },
  ];

  return (
    <div className="bg-background">
      {sections.map((section, index) => {
        const sectionProducts = products.filter((product) => product.category === section.eyebrow);

        return (
          <section
            key={section.id}
            id={section.id}
            className={`scroll-mt-24 ${index === 0 ? "pt-24" : "pt-16"} pb-12`}
          >
            <div className="container mx-auto px-6">
              <div className="text-center mb-12">
                <span className="text-primary font-semibold tracking-[0.3em] uppercase text-sm mb-4 block">
                  {section.eyebrow}
                </span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-5">
                  {section.title}
                </h2>
                <p className="max-w-2xl mx-auto text-foreground/65 leading-relaxed">
                  {section.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {sectionProducts.map((product, productIndex) => (
                  <div key={product.id} className="group cursor-pointer">
                    <div className="relative overflow-hidden mb-6 bg-secondary/20 aspect-[16/11]">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                          product.image === Img2 ? "object-center" : productIndex === 0 ? "object-[55%_45%]" : "object-[45%_50%]"
                        }`}
                      />
                      {section.eyebrow === "What's New" && (
                        <span className="absolute top-4 left-4 bg-primary text-primary-foreground px-4 py-2 text-[10px] tracking-[0.24em] uppercase font-bold">
                          New
                        </span>
                      )}
                      <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="bg-background text-foreground px-6 py-3 text-xs tracking-widest uppercase font-bold shadow-lg">
                          Contact Us
                        </span>
                      </div>
                    </div>
                    <div className="text-center">
                      <h3 className="font-serif text-xl font-medium mb-2 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-primary font-semibold tracking-[0.16em] uppercase text-xs">{product.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
