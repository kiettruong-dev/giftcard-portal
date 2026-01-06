// outsource
import i18n, { init } from "i18next";
import { type ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
// components
// actions
// selector
// function
// constants
import { vi } from "@locales";
// styled

const LanguageProvider = ({ children }: {children: ReactNode}) => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    // -------------------------- REDUX -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    init({
        interpolation: { escapeValue: false },
        lng: "vi",
        fallbackLng: 'vi',
        resources: {
            vi: { translation: vi },
        },
    });
    // -------------------------- MAIN --------------------------
    return (
        <I18nextProvider i18n={i18n as any}>
            {children}
        </I18nextProvider>
       
    );
};
export default LanguageProvider;

