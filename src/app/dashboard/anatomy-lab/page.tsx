'use client';
import { useState, useEffect } from 'react';
import { anatomyData } from '@/data/anatomy';
import { MermaidDiagram } from '@/components/study/MermaidDiagram';
import { Activity, Search, BookOpen, Star } from 'lucide-react';

type AnatEntry = typeof anatomyData[0];

const regions = ['All', ...Array.from(new Set(anatomyData.map(e => e.region)))].filter(Boolean);

function useWikipediaImage(searchTerm: string) {
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  
  useEffect(() => {
    let mounted = true;
    async function fetchImg() {
      try {
        const name1 = searchTerm.replace(/ /g, '_');
        let res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name1)}`);
        let data = await res.json();
        
        if (!data.thumbnail && !name1.toLowerCase().includes('muscle')) {
          res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name1 + '_muscle')}`);
          data = await res.json();
        }
        
        if (!data.thumbnail && !name1.toLowerCase().includes('bone')) {
          res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name1 + '_bone')}`);
          data = await res.json();
        }

        if (mounted && data.thumbnail?.source) {
          setImgUrl(data.thumbnail.source);
        }
      } catch (e) {
        // Silently fail if Wikipedia doesn't have it
      }
    }
    fetchImg();
    return () => { mounted = false; };
  }, [searchTerm]);

  return imgUrl;
}

function AnatomyCard({ entry }: { entry: AnatEntry }) {
  const [expanded, setExpanded] = useState(false);
  const imgUrl = useWikipediaImage(entry.name);

  return (
    <div className={`glass-panel border border-border/50 overflow-hidden hover:border-primary/30 transition-colors rounded-xl px-0 ${expanded ? 'border-primary/50' : ''}`}>
      <button onClick={() => setExpanded(!expanded)} className="w-full p-5 text-left flex items-center justify-between hover:bg-muted/30 transition-colors">
        <div className="flex-1 pr-4">
          <div className="flex items-center gap-3 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/15 px-2.5 py-1 rounded-full">
              {entry.system}
            </span>
            <span className="text-xs text-muted-foreground">{entry.region}</span>
          </div>
          <h3 className="text-lg font-bold">{entry.name}</h3>
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-5 space-y-5 border-t border-border/50 pt-4">
          {imgUrl && (
            <div className="rounded-xl overflow-hidden bg-white border border-border flex justify-center p-4 shadow-sm">
               <img src={imgUrl} alt={entry.name} className="max-h-64 object-contain rounded-lg" />
            </div>
          )}

          {entry.mermaidDiagram && (
            <MermaidDiagram chart={entry.mermaidDiagram} title={`${entry.name} — Visual Overview`} />
          )}

          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Function / Action</div>
            <p className="text-sm leading-relaxed text-foreground">{entry.function}</p>
          </div>

          {entry.origin && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-secondary/40 rounded-xl p-3">
                <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Origin</div>
                <p className="text-sm leading-relaxed text-foreground">{entry.origin}</p>
              </div>
              {entry.insertion && (
                <div className="bg-secondary/40 rounded-xl p-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Insertion</div>
                  <p className="text-sm leading-relaxed text-foreground">{entry.insertion}</p>
                </div>
              )}
            </div>
          )}

          {entry.examTip && (
            <div className="flex items-start gap-3 bg-[#B5651D]/8 border border-[#B5651D]/20 rounded-xl p-4">
              <Star size={16} className="text-[#B5651D] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#B5651D] mb-1">Exam Tip</div>
                <p className="text-sm leading-relaxed text-foreground">{entry.examTip}</p>
              </div>
            </div>
          )}

          {entry.commonExercises && entry.commonExercises.length > 0 && (
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Common Exercises</div>
              <div className="flex flex-wrap gap-2">
                {entry.commonExercises.map((ex, i) => (
                  <span key={i} className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function AnatomyLabPage() {
  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');

  const filtered = anatomyData.filter(entry => {
    const matchRegion = selectedRegion === 'All' || entry.region === selectedRegion;
    const matchSearch = !search || 
      entry.name.toLowerCase().includes(search.toLowerCase()) ||
      entry.function.toLowerCase().includes(search.toLowerCase()) ||
      entry.region.toLowerCase().includes(search.toLowerCase());
    return matchRegion && matchSearch;
  });

  return (
    <div className="space-y-8 animate-fade-up">
      <div>
        <h1 className="text-3xl font-black mb-2">Anatomy Lab</h1>
        <p className="text-muted-foreground">
          {anatomyData.length} anatomical structures with actions, origins, and insertions
        </p>
      </div>

      {/* Stat */}
      <div className="flex gap-4 flex-wrap">
        <div className="glass-panel px-5 py-3 flex items-center gap-3">
          <Activity size={20} className="text-primary" />
          <span className="font-bold">{anatomyData.length}</span>
          <span className="text-muted-foreground text-sm">Total Structures</span>
        </div>
        <div className="glass-panel px-5 py-3 flex items-center gap-3">
          <BookOpen size={20} className="text-[#6B3A8A]" />
          <span className="font-bold">{regions.length - 1}</span>
          <span className="text-muted-foreground text-sm">Body Regions</span>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="glass-panel p-5 space-y-4">
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search muscles, bones, functions..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {regions.map(region => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedRegion === region
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div>
        <p className="text-sm text-muted-foreground mb-4">{filtered.length} structures found</p>
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map(entry => (
              <AnatomyCard key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <div className="glass-panel p-16 text-center">
            <p className="text-muted-foreground">No structures found. Try a different search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
