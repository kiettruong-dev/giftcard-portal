import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { light } from "@theme";
import { App, ConfigProvider } from "antd";
import React from "react";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "styled-components";
import { LanguageProvider } from "@context";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: true,
        },
    },
});

const Providers = ({ children }: { children: React.ReactNode }) => {
    return (
        <QueryClientProvider client={queryClient}>
            <LanguageProvider>
                <HelmetProvider>
                    <ConfigProvider theme={light}>
                        <App>
                            <ThemeProvider
                                theme={{
                                    token: light?.token as any,
                                    component: light.components as any,
                                }}
                            >
                                {children}
                            </ThemeProvider>
                        </App>
                    </ConfigProvider>
                </HelmetProvider>
            </LanguageProvider>
        </QueryClientProvider>
    );
};

export default Providers;
