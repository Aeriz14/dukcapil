import { motion } from "framer-motion";
import React from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  highlighted?: boolean;
  customButton?: React.ReactNode; // Prop baru untuk tombol kustom
  index?: number;
}

const FeatureCard = ({ title, description, highlighted, customButton, index = 0 }: FeatureCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      // Menambahkan "flex flex-col" agar kartu punya tinggi sama
      className={`group relative bg-card rounded-2xl p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all overflow-hidden flex flex-col`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      {highlighted && (
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity" />
      )}
      {/* Menambahkan "flex flex-col flex-grow" untuk mendorong tombol ke bawah */}
      <div className="relative flex flex-col flex-grow">
        <motion.h3 
          className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors"
          whileHover={{ scale: 1.02 }}
        >
          {title}
        </motion.h3>
        {/* Menambahkan "flex-grow" agar deskripsi memenuhi ruang */}
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-grow">
          {description}
        </p>
        
        {/* LOGIKA TOMBOL BARU */}
        {customButton && (
          <div className="mt-auto"> {/* "mt-auto" mendorong tombol ke bagian bawah kartu */}
            {customButton}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default FeatureCard;