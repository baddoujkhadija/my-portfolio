import { createContext, useContext, useState, useEffect } from "react"
import { translations } from "../data/translations"

const LanguageContext = createContext()

export function LanguageProvider({ children }) {

  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("portfolio-language") || "fr"
  })

  useEffect(() => {
    localStorage.setItem("portfolio-language", language)
  }, [language])

  const toggleLanguage = () => {
    setLanguage((previous) =>
      previous === "fr" ? "en" : "fr"
    )
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}