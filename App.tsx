import React, { useState } from 'react';
import Hero from './components/Hero';
import MangaViewer from './components/MangaViewer';
import { ArtStyle, Genre, StoryTone, MangaScript, GenerationOptions } from './types';
import { ART_STYLE_OPTIONS, GENRE_OPTIONS, SAMPLE_SCRIPT, TONE_OPTIONS } from './constants';
import { generateMangaScript } from './services/geminiService';
import { Wand2, FileText, Upload, Sparkles, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [script, setScript] = useState<MangaScript | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [options, setOptions] = useState<GenerationOptions>({
    genre: Genre.ACTION,
    artStyle: ArtStyle.CLASSIC_MANGA,
    tone: StoryTone.CINEMATIC
  });

  const handleGenerate = async () => {
    if (!inputText.trim()) {
        setError("Please enter a script or story first.");
        return;
    }
    setError(null);
    setIsGenerating(true);
    setScript(null);

    try {
      const generatedScript = await generateMangaScript(inputText, options);
      setScript(generatedScript);
    } catch (e) {
      setError("Failed to generate script. Please check your text or try again later.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setInputText(text);
    };
    reader.readAsText(file);
  };

  const loadSample = () => {
    setInputText(SAMPLE_SCRIPT);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 justify-between items-center">
                <div className="flex items-center gap-2">
                    <Sparkles className="h-6 w-6 text-indigo-500" />
                    <span className="font-display font-bold text-xl text-white">AniScript</span>
                </div>
                <div className="flex items-center gap-4">
                     <span className="text-xs text-slate-500 px-2 py-1 border border-slate-700 rounded bg-slate-800">Alpha Preview</span>
                </div>
            </div>
        </div>
      </nav>

      <main className="flex-grow">
        <Hero />

        <div id="editor" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
            {!script ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Configuration */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                <Wand2 className="w-5 h-5 text-indigo-400" />
                                Style Configuration
                            </h3>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Genre</label>
                                    <select 
                                        value={options.genre}
                                        onChange={(e) => setOptions({...options, genre: e.target.value as Genre})}
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                    >
                                        {GENRE_OPTIONS.map(g => <option key={g} value={g}>{g}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Art Style</label>
                                    <select 
                                        value={options.artStyle}
                                        onChange={(e) => setOptions({...options, artStyle: e.target.value as ArtStyle})}
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                    >
                                        {ART_STYLE_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Story Tone</label>
                                    <select 
                                        value={options.tone}
                                        onChange={(e) => setOptions({...options, tone: e.target.value as StoryTone})}
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                    >
                                        {TONE_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>

                         <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50">
                            <h4 className="text-sm font-semibold text-slate-300 mb-2">Tips</h4>
                            <ul className="text-sm text-slate-500 space-y-2 list-disc pl-4">
                                <li>Be descriptive with character names and ages.</li>
                                <li>Include location details (e.g., "A crowded classroom").</li>
                                <li>Use "Speaker: Dialogue" format for best results.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Right Column: Editor */}
                    <div className="lg:col-span-2 flex flex-col h-full">
                        <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg flex-grow flex flex-col overflow-hidden h-[600px]">
                            <div className="p-4 border-b border-slate-700 bg-slate-900/50 flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-slate-400" />
                                    <span className="text-sm font-medium text-slate-300">Script Editor</span>
                                </div>
                                <div className="flex items-center gap-2">
                                     <button 
                                        onClick={loadSample}
                                        className="text-xs text-indigo-400 hover:text-indigo-300 px-3 py-1 rounded hover:bg-slate-800 transition-colors"
                                    >
                                        Load Sample
                                    </button>
                                    <label className="cursor-pointer text-xs text-slate-400 hover:text-white px-3 py-1 rounded hover:bg-slate-800 transition-colors flex items-center gap-1">
                                        <Upload className="w-3 h-3" />
                                        Upload .txt
                                        <input type="file" accept=".txt" onChange={handleFileUpload} className="hidden" />
                                    </label>
                                </div>
                            </div>
                            <textarea 
                                className="flex-grow bg-slate-900 p-6 text-slate-300 font-mono text-sm resize-none focus:outline-none"
                                placeholder="Paste your story here...
Example:
John walks into the bar. It's smoky and dim. 
He sees Mary cleaning a glass.
John: Long time no see.
Mary looks up, surprised."
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                            />
                            <div className="p-4 bg-slate-900 border-t border-slate-700 flex justify-end">
                                <button 
                                    onClick={handleGenerate}
                                    disabled={isGenerating}
                                    className={`
                                        flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-white shadow-lg transition-all
                                        ${isGenerating ? 'bg-slate-700 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 hover:shadow-indigo-500/25'}
                                    `}
                                >
                                    {isGenerating ? (
                                        <>
                                            <Wand2 className="w-5 h-5 animate-spin" />
                                            Analyzing Script...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="w-5 h-5" />
                                            Generate Manga
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                        {error && (
                            <div className="mt-4 p-4 bg-red-900/50 border border-red-500/50 rounded-lg flex items-center gap-3 text-red-200">
                                <AlertCircle className="w-5 h-5" />
                                {error}
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <div className="space-y-8 animate-fade-in">
                    <div className="flex justify-between items-center">
                         <h2 className="text-3xl font-display font-bold text-white">Your Manga Preview</h2>
                         <button 
                            onClick={() => setScript(null)}
                            className="text-slate-400 hover:text-white transition-colors underline decoration-slate-600 underline-offset-4"
                        >
                            ← Create New
                        </button>
                    </div>
                    <MangaViewer script={script} artStyle={options.artStyle} />
                </div>
            )}
        </div>
      </main>

      <footer className="border-t border-slate-800 py-8 bg-slate-950 text-center">
        <p className="text-slate-500 text-sm">
            Powered by Gemini AI. Generated content may vary.
        </p>
      </footer>
    </div>
  );
};

export default App;