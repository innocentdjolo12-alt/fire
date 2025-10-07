'use client';

const testimonials = [
  {
    name: "Koffi Adjei",
    role: "Développeur Web",
    company: "TechStart Abidjan",
    content: "Grâce à Job & Career, j'ai trouvé mon emploi actuel en seulement 3 semaines. La plateforme est vraiment adaptée au marché ivoirien et les formations m'ont beaucoup aidé.",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20African%20young%20man%20software%20developer%20in%20business%20attire%2C%20confident%20smile%2C%20modern%20office%20background%2C%20professional%20headshot%20photo%2C%20warm%20lighting%2C%20success%20and%20achievement%20expression&width=80&height=80&seq=testimonial1&orientation=squarish",
    rating: 5
  },
  {
    name: "Aminata Traoré",
    role: "Responsable RH",
    company: "Groupe FAGACI",
    content: "En tant que recruteur, Job & Career nous permet de trouver rapidement les bons profils. L'interface est intuitive et les candidats sont de qualité.",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20African%20businesswoman%20HR%20manager%2C%20elegant%20professional%20attire%2C%20confident%20and%20welcoming%20expression%2C%20modern%20corporate%20office%20setting%2C%20natural%20lighting%2C%20success%20and%20leadership%20qualities&width=80&height=80&seq=testimonial2&orientation=squarish",
    rating: 5
  },
  {
    name: "Ousmane Diabaté",
    role: "Comptable",
    company: "Cabinet FiduCorp",
    content: "Les formations gratuites proposées par Job & Career m'ont permis de me perfectionner en comptabilité. J'ai même pu créer un CV professionnel avec leurs templates.",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20African%20accountant%20man%20in%20business%20suit%2C%20glasses%2C%20trustworthy%20and%20intelligent%20appearance%2C%20office%20environment%20with%20documents%2C%20professional%20accounting%20workspace%20atmosphere&width=80&height=80&seq=testimonial3&orientation=squarish",
    rating: 5
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ce que disent nos utilisateurs
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez les témoignages de ceux qui ont réussi grâce à Job & Career
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-8">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <i key={i} className="ri-star-fill text-yellow-400 w-4 h-4 flex items-center justify-center"></i>
                ))}
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center space-x-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {testimonial.role} - {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}