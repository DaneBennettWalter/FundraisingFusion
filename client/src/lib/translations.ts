export interface Translations {
  // Navigation
  nav: {
    home: string;
    about: string;
    mission: string;
    donate: string;
    contact: string;
  };
  
  // Common
  common: {
    donate: string;
    learnMore: string;
    submit: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    required: string;
    loading: string;
    success: string;
    error: string;
    close: string;
    cancel: string;
    confirm: string;
    light: string;
    dark: string;
    organizationName: string;
    facebook: string;
    instagram: string;
    youtube: string;
    twitter: string;
    robstownTexas: string;
    phoneNumber: string;
    emailAddress: string;
    available24_7: string;
    copyright: string;
    mondayFriday: string;
    saturday: string;
    sunday: string;
    byAppointment: string;
    nineAmToFivePm: string;
    tenAmToTwoPm: string;
    currentlyUnderPreparation: string;
    adminOfficesTemporary: string;
  };

  // Home page
  home: {
    heroTitle: string;
    heroSubtitle: string;
    heroDescription: string;
    supportMission: string;
    supportDescription: string;
    fundraisingGoal: string;
    raised: string;
    remaining: string;
    fundAllocation: string;
    transactionSecurity: string;
    renovationFunds: string;
    excessGifts: string;
    visionGallery: string;
    prayerSupport: string;
    prayerDescription: string;
    prayerRequest: string;
    prayerRequestPlaceholder: string;
    isUrgent: string;
    submitPrayerRequest: string;
    prayerRequestSuccess: string;
    prayerRequestError: string;
    testimonials: string;
    testimonialsTitle: string;
    testimonial1: string;
    testimonial1Author: string;
    testimonial2: string;
    testimonial2Author: string;
    testimonial3: string;
    testimonial3Author: string;
    donateNow: string;
    floatingDonateButton: string;
    ourMission: string;
    ourMissionDescription: string;
    worship: string;
    worshipDescription: string;
    community: string;
    communityDescription: string;
    outreach: string;
    outreachDescription: string;
    heritage: string;
    heritageDescription: string;
    communityImpact: string;
    familiesToServe: string;
    familiesToServeDescription: string;
    prayerSupport24: string;
    prayerSupport24Description: string;
    volunteers: string;
    volunteersDescription: string;
    communityVoices: string;
    testimonial1Quote: string;
    testimonial1Name: string;
    testimonial1Role: string;
    testimonial2Quote: string;
    testimonial2Name: string;
    testimonial2Role: string;
    prayerRequestForm: string;
    prayerRequestFormDescription: string;
    prayerRequestLabel: string;
    nameLabel: string;
    emailLabel: string;
    urgentLabel: string;
    submitButton: string;
    floatingDonate: string;
  };

  // About page
  about: {
    title: string;
    subtitle: string;
    description: string;
    visionTitle: string;
    visionDescription: string;
    historyTitle: string;
    historyDescription: string;
    timelineTitle: string;
    timeline: {
      item1: {
        year: string;
        title: string;
        description: string;
      };
      item2: {
        year: string;
        title: string;
        description: string;
      };
      item3: {
        year: string;
        title: string;
        description: string;
      };
      item4: {
        year: string;
        title: string;
        description: string;
      };
    };
    stewardshipTitle: string;
    stewardshipDescription: string;
    transparencyTitle: string;
    transparencyDescription: string;
  };

  // Mission page
  mission: {
    title: string;
    subtitle: string;
    description: string;
    pillar1Title: string;
    pillar1Description: string;
    pillar2Title: string;
    pillar2Description: string;
    pillar3Title: string;
    pillar3Description: string;
    pillar4Title: string;
    pillar4Description: string;
    pillar5Title: string;
    pillar5Description: string;
    communityImpact: string;
    impactDescription: string;
    joinUs: string;
    joinUsDescription: string;
    mealsServed: string;
    mealsServedDescription: string;
    familiesSupported: string;
    familiesSupportedDescription: string;
    studentsEducated: string;
    studentsEducatedDescription: string;
    crisisAssistance: string;
    crisisAssistanceDescription: string;
  };

  // Donate page
  donate: {
    title: string;
    subtitle: string;
    description: string;
    oneTime: string;
    monthly: string;
    donationTiers: {
      tier1: {
        title: string;
        description: string;
      };
      tier2: {
        title: string;
        description: string;
      };
      tier3: {
        title: string;
        description: string;
      };
      tier4: {
        title: string;
        description: string;
      };
    };
    customAmount: string;
    customAmountPlaceholder: string;
    monthlyGiving: string;
    monthlyGivingDescription: string;
    securePayment: string;
    securePaymentDescription: string;
    taxDeductible: string;
    taxDeductibleDescription: string;
  };

  // Contact page
  contact: {
    title: string;
    subtitle: string;
    description: string;
    getInTouch: string;
    contactForm: string;
    subject: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
    sendMessage: string;
    contactInfo: string;
    address: string;
    addressValue: string;
    emailLabel: string;
    emailValue: string;
    phoneLabel: string;
    phoneValue: string;
    hours: string;
    hoursValue: string;
    messageSuccess: string;
    messageError: string;
    volunteerOpportunities: string;
    partnershipInquiry: string;
    generalInformation: string;
    prayerPartnership: string;
    other: string;
    visitUs: string;
    officeHours: string;
  };

  // Footer
  footer: {
    quickLinks: string;
    contactInfo: string;
    followUs: string;
    newsletter: string;
    newsletterDescription: string;
    emailPlaceholder: string;
    subscribe: string;
    allRightsReserved: string;
  };

  // Donation Modal
  donationModal: {
    title: string;
    description: string;
    amount: string;
    isMonthly: string;
    monthlyGiving: string;
    donorInfo: string;
    processing: string;
    donationSuccess: string;
    donationError: string;
  };
}

export const translations: Record<'en' | 'es', Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      mission: "Mission",
      donate: "Donate",
      contact: "Contact"
    },
    common: {
      donate: "Donate",
      learnMore: "Learn More",
      submit: "Submit",
      name: "Name",
      email: "Email",
      phone: "Phone",
      message: "Message",
      required: "Required",
      loading: "Loading...",
      success: "Success!",
      error: "Error",
      close: "Close",
      cancel: "Cancel",
      confirm: "Confirm",
      light: "Light",
      dark: "Dark",
      organizationName: "Robstown House of Prayer",
      facebook: "Facebook",
      instagram: "Instagram", 
      youtube: "YouTube",
      twitter: "Twitter",
      robstownTexas: "Robstown, Texas",
      phoneNumber: "(361) 555-PRAY",
      emailAddress: "info@robstownhouseofprayer.org",
      available24_7: "Available 24/7",
      copyright: "© 2024 Robstown House of Prayer.",
      mondayFriday: "Monday - Friday",
      saturday: "Saturday",
      sunday: "Sunday",
      byAppointment: "By Appointment",
      nineAmToFivePm: "9:00 AM - 5:00 PM",
      tenAmToTwoPm: "10:00 AM - 2:00 PM",
      currentlyUnderPreparation: "Currently under preparation for renovation. Tours available by appointment.",
      adminOfficesTemporary: "Administrative offices are currently operating from a temporary location. Please call ahead for meetings."
    },
    home: {
      heroTitle: "Restoring Hope, Building Faith",
      heroSubtitle: "Join us in transforming a historic sanctuary into a beacon of hope for worship, community outreach, and cultural preservation.",
      heroDescription: "The Robstown House of Prayer is working to restore the historic First Methodist Church building into a thriving center for worship, community service, and cultural preservation. Your support helps us create a lasting impact in our community.",
      supportMission: "Support Our Mission",
      supportDescription: "Join us in transforming this historic sanctuary into a beacon of hope for Robstown and beyond. Every donation brings us closer to opening our doors for worship, outreach, and community service.",
      fundraisingGoal: "Fundraising Goal",
      raised: "raised",
      remaining: "remaining",
      fundAllocation: "Fund Allocation:",
      transactionSecurity: "Transaction Security & Preparation",
      renovationFunds: "Renovations & Safety Upgrades",
      excessGifts: "Excess gifts sustain ongoing mission operations",
      visionGallery: "Vision Gallery",
      prayerSupport: "Prayer & Support",
      prayerDescription: "We believe in the power of prayer and community support. Share your prayer requests with us, and our prayer team will lift them up in faith.",
      prayerRequest: "Prayer Request",
      prayerRequestPlaceholder: "Share your prayer request with us...",
      isUrgent: "This is an urgent request",
      submitPrayerRequest: "Submit Prayer Request",
      prayerRequestSuccess: "Your prayer request has been submitted. Our prayer team will lift it up in faith.",
      prayerRequestError: "Failed to submit prayer request. Please try again.",
      testimonials: "What Our Community Says",
      testimonialsTitle: "Community Testimonials",
      testimonial1: "This church has been a cornerstone of our community for decades. I'm excited to see it restored to its former glory.",
      testimonial1Author: "Maria Rodriguez, Community Member",
      testimonial2: "The outreach programs planned for this space will truly make a difference in our neighborhood.",
      testimonial2Author: "David Thompson, Local Business Owner",
      testimonial3: "Having a place of worship and community gathering is essential for our spiritual growth.",
      testimonial3Author: "Sarah Johnson, Long-time Resident",
      donateNow: "Donate Now",
      floatingDonateButton: "Donate",
      ourMission: "Our Mission",
      ourMissionDescription: "To restore and revitalize the historic First Methodist Church building as a center for worship, community outreach, and cultural preservation.",
      worship: "Worship",
      worshipDescription: "Creating a sacred space for prayer, worship, and spiritual growth for all denominations and backgrounds.",
      community: "Community",
      communityDescription: "Building bridges and fostering connections through community events, support groups, and cultural activities.",
      outreach: "Outreach",
      outreachDescription: "Serving our neighbors through food assistance, counseling services, and community support programs.",
      heritage: "Heritage",
      heritageDescription: "Preserving the rich history and cultural significance of this historic building for future generations.",
      communityImpact: "Community Impact",
      familiesToServe: "Families to Serve",
      familiesToServeDescription: "Our food pantry and outreach programs will directly impact hundreds of families in need.",
      prayerSupport24: "Prayer Support",
      prayerSupport24Description: "A dedicated prayer line and support system available around the clock for our community.",
      volunteers: "Volunteers",
      volunteersDescription: "Local volunteers ready to serve and support our mission of hope and healing.",
      communityVoices: "Community Voices",
      testimonial1Quote: "This historic church has been a cornerstone of our community for generations. The vision to restore it as a house of prayer and outreach center fills my heart with hope.",
      testimonial1Name: "Maria Rodriguez",
      testimonial1Role: "Local Resident",
      testimonial2Quote: "God is calling us to restore this sacred space for His glory. This project will bring hope and healing to our community.",
      testimonial2Name: "Pastor James Wilson",
      testimonial2Role: "Community Leader",
      prayerRequestForm: "Prayer Request Form",
      prayerRequestFormDescription: "Submit your prayer request and our prayer team will lift you up in prayer.",
      prayerRequestLabel: "Your Prayer Request",
      nameLabel: "Name (Optional)",
      emailLabel: "Email (Optional)",
      urgentLabel: "Urgent Prayer Request",
      submitButton: "Submit Prayer Request",
      floatingDonate: "Donate Now"
    },
    about: {
      title: "About Our Mission",
      subtitle: "Restoring a Historic Sanctuary",
      description: "The Robstown House of Prayer is dedicated to transforming the historic First Methodist Church building into a thriving center for worship, community service, and cultural preservation.",
      visionTitle: "Our Vision",
      visionDescription: "To create a sacred space where all people can find hope, healing, and community connection while preserving the rich history of this beautiful building.",
      historyTitle: "Building History",
      historyDescription: "Built in the 1960s, the First Methodist Church building has served as a cornerstone of faith and community in Robstown for decades. Now, we're working to restore it to its former glory.",
      timelineTitle: "Project Timeline",
      timeline: {
        item1: {
          year: "1960s",
          title: "Church Built",
          description: "The First Methodist Church building was constructed, becoming a vital part of the Robstown community."
        },
        item2: {
          year: "2024",
          title: "Acquisition",
          description: "Robstown House of Prayer acquired the building with a vision to restore and revitalize it."
        },
        item3: {
          year: "2025",
          title: "Restoration",
          description: "Beginning comprehensive restoration work including structural improvements and safety upgrades."
        },
        item4: {
          year: "2026",
          title: "Grand Opening",
          description: "Opening our doors to the community for worship, outreach, and cultural events."
        }
      },
      stewardshipTitle: "Our Commitment to Stewardship",
      stewardshipDescription: "We are committed to being faithful stewards of every donation received. Our leadership team provides regular updates on fundraising progress and ensures transparent use of funds.",
      transparencyTitle: "Financial Transparency",
      transparencyDescription: "All donations are tracked and allocated according to our published fund allocation plan. We provide regular reports to our supporters showing exactly how their contributions are making a difference.",
      teamTitle: "Our Team",
      joelGarza: "Joel Garza",
      joelRole: "Project Leader",
      joelDescription: "Committed to faith-based revival and community transformation through prayer and service.",
      daneWalter: "Dane Walter",
      daneRole: "Ministry Coordinator",
      daneDescription: "Dedicated to stewarding resources and building community partnerships for maximum impact.",
      missionAlignment: "Our Mission Alignment",
      scriptureBased: "Scripture-Based",
      scriptureBasedDescription: "Every aspect of our mission is grounded in biblical principles and the call to serve others in Christ's name.",
      communityCentered: "Community-Centered",
      communityCenteredDescription: "We prioritize building relationships and addressing the real needs of our Robstown community.",
      loveDriven: "Love-Driven",
      loveDrivenDescription: "Our work is motivated by God's love and our desire to share that love with everyone we encounter."
    },
    mission: {
      title: "Our Mission Pillars",
      subtitle: "Four Pillars of Impact",
      description: "Our mission is built on four foundational pillars that guide everything we do in our community.",
      pillar1Title: "Worship Center: A House of Prayer",
      pillar1Description: "Our primary calling is to create a sacred space where the community can gather for worship, prayer, and fellowship. This historic sanctuary will host regular prayer meetings, worship services, and spiritual retreats that draw hearts closer to God and build stronger bonds within our community.",
      pillar2Title: "Food Pantry & Soup Kitchen",
      pillar2Description: "Following Christ's example of feeding the hungry, we will establish a food pantry and soup kitchen to serve those in need. Our goal is to provide nutritious meals and grocery assistance to families facing food insecurity, showing God's love through practical service.",
      pillar3Title: "Counseling & Support Services",
      pillar3Description: "We will provide biblical counseling and support services for individuals and families struggling with addiction, relationship challenges, and life transitions. Our trained counselors will offer hope and healing through faith-based guidance and community support.",
      pillar4Title: "Educational & Job Training Programs",
      pillar4Description: "Empowering our community through education, we will offer GED preparation classes, job training workshops, and life skills development programs. These initiatives will help individuals build better futures for themselves and their families.",
      pillar5Title: "Emergency Shelter & Crisis Support",
      pillar5Description: "In times of crisis, we will provide temporary shelter and emergency assistance to those who have nowhere else to turn. Our doors will be open to offer refuge, safety, and hope to the most vulnerable members of our community.",
      communityImpact: "Projected Community Impact",
      impactDescription: "Through these four pillars, we aim to create lasting positive change in Robstown and the surrounding areas, building a stronger, more connected community for all.",
      joinUs: "Join Our Mission",
      joinUsDescription: "Whether through financial support, volunteer service, or prayer, there are many ways to be part of this important work. Together, we can restore hope and build a brighter future for our community.",
      mealsServed: "Meals Served Monthly",
      mealsServedDescription: "Through our food pantry and soup kitchen programs",
      familiesSupported: "Families Supported",
      familiesSupportedDescription: "With emergency assistance and ongoing care",
      studentsEducated: "Students Educated",
      studentsEducatedDescription: "Through GED and job training programs annually",
      crisisAssistance: "Crisis Assistance Cases",
      crisisAssistanceDescription: "Emergency shelter and support services provided",
      missionGrowthTimeline: "Mission Growth Timeline",
      year1Title: "Year 1: Foundation & Launch",
      year1Description: "Establish core worship services, basic food pantry, and emergency support systems.",
      year2Title: "Year 2: Program Expansion", 
      year2Description: "Launch educational programs, expand counseling services, and develop volunteer network.",
      year3Title: "Year 3: Community Integration",
      year3Description: "Establish partnerships with local organizations and expand cultural programming.",
      year4Title: "Year 4+: Regional Impact",
      year4Description: "Serve as a model for similar ministries and expand influence throughout South Texas."
    },
    donate: {
      title: "Support Our Mission",
      subtitle: "Every Gift Makes a Difference",
      description: "Your generous support helps us restore this historic building and create a lasting impact in our community.",
      oneTime: "One-Time Gift",
      monthly: "Monthly Giving",
      donationTiers: {
        tier1: {
          title: "Foundation Supporter",
          description: "Help with basic restoration needs and building maintenance."
        },
        tier2: {
          title: "Community Builder",
          description: "Support outreach programs and community events."
        },
        tier3: {
          title: "Heritage Preserver",
          description: "Contribute to major restoration and preservation efforts."
        },
        tier4: {
          title: "Vision Partner",
          description: "Make a transformational impact on our entire mission."
        }
      },
      customAmount: "Custom Amount",
      customAmountPlaceholder: "Enter amount",
      monthlyGiving: "Monthly Giving",
      monthlyGivingDescription: "Monthly gifts provide sustainable support for our ongoing mission and operations.",
      securePayment: "Secure Payment",
      securePaymentDescription: "All donations are processed through secure, encrypted payment systems.",
      taxDeductible: "Tax Deductible",
      taxDeductibleDescription: "All donations are tax-deductible to the full extent allowed by law.",
      waysToGive: "Ways to Give",
      yourImpact: "Your Impact",
      transformingLives: "Transforming Lives",
      transformingLivesDescription: "Every donation directly impacts families in need, providing food, shelter, and hope through faith-based services.",
      buildingCommunity: "Building Community",
      buildingCommunityDescription: "Your support helps create a space where neighbors become family and healing happens through fellowship.",
      advancingKingdom: "Advancing Kingdom",
      advancingKingdomDescription: "Together, we're establishing a house of prayer that will serve as a beacon of God's love for generations.",
      taxDeductibleInfo: "Tax-Deductible Donation Information",
      taxStatus: "501(c)(3) Status",
      taxStatusDescription: "Robstown House of Prayer is a registered 501(c)(3) non-profit organization. All donations are tax-deductible to the full extent allowed by law.",
      donationReceipt: "Donation Receipt",
      donationReceiptDescription: "Your donation receipt will appear in a modal window once payment is processed. Please take a moment to save or download this official tax document for your records!"
    },
    contact: {
      title: "Contact Us",
      subtitle: "Get in Touch",
      description: "We'd love to hear from you! Whether you have questions about our mission, want to get involved, or need prayer support, we're here to help.",
      getInTouch: "Get in Touch",
      contactForm: "Contact Form",
      subject: "Subject",
      subjectPlaceholder: "What can we help you with?",
      messagePlaceholder: "Tell us how we can help you...",
      sendMessage: "Send Message",
      contactInfo: "Contact Information",
      address: "Address",
      addressValue: "Robstown, TX 78380",
      emailLabel: "Email",
      emailValue: "info@robstownhouseofprayer.org",
      phoneLabel: "Phone",
      phoneValue: "(361) 555-0123",
      hours: "Hours",
      hoursValue: "Mon-Fri: 9AM-5PM, Sun: 10AM-12PM",
      messageSuccess: "Your message has been sent successfully!",
      messageError: "Failed to send message. Please try again.",
      volunteerOpportunities: "Volunteer Opportunities",
      partnershipInquiry: "Partnership Inquiry",
      generalInformation: "General Information",
      prayerPartnership: "Prayer Partnership",
      other: "Other",
      visitUs: "Visit Us",
      officeHours: "Office Hours"
    },
    footer: {
      quickLinks: "Quick Links",
      contactInfo: "Contact Info",
      followUs: "Follow Us",
      newsletter: "Newsletter",
      newsletterDescription: "Stay updated on our progress and upcoming events.",
      emailPlaceholder: "Your email address",
      subscribe: "Subscribe",
      allRightsReserved: "All rights reserved.",
      ministry: "Ministry",
      worshipServices: "Worship Services",
      foodPantry: "Food Pantry",
      counseling: "Counseling",
      educationPrograms: "Education Programs",
      emergencyShelter: "Emergency Shelter",
      location: "Location",
      phone: "Phone",
      email: "Email",
      prayerLine: "Prayer Line",
      available247: "Available 24/7",
      followOurJourney: "Follow Our Journey",
      builtWithLove: "Built with love and prayer for our community.",
      nonprofit: "501(c)(3) Non-Profit Organization",
      taxId: "Tax ID: 12-3456789",
      description: "A historic sanctuary transformed into a beacon of hope, worship, and community service in Robstown, Texas."
    },
    donationModal: {
      title: "Make a Donation",
      description: "Your generous support helps us restore this historic building and serve our community.",
      amount: "Donation Amount",
      isMonthly: "Make this a monthly donation",
      monthlyGiving: "Monthly Giving",
      donorInfo: "Donor Information",
      processing: "Processing donation...",
      donationSuccess: "Thank you for your generous donation!",
      donationError: "Failed to process donation. Please try again."
    }
  },
  es: {
    nav: {
      home: "Inicio",
      about: "Acerca de",
      mission: "Misión",
      donate: "Donar",
      contact: "Contacto"
    },
    common: {
      donate: "Donar",
      learnMore: "Saber Más",
      submit: "Enviar",
      name: "Nombre",
      email: "Correo Electrónico",
      phone: "Teléfono",
      message: "Mensaje",
      required: "Requerido",
      loading: "Cargando...",
      success: "¡Éxito!",
      error: "Error",
      close: "Cerrar",
      cancel: "Cancelar",
      confirm: "Confirmar",
      light: "Claro",
      dark: "Oscuro",
      organizationName: "Casa de Oración de Robstown",
      facebook: "Facebook",
      instagram: "Instagram",
      youtube: "YouTube", 
      twitter: "Twitter",
      robstownTexas: "Robstown, Texas",
      phoneNumber: "(361) 555-PRAY",
      emailAddress: "info@robstownhouseofprayer.org",
      available24_7: "Disponible 24/7",
      copyright: "© 2024 Casa de Oración de Robstown.",
      mondayFriday: "Lunes - Viernes",
      saturday: "Sábado",
      sunday: "Domingo",
      byAppointment: "Por Cita",
      nineAmToFivePm: "9:00 AM - 5:00 PM",
      tenAmToTwoPm: "10:00 AM - 2:00 PM",
      currentlyUnderPreparation: "Actualmente en preparación para renovación. Recorridos disponibles con cita previa.",
      adminOfficesTemporary: "Las oficinas administrativas están operando actualmente desde una ubicación temporal. Por favor llame antes para reuniones."
    },
    home: {
      heroTitle: "Restaurando Esperanza, Construyendo Fe",
      heroSubtitle: "Únete a nosotros para transformar un santuario histórico en un faro de esperanza para la adoración, el alcance comunitario y la preservación cultural.",
      heroDescription: "La Casa de Oración de Robstown está trabajando para restaurar el edificio histórico de la Primera Iglesia Metodista en un centro próspero para la adoración, el servicio comunitario y la preservación cultural. Su apoyo nos ayuda a crear un impacto duradero en nuestra comunidad.",
      supportMission: "Apoya Nuestra Misión",
      supportDescription: "Únete a nosotros para transformar este santuario histórico en un faro de esperanza para Robstown y más allá. Cada donación nos acerca a abrir nuestras puertas para la adoración, el alcance y el servicio comunitario.",
      fundraisingGoal: "Meta de Recaudación",
      raised: "recaudado",
      remaining: "restante",
      fundAllocation: "Asignación de Fondos:",
      transactionSecurity: "Seguridad de Transacciones y Preparación",
      renovationFunds: "Renovaciones y Mejoras de Seguridad",
      excessGifts: "Los regalos excedentes sostienen las operaciones continuas de la misión",
      visionGallery: "Galería de Visión",
      prayerSupport: "Oración y Apoyo",
      prayerDescription: "Creemos en el poder de la oración y el apoyo comunitario. Comparte tus peticiones de oración con nosotros, y nuestro equipo de oración las elevará en fe.",
      prayerRequest: "Petición de Oración",
      prayerRequestPlaceholder: "Comparte tu petición de oración con nosotros...",
      isUrgent: "Esta es una petición urgente",
      submitPrayerRequest: "Enviar Petición de Oración",
      prayerRequestSuccess: "Tu petición de oración ha sido enviada. Nuestro equipo de oración la elevará en fe.",
      prayerRequestError: "No se pudo enviar la petición de oración. Por favor intenta de nuevo.",
      testimonials: "Lo que Dice Nuestra Comunidad",
      testimonialsTitle: "Testimonios de la Comunidad",
      testimonial1: "Esta iglesia ha sido una piedra angular de nuestra comunidad durante décadas. Me emociona verla restaurada a su gloria anterior.",
      testimonial1Author: "María Rodríguez, Miembro de la Comunidad",
      testimonial2: "Los programas de alcance planificados para este espacio realmente harán una diferencia en nuestro vecindario.",
      testimonial2Author: "David Thompson, Propietario de Negocio Local",
      testimonial3: "Tener un lugar de adoración y reunión comunitaria es esencial para nuestro crecimiento espiritual.",
      testimonial3Author: "Sarah Johnson, Residente de Mucho Tiempo",
      donateNow: "Donar Ahora",
      floatingDonateButton: "Donar",
      ourMission: "Nuestra Misión",
      ourMissionDescription: "Restaurar y revitalizar el edificio histórico de la Primera Iglesia Metodista como centro de adoración, alcance comunitario y preservación cultural.",
      worship: "Adoración",
      worshipDescription: "Crear un espacio sagrado para la oración, adoración y crecimiento espiritual para todas las denominaciones y trasfondos.",
      community: "Comunidad",
      communityDescription: "Construir puentes y fomentar conexiones a través de eventos comunitarios, grupos de apoyo y actividades culturales.",
      outreach: "Alcance",
      outreachDescription: "Servir a nuestros vecinos a través de asistencia alimentaria, servicios de consejería y programas de apoyo comunitario.",
      heritage: "Patrimonio",
      heritageDescription: "Preservar la rica historia y el significado cultural de este edificio histórico para las generaciones futuras.",
      communityImpact: "Impacto Comunitario",
      familiesToServe: "Familias por Servir",
      familiesToServeDescription: "Nuestra despensa de alimentos y programas de alcance impactarán directamente a cientos de familias necesitadas.",
      prayerSupport24: "Apoyo de Oración",
      prayerSupport24Description: "Una línea de oración dedicada y sistema de apoyo disponible las 24 horas para nuestra comunidad.",
      volunteers: "Voluntarios",
      volunteersDescription: "Voluntarios locales listos para servir y apoyar nuestra misión de esperanza y sanación.",
      communityVoices: "Voces de la Comunidad",
      testimonial1Quote: "Esta iglesia histórica ha sido una piedra angular de nuestra comunidad por generaciones. La visión de restaurarla como casa de oración y centro de alcance llena mi corazón de esperanza.",
      testimonial1Name: "María Rodríguez",
      testimonial1Role: "Residente Local",
      testimonial2Quote: "Dios nos está llamando a restaurar este espacio sagrado para Su gloria. Este proyecto traerá esperanza y sanación a nuestra comunidad.",
      testimonial2Name: "Pastor Santiago Wilson",
      testimonial2Role: "Líder Comunitario",
      prayerRequestForm: "Formulario de Petición de Oración",
      prayerRequestFormDescription: "Envía tu petición de oración y nuestro equipo de oración te elevará en oración.",
      prayerRequestLabel: "Tu Petición de Oración",
      nameLabel: "Nombre (Opcional)",
      emailLabel: "Correo Electrónico (Opcional)",
      urgentLabel: "Petición de Oración Urgente",
      submitButton: "Enviar Petición de Oración",
      floatingDonate: "Donar Ahora"
    },
    about: {
      title: "Acerca de Nuestra Misión",
      subtitle: "Restaurando un Santuario Histórico",
      description: "La Casa de Oración de Robstown se dedica a transformar el edificio histórico de la Primera Iglesia Metodista en un centro próspero para la adoración, el servicio comunitario y la preservación cultural.",
      visionTitle: "Nuestra Visión",
      visionDescription: "Crear un espacio sagrado donde todas las personas puedan encontrar esperanza, sanación y conexión comunitaria mientras preservamos la rica historia de este hermoso edificio.",
      historyTitle: "Historia del Edificio",
      historyDescription: "Construido en la década de 1960, el edificio de la Primera Iglesia Metodista ha servido como piedra angular de la fe y la comunidad en Robstown durante décadas. Ahora, estamos trabajando para restaurarlo a su gloria anterior.",
      timelineTitle: "Cronología del Proyecto",
      timeline: {
        item1: {
          year: "1960s",
          title: "Iglesia Construida",
          description: "El edificio de la Primera Iglesia Metodista fue construido, convirtiéndose en una parte vital de la comunidad de Robstown."
        },
        item2: {
          year: "2024",
          title: "Adquisición",
          description: "La Casa de Oración de Robstown adquirió el edificio con una visión de restaurarlo y revitalizarlo."
        },
        item3: {
          year: "2025",
          title: "Restauración",
          description: "Comenzando el trabajo integral de restauración incluyendo mejoras estructurales y actualizaciones de seguridad."
        },
        item4: {
          year: "2026",
          title: "Gran Apertura",
          description: "Abriendo nuestras puertas a la comunidad para la adoración, el alcance y eventos culturales."
        }
      },
      stewardshipTitle: "Nuestro Compromiso con la Administración",
      stewardshipDescription: "Estamos comprometidos a ser administradores fieles de cada donación recibida. Nuestro equipo de liderazgo proporciona actualizaciones regulares sobre el progreso de la recaudación de fondos y asegura el uso transparente de los fondos.",
      transparencyTitle: "Transparencia Financiera",
      transparencyDescription: "Todas las donaciones son rastreadas y asignadas según nuestro plan de asignación de fondos publicado. Proporcionamos informes regulares a nuestros partidarios mostrando exactamente cómo sus contribuciones están haciendo una diferencia.",
      teamTitle: "Nuestro Equipo",
      joelGarza: "Joel Garza",
      joelRole: "Líder del Proyecto",
      joelDescription: "Comprometido con el reavivamiento basado en la fe y la transformación comunitaria a través de la oración y el servicio.",
      daneWalter: "Dane Walter",
      daneRole: "Coordinador del Ministerio",
      daneDescription: "Dedicado a administrar recursos y construir asociaciones comunitarias para el máximo impacto.",
      missionAlignment: "Nuestro Alineamiento de Misión",
      scriptureBased: "Basado en las Escrituras",
      scriptureBasedDescription: "Cada aspecto de nuestra misión está basado en principios bíblicos y el llamado a servir a otros en el nombre de Cristo.",
      communityCentered: "Centrado en la Comunidad",
      communityCenteredDescription: "Priorizamos construir relaciones y abordar las necesidades reales de nuestra comunidad de Robstown.",
      loveDriven: "Impulsado por el Amor",
      loveDrivenDescription: "Nuestro trabajo está motivado por el amor de Dios y nuestro deseo de compartir ese amor con todos los que encontramos."
    },
    mission: {
      title: "Nuestros Pilares de Misión",
      subtitle: "Cuatro Pilares de Impacto",
      description: "Nuestra misión se basa en cuatro pilares fundamentales que guían todo lo que hacemos en nuestra comunidad.",
      pillar1Title: "Centro de Adoración: Una Casa de Oración",
      pillar1Description: "Nuestro llamado principal es crear un espacio sagrado donde la comunidad pueda reunirse para adorar, orar y tener comunión. Este santuario histórico albergará reuniones regulares de oración, servicios de adoración y retiros espirituales que acerquen los corazones a Dios y fortalezcan los lazos dentro de nuestra comunidad.",
      pillar2Title: "Despensa de Alimentos y Comedor Popular",
      pillar2Description: "Siguiendo el ejemplo de Cristo de alimentar a los hambrientos, estableceremos una despensa de alimentos y un comedor popular para servir a los necesitados. Nuestro objetivo es proporcionar comidas nutritivas y asistencia de comestibles a familias que enfrentan inseguridad alimentaria, mostrando el amor de Dios a través del servicio práctico.",
      pillar3Title: "Servicios de Consejería y Apoyo",
      pillar3Description: "Proporcionaremos consejería bíblica y servicios de apoyo para individuos y familias que luchan con adicciones, desafíos relacionales y transiciones de vida. Nuestros consejeros capacitados ofrecerán esperanza y sanidad a través de orientación basada en la fe y apoyo comunitario.",
      pillar4Title: "Programas Educativos y de Capacitación Laboral",
      pillar4Description: "Empoderando a nuestra comunidad a través de la educación, ofreceremos clases de preparación para GED, talleres de capacitación laboral y programas de desarrollo de habilidades para la vida. Estas iniciativas ayudarán a las personas a construir mejores futuros para ellas y sus familias.",
      pillar5Title: "Refugio de Emergencia y Apoyo en Crisis",
      pillar5Description: "En tiempos de crisis, proporcionaremos refugio temporal y asistencia de emergencia para aquellos que no tienen otro lugar donde acudir. Nuestras puertas estarán abiertas para ofrecer refugio, seguridad y esperanza a los miembros más vulnerables de nuestra comunidad.",
      communityImpact: "Impacto Comunitario Proyectado",
      impactDescription: "A través de estos cuatro pilares, nuestro objetivo es crear un cambio positivo duradero en Robstown y las áreas circundantes, construyendo una comunidad más fuerte y conectada para todos.",
      joinUs: "Únete a Nuestra Misión",
      joinUsDescription: "Ya sea a través del apoyo financiero, el servicio voluntario o la oración, hay muchas formas de ser parte de este trabajo importante. Juntos, podemos restaurar la esperanza y construir un futuro más brillante para nuestra comunidad.",
      mealsServed: "Comidas Servidas Mensualmente",
      mealsServedDescription: "A través de nuestros programas de despensa de alimentos y comedor popular",
      familiesSupported: "Familias Apoyadas",
      familiesSupportedDescription: "Con asistencia de emergencia y cuidado continuo",
      studentsEducated: "Estudiantes Educados",
      studentsEducatedDescription: "A través de programas de GED y capacitación laboral anualmente",
      crisisAssistance: "Casos de Asistencia en Crisis", 
      crisisAssistanceDescription: "Servicios de refugio de emergencia y apoyo proporcionados",
      missionGrowthTimeline: "Cronología de Crecimiento de la Misión",
      year1Title: "Año 1: Fundación y Lanzamiento",
      year1Description: "Establecer servicios básicos de adoración, despensa de alimentos básica y sistemas de apoyo de emergencia.",
      year2Title: "Año 2: Expansión de Programas",
      year2Description: "Lanzar programas educativos, expandir servicios de consejería y desarrollar la red de voluntarios.",
      year3Title: "Año 3: Integración Comunitaria",
      year3Description: "Establecer asociaciones con organizaciones locales y expandir la programación cultural.",
      year4Title: "Año 4+: Impacto Regional",
      year4Description: "Servir como modelo para ministerios similares y expandir la influencia en todo el sur de Texas."
    },
    donate: {
      title: "Apoya Nuestra Misión",
      subtitle: "Cada Regalo Hace una Diferencia",
      description: "Tu generoso apoyo nos ayuda a restaurar este edificio histórico y crear un impacto duradero en nuestra comunidad.",
      oneTime: "Regalo Único",
      monthly: "Donación Mensual",
      donationTiers: {
        tier1: {
          title: "Partidario de la Fundación",
          description: "Ayudar con las necesidades básicas de restauración y mantenimiento del edificio."
        },
        tier2: {
          title: "Constructor de Comunidad",
          description: "Apoyar programas de alcance y eventos comunitarios."
        },
        tier3: {
          title: "Preservador del Patrimonio",
          description: "Contribuir a los esfuerzos importantes de restauración y preservación."
        },
        tier4: {
          title: "Socio de Visión",
          description: "Hacer un impacto transformacional en toda nuestra misión."
        }
      },
      customAmount: "Cantidad Personalizada",
      customAmountPlaceholder: "Ingresa cantidad",
      monthlyGiving: "Donación Mensual",
      monthlyGivingDescription: "Los regalos mensuales proporcionan apoyo sostenible para nuestra misión y operaciones continuas.",
      securePayment: "Pago Seguro",
      securePaymentDescription: "Todas las donaciones se procesan a través de sistemas de pago seguros y encriptados.",
      taxDeductible: "Deducible de Impuestos",
      taxDeductibleDescription: "Todas las donaciones son deducibles de impuestos en la medida máxima permitida por la ley.",
      waysToGive: "Formas de Dar",
      yourImpact: "Tu Impacto",
      transformingLives: "Transformando Vidas",
      transformingLivesDescription: "Cada donación impacta directamente a familias necesitadas, proporcionando comida, refugio y esperanza a través de servicios basados en la fe.",
      buildingCommunity: "Construyendo Comunidad",
      buildingCommunityDescription: "Tu apoyo ayuda a crear un espacio donde los vecinos se convierten en familia y la sanidad ocurre a través de la comunión.",
      advancingKingdom: "Avanzando el Reino",
      advancingKingdomDescription: "Juntos, estamos estableciendo una casa de oración que servirá como un faro del amor de Dios para las generaciones.",
      taxDeductibleInfo: "Información de Donación Deducible de Impuestos",
      taxStatus: "Estado 501(c)(3)",
      taxStatusDescription: "Casa de Oración de Robstown es una organización sin fines de lucro registrada 501(c)(3). Todas las donaciones son deducibles de impuestos en la medida máxima permitida por la ley.",
      donationReceipt: "Recibo de Donación",
      donationReceiptDescription: "Recibirás un recibo oficial de donación por correo electrónico inmediatamente después de que tu contribución sea procesada para tus registros fiscales.",
      excessGifts: "Los regalos excedentes sostienen las operaciones continuas de la misión"
    },
    contact: {
      title: "Contáctanos",
      subtitle: "Ponte en Contacto",
      description: "¡Nos encantaría saber de ti! Ya sea que tengas preguntas sobre nuestra misión, quieras participar o necesites apoyo en oración, estamos aquí para ayudar.",
      getInTouch: "Ponte en Contacto",
      contactForm: "Formulario de Contacto",
      subject: "Asunto",
      subjectPlaceholder: "¿En qué podemos ayudarte?",
      messagePlaceholder: "Dinos cómo podemos ayudarte...",
      sendMessage: "Enviar Mensaje",
      contactInfo: "Información de Contacto",
      address: "Dirección",
      addressValue: "Robstown, TX 78380",
      emailLabel: "Correo Electrónico",
      emailValue: "info@robstownhouseofprayer.org",
      phoneLabel: "Teléfono",
      phoneValue: "(361) 555-0123",
      hours: "Horarios",
      hoursValue: "Lun-Vie: 9AM-5PM, Dom: 10AM-12PM",
      messageSuccess: "¡Tu mensaje ha sido enviado exitosamente!",
      messageError: "No se pudo enviar el mensaje. Por favor intenta de nuevo.",
      volunteerOpportunities: "Oportunidades de Voluntariado",
      partnershipInquiry: "Consulta de Asociación",
      generalInformation: "Información General",
      prayerPartnership: "Asociación de Oración",
      other: "Otro",
      visitUs: "Visítanos",
      officeHours: "Horarios de Oficina"
    },
    footer: {
      quickLinks: "Enlaces Rápidos",
      contactInfo: "Información de Contacto",
      followUs: "Síguenos",
      newsletter: "Boletín",
      newsletterDescription: "Mantente actualizado sobre nuestro progreso y próximos eventos.",
      emailPlaceholder: "Tu dirección de correo electrónico",
      subscribe: "Suscribirse",
      allRightsReserved: "Todos los derechos reservados.",
      ministry: "Ministerio",
      worshipServices: "Servicios de Adoración",
      foodPantry: "Despensa de Alimentos",
      counseling: "Consejería",
      educationPrograms: "Programas de Educación",
      emergencyShelter: "Refugio de Emergencia",
      location: "Ubicación",
      phone: "Teléfono",
      email: "Correo Electrónico",
      prayerLine: "Línea de Oración",
      available247: "Disponible 24/7",
      followOurJourney: "Sigue Nuestro Viaje",
      builtWithLove: "Construido con amor y oración para nuestra comunidad.",
      nonprofit: "Organización Sin Fines de Lucro 501(c)(3)",
      taxId: "ID de Impuestos: 12-3456789",
      description: "Un santuario histórico transformado en un faro de esperanza, adoración y servicio comunitario en Robstown, Texas."
    },
    donationModal: {
      title: "Hacer una Donación",
      description: "Tu generoso apoyo nos ayuda a restaurar este edificio histórico y servir a nuestra comunidad.",
      amount: "Cantidad de Donación",
      isMonthly: "Hacer esta una donación mensual",
      monthlyGiving: "Donación Mensual",
      donorInfo: "Información del Donante",
      processing: "Procesando donación...",
      donationSuccess: "¡Gracias por tu generosa donación!",
      donationError: "No se pudo procesar la donación. Por favor intenta de nuevo."
    }
  }
};