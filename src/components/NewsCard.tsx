import { Eye, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // <-- 1. Impor Link

interface NewsCardProps {
  image: string;
  category: string;
  title: string;
  description: string;
  views: number;
  comments: number;
  index?: number;
  slug: string; // <-- 2. Terima 'slug' sebagai prop
}

const NewsCard = ({ image, category, title, description, views, comments, index = 0, slug }: NewsCardProps) => {
  return (
    // 3. Bungkus seluruh kartu dengan <Link>
    <Link to={`/berita/${slug}`} className="flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        whileHover={{ y: -8 }}
        // 4. Buat kartu mengisi tinggi (h-full) dan menjadi flex-col
        className="group bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all h-full flex flex-col"
      >
        <div className="aspect-video bg-accent relative overflow-hidden">
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <motion.div
            initial={{ x: -100 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + 0.2 }}
            className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium"
          >
            {category}
          </motion.div>
        </div>
        
        {/* 5. Buat area konten ini tumbuh (flex-grow) */}
        <div className="p-6 flex flex-col flex-grow">
          <motion.h3
            className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors"
          >
            {title}
          </motion.h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed flex-grow"> {/* <-- flex-grow di sini */}
            {description}
          </p>
          
          {/* 6. Dorong meta info ke bawah (mt-auto) */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-auto">
            <motion.div 
              className="flex items-center gap-1 hover:text-primary transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <Eye className="h-4 w-4" />
              <span>{views}</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-1 hover:text-primary transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <MessageCircle className="h-4 w-4" />
              <span>{comments}</span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default NewsCard;