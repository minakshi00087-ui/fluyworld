import React from 'react';
import { MangaScript, MangaPanel, ArtStyle } from '../types';
import { generatePanelImage } from '../services/geminiService';
import { Download, Image as ImageIcon, RefreshCcw } from 'lucide-react';

interface MangaViewerProps {
  script: MangaScript;
  artStyle: ArtStyle;
}

const MangaViewer: React.FC<MangaViewerProps> = ({ script, artStyle }) => {
  const [panels, setPanels] = React.useState<Record<string, MangaPanel>>({});
  const [loadingPanels, setLoadingPanels] = React.useState<Record<string, boolean>>({});

  // Initialize panels from script
  React.useEffect(() => {
    const initialPanels: Record<string, MangaPanel> = {};
    script.pages.forEach(page => {
      page.panels.forEach(panel => {
        initialPanels[panel.id] = panel;
      });
    });
    setPanels(initialPanels);
  }, [script]);

  const handleGenerateImage = async (panelId: string) => {
    const panel = panels[panelId];
    if (!panel || loadingPanels[panelId]) return;

    setLoadingPanels(prev => ({ ...prev, [panelId]: true }));
    try {
      const imageUrl = await generatePanelImage(panel.description, artStyle);
      setPanels(prev => ({
        ...prev,
        [panelId]: { ...prev[panelId], imageUrl }
      }));
    } catch (error) {
      alert("Failed to generate image. Please try again.");
    } finally {
      setLoadingPanels(prev => ({ ...prev, [panelId]: false }));
    }
  };

  const generateAllImages = async () => {
    // Generate for visible script panels one by one to avoid rate limits (simple queue)
    const panelIds = Object.keys(panels);
    for (const id of panelIds) {
      if (!panels[id].imageUrl) {
        await handleGenerateImage(id);
      }
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-slate-800 rounded-lg shadow-2xl overflow-hidden border border-slate-700">
      {/* Header */}
      <div className="bg-slate-900 p-6 border-b border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
            <h2 className="text-2xl font-display font-bold text-white">{script.title}</h2>
            <p className="text-slate-400 text-sm mt-1">{script.summary}</p>
        </div>
        <div className="flex gap-3">
             <button 
                onClick={generateAllImages}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md text-sm font-bold transition-colors"
            >
                <ImageIcon className="w-4 h-4" />
                Auto-Paint All
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md text-sm font-bold transition-colors">
                <Download className="w-4 h-4" />
                Export PDF
            </button>
        </div>
      </div>

      {/* Pages Container */}
      <div className="bg-slate-50 p-4 md:p-8 min-h-[600px] overflow-y-auto max-h-[800px]">
        {script.pages.map((page) => (
          <div key={page.pageNumber} className="mb-12 bg-white shadow-xl p-6 md:p-10 max-w-[800px] mx-auto border-2 border-slate-900">
             {/* Page Number */}
            <div className="flex justify-between items-center mb-4 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-200 pb-2">
                <span>Page {page.pageNumber}</span>
                <span>AniScript</span>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {page.panels.map((p, idx) => {
                const panel = panels[p.id] || p;
                const isWide = panel.layoutHint === 'wide';
                const isTall = panel.layoutHint === 'tall';
                
                let gridClass = "col-span-1 row-span-1";
                if (isWide) gridClass = "col-span-1 md:col-span-2 aspect-[2/1]";
                else if (isTall) gridClass = "col-span-1 row-span-2 aspect-[1/2]";
                else gridClass = "aspect-square";

                return (
                  <div 
                    key={panel.id} 
                    className={`relative border-4 border-slate-900 group bg-slate-100 overflow-hidden ${gridClass} flex flex-col`}
                  >
                    {/* Image Area */}
                    <div className="flex-grow relative w-full h-full bg-slate-200">
                      {panel.imageUrl ? (
                        <img 
                          src={panel.imageUrl} 
                          alt={panel.description} 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                            <p className="text-slate-500 text-xs mb-3 italic line-clamp-4">{panel.description}</p>
                             <button
                                onClick={() => handleGenerateImage(panel.id)}
                                disabled={loadingPanels[panel.id]}
                                className="z-10 flex items-center gap-2 px-3 py-1.5 bg-slate-900 text-white text-xs uppercase tracking-wider font-bold hover:bg-indigo-600 transition-colors rounded-sm"
                            >
                                {loadingPanels[panel.id] ? (
                                    <RefreshCcw className="w-3 h-3 animate-spin" />
                                ) : (
                                    <ImageIcon className="w-3 h-3" />
                                )}
                                {loadingPanels[panel.id] ? "Painting..." : "Generate Art"}
                            </button>
                        </div>
                      )}
                      
                      {/* Regeneration Button Overlay (Visible on Hover if image exists) */}
                      {panel.imageUrl && (
                         <button
                            onClick={() => handleGenerateImage(panel.id)}
                            disabled={loadingPanels[panel.id]}
                            className="absolute top-2 right-2 p-2 bg-white/80 text-slate-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                            title="Regenerate"
                        >
                            <RefreshCcw className={`w-4 h-4 ${loadingPanels[panel.id] ? 'animate-spin' : ''}`} />
                        </button>
                      )}
                    </div>

                    {/* Dialogue Box Overlay */}
                    {panel.dialogue && (
                         <div className={`absolute bottom-4 ${idx % 2 === 0 ? 'left-4' : 'right-4'} max-w-[80%]`}>
                             <div className="bg-white border-2 border-slate-900 p-3 rounded-2xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] text-slate-900 text-sm font-bold leading-tight font-comic">
                                 {panel.dialogue}
                             </div>
                         </div>
                    )}
                    
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MangaViewer;