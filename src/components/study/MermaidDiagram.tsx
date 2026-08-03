'use client';
import { useEffect, useRef, useState } from 'react';

interface MermaidDiagramProps {
  chart: string;
  title?: string;
}

let mermaidInitialized = false;

export function MermaidDiagram({ chart, title }: MermaidDiagramProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const idRef = useRef(`mermaid-${Math.random().toString(36).slice(2)}`);

  useEffect(() => {
    let cancelled = false;

    async function render() {
      try {
        const mermaid = (await import('mermaid')).default;

        if (!mermaidInitialized) {
          mermaid.initialize({
            startOnLoad: false,
            theme: 'base',
            themeVariables: {
              primaryColor: '#00d4aa',
              primaryTextColor: '#1a1a2e',
              primaryBorderColor: '#00b894',
              lineColor: '#636e72',
              secondaryColor: '#f59e0b',
              tertiaryColor: '#f3efe9',
              background: '#ffffff',
              mainBkg: '#fdf2e6',
              nodeBorder: '#00b894',
              clusterBkg: '#f3efe9',
              titleColor: '#0a1628',
              edgeLabelBackground: '#ffffff',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            },
            flowchart: { htmlLabels: true, curve: 'basis' },
            securityLevel: 'loose',
          });
          mermaidInitialized = true;
        }

        const cleanChart = chart.trim();
        const { svg: rendered } = await mermaid.render(idRef.current, cleanChart);
        if (!cancelled) {
          setSvg(rendered);
          setError('');
          setLoading(false);
        }
      } catch (e: unknown) {
        if (!cancelled) {
          const msg = e instanceof Error ? e.message : String(e);
          setError(msg);
          setLoading(false);
        }
      }
    }

    render();
    return () => { cancelled = true; };
  }, [chart]);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12 rounded-2xl border border-border bg-muted/30 animate-pulse">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Rendering diagram…</span>
        </div>
      </div>
    );
  }

  if (error) {
    // Fallback: render as styled pre block
    return (
      <div className="rounded-2xl overflow-hidden border border-amber-500/30 bg-[#0d1117] shadow-lg my-4">
        <div className="flex items-center gap-2 px-4 py-2 bg-black/40 border-b border-amber-500/20">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-amber-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="text-xs font-mono text-amber-400/80 ml-2">{title || 'Diagram'}</span>
        </div>
        <pre className="p-5 text-xs font-mono leading-relaxed text-green-300 overflow-x-auto whitespace-pre">
          {chart}
        </pre>
      </div>
    );
  }

  return (
    <div className="my-4 rounded-2xl overflow-hidden border border-primary/20 bg-white shadow-lg">
      {title && (
        <div className="px-5 py-3 bg-primary/10 border-b border-primary/20">
          <p className="text-sm font-semibold text-primary">{title}</p>
        </div>
      )}
      <div
        ref={ref}
        className="p-4 sm:p-6 overflow-x-auto flex justify-center [&>svg]:max-w-full [&>svg]:h-auto"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </div>
  );
}
