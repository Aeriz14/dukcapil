import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent, 
  ChartLegend, 
  ChartLegendContent 
} from "@/components/ui/chart";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar"; // <-- Impor Kalender
import { CalendarDays, ArrowRight } from "lucide-react"; // <-- Hapus Megaphone, pakai CalendarDays
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// --- DATA CONTOH UNTUK GRAFIK ---
const chartData = [
  { day: "Sen", ktp: 120, kk: 80, akta: 40 },
  { day: "Sel", ktp: 150, kk: 90, akta: 50 },
  { day: "Rab", ktp: 110, kk: 75, akta: 30 },
  { day: "Kam", ktp: 180, kk: 110, akta: 60 },
  { day: "Jum", ktp: 200, kk: 130, akta: 70 },
];

// --- KONFIGURASI WARNA GRAFIK ---
const chartConfig = {
  ktp: { label: "KTP", color: "hsl(var(--primary))" },
  kk: { label: "Kartu Keluarga", color: "hsl(var(--accent))" },
  akta: { label: "Akta", color: "hsl(var(--muted-foreground))" },
};

// --- DATA CONTOH UNTUK AGENDA ---
// (Data Pengumuman sudah dihapus karena tidak dipakai lagi)
const agendaData = [
  { date: "5 Nov 2025", title: "Rapat Koordinasi Layanan Digital" },
  { date: "7 Nov 2025", title: "Layanan Keliling di Kecamatan Garut Kota" },
  { date: "10 Nov 2025", title: "Maintenance Sistem SAKEDAP" },
];
// --- END DATA CONTOH ---


const DashboardSection = () => {
  const { ref, inView } = useInView({ 
    triggerOnce: true, 
    threshold: 0.3 
  });

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* === KOLOM KIRI (2/3 Lebar) === */}
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="h-full shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all">
              <CardHeader>
                <CardTitle>Dashboard Layanan</CardTitle>
                <CardDescription>Ringkasan layanan dan ketersediaan blanko minggu ini.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* --- Stock Blanko --- */}
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Stock Blanko 2025</h4>
                  <div ref={ref} className="bg-muted/50 rounded-lg p-6 flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Ketersediaan saat ini:</span>
                    <p className="text-4xl font-bold text-primary">
                      {inView && <CountUp end={500} duration={2} />}
                    </p>
                  </div>
                </div>
                
                {/* --- Grafik Layanan --- */}
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-4">Grafik Layanan Harian</h4>
                  <div className="h-[250px]">
                    <ChartContainer config={chartConfig} className="w-full h-full">
                      <BarChart data={chartData} accessibilityLayer>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="day" tickLine={false} tickMargin={10} axisLine={false} />
                        <YAxis tickLine={false} axisLine={false} />
                        <Tooltip cursor={false} content={<ChartTooltipContent />} />
                        <Legend content={<ChartLegendContent />} />
                        <Bar dataKey="ktp" fill="var(--color-ktp)" radius={4} />
                        <Bar dataKey="kk" fill="var(--color-kk)" radius={4} />
                        <Bar dataKey="akta" fill="var(--color-akta)" radius={4} />
                      </BarChart>
                    </ChartContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* === KOLOM KANAN (1/3 Lebar) === */}
          <motion.div 
            className="lg:col-span-1 flex flex-col gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            
            {/* --- PERUBAHAN 1: Kartu Kalender (Menggantikan Pengumuman) --- */}
            <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-medium">Kalender</CardTitle>
                <CalendarDays className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent className="p-0"> {/* p-0 agar kalender pas di kartu */}
                <Calendar
                  mode="single"
                  // Properti 'selected' dihapus agar tidak ada tanggal yang disorot
                  className="w-full"
                />
              </CardContent>
            </Card>
            
            {/* --- PERUBAHAN 2: Kartu Agenda (Sekarang di bawah) --- */}
            <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-medium">Agenda Terdekat</CardTitle>
                <CalendarDays className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {agendaData.map((item, index) => (
                    <div key={index} className="flex flex-col">
                      <span className="text-sm font-semibold">{item.title}</span>
                      <span className="text-xs text-muted-foreground">{item.date}</span>
                      {index < agendaData.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}
                </div>
                <a href="#agenda" className="text-primary text-sm font-medium mt-4 inline-flex items-center gap-1 group">
                  Lihat Semua Agenda
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </CardContent>
            </Card>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default DashboardSection;