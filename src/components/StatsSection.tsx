import StatCard from "./StatCard";

const StatsSection = () => {
  const stats = [
    { title: "Total Pengaduan 2023", value: "1809" },
    { title: "Total Pengaduan 2024", value: "499" },
    { title: "Total Pengaduan 2025", value: "307" },
  ];

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Trend Pengaduan
          </h2>
          <p className="text-muted-foreground mt-2">
            Jumlah pengaduan per triwulan 2024-2025.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
