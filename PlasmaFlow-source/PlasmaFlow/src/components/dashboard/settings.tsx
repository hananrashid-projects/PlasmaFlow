import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { defaultResearchSettings, type ResearchSettings } from "@/lib/mock-data";

const storageKey = "plasmaflow-research-settings";
const settingKeys = Object.keys(defaultResearchSettings) as Array<keyof ResearchSettings>;

type SettingsContextValue = {
  settings: ResearchSettings;
  saveSettings: (settings: ResearchSettings) => void;
  resetSettings: () => void;
};

const SettingsContext = createContext<SettingsContextValue>({
  settings: defaultResearchSettings,
  saveSettings: () => {},
  resetSettings: () => {},
});

export const useResearchSettings = () => useContext(SettingsContext);

export function ResearchSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<ResearchSettings>(defaultResearchSettings);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) return;
    try {
      const parsed = JSON.parse(stored) as Record<string, unknown>;
      const restored = { ...defaultResearchSettings };
      for (const key of settingKeys) {
        const value = parsed[key];
        if (typeof value === "number" && Number.isFinite(value) && value > 0)
          restored[key] = value;
      }
      setSettings(restored);
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, []);

  function saveSettings(next: ResearchSettings) {
    setSettings(next);
    window.localStorage.setItem(storageKey, JSON.stringify(next));
  }

  function resetSettings() {
    setSettings(defaultResearchSettings);
    window.localStorage.setItem(storageKey, JSON.stringify(defaultResearchSettings));
  }

  return (
    <SettingsContext.Provider value={{ settings, saveSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}
