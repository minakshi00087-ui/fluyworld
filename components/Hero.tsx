import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-slate-900 py-20 sm:py-32">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] opacity-10 bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900" />
        
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-7xl mb-6">
                Turn Your Script into <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Anime Manga</span> with AI
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Upload your story text. Our AI engine breaks it down into scenes, dialogues, and panels, 
                then generates professional manga-style visuals instantly.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
                <a href="#editor" className="rounded-full bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all border border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/50">
                    Start Creating
                </a>
                <a href="#demo" className="text-sm font-semibold leading-6 text-white hover:text-indigo-300 transition-colors">
                    View Demo <span aria-hidden="true">→</span>
                </a>
            </div>
        </div>
    </div>
  );
};

export default Hero;