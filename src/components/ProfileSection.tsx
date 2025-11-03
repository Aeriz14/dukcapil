// src/components/ProfileSection.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Target, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const ProfileSection = () => {
  return (
    // 'id="profil"' ini penting agar link di Navbar berfungsi
    <section id="profil" className="py-12 bg-muted">
      <div className="container mx-auto px-4">
        
        {/* --- Judul Section --- */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-foreground mb-2">Profil Dukcapil Garut</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Mengenal lebih dekat Dinas Kependudukan dan Pencatatan Sipil Kabupaten Garut.
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-4" />
        </motion.div>

        {/* --- Grid Visi & Misi --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Kartu Visi */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="h-full shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-6 w-6 text-primary" />
                  Visi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  "Terwujudnya tertib administrasi kependudukan dan pencatatan sipil di Kabupaten Garut."
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Kartu Misi */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="h-full shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-6 w-6 text-primary" />
                  Misi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>Meningkatkan kualitas pelayanan administrasi kependudukan.</li>
                  <li>Mengembangkan sistem informasi administrasi kependudukan.</li>
                  <li>Meningkatkan kesadaran masyarakat akan pentingnya dokumen kependudukan.</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* --- Kartu Struktur Organisasi --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6 text-primary" />
                Struktur Organisasi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Dipimpin oleh Kepala Dinas, Disdukcapil Garut didukung oleh sekretariat dan beberapa bidang yang berfokus pada pelayanan pendaftaran penduduk, pencatatan sipil, serta pengelolaan informasi administrasi kependudukan.
              </p>
              <div className="flex justify-center p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground italic">
                  (Di sini bisa ditambahkan gambar bagan struktur organisasi)
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </section>
  );
};

export default ProfileSection;