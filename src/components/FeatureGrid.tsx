import FeatureCard from "./FeatureCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react"; 

const FeatureGrid = () => {
  const features = [
    {
      title: "PASTI OKE",
      description: "Pengurusan dokumen kependudukan secara online, cepat, dan aman.",
      // --- PERUBAHAN DI SINI ---
      customButton: (
        <a 
          href="https://play.google.com/store/apps/details?id=com.bitlabs.pastiok&hl=en-US" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            <Download className="mr-2 h-4 w-4" />
            Donwload di Google Play
          </Button>
        </a>
      ),
    },
    {
      title: "DIGJAYA",
      description: "Dashboard pemadaman data terintegrasi.",
    },
    {
      title: "PAJERO",
      description: "Layanan jemput bola ke rumah warga.",
    },
    {
      title: "PUBLISH BABY",
      description: "Layanan pengajuan akta lahir secara online.",
    },
    {
      title: "T-REX",
      description: "Tim reaksi cepat administrasi kependudukan.",
    },
    {
      title: "RAKSA PADUKA BERGRADASI",
      description: "Layanan administrasi kependudukan dalam lingkup desa.",
      customButton: (
        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
          Klik Detail
        </Button>
      ),
    },
  ];

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">INOVASI KAMI</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index} 
              title={feature.title}
              description={feature.description}
              customButton={feature.customButton}
              index={index} 
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeatureGrid;