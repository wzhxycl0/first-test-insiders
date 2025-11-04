'use client';

import { ThemeProvider, CssBaseline } from "@mui/material";
import "./globals.css";
import React from "react";
import theme from "@/theme";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
      </body>
    </html>
  );
}
