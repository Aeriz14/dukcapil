import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsCard from "@/components/NewsCard";
import { news } from "@/data/newsData"; // Mengambil data berita
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const NewsListPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-24 md:py-32">
        
        {/* Header Halaman */}
        <div className="relative mb-8 text-center md:text-left">
          <Button 
            asChild 
            variant="ghost" 
            className="mb-4 text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali ke Beranda
            </Link>
          </Button>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Semua Berita
          </h1>
          <p className="text-lg text-muted-foreground mt-2">
            Ikuti perkembangan dan informasi terbaru dari Dukcapil Garut.
          </p>
        </div>

        {/* Grid Semua Berita */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {news.map((item, index) => (
            <NewsCard 
              key={index} 
              {...item} 
              index={index} 
              slug={item.slug} 
            />
          ))}
        </div>
        
      </main>
      <Footer />
    </div>
  );
};

export default NewsListPage;