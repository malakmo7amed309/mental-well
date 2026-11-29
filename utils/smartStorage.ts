const KEYS = {
    HISTORY: "history",
    MOOD: "todayMood",
    STREAK: "streak",
  };
  
  export const SmartStorage = {
    get: (key: string, fallback: any = null) => {
      if (typeof window === "undefined") return fallback;
  
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    },
  
    set: (key: string, value: any) => {
      if (typeof window === "undefined") return;
      localStorage.setItem(key, JSON.stringify(value));
    },
  
    addHistory: (entry: any) => {
      const history = SmartStorage.get(KEYS.HISTORY, []);
  
      const exists = history.some(
        (h: any) =>
          h.date === entry.date && h.score === entry.score
      );
  
      if (!exists) {
        SmartStorage.set(KEYS.HISTORY, [...history, entry]);
      }
    },
  };