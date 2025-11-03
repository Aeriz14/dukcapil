import { useParams, Link } from "react-router-dom";
import { news } from "@/data/newsData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Eye, MessageCircle, ArrowLeft, ArrowRight } from "lucide-react"; // 1. Impor ArrowRight
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const NewsDetail = () => {
  const { slug } = useParams();
  const article = news.find((item) => item.slug === slug);
  const otherNews = news.filter((item) => item.slug !== slug).slice(0, 3);

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-bold text-destructive mb-4">404 - Berita Tidak Ditemukan</h1>
          <p className="text-muted-foreground mb-8">Maaf, berita yang Anda cari tidak ada.</p>
          <Button asChild variant="outline">
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali ke Beranda
            </Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* --- KOLOM UTAMA (ARTIKEL) --- */}
          <div className="lg:col-span-2">
            <Button 
              asChild 
              variant="ghost" 
              className="mb-6 text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Beranda
              </Link>
            </Button>

            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{article.title}</h1>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground mb-6 border-b pb-6">
              <span className="font-medium text-primary">{article.category}</span>
              <div className="flex items-center gap-1.5">
                <Eye className="h-4 w-4" />
                <span>{article.views} Dilihat</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MessageCircle className="h-4 w-4" />
                <span>{article.comments} Komentar</span>
              </div>
            </div>

            <img 
              src={article.image} 
              alt={article.title}
              className="w-full h-auto max-h-[500px] object-cover rounded-2xl mb-8 shadow-lg" 
            />
            
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p>{article.description}</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            </div>
          </div>

          {/* --- SIDEBAR (BERITA LAINNYA) --- */}
          <aside className="lg:col-span-1 lg:pt-16">
            <h2 className="text-2xl font-bold text-foreground mb-6 pb-4 border-b">
              Berita Lainnya
            </h2>
            <div className="space-y-6">
              {otherNews.map((item) => (
                <Link to={`/berita/${item.slug}`} key={item.slug} className="group block">
                  <Card className="overflow-hidden transition-all hover:shadow-lg dark:hover:shadow-primary/10">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105" 
                    />
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">{item.title}</h3>
                      <p className="text-xs text-muted-foreground mt-2">{item.category}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* --- 2. TAMBAHKAN LINK DI SINI --- */}
            <Link 
              to="/berita" 
              className="flex items-center text-sm font-medium text-primary hover:underline mt-6 group"
            >
              Lihat Semua Berita
              <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
            </Link>
            {/* --- AKHIR PERUBAHAN --- */}

          </aside>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NewsDetail;