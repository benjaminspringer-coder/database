import React, { useState } from 'react';
import { Upload, FileText, Github, Settings, CheckCircle, Trash2, Copy, FileCode, ArrowRight } from 'lucide-react';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  content: string;
  uploadedAt: Date;
}

export default function App() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = event.target.files;
    if (!uploadedFiles) return;

    Array.from(uploadedFiles).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newFile: UploadedFile = {
          id: Math.random().toString(36).substring(2, 9),
          name: file.name,
          size: file.size,
          type: file.type || 'text/plain',
          content: (e.target?.result as string) || '',
          uploadedAt: new Date(),
        };
        setFiles((prev) => [...prev, newFile]);
      };
      reader.readAsText(file);
    });
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      Array.from(e.dataTransfer.files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const newFile: UploadedFile = {
            id: Math.random().toString(36).substring(2, 9),
            name: file.name,
            size: file.size,
            type: file.type || 'text/plain',
            content: (event.target?.result as string) || '',
            uploadedAt: new Date(),
          };
          setFiles((prev) => [...prev, newFile]);
        };
        reader.readAsText(file);
      });
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      {/* Top Header */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-10 shadow-xs">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-900 text-white rounded-lg">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-slate-900 leading-tight">GitHub Sync Workspace</h1>
              <p className="text-xs text-slate-500">Minimales Projekt für deinen Datei-Upload & GitHub Export</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
            <Settings className="w-3.5 h-3.5 text-slate-500" />
            <span>Export via <strong>Settings &rarr; GitHub</strong></span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        
        {/* Simple Workflow Guide Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
          <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            Nächste Schritte für dein Repository
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-semibold shrink-0">1</span>
              <div>
                <p className="font-medium text-slate-900">3 Dateien hochladen</p>
                <p className="text-xs text-slate-500 mt-0.5">Ziehe deine 3 Dateien hier hinein oder lade sie direkt im Dateibaum ab.</p>
              </div>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 flex items-start gap-3">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-semibold shrink-0">2</span>
              <div>
                <p className="font-medium text-slate-900">Mit GitHub verbinden</p>
                <p className="text-xs text-slate-500 mt-0.5">Öffne oben rechts das ⚙️ **Settings**-Menü in AI Studio und wähle GitHub Export.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dropzone Upload */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-all bg-white ${
            isDragging
              ? 'border-indigo-500 bg-indigo-50/50 scale-[0.99]'
              : 'border-slate-300 hover:border-slate-400'
          }`}
        >
          <input
            type="file"
            id="fileInput"
            multiple
            onChange={handleFileUpload}
            className="hidden"
          />
          <label htmlFor="fileInput" className="cursor-pointer flex flex-col items-center gap-3">
            <div className="p-3 bg-slate-100 text-slate-700 rounded-full">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-800">
                Klicke zum Auswählen oder ziehe deine 3 Dateien hierher
              </p>
              <p className="text-xs text-slate-500 mt-1">Alle Dateitypen (z.B. Code, Text, JSON, Config) werden unterstützt</p>
            </div>
            <span className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-lg transition-colors">
              Dateien auswählen
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </label>
        </div>

        {/* Uploaded Files Section */}
        {files.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <FileCode className="w-4 h-4 text-slate-600" />
                Hochgeladene Dateien ({files.length})
              </h3>
              <button
                onClick={() => setFiles([])}
                className="text-xs text-rose-600 hover:text-rose-700 font-medium"
              >
                Alle entfernen
              </button>
            </div>

            <div className="space-y-3">
              {files.map((file) => (
                <div key={file.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-indigo-600 shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-slate-900">{file.name}</p>
                        <p className="text-xs text-slate-400">
                          {formatFileSize(file.size)} &bull; {file.uploadedAt.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => copyToClipboard(file.id, file.content)}
                        className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md transition-colors"
                        title="Inhalt kopieren"
                      >
                        {copiedId === file.id ? (
                          <CheckCircle className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        onClick={() => removeFile(file.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-slate-100 rounded-md transition-colors"
                        title="Datei entfernen"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {file.content && (
                    <div className="mt-3 p-3 bg-slate-900 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto max-h-36">
                      <pre>{file.content.slice(0, 500)}{file.content.length > 500 ? '...' : ''}</pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

