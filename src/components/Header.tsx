/*
 * Header.tsx - Updated header component with Agile Dashboard theme
 * Features: Brand logo, theme toggle, navigation
 */

import { FC } from "react";

export const Header: FC = () => {
  return (
    <header className="border-b border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <picture>
            <source media="(prefers-color-scheme: dark)" srcSet="/public/logo-dark.png" width="40">
            <img src="/public/logo.png" alt="KempiZzz Logo" width="40" className="dark:hidden">
          </picture>
          <img src="/public/logo-dark.png" alt="KempiZzz Logo Dark" width="40" className="hidden dark:block">
          
          <h1 className="text-xl font-semibold tracking-tight">KempiZzz</h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#fitur" className="text-gray-600 hover:text-blue-600 transition-colors">Fitur</a>
          <a href="#desain" className="text-gray-600 hover:text-blue-600 transition-colors">Desain</a>
          <a href="#teknologi" className="text-gray-600 hover:text-blue-600 transition-colors">Teknologi</a>
        </nav>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => document.documentElement.classList.toggle("dark")}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Toggle tema gelap"
          >
            {document.documentElement.classList.contains("dark") ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>
    </header>
  );
};