"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TreePine } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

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
    description: "Cuenta cómo comenzó tu interés o compromiso con el ambiente.",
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

export default function TikTokPage() {
  const [openRules, setOpenRules] = useState(false);
  const toggleRules = () => {
    setOpenRules(!openRules);
  };

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (openRules) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [openRules]);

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

            <Link
              href="/"
              className="inline-flex items-center rounded-md justify-center border bg-emerald-50 border-emerald-600 text-emerald-600 hover:bg-emerald-100 text-base p-2 font-semibold transition-colors"
            >
              Volver
            </Link>
          </nav>
        </div>
      </header>

      {/* Modal below header */}
      {openRules && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity"
            aria-hidden="true"
            onClick={toggleRules}
          />
          {/* Modal */}
          <div className="fixed left-0 right-0 z-50 p-4" style={{ top: "4.5rem" }}>
            <div className="max-w-2xl mx-auto bg-emerald-50 border border-emerald-200 rounded-lg p-4 shadow-lg text-emerald-900 mt-4 relative">
              <button
                onClick={toggleRules}
                className="absolute top-2 right-2 text-emerald-800 hover:text-emerald-900"
                aria-label="Cerrar"
              >
                X
              </button>
              <h3 className="text-lg font-bold mb-2 text-emerald-800">
                Requisitos para participar
              </h3>
              <ul className="list-decimal list-inside space-y-1 text-sm">
                <li>
                  <span className="font-semibold">Duración del video:</span>{" "}
                  Entre 30 y 60 segundos.
                </li>
                <li>
                  <span className="font-semibold">Publicación en TikTok:</span>{" "}
                  El video debe publicarse en una cuenta pública de TikTok.
                </li>
                <li>
                  <span className="font-semibold">Hashtags obligatorios:</span>
                  <span className="block ml-4 text-xs text-emerald-700">
                    #IngenieriaAmbientalUDH, #AniversarioAmbiental,
                    #SemanaAmbiental
                  </span>
                </li>
                <li>
                  <span className="font-semibold">
                    Hashtags oficiales sugeridos:
                  </span>
                  <span className="block ml-4 text-xs text-emerald-700">
                    #EcoRetosUDH, #TiktokAmbiental, #GuardianesVerdes,
                    #IngenierosPorElPlaneta, #AccionAmbiental,
                    #AmbientalEsMiPasión, #DíaMundialDelMedioAmbiente,
                    #IngenieríaConPropósito
                  </span>
                </li>
                <li>
                  <span className="font-semibold">Mención institucional:</span>{" "}
                  Etiquetar o mencionar a la cuenta oficial del programa o
                  facultad (si existe).
                </li>
                <li>
                  <span className="font-semibold">Descripción del video:</span>{" "}
                  Incluir un breve mensaje o reflexión ambiental en el pie de
                  publicación.
                </li>
                <li>
                  <span className="font-semibold">
                    Respeto por la temática:
                  </span>{" "}
                  El contenido debe estar alineado a una de las temáticas
                  propuestas del concurso.
                </li>
                <li>
                  <span className="font-semibold">Originalidad y autoría:</span>{" "}
                  El video debe ser de autoría original y no haber sido
                  publicado antes en otros concursos.
                </li>
                <li>
                  <span className="font-semibold">Idioma y comprensión:</span>{" "}
                  El contenido debe estar en español, o subtitulado si usa otro
                  idioma o efectos de voz.
                </li>
                <li>
                  <span className="font-semibold">
                    Formato horizontal o vertical:
                  </span>{" "}
                  Puede grabarse en formato vertical (recomendado para TikTok) o
                  horizontal.
                </li>
                <li>
                  <span className="font-semibold">
                    Buena calidad visual y sonora:
                  </span>{" "}
                  El video debe ser comprensible, con audio e imagen adecuados.
                </li>
              </ul>
            </div>
          </div>
        </>
      )}

      {/* Tiktok Section */}
      <section className="py-20 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-emerald-900 mb-4">
              Desafíos TikTok
            </h2>
            <p className="text-xl text-emerald-700 max-w-2xl mx-auto">
              Participa en nuestros retos virales y muestra tu compromiso con el
              medio ambiente
            </p>

            {/* Button to open modal */}
            <button
              onClick={toggleRules}
              className="mb-8 bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 transition"
            >
              Ver Requisitos
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tiktokChallenges.map((challenge, index) => (
              <Card
                key={index}
                className="border border-emerald-200 hover:shadow-lg transition-all duration-300 bg-white/90 backdrop-blur-sm"
              >
                <CardHeader>
                  <CardTitle className="text-emerald-800 text-base font-semibold">
                    {challenge.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-emerald-600 mb-2">
                    {challenge.description}
                  </p>
                  <Badge className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800">
                    {challenge.theme}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 md:justify-between">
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
