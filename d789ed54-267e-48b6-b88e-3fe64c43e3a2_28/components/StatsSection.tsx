'use client';

const stats = [
  {
    number: "15,000+",
    label: "Candidats inscrits",
    icon: "ri-user-line"
  },
  {
    number: "2,500+",
    label: "Offres d'emploi",
    icon: "ri-briefcase-line"
  },
  {
    number: "800+",
    label: "Entreprises partenaires",
    icon: "ri-building-line"
  },
  {
    number: "95%",
    label: "Taux de satisfaction",
    icon: "ri-star-line"
  }
];

export default function StatsSection() {
  return (
    <section className="py-16 bg-teal-600">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Job & Career en chiffres
          </h2>
          <p className="text-xl text-teal-100 max-w-2xl mx-auto">
            La plateforme de référence pour l'emploi et la formation en Côte d'Ivoire
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`${stat.icon} text-2xl text-white w-8 h-8 flex items-center justify-center`}></i>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-teal-100 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}