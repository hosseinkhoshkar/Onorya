export type Language = 'en' | 'de'

export const translations = {
  en: {
    hero: {
      title: 'Early-Warning Intelligence',
      subtitle: 'AI-Powered Insights',
      description: 'ONORYA provides predictive intelligence for human and organizational patterns, empowering you to stay ahead of emerging risks and opportunities.',
      cta: 'Get Started',
      ctaSecondary: 'Learn More'
    },
    nav: {
      features: 'Features',
      screenshots: 'Screenshots',
      testimonials: 'Testimonials',
      products: 'Products',
      faq: 'FAQ',
      contact: 'Contact'
    },
    features: {
      title: 'Intelligent Pattern Recognition',
      subtitle: 'Advanced AI capabilities designed for modern organizations',
      items: [
        {
          title: 'Predictive Analytics',
          description: 'Identify patterns before they become critical with advanced machine learning algorithms.'
        },
        {
          title: 'Real-Time Monitoring',
          description: 'Continuous surveillance of organizational and human behavioral patterns.'
        },
        {
          title: 'Risk Assessment',
          description: 'Quantify and prioritize potential risks with intelligent scoring systems.'
        },
        {
          title: 'Pattern Detection',
          description: 'Uncover hidden correlations and anomalies in complex datasets.'
        },
        {
          title: 'Smart Alerts',
          description: 'Receive intelligent notifications when critical thresholds are reached.'
        },
        {
          title: 'Behavioral Insights',
          description: 'Deep understanding of human and organizational behavior patterns.'
        }
      ]
    },
    screenshots: {
      title: 'Intuitive Interface',
      subtitle: 'Powerful analytics at your fingertips'
    },
    testimonials: {
      title: 'Trusted by Industry Leaders',
      subtitle: 'See what our customers say',
      items: [
        {
          quote: 'ONORYA transformed how we approach risk management. The early-warning system has prevented multiple critical incidents.',
          author: 'Sarah Mitchell',
          role: 'Chief Risk Officer',
          company: 'Global Finance Corp'
        },
        {
          quote: 'The pattern recognition is incredibly accurate. We\'ve reduced response time by 75% since implementing ONORYA.',
          author: 'Michael Chen',
          role: 'Head of Security',
          company: 'TechVenture Inc'
        },
        {
          quote: 'Finally, an AI solution that actually delivers on its promises. The insights are actionable and invaluable.',
          author: 'Dr. Emma Schmidt',
          role: 'Director of Analytics',
          company: 'Research Institute'
        }
      ]
    },
    products: {
      title: 'Product Lines',
      subtitle: 'Solutions tailored to your needs',
      items: [
        {
          name: 'ONORYA Enterprise',
          description: 'Full-scale intelligence platform for large organizations',
          features: ['Unlimited users', 'Advanced analytics', 'Priority support', 'Custom integrations']
        },
        {
          name: 'ONORYA Professional',
          description: 'Comprehensive solution for growing teams',
          features: ['Up to 50 users', 'Core analytics', 'Email support', 'Standard integrations']
        },
        {
          name: 'ONORYA Starter',
          description: 'Essential intelligence for small teams',
          features: ['Up to 10 users', 'Basic analytics', 'Community support', 'API access']
        }
      ]
    },
    customers: {
      title: 'Trusted by Leading Organizations'
    },
    inputLayer: {
      title: 'Input Layer',
      subtitle: 'Multiple data sources converge',
      sources: [
        'Human Resources Data',
        'Communication Patterns',
        'Behavioral Metrics',
        'Performance Indicators',
        'External Signals',
        'Historical Trends'
      ]
    },
    outputLayer: {
      title: 'Output Layer',
      subtitle: 'Actionable intelligence delivered',
      outputs: [
        'Risk Scores',
        'Predictive Alerts',
        'Pattern Reports',
        'Trend Analysis',
        'Recommendations',
        'Visual Dashboards'
      ]
    },
    faq: {
      title: 'Frequently Asked Questions',
      subtitle: 'Everything you need to know',
      items: [
        {
          question: 'How does ONORYA\'s early-warning system work?',
          answer: 'ONORYA uses advanced machine learning algorithms to analyze patterns across multiple data sources. By identifying subtle correlations and anomalies, our system can predict potential risks before they materialize, giving you critical time to respond.'
        },
        {
          question: 'What types of patterns can ONORYA detect?',
          answer: 'Our platform detects both human behavioral patterns (communication changes, performance shifts, engagement levels) and organizational patterns (workflow bottlenecks, team dynamics, resource allocation issues). The AI continuously learns and adapts to your specific context.'
        },
        {
          question: 'How quickly can we implement ONORYA?',
          answer: 'Most organizations are up and running within 2-4 weeks. Our implementation team handles data integration, customization, and training. You\'ll start seeing valuable insights within the first week of operation.'
        },
        {
          question: 'Is our data secure with ONORYA?',
          answer: 'Absolutely. We employ enterprise-grade encryption, comply with GDPR and other international data protection regulations, and offer on-premise deployment options. Your data privacy and security are our top priorities.'
        },
        {
          question: 'Can ONORYA integrate with our existing systems?',
          answer: 'Yes. ONORYA offers robust API integrations with common HR systems, communication platforms, and business intelligence tools. Our team can also develop custom integrations for your specific infrastructure.'
        },
        {
          question: 'What kind of support do you provide?',
          answer: 'We offer tiered support based on your plan, ranging from community forums and email support to dedicated account managers and 24/7 priority assistance for Enterprise customers. All plans include comprehensive documentation and training resources.'
        }
      ]
    },
    contact: {
      title: 'Get in Touch',
      subtitle: 'Ready to transform your intelligence capabilities?',
      form: {
        name: 'Full Name',
        email: 'Email Address',
        company: 'Company',
        message: 'Message',
        submit: 'Send Message',
        success: 'Message sent successfully! We\'ll be in touch soon.',
        error: 'Please fill in all required fields.'
      }
    }
  },
  de: {
    hero: {
      title: 'Frühwarnsystem-Intelligenz',
      subtitle: 'KI-gestützte Einblicke',
      description: 'ONORYA bietet prädiktive Intelligenz für menschliche und organisatorische Muster und ermöglicht es Ihnen, aufkommenden Risiken und Chancen voraus zu sein.',
      cta: 'Jetzt starten',
      ctaSecondary: 'Mehr erfahren'
    },
    nav: {
      features: 'Funktionen',
      screenshots: 'Screenshots',
      testimonials: 'Referenzen',
      products: 'Produkte',
      faq: 'FAQ',
      contact: 'Kontakt'
    },
    features: {
      title: 'Intelligente Mustererkennung',
      subtitle: 'Fortschrittliche KI-Funktionen für moderne Organisationen',
      items: [
        {
          title: 'Prädiktive Analytik',
          description: 'Erkennen Sie Muster, bevor sie kritisch werden, mit fortschrittlichen Machine-Learning-Algorithmen.'
        },
        {
          title: 'Echtzeit-Überwachung',
          description: 'Kontinuierliche Überwachung organisatorischer und menschlicher Verhaltensmuster.'
        },
        {
          title: 'Risikobewertung',
          description: 'Quantifizieren und priorisieren Sie potenzielle Risiken mit intelligenten Bewertungssystemen.'
        },
        {
          title: 'Mustererkennung',
          description: 'Entdecken Sie verborgene Korrelationen und Anomalien in komplexen Datensätzen.'
        },
        {
          title: 'Intelligente Benachrichtigungen',
          description: 'Erhalten Sie intelligente Benachrichtigungen, wenn kritische Schwellenwerte erreicht werden.'
        },
        {
          title: 'Verhaltenseinblicke',
          description: 'Tiefes Verständnis menschlicher und organisatorischer Verhaltensmuster.'
        }
      ]
    },
    screenshots: {
      title: 'Intuitive Benutzeroberfläche',
      subtitle: 'Leistungsstarke Analysen zur Hand'
    },
    testimonials: {
      title: 'Vertrauen von Branchenführern',
      subtitle: 'Was unsere Kunden sagen',
      items: [
        {
          quote: 'ONORYA hat unseren Ansatz im Risikomanagement transformiert. Das Frühwarnsystem hat mehrere kritische Vorfälle verhindert.',
          author: 'Sarah Mitchell',
          role: 'Chief Risk Officer',
          company: 'Global Finance Corp'
        },
        {
          quote: 'Die Mustererkennung ist unglaublich präzise. Wir haben die Reaktionszeit seit der Implementierung von ONORYA um 75% reduziert.',
          author: 'Michael Chen',
          role: 'Sicherheitsleiter',
          company: 'TechVenture Inc'
        },
        {
          quote: 'Endlich eine KI-Lösung, die ihre Versprechen tatsächlich hält. Die Erkenntnisse sind umsetzbar und von unschätzbarem Wert.',
          author: 'Dr. Emma Schmidt',
          role: 'Analytik-Direktorin',
          company: 'Forschungsinstitut'
        }
      ]
    },
    products: {
      title: 'Produktlinien',
      subtitle: 'Lösungen nach Ihren Bedürfnissen',
      items: [
        {
          name: 'ONORYA Enterprise',
          description: 'Umfassende Intelligenzplattform für große Organisationen',
          features: ['Unbegrenzte Benutzer', 'Erweiterte Analytik', 'Prioritäts-Support', 'Individuelle Integrationen']
        },
        {
          name: 'ONORYA Professional',
          description: 'Umfassende Lösung für wachsende Teams',
          features: ['Bis zu 50 Benutzer', 'Kern-Analytik', 'E-Mail-Support', 'Standard-Integrationen']
        },
        {
          name: 'ONORYA Starter',
          description: 'Wesentliche Intelligenz für kleine Teams',
          features: ['Bis zu 10 Benutzer', 'Basis-Analytik', 'Community-Support', 'API-Zugang']
        }
      ]
    },
    customers: {
      title: 'Vertrauen führender Organisationen'
    },
    inputLayer: {
      title: 'Eingabeschicht',
      subtitle: 'Mehrere Datenquellen konvergieren',
      sources: [
        'Personaldaten',
        'Kommunikationsmuster',
        'Verhaltensmetriken',
        'Leistungsindikatoren',
        'Externe Signale',
        'Historische Trends'
      ]
    },
    outputLayer: {
      title: 'Ausgabeschicht',
      subtitle: 'Umsetzbare Intelligenz geliefert',
      outputs: [
        'Risiko-Scores',
        'Prädiktive Warnungen',
        'Musterberichte',
        'Trendanalyse',
        'Empfehlungen',
        'Visuelle Dashboards'
      ]
    },
    faq: {
      title: 'Häufig gestellte Fragen',
      subtitle: 'Alles, was Sie wissen müssen',
      items: [
        {
          question: 'Wie funktioniert das Frühwarnsystem von ONORYA?',
          answer: 'ONORYA verwendet fortschrittliche Machine-Learning-Algorithmen zur Analyse von Mustern über mehrere Datenquellen hinweg. Durch die Identifizierung subtiler Korrelationen und Anomalien kann unser System potenzielle Risiken vorhersagen, bevor sie sich materialisieren, und gibt Ihnen kritische Zeit zum Reagieren.'
        },
        {
          question: 'Welche Arten von Mustern kann ONORYA erkennen?',
          answer: 'Unsere Plattform erkennt sowohl menschliche Verhaltensmuster (Kommunikationsänderungen, Leistungsverschiebungen, Engagement-Level) als auch organisatorische Muster (Workflow-Engpässe, Teamdynamik, Ressourcenzuteilungsprobleme). Die KI lernt kontinuierlich und passt sich Ihrem spezifischen Kontext an.'
        },
        {
          question: 'Wie schnell können wir ONORYA implementieren?',
          answer: 'Die meisten Organisationen sind innerhalb von 2-4 Wochen einsatzbereit. Unser Implementierungsteam kümmert sich um Datenintegration, Anpassung und Schulung. Sie werden innerhalb der ersten Betriebswoche wertvolle Erkenntnisse sehen.'
        },
        {
          question: 'Sind unsere Daten mit ONORYA sicher?',
          answer: 'Absolut. Wir verwenden Verschlüsselung auf Unternehmensniveau, entsprechen der DSGVO und anderen internationalen Datenschutzbestimmungen und bieten On-Premise-Bereitstellungsoptionen. Ihre Datenprivatsphäre und -sicherheit sind unsere obersten Prioritäten.'
        },
        {
          question: 'Kann ONORYA in unsere bestehenden Systeme integriert werden?',
          answer: 'Ja. ONORYA bietet robuste API-Integrationen mit gängigen HR-Systemen, Kommunikationsplattformen und Business-Intelligence-Tools. Unser Team kann auch kundenspezifische Integrationen für Ihre spezifische Infrastruktur entwickeln.'
        },
        {
          question: 'Welche Art von Support bieten Sie?',
          answer: 'Wir bieten gestaffelte Unterstützung basierend auf Ihrem Plan, von Community-Foren und E-Mail-Support bis hin zu dedizierten Account-Managern und 24/7-Prioritätsunterstützung für Enterprise-Kunden. Alle Pläne beinhalten umfassende Dokumentation und Schulungsressourcen.'
        }
      ]
    },
    contact: {
      title: 'Kontaktieren Sie uns',
      subtitle: 'Bereit, Ihre Intelligenzfähigkeiten zu transformieren?',
      form: {
        name: 'Vollständiger Name',
        email: 'E-Mail-Adresse',
        company: 'Unternehmen',
        message: 'Nachricht',
        submit: 'Nachricht senden',
        success: 'Nachricht erfolgreich gesendet! Wir werden uns bald bei Ihnen melden.',
        error: 'Bitte füllen Sie alle erforderlichen Felder aus.'
      }
    }
  }
}
