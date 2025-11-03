import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  description: string;
  index?: number;
}

const ServiceCard = ({ icon: Icon, title, value, description, index = 0 }: ServiceCardProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const numericValue = parseInt(value);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
      viewport={{ once: true }}
      transition={{ 
        delay: index * 0.05,
        duration: 0.6,
        type: "spring",
        stiffness: 100,
      }}
      whileHover={{ scale: 1.03, y: -8 }} // Sedikit kurangi scale agar tidak terlalu besar dengan border
      // --- PERUBAHAN UTAMA PADA KELAS INI ---
      className="relative group 
                 bg-primary text-primary-foreground 
                 rounded-2xl p-6 text-center 
                 shadow-lg // Tetap ada shadow awal
                 transition-all overflow-hidden
                 
                 // --- EFEK HOVER BARU ---
                 hover:bg-card hover:text-primary 
                 hover:ring-2 hover:ring-primary // Border biru
                 hover:drop-shadow-[0_0_15px_rgba(0,123,255,0.7)] // Bayangan biru neon kustom
                 "
    >
      
      {/* Konten tetap 'relative' agar di atas background */}
      <div className="relative z-10"> {/* Tambahkan z-10 agar konten di atas shadow */}
        <motion.div
          className="flex justify-center mb-3"
          whileHover={{ rotate: 360, scale: 1.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="p-3 bg-white/10 group-hover:bg-primary/10 rounded-full backdrop-blur-sm transition-colors duration-300">
            <Icon className="h-8 w-8" />
          </div>
        </motion.div>
        
        <motion.h4
          className="text-sm font-medium mb-2 opacity-90 group-hover:opacity-100 group-hover:text-primary transition-colors duration-300"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 0.9, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05 + 0.2 }}
        >
          {title}
        </motion.h4>
        
        <motion.p
          className="text-4xl font-bold mb-2 group-hover:text-primary transition-colors duration-300"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ 
            delay: index * 0.05 + 0.3,
            type: "spring",
            stiffness: 200,
          }}
        >
          {inView && <CountUp end={numericValue} duration={2} />}
        </motion.p>
        
        <p 
          className="text-xs opacity-80 leading-relaxed group-hover:opacity-100 group-hover:text-muted-foreground transition-colors duration-300">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export default ServiceCard;