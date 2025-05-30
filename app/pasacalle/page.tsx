"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TreePine,
  Shield,
  Leaf,
  Gem,
  AlertTriangle,
  Droplet,
  Wheat,
  Wrench,
  Wind,
  TreeDeciduous,
  Ban,
} from "lucide-react";
import Link from "next/link";

const pasacalleThemes = [
  {
    ciclo: "I Ciclo",
    icon: <Shield className="h-6 w-6 text-blue-500" />,
    title: "Guardianes del Planeta: Ingeniería Ambiental en Acción",
    description:
      "Representa a los estudiantes como protectores del ambiente, con escudos, capas y símbolos de defensa ecológica.",
  },
  {
    ciclo: "II Ciclo",
    icon: <Leaf className="h-6 w-6 text-green-600" />,
    title: "Amazonía Viva, Futuro Sostenible",
    description:
      "Celebra la biodiversidad de la Amazonía peruana y la urgencia de conservar sus ríos, fauna y flora.",
  },
  {
    ciclo: "III Ciclo",
    icon: <Gem className="h-6 w-6 text-purple-600" />,
    title: "Eco Anden: Sabiduría Ancestral y Ciencia Ambiental",
    description:
      "Fusión del conocimiento ancestral andino con tecnologías limpias y sostenibles.",
  },
  {
    ciclo: "IV Ciclo",
    icon: <AlertTriangle className="h-6 w-6 text-yellow-600" />,
    title: "El Oro Sucio Contamina Nuestro Futuro",
    description:
      "Denuncia la minería ilegal en Madre de Dios y sus efectos destructivos en los ecosistemas.",
  },
  {
    ciclo: "V Ciclo",
    icon: <Droplet className="h-6 w-6 text-blue-400" />,
    title: "El Agua Nos Une: Ingeniería para la Vida",
    description:
      "Promueve el acceso al agua segura como derecho humano y eje del desarrollo sostenible.",
  },
  {
    ciclo: "VI Ciclo",
    icon: <Wheat className="h-6 w-6 text-amber-700" />,
    title: "Tierra que Alimenta, Suelo que se Agota",
    description:
      "Reflexiona sobre la erosión de suelos y el uso responsable de los recursos agrícolas.",
  },
  {
    ciclo: "VII Ciclo",
    icon: <Wrench className="h-6 w-6 text-emerald-700" />,
    title: "Ingeniería Ambiental: 17 Años Sembrando Futuro",
    description:
      "Conmemora el aniversario del programa con una línea del tiempo de sus logros y aportes.",
  },
  {
    ciclo: "VIII Ciclo",
    icon: <Wind className="h-6 w-6 text-cyan-500" />,
    title: "Respira Perú: Ingenieros por un Aire Limpio",
    description:
      "Visibiliza la contaminación del aire y las soluciones basadas en movilidad sostenible y reforestación urbana.",
  },
  {
    ciclo: "IX Ciclo",
    icon: <TreeDeciduous className="h-6 w-6 text-green-700" />,
    title: "Bosques en Marcha: Caminamos con la Naturaleza",
    description:
      "Defiende los ecosistemas forestales del Perú y promueve la conservación del bosque montano.",
  },
  {
    ciclo: "X Ciclo",
    icon: <Ban className="h-6 w-6 text-red-600" />,
    title: "Pachamama No es un Basurero",
    description:
      "Aborda el problema de la mala gestión de residuos sólidos en zonas urbanas y rurales.",
  },
];

export default function PasacallePage() {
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

      {/* Pasacalle Themes Section */}
      <section className="py-20 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-emerald-900 mb-4">
              Temáticas del Pasacalle Ambiental
            </h2>
            <p className="text-xl text-emerald-700 max-w-2xl mx-auto">
              Descubre las representaciones temáticas de cada ciclo para el gran
              pasacalle del XVII aniversario.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {pasacalleThemes.map((theme, idx) => (
              <Card
                key={idx}
                className="flex flex-col md:flex-row items-start gap-4 border border-emerald-200 bg-white/90 backdrop-blur-sm hover:shadow-lg transition-all duration-300"
              >
                <CardHeader className="flex flex-row items-center gap-4 pb-0">
                  <div>{theme.icon}</div>
                  <div>
                    <Badge className="bg-emerald-100 text-emerald-800 mb-1">
                      {theme.ciclo}
                    </Badge>
                    <CardTitle className="text-emerald-800 text-base font-semibold">
                      {theme.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-2">
                  <p className="text-emerald-700">{theme.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
