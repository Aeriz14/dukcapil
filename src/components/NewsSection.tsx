import NewsCard from "./NewsCard";
import { Button } from "@/components/ui/button";
import { news } from "@/data/newsData"; // Impor semua data
import { Link } from "react-router-dom"; 

// --- PERUBAHAN DI SINI ---
// Ambil hanya 4 berita pertama untuk ditampilkan di halaman utama
const featuredNews = news.slice(0, 4); 

const NewsSection = () => {
  return (
    <section id="berita" className="py-12 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Berita Terbaru</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Gunakan variabel 'featuredNews' yang sudah di-slice */}
          {featuredNews.map((item, index) => (
            <NewsCard 
              key={index} 
              {...item} 
              index={index} 
              slug={item.slug} 
            />
          ))}
        </div>

        <div className="text-center">
          <Button 
            asChild
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Link to="/berita">
              Lihat Berita Lainnya
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;