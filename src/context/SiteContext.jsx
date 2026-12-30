import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { apiRequest } from '../utils/api';

const SiteContext = createContext(null);

const FALLBACK_SETTINGS = {
  company_name: 'Serene Srilanka Tours',
  tagline: 'Discover the Beauty of Sri Lanka',
  location: 'Moragalla, Sri Lanka',
  whatsapp_number: '+94 770 121 900',
  phone_display: '+94 770 121 900',
  email: 'info@serenesrilankatours.com',
  address: 'Beach Road, Moragalla, Beruwala 12070, Sri Lanka',
  company_description:
    'Based along the golden shores of Moragalla, Sri Lanka, Serene Srilanka Tours crafts private bespoke journeys, luxury beach escapes, wildlife safaris, and heritage round tours guided by warm local hospitality.',
  hero_heading: 'Discover Sri Lanka. Experience the Extraordinary.',
  hero_subheading:
    'Explore breathtaking destinations, unforgettable adventures, and authentic Sri Lankan experiences with Serene Srilanka Tours.',
  welcome_heading: 'Welcome to Serene Srilanka Tours',
  welcome_text:
    'From the sunlit lagoon sands of Moragalla and Bentota to misty highland tea trails in Ella and Nuwara Eliya, ancient royal citadels in Sigiriya and Kandy, and wild leopard country in Yala — we unveil the island through the eyes of trusted Sri Lankan travel experts.',
  cta_heading: 'Your Sri Lankan Adventure Starts Here!',
  logo_url: '/logo-white.png',
  hero_image_url: '/images/moragalla-hero.webp',
  about_image_url: '/images/bentota-resort.webp',
};

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);
  const [tours, setTours] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshSiteData = useCallback(async () => {
    try {
      const [settingsRes, toursRes, destRes] = await Promise.all([
        apiRequest('/settings'),
        apiRequest('/tours'),
        apiRequest('/destinations'),
      ]);
      if (settingsRes) setSettings((prev) => ({ ...prev, ...settingsRes }));
      if (Array.isArray(toursRes)) setTours(toursRes);
      if (Array.isArray(destRes)) setDestinations(destRes);
    } catch (err) {
      console.error('Failed to load site data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteContext.Provider value={{ settings, tours, destinations, loading, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
