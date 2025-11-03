const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 py-12 relative">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-2">DUKCAPIL GARUT</h3>
          <p className="text-lg font-semibold opacity-90 mb-6">Dinas Kependudukan dan Pencatatan Sipil Kabupaten Garut</p>
          <div className="text-sm space-y-1 opacity-90 mb-6">
            <p>Jl. Patriot No.14, Sukagalih,</p>
            <p>Kec. Tarogong Kidul, Kabupaten Garut, Jawa Barat 44151</p>
            <p className="mt-3">Telp/Fax: (0262) 234638</p>
          </div>
          <div className="border-t border-white/20 pt-6">
            <p className="font-semibold">© 2025 Disdukcapil Garut Jawa Barat. All Rights Reserved.</p>
          </div>
          <div className="text-power">
            <p className="mt-2 text-xs opacity-80">Powered Of Coffe And Music</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
