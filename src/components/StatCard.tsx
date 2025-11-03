import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";

interface StatCardProps {
  title: string;
  value: string;
  index?: number;
}

const StatCard = ({ title, value, index = 0 }: StatCardProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const numericValue = parseInt(value.replace(/\D/g, ""));

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="relative group bg-primary text-primary-foreground rounded-2xl p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute -inset-1 bg-primary rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
      <div className="relative">
        <motion.h4 
          className="text-sm font-medium mb-3 opacity-90"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 0.9, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.2 }}
        >
          {title}
        </motion.h4>
        <motion.p 
          className="text-5xl font-bold"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ 
            delay: index * 0.1 + 0.3,
            type: "spring",
            stiffness: 200,
          }}
        >
          {inView && <CountUp end={numericValue} duration={2} separator="." />}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default StatCard;
