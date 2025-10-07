
'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChatBot from '../../components/ChatBot';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const templates = [
  {
    id: 1,
    name: "Moderne",
    description: "Design contemporain avec sections colorées",
    preview:
      "https://readdy.ai/api/search-image?query=Modern%20professional%20CV%20template%2C%20clean%20layout%20with%20blue%20accent%20colors%2C%20professional%20resume%20format%2C%20contemporary%20typography%2C%20well-organized%20sections%20for%20African%20job%20market&width=300&height=400&seq=cv1&orientation=portrait",
    popular: true,
  },
  {
    id: 2,
    name: "Classique",
    description: "Template traditionnel et professionnel",
    preview:
      "https://readdy.ai/api/search-image?query=Classic%20professional%20CV%20template%2C%20traditional%20black%20and%20white%20design%2C%20formal%20resume%20layout%2C%20elegant%20typography%2C%20corporate%20professional%20style%20for%20business%20applications&width=300&height=400&seq=cv2&orientation=portrait",
    popular: false,
  },
  {
    id: 3,
    name: "Créatif",
    description: "Design créatif pour métiers artistiques",
    preview:
      "https://readdy.ai/api/search-image?query=Creative%20CV%20template%20design%2C%20artistic%20resume%20layout%20with%20creative%20elements%2C%20colorful%20professional%20design%2C%20modern%20portfolio%20style%20resume%2C%20innovative%20typography%20and%20visual%20elements&width=300&height=400&seq=cv3&orientation=portrait",
    popular: false,
  },
  {
    id: 4,
    name: "Tech",
    description: "Spécialement conçu pour l'IT",
    preview:
      "https://readdy.ai/api/search-image?query=Technology%20professional%20CV%20template%2C%20tech%20industry%20resume%20design%2C%20modern%20IT%20specialist%20layout%2C%20dark%20theme%20with%20tech%20elements%2C%20programmer%20developer%20resume%20format&width=300&height=400&seq=cv4&orientation=portrait",
    popular: true,
  },
  {
    id: 5,
    name: "Minimaliste",
    description: "Design épuré et élégant",
    preview:
      "https://readdy.ai/api/search-image?query=Minimalist%20professional%20CV%20template%2C%20clean%20simple%20resume%20design%2C%20elegant%20white%20space%20layout%2C%20subtle%20typography%2C%20professional%20minimal%20style%20resume%20format&width=300&height=400&seq=cv5&orientation=portrait",
    popular: false,
  },
  {
    id: 6,
    name: "Commercial",
    description: "Parfait pour les commerciaux",
    preview:
      "https://readdy.ai/api/search-image?query=Sales%20professional%20CV%20template%2C%20commercial%20resume%20design%2C%20business%20development%20layout%2C%20dynamic%20professional%20format%2C%20sales%20representative%20resume%20style%20with%20impact%20elements&width=300&height=400&seq=cv6&orientation=portrait",
    popular: true,
  },
];

export default function CVBuilderPage() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [savedCvs, setSavedCvs] = useState([]);
  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  
  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      photo: null,
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    languages: [],
    hobbies: '',
  });

  const steps = [
    { number: 1, title: 'Choisir un template', icon: 'ri-palette-line' },
    { number: 2, title: 'Informations personnelles', icon: 'ri-user-line' },
    { number: 3, title: 'Expérience professionnelle', icon: 'ri-briefcase-line' },
    { number: 4, title: 'Formation', icon: 'ri-graduation-cap-line' },
    { number: 5, title: 'Compétences', icon: 'ri-star-line' },
    { number: 6, title: 'Finalisation', icon: 'ri-check-line' },
  ];

  useEffect(() => {
    checkUser();
    loadSavedCvs();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
  };

  const loadSavedCvs = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from('cvs')
      .select('*')
      .eq('candidat_id', user.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setSavedCvs(data);
    }
  };

  const saveCV = async () => {
    if (!user) {
      alert('Vous devez être connecté pour sauvegarder votre CV. Veuillez vous connecter ou vous inscrire.');
      return;
    }

    setLoading(true);
    
    const cvData = {
      candidat_id: user.id,
      template_id: selectedTemplate,
      template_name: templates.find(t => t.id === selectedTemplate)?.name || 'Template',
      personal_info: formData.personalInfo,
      summary: formData.summary,
      experience: formData.experience,
      education: formData.education,
      skills: formData.skills,
      languages: formData.languages,
      hobbies: formData.hobbies
    };

    const { data, error } = await supabase
      .from('cvs')
      .insert([cvData])
      .select();

    setLoading(false);

    if (error) {
      alert('Erreur lors de la sauvegarde du CV. Veuillez réessayer.');
      console.error('Erreur:', error);
    } else {
      alert('✅ CV sauvegardé avec succès dans votre profil !');
      loadSavedCvs();
    }
  };

  const loadCV = async (cvId) => {
    const { data, error } = await supabase
      .from('cvs')
      .select('*')
      .eq('id', cvId)
      .single();

    if (!error && data) {
      setSelectedTemplate(data.template_id);
      setFormData({
        personalInfo: data.personal_info,
        summary: data.summary || '',
        experience: data.experience || [],
        education: data.education || [],
        skills: data.skills || [],
        languages: data.languages || [],
        hobbies: data.hobbies || ''
      });
      setCurrentStep(2);
    }
  };

  const addExperience = () => {
    setFormData({
      ...formData,
      experience: [
        ...formData.experience,
        {
          company: '',
          position: '',
          startDate: '',
          endDate: '',
          description: '',
          current: false,
        },
      ],
    });
  };

  const updateExperience = (index, field, value) => {
    const updatedExperience = [...formData.experience];
    updatedExperience[index] = { ...updatedExperience[index], [field]: value };
    setFormData({ ...formData, experience: updatedExperience });
  };

  const removeExperience = (index) => {
    const updatedExperience = formData.experience.filter((_, i) => i !== index);
    setFormData({ ...formData, experience: updatedExperience });
  };

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [
        ...formData.education,
        {
          school: '',
          degree: '',
          startDate: '',
          endDate: '',
          description: '',
        },
      ],
    });
  };

  const updateEducation = (index, field, value) => {
    const updatedEducation = [...formData.education];
    updatedEducation[index] = { ...updatedEducation[index], [field]: value };
    setFormData({ ...formData, education: updatedEducation });
  };

  const removeEducation = (index) => {
    const updatedEducation = formData.education.filter((_, i) => i !== index);
    setFormData({ ...formData, education: updatedEducation });
  };

  const addSkill = () => {
    setFormData({
      ...formData,
      skills: [...formData.skills, { name: '', level: 'Débutant' }],
    });
  };

  const updateSkill = (index, field, value) => {
    const updatedSkills = [...formData.skills];
    updatedSkills[index] = { ...updatedSkills[index], [field]: value };
    setFormData({ ...formData, skills: updatedSkills });
  };

  const removeSkill = (index) => {
    const updatedSkills = formData.skills.filter((_, i) => i !== index);
    setFormData({ ...formData, skills: updatedSkills });
  };

  const addLanguage = () => {
    setFormData({
      ...formData,
      languages: [...formData.languages, { name: '', level: 'Débutant' }],
    });
  };

  const updateLanguage = (index, field, value) => {
    const updatedLanguages = [...formData.languages];
    updatedLanguages[index] = { ...updatedLanguages[index], [field]: value };
    setFormData({ ...formData, languages: updatedLanguages });
  };

  const removeLanguage = (index) => {
    const updatedLanguages = formData.languages.filter((_, i) => i !== index);
    setFormData({ ...formData, languages: updatedLanguages });
  };

  const updatePersonalInfo = (field, value) => {
    setFormData({
      ...formData,
      personalInfo: {
        ...formData.personalInfo,
        [field]: value,
      },
    });
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      updatePersonalInfo('photo', e.target?.result);
    };
    reader.onerror = () => {
      console.error('Erreur de lecture du fichier image.');
    };
    reader.readAsDataURL(file);
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const downloadCV = () => {
    const cvContent = `
===========================================
           CV PROFESSIONNEL
===========================================

INFORMATIONS PERSONNELLES
------------------------------------------
Nom: ${formData.personalInfo.firstName} ${formData.personalInfo.lastName}
Email: ${formData.personalInfo.email}
Téléphone: ${formData.personalInfo.phone}
Adresse: ${formData.personalInfo.address}
Ville: ${formData.personalInfo.city}

RÉSUMÉ PROFESSIONNEL
------------------------------------------
${formData.summary || 'Non renseigné'}

EXPÉRIENCES PROFESSIONNELLES
------------------------------------------
${formData.experience.length > 0 ? 
  formData.experience.map((exp, index) => 
    `${index + 1}. ${exp.position || 'Poste non renseigné'} chez ${exp.company || 'Entreprise non renseignée'}
    Période: ${exp.startDate || 'Date non renseignée'} - ${exp.current ? 'En cours' : exp.endDate || 'Date non renseignée'}
    Description: ${exp.description || 'Description non renseignée'}`
  ).join('\n\n') : 'Aucune expérience renseignée'}

FORMATION
------------------------------------------
${formData.education.length > 0 ? 
  formData.education.map((edu, index) => 
    `${index + 1}. ${edu.degree || 'Diplôme non renseigné'} - ${edu.school || 'École non renseignée'}
    Période: ${edu.startDate || 'Date non renseignée'} - ${edu.endDate || 'Date non renseignée'}
    Description: ${edu.description || 'Description non renseignée'}`
  ).join('\n\n') : 'Aucune formation renseignée'}

COMPÉTENCES
------------------------------------------
${formData.skills.length > 0 ? 
  formData.skills.map((skill, index) => 
    `${index + 1}. ${skill.name || 'Compétence non renseignée'} - Niveau: ${skill.level || 'Débutant'}`
  ).join('\n') : 'Aucune compétence renseignée'}

LANGUES
------------------------------------------
${formData.languages.length > 0 ? 
  formData.languages.map((lang, index) => 
    `${index + 1}. ${lang.name || 'Langue non renseignée'} - Niveau: ${lang.level || 'Débutant'}`
  ).join('\n') : 'Aucune langue renseignée'}

CENTRES D'INTÉRÊT
------------------------------------------
${formData.hobbies || 'Non renseigné'}

===========================================
CV généré par Job & Career Platform
Contact: euniceyohou.aip@gmail.com
WhatsApp: +225 05 74 91 34 26
===========================================
    `;

    const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CV_${formData.personalInfo.firstName}_${formData.personalInfo.lastName}_${new Date().getTime()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    alert(`✅ CV téléchargé avec succès !\n\n📄 Nom du fichier: CV_${formData.personalInfo.firstName}_${formData.personalInfo.lastName}_${new Date().getTime()}.txt\n\n📂 Le fichier a été sauvegardé dans votre dossier "Téléchargements"`);
  };

  const sendToAdmin = () => {
    const cvData = {
      personalInfo: formData.personalInfo,
      summary: formData.summary,
      experience: formData.experience,
      education: formData.education,
      skills: formData.skills,
      languages: formData.languages,
      hobbies: formData.hobbies,
      template: selectedTemplate
    };

    const emailSubject = `Nouveau CV à réviser - ${formData.personalInfo.firstName} ${formData.personalInfo.lastName}`;
    const emailBody = `Bonjour,

Un nouveau CV a été créé et nécessite votre révision et amélioration.

INFORMATIONS DU CANDIDAT:
- Nom: ${formData.personalInfo.firstName} ${formData.personalInfo.lastName}
- Email: ${formData.personalInfo.email}
- Téléphone: ${formData.personalInfo.phone}
- Ville: ${formData.personalInfo.city}

TEMPLATE CHOISI: ${templates.find(t => t.id === selectedTemplate)?.name || 'Non spécifié'}

RÉSUMÉ PROFESSIONNEL:
${formData.summary || 'Non renseigné'}

EXPÉRIENCES (${formData.experience.length}):
${formData.experience.map((exp, index) => 
  `${index + 1}. ${exp.position} chez ${exp.company} (${exp.startDate} - ${exp.current ? 'En cours' : exp.endDate})`
).join('\n') || 'Aucune expérience'}

FORMATION (${formData.education.length}):
${formData.education.map((edu, index) => 
  `${index + 1}. ${edu.degree} - ${edu.school} (${edu.startDate} - ${edu.endDate})`
).join('\n') || 'Aucune formation'}

COMPÉTENCES (${formData.skills.length}):
${formData.skills.map((skill, index) => 
  `${index + 1}. ${skill.name} - ${skill.level}`
).join('\n') || 'Aucune compétence'}

LANGUES (${formData.languages.length}):
${formData.languages.map((lang, index) => 
  `${index + 1}. ${lang.name} - ${lang.level}`
).join('\n') || 'Aucune langue'}

CENTRES D'INTÉRÊT:
${formData.hobbies || 'Non renseigné'}

Merci de préparer une version PDF professionnelle optimisée.

Cordialement,
Système Job & Career`;

    const mailtoLink = `mailto:euniceyohou.aip@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    
    window.location.href = mailtoLink;
    
    alert(`✅ Demande envoyée au super admin !\n\n📧 Un email a été préparé avec toutes vos informations CV\n👩‍💼 Super admin: euniceyohou.aip@gmail.com\n⏱️ Réponse attendue: sous 48h`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="bg-teal-600 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            Créateur de CV Professionnel
          </h1>
          <p className="text-xl text-teal-100 text-center mb-8 max-w-3xl mx-auto">
            Créez votre CV gratuitement avec nos templates modernes et professionnels
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Saved CVs Section */}
        {user && savedCvs.length > 0 && currentStep === 1 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Mes CVs sauvegardés</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {savedCvs.map((cv) => (
                <div key={cv.id} className="bg-white rounded-lg shadow-md p-4">
                  <h3 className="font-semibold text-gray-900">{cv.personal_info.firstName} {cv.personal_info.lastName}</h3>
                  <p className="text-sm text-gray-600 mb-2">Template: {cv.template_name}</p>
                  <p className="text-xs text-gray-500 mb-3">
                    Créé le {new Date(cv.created_at).toLocaleDateString('fr-FR')}
                  </p>
                  <button
                    onClick={() => loadCV(cv.id)}
                    className="w-full px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Modifier ce CV
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step navigation */}
        <div className="flex flex-wrap justify-center mb-12">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div
                className={`flex items-center space-x-3 px-4 py-2 rounded-lg ${
                  currentStep >= step.number
                    ? 'bg-teal-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                <i className={`${step.icon} w-5 h-5 flex items-center justify-center`}></i>
                <span className="hidden sm:block font-medium">{step.title}</span>
                <span className="sm:hidden font-medium">{step.number}</span>
              </div>
              {index < steps.length - 1 && <div className="w-8 h-px bg-gray-300 mx-2"></div>}
            </div>
          ))}
        </div>

        {/* Step 1 – Choose Template */}
        {currentStep === 1 && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
              Choisissez votre template
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className={`relative bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transition-all hover:shadow-xl ${
                    selectedTemplate === template.id ? 'ring-4 ring-teal-500' : ''
                  }`}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  {template.popular && (
                    <div className="absolute bg-orange-500 text-white text-xs font-bold px-3 py-1 m-4 rounded-full">
                      POPULAIRE
                    </div>
                  )}
                  <img
                    src={template.preview}
                    alt={template.name}
                    className="w-full h-64 object-cover object-top"
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 text-lg mb-2">{template.name}</h3>
                    <p className="text-gray-600 text-sm">{template.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <button
                onClick={nextStep}
                disabled={!selectedTemplate}
                className={`px-8 py-3 rounded-lg font-semibold whitespace-nowrap ${
                  selectedTemplate
                    ? 'bg-teal-600 text-white hover:bg-teal-700 cursor-pointer'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Continuer avec ce template
              </button>
            </div>
          </div>
        )}

        {/* Step 2 – Personal Info */}
        {currentStep === 2 && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
              Informations personnelles
            </h2>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="text-center mb-6">
                <div className="w-32 h-32 mx-auto rounded-full bg-gray-200 flex items-center justify-center overflow-hidden mb-4">
                  {formData.personalInfo.photo ? (
                    <img
                      src={formData.personalInfo.photo}
                      alt="Photo de profil"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <i className="ri-user-line text-4xl text-gray-400"></i>
                  )}
                </div>
                <label className="cursor-pointer bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  Ajouter une photo
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                  <input
                    type="text"
                    value={formData.personalInfo.firstName}
                    onChange={(e) => updatePersonalInfo('firstName', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Votre prénom"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                  <input
                    type="text"
                    value={formData.personalInfo.lastName}
                    onChange={(e) => updatePersonalInfo('lastName', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.personalInfo.email}
                    onChange={(e) => updatePersonalInfo('email', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="votre.email@exemple.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    value={formData.personalInfo.phone}
                    onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="+225 01 02 03 04 05"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                  <input
                    type="text"
                    value={formData.personalInfo.address}
                    onChange={(e) => updatePersonalInfo('address', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Votre adresse"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
                  <select
                    value={formData.personalInfo.city}
                    onChange={(e) => updatePersonalInfo('city', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8"
                  >
                    <option value="">Sélectionner une ville</option>
                    <option value="Abidjan">Abidjan</option>
                    <option value="Bouaké">Bouaké</option>
                    <option value="Yamoussoukro">Yamoussoukro</option>
                    <option value="Korhogo">Korhogo</option>
                    <option value="San-Pédro">San-Pédro</option>
                    <option value="Daloa">Daloa</option>
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Résumé professionnel
                </label>
                <textarea
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  rows={4}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                  placeholder="Décrivez brièvement votre profil professionnel..."
                />
                <p className="text-sm text-gray-500 mt-1">
                  {formData.summary.length}/500 caractères
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 3 – Experience */}
        {currentStep === 3 && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
              Expérience professionnelle
            </h2>
            <div className="bg-white rounded-xl shadow-lg p-8">
              {formData.experience.map((exp, index) => (
                <div key={index} className="mb-6 p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-gray-900">Expérience {index + 1}</h3>
                    <button
                      onClick={() => removeExperience(index)}
                      className="text-red-600 hover:text-red-800 cursor-pointer"
                    >
                      <i className="ri-delete-bin-line w-5 h-5 flex items-center justify-center"></i>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Entreprise</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateExperience(index, 'company', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="Nom de l'entreprise"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Poste</label>
                      <input
                        type="text"
                        value={exp.position}
                        onChange={(e) => updateExperience(index, 'position', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="Intitulé du poste"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date de début</label>
                      <input
                        type="month"
                        value={exp.startDate}
                        onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date de fin</label>
                      <input
                        type="month"
                        value={exp.endDate}
                        onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
                        disabled={exp.current}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent disabled:bg-gray-100"
                      />
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={exp.current}
                        onChange={(e) => updateExperience(index, 'current', e.target.checked)}
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700">Poste actuel</span>
                    </label>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={exp.description}
                      onChange={(e) => updateExperience(index, 'description', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                      placeholder="Décrivez vos missions et réalisations..."
                    />
                  </div>
                </div>
              ))}
              
              <button
                onClick={addExperience}
                className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors cursor-pointer"
              >
                <i className="ri-add-line w-5 h-5 flex items-center justify-center mr-2 inline-block"></i>
                Ajouter une expérience
              </button>
            </div>
          </div>
        )}

        {/* Step 4 – Education */}
        {currentStep === 4 && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
              Formation
            </h2>
            <div className="bg-white rounded-xl shadow-lg p-8">
              {formData.education.map((edu, index) => (
                <div key={index} className="mb-6 p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-gray-900">Formation {index + 1}</h3>
                    <button
                      onClick={() => removeEducation(index)}
                      className="text-red-600 hover:text-red-800 cursor-pointer"
                    >
                      <i className="ri-delete-bin-line w-5 h-5 flex items-center justify-center"></i>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">École/Université</label>
                      <input
                        type="text"
                        value={edu.school}
                        onChange={(e) => updateEducation(index, 'school', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="Nom de l'établissement"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Diplôme</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="Intitulé du diplôme"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date de début</label>
                      <input
                        type="month"
                        value={edu.startDate}
                        onChange={(e) => updateEducation(index, 'startDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date de fin</label>
                      <input
                        type="month"
                        value={edu.endDate}
                        onChange={(e) => updateEducation(index, 'endDate', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={edu.description}
                      onChange={(e) => updateEducation(index, 'description', e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                      placeholder="Spécialisation, mention, projets..."
                    />
                  </div>
                </div>
              ))}
              
              <button
                onClick={addEducation}
                className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors cursor-pointer"
              >
                <i className="ri-add-line w-5 h-5 flex items-center justify-center mr-2 inline-block"></i>
                Ajouter une formation
              </button>
            </div>
          </div>
        )}

        {/* Step 5 – Skills & Languages */}
        {currentStep === 5 && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
              Compétences et Langues
            </h2>
            <div className="bg-white rounded-xl shadow-lg p-8">
              {/* Skills Section */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Compétences</h3>
                {formData.skills.map((skill, index) => (
                  <div key={index} className="flex items-center space-x-4 mb-4">
                    <input
                      type="text"
                      value={skill.name}
                      onChange={(e) => updateSkill(index, 'name', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="Nom de la compétence"
                    />
                    <select
                      value={skill.level}
                      onChange={(e) => updateSkill(index, 'level', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8"
                    >
                      <option value="Débutant">Débutant</option>
                      <option value="Intermédiaire">Intermédiaire</option>
                      <option value="Avancé">Avancé</option>
                      <option value="Expert">Expert</option>
                    </select>
                    <button
                      onClick={() => removeSkill(index)}
                      className="text-red-600 hover:text-red-800 cursor-pointer"
                    >
                      <i className="ri-delete-bin-line w-5 h-5 flex items-center justify-center"></i>
                    </button>
                  </div>
                ))}
                <button
                  onClick={addSkill}
                  className="w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors cursor-pointer"
                >
                  <i className="ri-add-line w-5 h-5 flex items-center justify-center mr-2 inline-block"></i>
                  Ajouter une compétence
                </button>
              </div>

              {/* Languages Section */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Langues</h3>
                {formData.languages.map((language, index) => (
                  <div key={index} className="flex items-center space-x-4 mb-4">
                    <input
                      type="text"
                      value={language.name}
                      onChange={(e) => updateLanguage(index, 'name', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="Nom de la langue"
                    />
                    <select
                      value={language.level}
                      onChange={(e) => updateLanguage(index, 'level', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8"
                    >
                      <option value="Débutant">Débutant</option>
                      <option value="Intermédiaire">Intermédiaire</option>
                      <option value="Courant">Courant</option>
                      <option value="Natif">Natif</option>
                    </select>
                    <button
                      onClick={() => removeLanguage(index)}
                      className="text-red-600 hover:text-red-800 cursor-pointer"
                    >
                      <i className="ri-delete-bin-line w-5 h-5 flex items-center justify-center"></i>
                    </button>
                  </div>
                ))}
                <button
                  onClick={addLanguage}
                  className="w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors cursor-pointer"
                >
                  <i className="ri-add-line w-5 h-5 flex items-center justify-center mr-2 inline-block"></i>
                  Ajouter une langue
                </button>
              </div>

              {/* Hobbies Section */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Centres d'intérêt</h3>
                <textarea
                  value={formData.hobbies}
                  onChange={(e) => setFormData({ ...formData, hobbies: e.target.value })}
                  rows={3}
                  maxLength={300}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                  placeholder="Vos centres d'intérêt, loisirs, activités..."
                />
                <p className="text-sm text-gray-500 mt-1">
                  {formData.hobbies.length}/300 caractères
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 6 – Finalisation */}
        {currentStep === 6 && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
              Votre CV est prêt !
            </h2>
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-check-line text-3xl text-green-600"></i>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Félicitations ! Votre CV est terminé
              </h3>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Votre CV professionnel a été créé avec succès. Vous pouvez maintenant le
                sauvegarder, le télécharger ou l'envoyer au super admin pour révision.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <button
                  onClick={saveCV}
                  disabled={loading}
                  className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors cursor-pointer font-semibold whitespace-nowrap flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <i className="ri-save-line w-5 h-5 flex items-center justify-center"></i>
                  <span>{loading ? 'Sauvegarde...' : 'Sauvegarder le CV'}</span>
                </button>
                
                <button
                  onClick={downloadCV}
                  className="px-8 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-semibold whitespace-nowrap flex items-center justify-center space-x-2"
                >
                  <i className="ri-download-line w-5 h-5 flex items-center justify-center"></i>
                  <span>Télécharger</span>
                </button>
                
                <button
                  onClick={sendToAdmin}
                  className="px-8 py-3 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors cursor-pointer font-semibold whitespace-nowrap flex items-center justify-center space-x-2"
                >
                  <i className="ri-send-plane-line w-5 h-5 flex items-center justify-center"></i>
                  <span>Envoyer au super admin</span>
                </button>
              </div>

              {!user && (
                <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <i className="ri-information-line w-5 h-5 flex items-center justify-center text-yellow-600"></i>
                    <span className="font-medium text-yellow-800">Information</span>
                  </div>
                  <p className="text-yellow-700 text-sm">
                    Connectez-vous pour sauvegarder votre CV et le retrouver plus tard.
                  </p>
                </div>
              )}

              <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <i className="ri-lightbulb-line w-5 h-5 flex items-center justify-center text-blue-600"></i>
                  <span className="font-medium text-blue-800">Conseil</span>
                </div>
                <p className="text-blue-700 text-sm">
                  Envoyez votre CV au super admin pour bénéficier de conseils personnalisés et
                  d'améliorations professionnelles gratuites.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        {currentStep > 1 && currentStep < 6 && (
          <div className="flex justify-center space-x-4 mt-8">
            <button
              onClick={prevStep}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              Précédent
            </button>
            <button
              onClick={nextStep}
              className="px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              Suivant
            </button>
          </div>
        )}
      </div>

      <Footer />
      <ChatBot />
    </div>
  );
}
