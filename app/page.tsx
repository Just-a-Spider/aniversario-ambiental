"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Award,
  Calendar,
  Clock,
  Droplets,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Recycle,
  TreePine,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  const activities = [
    {
      day: "Domingo 1",
      title: "Gran Maratón Ambiental",
      time: "06:00 AM",
      description:
        "Evento deportivo para la promoción de la salud y la conciencia ambiental",
      speaker: "P.A.P. de Ingeniería Ambiental y Comunidad Running Huánuco",
      location: "Colpa Baja, Huánuco",
    },
    {
      day: "Martes 3",
      title: "Campaña de Sensibilización Ambiental",
      time: "Todo el Día",
      description:
        "Jornada educativa dirigina a instituciones educativas públicas y privadas del turno mañana y tarde, orientada a fortalecer la cultura ambiental en la juventud",
      speaker:
        "P.A.P. de Ingeniería Ambiental y Municipalidad Provincial de Huánuco",
      location: "Instituciones educativas de Huánuco",
    },
    {
      day: "Miércoles 4",
      title: "Gran Conferencia",
      time: "08:30 AM - 06:00 PM",
      description:
        "Conferencia académica sobre medio ambiente, minería y seguridad en la región Huánuco, con la participación de especialistas",
      speaker: "P.A.P. de Ingeniería Ambiental",
      location: "Auditorio Colegio de Ingenieros",
    },
    {
      day: "Miércoles 4",
      title: "Misa de Aniversario",
      time: "07:00 PM",
      description:
        "Ceremonia religiosa en acción de gracias por el XVII aniversario del P.A.P. de Ingeniería Ambiental",
      speaker: "P.A.P. de Ingeniería Ambiental",
      location: "Catedral de Huánuco",
    },
    {
      day: "Jueves 5",
      title: "Gran Campeonato Deportivo",
      time: "08:00 AM",
      description:
        "Encuentro deportivo interno para promover la integración y el espíritu de compañerismo",
      speaker: "P.A.P. de Ingeniería Ambiental",
      location: "Campo deportivo Colegio de Ingenieros – Huayopampa",
    },
    {
      day: "Viernes 6",
      title: "Gran Réplica Informativa",
      time: "08:00 AM - 11:00 AM",
      description:
        "Sesión académica de sensibilización sobre la promoción y sostenibilidad minera en la región",
      speaker: "Dirección General de Promoción y Sostenibilidad Minera",
      location: "Auditorio de la Facultad de Ciencias Agrarias en la Unheval",
    },
    {
      day: "Viernes 6",
      title: "Gran Pasacalle Ambiental",
      time: "06:00 PM",
      description:
        "Pasacalle por las principales calles de Huánuco con mensajes sobre la conservación ambiental y sostenibilidad",
      speaker: "P.A.P. de Ingeniería Ambiental",
      location: "Calles céntricas de Huánuco",
      link: "placeholder",
    },
  ];

  const achievements = [
    {
      icon: <Award className="h-8 w-8 text-emerald-600" />,
      title: "17 Años de Excelencia",
      description: "Formando profesionales comprometidos con el medio ambiente",
    },
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "500+ Graduados",
      description: "Profesionales trabajando en todo el país",
    },
    {
      icon: <Leaf className="h-8 w-8 text-green-600" />,
      title: "50+ Proyectos",
      description: "Investigaciones en sostenibilidad y conservación",
    },
    {
      icon: <Recycle className="h-8 w-8 text-teal-600" />,
      title: "Campus Verde",
      description: "Universidad certificada como ambientalmente responsable",
    },
  ];

  const pasacalleThemes = [];

  const tiktokChallenges = [
    {
      title: "Eco-retos virales",
      description:
        "Reta a otros a hacer acciones verdes como evitar plásticos o plantar un árbol.",
      theme: "Viral / Participativo",
    },
    {
      title: "Antes y después ambiental",
      description:
        "Muestra una recuperación ambiental en casa, escuela o barrio.",
      theme: "Visual / Creativo",
    },
    {
      title: "Eco-mitos desenmascarados",
      description: "Derriba mitos comunes sobre reciclaje, energía o consumo.",
      theme: "Educativo / Informativo",
    },
    {
      title: "Guardianes del planeta",
      description:
        "Crea un personaje ficticio que protege algún elemento natural (agua, suelo, fauna, etc.).",
      theme: "Creativo / Lúdico",
    },
    {
      title: "Mi legado ambiental",
      description: "Muestra lo que haces hoy para dejar un mundo mejor.",
      theme: "Reflexivo / Personal",
    },
    {
      title: "Tecnología verde",
      description:
        "Enseña cómo la ciencia o tecnología puede ayudar al ambiente.",
      theme: "Educativo / Innovador",
    },
    {
      title: "Ecofails cotidianos",
      description: "Parodia o dramatiza malas prácticas ambientales con humor.",
      theme: "Crítico / Humorístico",
    },
    {
      title: "Un minuto por el futuro",
      description:
        "Mensaje libre sobre el ambiente, cambio climático o sostenibilidad.",
      theme: "Libre / Impactante",
    },
    {
      title: "EcoTips para el día a día",
      description: "Consejos sencillos para una vida más sostenible.",
      theme: "Práctico / Educativo",
    },
    {
      title: "Reciclaje con estilo",
      description: "Crea arte o productos útiles a partir de reciclaje.",
      theme: "Manual / Creativo",
    },
    {
      title: "Moda sostenible",
      description:
        "Enseña cómo vestir cuidando el planeta (ropa de segunda, reciclada, etc.).",
      theme: "Estético / Consciente",
    },
    {
      title: "Huertos urbanos o caseros",
      description: "Muestra cómo cultivas tus alimentos o plantas desde casa.",
      theme: "Verde / Práctico",
    },
    {
      title: "Un mensaje desde la naturaleza",
      description:
        "Haz hablar a un río, árbol o animal con un mensaje de alerta o esperanza.",
      theme: "Personificación / Ético",
    },
    {
      title: "Mini documentales caseros",
      description:
        "Cuenta en 60s una historia real de daño o recuperación ambiental en tu entorno.",
      theme: "Testimonial / Impacto",
    },
    {
      title: "Eco-canción o eco-rap",
      description: "Crea una canción, rap o poema sobre el ambiente.",
      theme: "Musical / Expresivo",
    },
    {
      title: "Día sin residuos",
      description: "Muestra cómo vives un día completo sin generar basura.",
      theme: "Reto / Consciente",
    },
    {
      title: "Tu ecohistoria personal",
      description:
        "Cuenta cómo comenzó tu interés o compromiso con el ambiente.",
      theme: "Personal / Inspirador",
    },
    {
      title: "Fake News ambientales",
      description: "Expón noticias falsas sobre medio ambiente y desmiéntelas.",
      theme: "Crítico / Informativo",
    },
    {
      title: "Ecoarte en TikTok",
      description:
        "Expón una obra de arte ecológico que hayas creado (escultura, pintura, etc.).",
      theme: "Estético / Reflexivo",
    },
    {
      title: "El futuro que no queremos",
      description:
        "Muestra un escenario ambiental negativo si no cambiamos nuestros hábitos.",
      theme: "Ficción / Crítica",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-emerald-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-emerald-500 to-green-600 p-2 rounded-lg">
                <TreePine className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-emerald-800">
                  Ingeniería Ambiental
                </h1>
                <p className="text-sm text-emerald-600">17° Aniversario</p>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="#inicio"
                className="text-emerald-700 hover:text-emerald-900 font-medium transition-colors"
              >
                Inicio
              </Link>
              <Link
                href="#actividades"
                className="text-emerald-700 hover:text-emerald-900 font-medium transition-colors"
              >
                Actividades
              </Link>
              <Link
                href="#carrera"
                className="text-emerald-700 hover:text-emerald-900 font-medium transition-colors"
              >
                La Carrera
              </Link>
              {/* <Link
                href="#galeria"
                className="text-emerald-700 hover:text-emerald-900 font-medium transition-colors"
              >
                Galería
              </Link> */}
              <Link
                href="#contacto"
                className="text-emerald-700 hover:text-emerald-900 font-medium transition-colors"
              >
                Contacto
              </Link>
              {/* <Button className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700">
                Registrarse
              </Button> */}
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-blue-600/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-emerald-100 text-emerald-800 hover:bg-emerald-200">
              <Calendar className="h-4 w-4 mr-2" />
              1-7 de Junio, 2025
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-emerald-900 mb-6 leading-tight">
              17 Años Construyendo un
              <span className="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                {" "}
                Futuro Sostenible
              </span>
            </h1>
            <p className="text-xl text-emerald-700 mb-8 max-w-2xl mx-auto leading-relaxed">
              Celebramos 17 años formando ingenieros ambientales comprometidos
              con la protección del planeta y el desarrollo sostenible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="#actividades"
                className="inline-flex items-center rounded-md justify-center border bg-emerald-50 border-emerald-600 text-emerald-600 hover:bg-emerald-100 text-lg px-8 py-3"
              >
                <Calendar className="h-5 w-5 mr-2" />
                Ver Cronograma
              </Link>
              <Link
                href="https://programas.udh.edu.pe/#/ambiental"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-md justify-center border bg-emerald-50 border-emerald-600 text-emerald-600 hover:bg-emerald-100 text-lg px-8 py-3"
              >
                <Users className="h-5 w-5 mr-2" />
                Conoce la Carrera
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <Leaf className="h-16 w-16 text-emerald-500 animate-pulse" />
        </div>
        <div className="absolute bottom-20 right-10 opacity-20">
          <Droplets className="h-12 w-12 text-blue-500 animate-bounce" />
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-16 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className="text-center border-0 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {achievement.icon}
                  </div>
                  <h3 className="text-xl font-bold text-emerald-800 mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-emerald-600">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="actividades" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-emerald-900 mb-4">
              Cronograma de Actividades
            </h2>
            <p className="text-xl text-emerald-700 max-w-2xl mx-auto">
              Una semana llena de conferencias, talleres y actividades para
              celebrar nuestro aniversario
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {activities.map((activity, index) => (
              <Card
                key={index}
                className="border-l-4 border-l-emerald-500 hover:shadow-lg transition-all duration-300 bg-white/80 backdrop-blur-sm"
              >
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="w-4/5">
                      <CardTitle className="text-emerald-800 text-xl mb-2">
                        {activity.title}
                      </CardTitle>
                      <CardDescription className="text-emerald-600 text-base">
                        {activity.description}
                      </CardDescription>
                    </div>
                    <Badge
                      variant="outline"
                      className="border-emerald-500 text-emerald-700 text-center"
                    >
                      {activity.day}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center text-emerald-600">
                      <Clock className="h-4 w-4 mr-2" />
                      {activity.time}
                    </div>
                    <div className="flex items-center text-emerald-600">
                      <Users className="h-4 w-4 mr-2" />
                      {activity.speaker}
                    </div>
                    <div className="flex items-center text-emerald-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      {activity.location}
                    </div>
                  </div>
                  {/* {activity.link && (
                    <div className="mt-4">
                      <Link
                        href={activity.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-emerald-600 hover:underline font-medium"
                      >
                        Más información
                      </Link>
                    </div>
                  )} */}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="carrera"
        className="py-20 bg-gradient-to-r from-emerald-900 to-green-800 text-white"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Ingeniería Ambiental</h2>
              <p className="text-xl mb-6 text-emerald-100">
                Nuestra carrera forma profesionales capaces de diseñar
                soluciones innovadoras para los desafíos ambientales del siglo
                XXI.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Leaf className="h-6 w-6 text-emerald-300 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Sostenibilidad</h3>
                    <p className="text-emerald-100">
                      Desarrollo de tecnologías limpias y procesos sostenibles
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Droplets className="h-6 w-6 text-blue-300 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Gestión del Agua</h3>
                    <p className="text-emerald-100">
                      Tratamiento y conservación de recursos hídricos
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Recycle className="h-6 w-6 text-teal-300 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Economía Circular</h3>
                    <p className="text-emerald-100">
                      Minimización de residuos y aprovechamiento de recursos
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/main.png"
                alt="Estudiantes de Ingeniería Ambiental"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/50 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>
      <div className="flex flex-col md:flex-row">
        <section className="py-20 bg-white/80 backdrop-blur-sm md:flex-1">
          <div className="container mx-auto px-4">
        <div className="text-center mb-0">
          <h2 className="text-4xl font-bold text-emerald-900 mb-4">
            Desafíos TikTok
          </h2>
          <p className="text-xl text-emerald-700 max-w-2xl mx-auto mb-8">
            Participa en nuestros retos virales y muestra tu compromiso con el
            medio ambiente.
          </p>
          <Link
            href="/tiktok"
            className="inline-flex items-center rounded-md justify-center border bg-emerald-50 border-emerald-600 text-emerald-600 hover:bg-emerald-100 text-lg px-8 py-3 font-semibold transition-colors"
          >
            Ir a los Desafíos TikTok
          </Link>
        </div>
          </div>
        </section>

        <section className="py-20 backdrop-blur-sm md:flex-1">
          <div className="container mx-auto px-4">
        <div className="text-center mb-0">
          <h2 className="text-4xl font-bold text-emerald-900 mb-4">
            Temáticas del Pasacalle
          </h2>
          <p className="text-xl text-emerald-700 max-w-2xl mx-auto mb-8">
            Participa en nuestro pasacalle con temáticas que promueven la
            conciencia ambiental y el cuidado del planeta.
          </p>
          <Link
            href="/pasacalle"
            className="inline-flex items-center rounded-md justify-center border bg-emerald-50 border-emerald-600 text-emerald-600 hover:bg-emerald-100 text-lg px-8 py-3 font-semibold transition-colors"
          >
            Ver Temáticas del Pasacalle
          </Link>
        </div>
          </div>
        </section>
      </div>

      {/* Gallery Section */}
      {/* <section id="galeria" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-emerald-900 mb-4">
              Galería de Momentos
            </h2>
            <p className="text-xl text-emerald-700">
              Revive los mejores momentos de nuestra historia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Image
                  src={`/placeholder.svg?height=300&width=400`}
                  alt={`Galería ${item}`}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white p-4 font-medium">
                    Momento especial {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-emerald-900 mb-4">
                Contacto
              </h2>
              <p className="text-xl text-emerald-700">
                ¿Tienes preguntas? Estamos aquí para ayudarte
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 justify-items-center">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-emerald-800">
                    Información de Contacto
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-emerald-600" />
                    <a
                      href="mailto:secretaria.ambiental.hco@udh.edu.pe"
                      className="text-emerald-700 underline hover:text-emerald-900"
                    >
                      secretaria.ambiental.hco@udh.edu.pe
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-emerald-600" />
                    <span className="text-emerald-700">952070437</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-emerald-600" />
                    <span className="text-emerald-700">
                      Edificio de Ingeniería, Campus Central
                    </span>
                  </div>
                  {/* <div className="flex space-x-4 pt-4">
            <Button
              variant="outline"
              size="sm"
              className="border-emerald-600 text-emerald-700 hover:bg-emerald-50"
            >
              <Facebook className="h-4 w-4 mr-2" />
              Facebook
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-emerald-600 text-emerald-700 hover:bg-emerald-50"
            >
              <Instagram className="h-4 w-4 mr-2" />
              Instagram
            </Button>
          </div> */}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-gradient-to-br from-emerald-500 to-green-600 p-2 rounded-lg">
                  <TreePine className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Ingeniería Ambiental</h3>
                  <p className="text-emerald-300 text-sm">17° Aniversario</p>
                </div>
              </div>
              <p className="text-emerald-200">
                Formando profesionales comprometidos con el medio ambiente y el
                desarrollo sostenible.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-emerald-200">
                <li>
                  <Link
                    href="#inicio"
                    className="hover:text-white transition-colors"
                  >
                    Inicio
                  </Link>
                </li>
                <li>
                  <Link
                    href="#actividades"
                    className="hover:text-white transition-colors"
                  >
                    Actividades
                  </Link>
                </li>
                <li>
                  <Link
                    href="#carrera"
                    className="hover:text-white transition-colors"
                  >
                    La Carrera
                  </Link>
                </li>
                <li>
                  <Link
                    href="#contacto"
                    className="hover:text-white transition-colors"
                  >
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Universidad</h4>
              <p className="text-emerald-200 mb-2">Facultad de Ingeniería</p>
              <p className="text-emerald-200 mb-2">Campus Central</p>
              <p className="text-emerald-200">La Esperanza, Huánuco</p>
            </div>
          </div>

          <div className="border-t border-emerald-800 mt-8 pt-8 text-center">
            <p className="text-emerald-300">
              © 2025 Ingeniería Ambiental - 17° Aniversario. Todos los derechos
              reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
