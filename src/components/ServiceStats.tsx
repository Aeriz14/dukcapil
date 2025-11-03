import ServiceCard from "./ServiceCard";
import { 
  Camera, 
  FileText, 
  User, 
  Users, 
  Home, 
  UserCheck, 
  FileCheck, 
  ClipboardList,
  Shield 
} from "lucide-react";

const ServiceStats = () => {
  const services = [
    {
      icon: Camera,
      title: "Perekaman KTP",
      value: "20",
      description: "Jumlah yang melakukan KTP elektronik",
    },
    {
      icon: FileText,
      title: "Pencetakan KTP",
      value: "20",
      description: "Layanan cetak Kartu Keluarga KTP",
    },
    {
      icon: User,
      title: "Layanan Kartu Keluarga",
      value: "20",
      description: "Layanan untuk Keluarga KTP elektronik",
    },
    {
      icon: Users,
      title: "Perekaman KTP",
      value: "20",
      description: "Jumlah yang melakukan KTP elektronik",
    },
    {
      icon: Home,
      title: "Layanan Akta Kelahiran",
      value: "20",
      description: "Layanan Akta Keluarga KTP elektronik",
    },
    {
      icon: UserCheck,
      title: "Layanan Perubahan KK",
      value: "20",
      description: "Layanan Akta Perubahan KTP elektronik",
    },
    {
      icon: FileCheck,
      title: "Perekaman KTP",
      value: "20",
      description: "Jumlah yang melakukan KTP elektronik",
    },
    {
      icon: ClipboardList,
      title: "Perekaman KTP",
      value: "20",
      description: "Jumlah yang melakukan KTP elektronik",
    },
    {
      icon: Shield,
      title: "Layanan Akta Perkawinan",
      value: "20",
      description: "Layanan Akta Perubahan KTP elektronik",
    },
  ];

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Total Layanan Periode Oktober 2025
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceStats;
