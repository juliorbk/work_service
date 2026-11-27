"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Navigation, Clock, Car, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  FULL_ADDRESS,
  googleMapsEmbedUrl,
  googleMapsDirectionsUrl,
} from "@/lib/site-config";

const whereItems: { icon: LucideIcon; label: string; value: string }[] = [
  { icon: Car, label: "Estacionamiento", value: "Privado y seguro para clientes" },
  { icon: Clock, label: "Disponibilidad", value: "24/7 para clientes con plan mensual" },
  { icon: MapPin, label: "Zona", value: "Sector Bella Vista, alto impacto comercial" },
];

export function WhereSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="ubicacion"
      ref={sectionRef}
      className="relative py-16 sm:py-20 lg:py-28 bg-surface-container-lowest scroll-mt-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div
          className={`mb-10 sm:mb-12 lg:mb-14 text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs sm:text-sm font-semibold text-secondary uppercase tracking-[0.2em] mb-3">
            Ubicación
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
            Dónde estamos
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-secondary max-w-2xl mx-auto leading-relaxed">
            Visítanos en el corazón de Bella Vista. Te esperamos con tu espacio
            listo para trabajar.
          </p>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Dirección */}
          <div
            className={`lg:col-span-2 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Card className="h-full border-outline-variant bg-surface-container-low">
              <CardContent className="flex flex-col gap-6 p-6 lg:p-8">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-primary-container/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary-container" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-1">
                      Dirección
                    </p>
                    <p className="text-sm sm:text-base text-foreground leading-relaxed">
                      {FULL_ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 border-t border-outline-variant pt-6">
                  {whereItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-lg bg-primary-container/10 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-primary-container" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-1">
                            {item.label}
                          </p>
                          <p className="text-sm text-foreground leading-relaxed">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <a
                  href={googleMapsDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-premium inline-flex items-center justify-center gap-2 rounded-full bg-primary-container text-primary-foreground px-6 py-3 font-medium text-sm tracking-[0.05em] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Navigation className="w-4 h-4" />
                  Cómo llegar
                </a>
              </CardContent>
            </Card>
          </div>

          {/* Mapa */}
          <div
            className={`lg:col-span-3 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "150ms" }}
          >
            <Card className="h-full overflow-hidden border-outline-variant bg-surface-container-low">
              <CardContent className="p-0 h-full min-h-[320px] lg:min-h-[420px]">
                <iframe
                  title="Ubicación de Work Services en Google Maps"
                  src={googleMapsEmbedUrl()}
                  className="w-full h-full min-h-[320px] lg:min-h-[420px] border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
