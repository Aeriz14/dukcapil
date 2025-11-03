import { useState, useEffect } from "react";
// 1. Impor 'useState' dari react dan ikon 'Phone'
import { Search, Menu, X, ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ModeToggle } from "./ModeToggle";

// --- Daftar link navigasi (tidak berubah) ---
const navLinks = [
  { name: "Beranda", href: "#" },
  { 
    name: "Profil Dinas", 
    href: "#profil",
    subLinks: [
      { name: "Visi, Misi & Moto", href: "#profil-visi" },
      { name: "Struktur Organisasi", href: "#profil-struktur" },
      { name: "Maklumat Pelayanan", href: "#profil-maklumat" },
      { name: "Indeks Pelayanan Masyarakat", href: "#profil-ipm" },
      { name: "Tugas dan Fungsi", href: "#profil-tupoksi" },
      { name: "Penghargaan", href: "#profil-penghargaan" },
      { name: "Renstra", href: "#profil-renstra" },
      { name: "Perkin", href: "#profil-perkin" },
      { name: "IKU", href: "#profil-iku" },
      { name: "Renja", href: "#profil-renja" },
      { name: "LAKIP", href: "#profil-lakip" },
    ]
  },
  { name: "Standar Pelayanan", href: "#standar" },
  { 
    name: "Layanan", 
    href: "#layanan",
    subLinks: [
      { name: "Kartu Keluarga", href: "#layanan-kk" },
      { name: "KTP EL", href: "#layanan-ktp" },
      { name: "KIA", href: "#layanan-kia" },
      { name: "Pindah Keluar", href: "#layanan-pindah" },
    ]
  },
  { name: "Berita", href: "#berita" },
  { name: "Data Layanan", href: "#data" },
  { name: "Kontak", href: "#kontak" },
];

const mobileNavLinks = [
  { name: "Beranda", href: "#" },
  { name: "Profil Dinas", href: "#profil" },
  { name: "Standar Pelayanan", href: "#standar" },
  { name: "Layanan", href: "#layanan" },
  { name: "Berita", href: "#berita" },
  { name: "Data Layanan", href: "#data" },
  { name: "Kontak", href: "#kontak" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  // 2. Tambahkan state untuk melacak hover pada tombol
  const [isHoveringButton, setIsHoveringButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-lg shadow-lg border-b border-border/50"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.div 
            className="text-xl md:text-2xl font-bold text-primary"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            dukcapilgarut
          </motion.div>

          {/* Navigasi Desktop (tidak berubah) */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link, index) => (
              
              link.subLinks ? (
                <DropdownMenu key={link.name}>
                  <DropdownMenuTrigger asChild>
                    <motion.a
                      href={link.href}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="px-3 lg:px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-all relative group flex items-center gap-1 cursor-pointer"
                    >
                      {link.name}
                      <ChevronDown className="h-4 w-4" />
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                    </motion.a>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {link.subLinks.map((subLink) => (
                      <DropdownMenuItem key={subLink.name} asChild>
                        <a href={subLink.href}>{subLink.name}</a>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="px-3 lg:px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-all relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                </motion.a>
              )

            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </motion.button>

            <ModeToggle /> 

            {/* --- PERUBAHAN UTAMA DI SINI --- */}
            <motion.div 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              // 3. Tambahkan event mouse
              onMouseEnter={() => setIsHoveringButton(true)}
              onMouseLeave={() => setIsHoveringButton(false)}
            >
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all relative overflow-hidden w-[170px]">
                
                {/* 4. Gunakan AnimatePresence untuk animasi keluar-masuk */}
                <AnimatePresence initial={false}>
                  {!isHoveringButton && (
                    <motion.span
                      key="default"
                      className="flex items-center justify-center absolute inset-0"
                      initial={{ x: 0 }}
                      animate={{ x: 0 }}
                      exit={{ x: "-100%" }} // Geser keluar ke kiri
                      transition={{ duration: 0.2, ease: "easeIn" }}
                    >
                      Hubungi Kami
                    </motion.span>
                  )}
                  
                  {isHoveringButton && (
                    <motion.span
                      key="hover"
                      className="flex items-center justify-center absolute inset-0"
                      initial={{ x: "100%" }} // Masuk dari kanan
                      animate={{ x: 0 }}
                      exit={{ x: "100%" }} // Geser keluar ke kanan
                      transition={{ duration: 0.2, ease: "easeOut" }}
                    >
                      <Phone className="h-4 w-4" /> {/* Ikon otomatis mendapat gap-2 dari Button */}
                       Hubungi Sekarang
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </motion.div>
            {/* --- AKHIR PERUBAHAN --- */}

          </div>

          {/* Mobile Menu Button (tidak berubah) */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu (tidak berubah) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 backdrop-blur-lg border-t border-border/50"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {mobileNavLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 text-foreground hover:text-primary hover:bg-secondary/50 rounded-lg transition-all"
                >
                  {link.name}
                </motion.a>
              ))}
              <div className="flex items-center gap-2 pt-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Search className="h-4 w-4 mr-2" />
                  Cari
                </Button>
                <Button className="flex-1 bg-primary text-primary-foreground">
                  Hubungi Kami
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;