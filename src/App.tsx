/*
 * App.tsx - Main application component with updated Agile Dashboard theme
 * KempiZzz - Batch Image Compressor
 * 
 * Theme: Inspired by Agile Task Management Dashboard (Dribbble shot 17292479)
 * Colors: Blue-600 (#3B82F6) primary, Green-400 (#86EF7D) secondary, 
 *         Orange-500 (#F97316) accent, updated neutral grays
 */

import { FC } from "react";
import { Header } from "./components/Header";
import { SettingsPanel } from "./components/SettingsPanel";
import { CompressionPanel } from "./components/CompressionPanel";
import { FileList } from "./components/FileList";
import { ResultSummary } from "./components/ResultSummary";
import { Toast } from "./components/Toast";

export const App: FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      {/* Skip link for keyboard navigation */}
      <a href="#main" className="skip-link">
        Lewati ke konten utama
      </a>

      {/* Header with updated theme colors */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <picture>
              <source media="(prefers-color-scheme: dark)" srcSet="/src/public/logo-dark.png" width="40">
              <img src="/src/public/logo.png" alt="KempiZzz Logo" width="40">
            </picture>
            <h1 className="text-xl font-semibold">KempiZzz</h1>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#fitur" className="text-muted-foreground hover:text-primary transition-colors">Fitur</a>
            <a href="#desain" className="text-muted-foreground hover:text-primary transition-colors">Desain</a>
            <a href="#teknologi" className="text-muted-foreground hover:text-primary transition-colors">Teknologi</a>
          </nav>
          
          <div className="flex items-center gap-2">
            <button 
              className="btn-primary px-4 py-2 rounded-md text-sm font-medium"
              aria-label="Tema gelap"
              onClick={() => document.documentElement.classList.toggle("dark")}
            >
              {document.documentElement.classList.contains("dark") ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </div>
      </header>

      {/* Main content area */}
      <main className="max-w-7xl mx-auto p-4 md:p-6">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left column: Drag & drop and settings */}
          <div className="space-y-4">
            <section>
              <h2 className="text-lg font-medium mb-3">Drag & Drop Gambar</h2>
              <Dropzone className="p-6 border border-border rounded-lg bg-card/5" />
            </section>
            
            <SettingsPanel className="p-6 border border-border rounded-lg bg-card/5" />
          </div>

          {/* Right column: Queue and results */}
          <div className="space-y-4">
            <section>
              <h2 className="text-lg font-medium mb-3">Antrean Kompresi</h2>
              <FileList className="h-96 border border-border rounded-lg bg-card p-4" />
            </section>
            
            <ResultSummary className="p-6 border border-border rounded-lg bg-card" />
          </div>
        </div>
      </main>

      {/* Toast notifications container */}
      <div className="fixed bottom-4 right-4 z-50">
        <Toast />
      </div>
    </div>
  );
};

/* Component stubs with theme-aware styling */
const Dropzone = ({ className }: { className: string }) => (
  <div className={`border-2 border-border rounded-lg cursor-pointer transition-colors ${className}`} 
    onClick={() => alert("Fitur drag & drop")}>
    <p className="text-muted-foreground py-12 text-center">
      Seret gambar di sini<br />
      atau klik untuk memilih
    </p>
  </div>
);

const FileList = ({ className }: { className: string }) => (
  <div className={`space-y-3 ${className}`}>
    <p className="text-sm text-muted-foreground">Belum ada file</p>
  </div>
);

const SettingsPanel = ({ className }: { className: string }) => (
  <div className={`p-4 ${className}`}>
    <div className="mb-4">
      <label className="block text-sm font-medium mb-1">Mode Kompresi</label>
      <select className="w-full rounded-lg border border-input py-2 px-3 focus:ring-2 focus:ring-ring focus:border-transparent">
        <option className="text-foreground">Target Ukuran</option>
        <option className="text-foreground">Kualitas Manual</option>
      </select>
    </div>
    
    <div className="mb-4">
      <label className="block text-sm font-medium mb-1">Format Output</label>
      <select className="w-full rounded-lg border border-input py-2 px-3 focus:ring-2 focus:ring-ring focus:border-transparent">
        <option className="text-foreground">JPEG</option>
        <option className="text-foreground">WebP</option>
        <option className="text-foreground">PNG</option>
      </select>
    </div>
    
    <div>
      <label className="block text-sm font-medium mb-1">Max Lebar</label>
      <select className="w-full rounded-lg border border-input py-2 px-3 focus:ring-2 focus:ring-ring focus:border-transparent">
        <option className="text-foreground">1080p</option>
        <option className="text-foreground">1280p</option>
        <option className="text-foreground">1920p</option>
        <option className="text-foreground">2560p</option>
      </select>
    </div>
  </div>
);

const CompressionPanel = ({ className }: { className: string }) => (
  <div className={`p-6 rounded-lg border border-${"border"} bg-card ${className}`}>
    <p className="text-muted-foreground">Panel kompresi akan muncul di sini</p>
  </div>
);

const ResultSummary = ({ className }: { className: string }) => (
  <div className={`p-4 rounded-lg border border-${"border"} bg-card ${className}`}>
    <p className="text-sm text-muted-foreground">Ringkasan hasil akan muncul di sini</p>
  </div>
);

const Toast = ({ className }: { className: string }) => (
  <div className="space-y-2">
    <p className="text-sm text-muted-foreground">Notifikasi akan muncul di sini</p>
  </div>
);

export { Dropzone, FileList, SettingsPanel, CompressionPanel, ResultSummary, Toast };