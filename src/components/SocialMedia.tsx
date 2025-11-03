import { Instagram, /* Hapus Music */ Facebook } from "lucide-react";
import TikTokIcon from "./icons/TikTokIcon"; // <-- 1. Impor ikon baru
import { motion } from "framer-motion";

const SocialMedia = () => {
  const socials = [
    { icon: Instagram, name: "Instagram", handle: "@dukcapilgarut", url: "#", color: "from-purple-500 to-pink-500" },
    { icon: TikTokIcon, name: "TikTok", handle: "@dukcapilgarut", url: "#", color: "from-black to-gray-700" }, // <-- 2. Ganti 'Music' jadi 'TikTokIcon'
    { icon: Facebook, name: "Facebook", handle: "@dukcapilgarut", url: "#", color: "from-blue-600 to-blue-400" },
  ];

  return (
    <section className="py-12 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-foreground mb-2"
          >
            Social Media Dukcapil Garut Jawa Barat
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground"
          >
            Ikuti kami untuk update terbaru
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {socials.map((social, index) => (
            <motion.a
              key={index}
              href={social.url}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="group bg-card rounded-2xl p-6 text-center shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] transition-all"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${social.color} flex items-center justify-center shadow-lg`}
              >
                {/* Kode ini akan otomatis menampilkan ikon yang benar */}
                <social.icon className="h-8 w-8 text-white" />
              </motion.div>
              <h3 className="font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                {social.name}
              </h3>
              <p className="text-sm text-primary font-medium">{social.handle}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialMedia;