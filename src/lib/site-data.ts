import { useState, useEffect, useCallback } from "react";
import { api } from "./api";
import type { GalleryItem, Review, Service, Settings } from "../types";

/** Used only if the settings endpoint is unreachable, so contact details never vanish. */
export const FALLBACK_SETTINGS: Settings = {
  clinic_name: "Dr Ameur Dental Clinic",
  phone: "028840863",
  whatsapp: "0559163476",
  email: "info@drameur.com",
  whatsapp_digits: "213559163476",
  address_fr: "Boulevard des 20 mètres, Blida, Algérie",
  address_ar: "شارع عشرين متراً، البليدة، الجزائر",
  city_fr: "Blida",
  city_ar: "البليدة",
  instagram: "https://www.instagram.com/drameurdentalclinic/",
  facebook: "https://www.facebook.com/profile.php?id=100057482018206",
  maps_link:
    "https://www.google.com/maps/place/Dr+Ameur+Dental+Clinic/@36.4809114,2.818818,17z/",
  maps_embed: "https://www.google.com/maps?q=36.4809071,2.8213929&z=17&hl=fr&output=embed",
  hours_fr: "Sur rendez-vous",
  hours_ar: "بموعد مسبق",
  tagline_fr: "Orthodontie · Dentisterie esthétique · Chirurgie buccale",
  tagline_ar: "تقويم الأسنان · طب أسنان تجميلي · جراحة الفم",
};

interface SiteData {
  settings: Settings;
  services: Service[];
  gallery: GalleryItem[];
  reviews: Review[];
}

interface SiteDataContextValue extends SiteData {
  loading: boolean;
  error: string | null;
  refresh: () => void;
  refreshReviews: () => void;
}

export function useSiteData(): SiteDataContextValue {
  const [state, setState] = useState<Omit<SiteDataContextValue, "refresh" | "refreshReviews">>({
    settings: FALLBACK_SETTINGS,
    services: [],
    gallery: [],
    reviews: [],
    loading: true,
    error: null,
  });

  const load = () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    Promise.all([
      api.settings().catch((err) => {
        console.warn("[site] settings unavailable:", err.message);
        return null;
      }),
      api.services().catch((err) => {
        console.warn("[site] services unavailable:", err.message);
        return null;
      }),
      api.gallery().catch((err) => {
        console.warn("[site] gallery unavailable:", err.message);
        return null;
      }),
      api.reviews().catch((err) => {
        console.warn("[site] reviews unavailable:", err.message);
        return null;
      }),
    ])
      .then(([settings, services, gallery, reviews]) => {
        const failed = [settings, services, gallery, reviews].filter((x) => x === null).length;
        setState({
          settings: { ...FALLBACK_SETTINGS, ...(settings ?? {}) },
          services: (services as Service[] | null) ?? [],
          gallery: (gallery as GalleryItem[] | null) ?? [],
          reviews: (reviews as Review[] | null) ?? [],
          loading: false,
          error: failed === 4 ? "unreachable" : null,
        });
      })
      .catch(() => {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: "unreachable",
        }));
      });
  };

  useEffect(() => {
    load();
  }, []);

  const refreshReviews = useCallback(() => {
    api
      .reviews()
      .then((reviews) =>
        setState((prev) => ({
          ...prev,
          reviews: Array.isArray(reviews) ? reviews : prev.reviews,
        }))
      )
      .catch((err) => console.warn("[site] reviews refresh failed:", err.message));
  }, []);

  return { ...state, refresh: load, refreshReviews };
}
