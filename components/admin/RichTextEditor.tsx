'use client';

import React, { useRef, useState, useEffect } from 'react';
import {
  Wand2,
  Table as TableIcon,
  Link as LinkIcon,
  X,
  Code2,
  HelpCircle,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Indent as IndentIcon,
  Outdent as OutdentIcon,
  Check
} from 'lucide-react';

interface RichTextEditorProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

// 7 columns x 8 rows palette matching Summernote exact color grid
const COLOR_PALETTE = [
  ['#000000', '#424242', '#636363', '#9C9C94', '#CEC6CE', '#EFEFEF', '#FFFFFF'],
  ['#FF0000', '#FF8000', '#FFFF00', '#00FF00', '#00FFFF', '#0000FF', '#FF00FF'],
  ['#F87171', '#FBBF24', '#FDE047', '#4ADE80', '#67E8F9', '#60A5FA', '#C084FC'],
  ['#EF4444', '#F59E0B', '#EAB308', '#22C55E', '#06B6D4', '#3B82F6', '#A855F7'],
  ['#DC2626', '#D97706', '#CA8A04', '#16A34A', '#0891B2', '#2563EB', '#9333EA'],
  ['#B91C1C', '#B45309', '#A16207', '#15803D', '#0E7490', '#1D4ED8', '#7E22CE'],
  ['#991B1B', '#92400E', '#854D0E', '#166534', '#155E75', '#1E40AF', '#6B21A8'],
  ['#7F1D1D', '#78350F', '#713F12', '#14532D', '#164E63', '#1E3A8A', '#581C87'],
];

export default function RichTextEditor({
  label,
  value,
  onChange,
  placeholder = 'Write content here...',
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isFocusedRef = useRef(false);
  const savedSelectionRef = useRef<Range | null>(null);

  // Modes & Modals
  const [isSourceMode, setIsSourceMode] = useState(false);
  const [internalValue, setInternalValue] = useState(value || '');

  // Dropdown states
  const [wandOpen, setWandOpen] = useState(false);
  const [colorOpen, setColorOpen] = useState(false);
  const [paragraphOpen, setParagraphOpen] = useState(false);
  const [tableOpen, setTableOpen] = useState(false);
  const [tableHover, setTableHover] = useState<{ cols: number; rows: number }>({ cols: 1, rows: 1 });
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkText, setLinkText] = useState('');
  const [helpOpen, setHelpOpen] = useState(false);

  // Tooltip hover states
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  // Recent color swatches
  const [recentBgColors, setRecentBgColors] = useState<string[]>(Array(8).fill('#FFFFFF'));
  const [recentTextColors, setRecentTextColors] = useState<string[]>(Array(8).fill('#000000'));

  // Sync value from outside
  useEffect(() => {
    if (editorRef.current && !isSourceMode && !isFocusedRef.current) {
      if (editorRef.current.innerHTML !== (value || '')) {
        editorRef.current.innerHTML = value || '';
      }
    }
    setInternalValue(value || '');
  }, [value, isSourceMode]);

  // Click outside listener to close dropdowns
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setWandOpen(false);
        setColorOpen(false);
        setParagraphOpen(false);
        setTableOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Save selection before clicking toolbar items
  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      savedSelectionRef.current = sel.getRangeAt(0);
    }
  };

  // Restore selection after toolbar action
  const restoreSelection = () => {
    if (savedSelectionRef.current && editorRef.current) {
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(savedSelectionRef.current);
      }
    }
  };

  // Execute standard formatting commands without losing focus
  const execCmd = (command: string, arg: string | undefined = undefined) => {
    if (isSourceMode) return;
    restoreSelection();
    document.execCommand(command, false, arg);
    if (editorRef.current) {
      const html = editorRef.current.innerHTML;
      setInternalValue(html);
      onChange(html);
    }
    saveSelection();
  };

  const handleInput = () => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML;
      setInternalValue(html);
      onChange(html);
      saveSelection();
    }
  };

  // Style / Heading Formatting (Magic Wand Dropdown)
  const handleFormatBlock = (tag: string) => {
    restoreSelection();
    if (tag === 'blockquote') {
      execCmd('formatBlock', 'blockquote');
    } else if (tag === 'pre') {
      execCmd('formatBlock', 'pre');
    } else if (tag === 'p') {
      execCmd('formatBlock', 'p');
    } else {
      execCmd('formatBlock', tag);
    }
    setWandOpen(false);
  };

  // Color handling
  const handleApplyColor = (type: 'bg' | 'text', color: string) => {
    restoreSelection();
    if (type === 'bg') {
      if (color === 'transparent') {
        execCmd('hiliteColor', 'transparent');
      } else {
        execCmd('hiliteColor', color);
        setRecentBgColors((prev) => [color, ...prev.filter((c) => c !== color).slice(0, 7)]);
      }
    } else {
      if (color === 'default') {
        execCmd('foreColor', '#000000');
      } else {
        execCmd('foreColor', color);
        setRecentTextColors((prev) => [color, ...prev.filter((c) => c !== color).slice(0, 7)]);
      }
    }
    setColorOpen(false);
  };

  // Table Insertion (Interactive grid matching Image 5)
  const handleInsertTable = (cols: number, rows: number) => {
    restoreSelection();
    let tableHtml = `<table style="width:100%; border-collapse:collapse; margin:12px 0; border:1px solid #cbd5e1;">`;
    
    // Header
    tableHtml += `<thead><tr style="background:#f8fafc;">`;
    for (let c = 1; c <= cols; c++) {
      tableHtml += `<th style="border:1px solid #cbd5e1; padding:8px 12px; text-align:left; font-weight:bold; font-size:13px; color:#1e293b;">Header ${c}</th>`;
    }
    tableHtml += `</tr></thead>`;

    // Body
    tableHtml += `<tbody>`;
    for (let r = 1; r <= rows; r++) {
      tableHtml += `<tr>`;
      for (let c = 1; c <= cols; c++) {
        tableHtml += `<td style="border:1px solid #cbd5e1; padding:8px 12px; font-size:13px; color:#334155;">Data</td>`;
      }
      tableHtml += `</tr>`;
    }
    tableHtml += `</tbody></table><p><br/></p>`;

    execCmd('insertHTML', tableHtml);
    setTableOpen(false);
  };

  // Link Insertion
  const handleInsertLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkUrl.trim()) return;
    restoreSelection();
    const finalUrl = linkUrl.startsWith('http://') || linkUrl.startsWith('https://') || linkUrl.startsWith('mailto:') ? linkUrl : `https://${linkUrl}`;
    const textToShow = linkText.trim() || finalUrl;
    const linkHtml = `<a href="${finalUrl}" target="_blank" rel="noopener noreferrer" style="color:#007bff; text-decoration:underline;">${textToShow}</a>`;
    execCmd('insertHTML', linkHtml);
    setLinkModalOpen(false);
    setLinkUrl('');
    setLinkText('');
  };

  // HTML Source Code toggle
  const handleSourceToggle = () => {
    if (isSourceMode) {
      if (editorRef.current) {
        editorRef.current.innerHTML = internalValue;
      }
      onChange(internalValue);
    }
    setIsSourceMode(!isSourceMode);
  };

  return (
    <div className="space-y-1.5" ref={containerRef}>
      {label ? (
        <label className="block text-xs sm:text-sm font-bold text-slate-800">
          {label}
        </label>
      ) : null}

      {/* Editor Box */}
      <div className="border border-slate-300 rounded overflow-visible bg-white shadow-sm focus-within:ring-1 focus-within:ring-[#007bff] focus-within:border-[#007bff] transition-all relative">
        {/* Toolbar matching exact screenshots */}
        <div className="bg-[#f8f9fa] border-b border-slate-300 px-2 py-1.5 flex flex-wrap items-center gap-1 select-none text-slate-700 relative">
          
          {/* 1. MAGIC WAND / STYLES DROPDOWN (Image 1) */}
          <div className="relative">
            <button
              type="button"
              title="Style"
              onMouseDown={(e) => {
                e.preventDefault();
                saveSelection();
                setWandOpen(!wandOpen);
                setColorOpen(false);
                setParagraphOpen(false);
                setTableOpen(false);
              }}
              className={`p-1.5 rounded transition-colors cursor-pointer border ${
                wandOpen ? 'bg-slate-200 border-slate-400' : 'border-transparent hover:bg-slate-200 text-slate-700'
              }`}
            >
              <Wand2 className="w-4 h-4" />
            </button>

            {/* Wand Dropdown matching Image 1 */}
            {wandOpen && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-slate-300 rounded shadow-2xl py-1 z-50 animate-in fade-in zoom-in-95 duration-100">
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleFormatBlock('p');
                  }}
                  className="w-full text-left px-4 py-1.5 text-xs text-slate-700 hover:bg-slate-100 transition-colors font-normal block cursor-pointer"
                >
                  Normal
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleFormatBlock('blockquote');
                  }}
                  className="w-full text-left px-4 py-1.5 text-xs text-slate-800 hover:bg-slate-100 transition-colors flex items-center cursor-pointer"
                >
                  <span className="w-1.5 h-4 bg-[#007bff] rounded-xs mr-2 inline-block shrink-0" />
                  <span>Blockquote</span>
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleFormatBlock('pre');
                  }}
                  className="w-full text-left px-4 py-1.5 text-xs font-mono text-slate-700 hover:bg-slate-100 transition-colors block cursor-pointer"
                >
                  Code
                </button>

                <div className="h-[1px] bg-slate-200 my-1" />

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleFormatBlock('h1');
                  }}
                  className="w-full text-left px-4 py-1.5 text-2xl font-bold text-slate-900 hover:bg-slate-100 transition-colors block cursor-pointer leading-tight"
                >
                  Header 1
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleFormatBlock('h2');
                  }}
                  className="w-full text-left px-4 py-1.5 text-xl font-bold text-slate-900 hover:bg-slate-100 transition-colors block cursor-pointer leading-tight"
                >
                  Header 2
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleFormatBlock('h3');
                  }}
                  className="w-full text-left px-4 py-1.5 text-lg font-bold text-slate-900 hover:bg-slate-100 transition-colors block cursor-pointer leading-tight"
                >
                  Header 3
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleFormatBlock('h4');
                  }}
                  className="w-full text-left px-4 py-1.5 text-base font-bold text-slate-900 hover:bg-slate-100 transition-colors block cursor-pointer leading-tight"
                >
                  Header 4
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleFormatBlock('h5');
                  }}
                  className="w-full text-left px-4 py-1.5 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition-colors block cursor-pointer leading-tight"
                >
                  Header 5
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleFormatBlock('h6');
                  }}
                  className="w-full text-left px-4 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors block cursor-pointer leading-tight"
                >
                  Header 6
                </button>
              </div>
            )}
          </div>

          <div className="w-[1px] h-4 bg-slate-300 mx-0.5" />

          {/* 2. BOLD (B) */}
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setActiveTooltip('bold')}
              onMouseLeave={() => setActiveTooltip(null)}
              onMouseDown={(e) => {
                e.preventDefault();
                execCmd('bold');
              }}
              className="px-2.5 py-1 font-black text-xs hover:bg-slate-200 rounded transition-colors cursor-pointer text-slate-800"
            >
              B
            </button>
            {activeTooltip === 'bold' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 z-50 pointer-events-none">
                <div className="w-0 h-0 border-x-4 border-x-transparent border-b-4 border-b-zinc-900 mx-auto" />
                <div className="bg-zinc-900 text-white text-[11px] px-2.5 py-1 rounded shadow-lg whitespace-nowrap text-center font-sans">
                  Bold (CTRL+B)
                </div>
              </div>
            )}
          </div>

          {/* 3. UNDERLINE (U) */}
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setActiveTooltip('underline')}
              onMouseLeave={() => setActiveTooltip(null)}
              onMouseDown={(e) => {
                e.preventDefault();
                execCmd('underline');
              }}
              className="px-2.5 py-1 underline font-semibold text-xs hover:bg-slate-200 rounded transition-colors cursor-pointer text-slate-800"
            >
              U
            </button>
            {activeTooltip === 'underline' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 z-50 pointer-events-none">
                <div className="w-0 h-0 border-x-4 border-x-transparent border-b-4 border-b-zinc-900 mx-auto" />
                <div className="bg-zinc-900 text-white text-[11px] px-2.5 py-1 rounded shadow-lg whitespace-nowrap text-center font-sans">
                  Underline (CTRL+U)
                </div>
              </div>
            )}
          </div>

          {/* 4. STRIKETHROUGH (S) */}
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setActiveTooltip('strike')}
              onMouseLeave={() => setActiveTooltip(null)}
              onMouseDown={(e) => {
                e.preventDefault();
                execCmd('strikeThrough');
              }}
              className="px-2.5 py-1 line-through text-xs hover:bg-slate-200 rounded transition-colors cursor-pointer text-slate-800"
            >
              S
            </button>
            {activeTooltip === 'strike' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 z-50 pointer-events-none">
                <div className="w-0 h-0 border-x-4 border-x-transparent border-b-4 border-b-zinc-900 mx-auto" />
                <div className="bg-zinc-900 text-white text-[11px] px-2.5 py-1 rounded shadow-lg whitespace-nowrap text-center font-sans">
                  Strikethrough (CTRL+SHIFT+S)
                </div>
              </div>
            )}
          </div>

          <div className="w-[1px] h-4 bg-slate-300 mx-0.5" />

          {/* 5. COLOR PICKER DROPDOWN (Image 2) */}
          <div className="relative">
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                saveSelection();
                setColorOpen(!colorOpen);
                setWandOpen(false);
                setParagraphOpen(false);
                setTableOpen(false);
              }}
              className="px-2 py-0.5 text-xs font-bold bg-[#fef08a] border border-amber-300 rounded hover:opacity-85 transition-opacity cursor-pointer flex items-center space-x-1"
            >
              <span className="font-black text-slate-900">A</span>
              <span className="text-[9px] text-slate-700">&#9662;</span>
            </button>

            {/* Summernote Dual-Palette Color Dropdown matching Image 2 */}
            {colorOpen && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-slate-300 rounded-md shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-100 w-[380px] sm:w-[420px]">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  {/* Left Column: Background Color */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-slate-600 text-center">
                      Background Color
                    </div>
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleApplyColor('bg', 'transparent');
                      }}
                      className="w-full py-1 rounded border border-slate-300 text-[11px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer text-center"
                    >
                      Transparent
                    </button>

                    {/* 7x8 Palette Grid */}
                    <div className="grid grid-cols-7 gap-1 p-1 bg-slate-50 rounded border border-slate-200">
                      {COLOR_PALETTE.map((row, rIdx) =>
                        row.map((col, cIdx) => (
                          <button
                            key={`bg-${rIdx}-${cIdx}`}
                            type="button"
                            title={col}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              handleApplyColor('bg', col);
                            }}
                            style={{ backgroundColor: col }}
                            className="w-4 h-4 rounded-xs border border-black/10 hover:scale-125 transition-transform cursor-pointer"
                          />
                        ))
                      )}
                    </div>

                    {/* Custom Color Selector */}
                    <label className="w-full py-1 rounded border border-slate-300 text-[11px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer flex items-center justify-center space-x-1">
                      <span>Select</span>
                      <input
                        type="color"
                        onChange={(e) => handleApplyColor('bg', e.target.value)}
                        className="opacity-0 w-0 h-0"
                      />
                    </label>

                    {/* Recent Swatches */}
                    <div className="grid grid-cols-8 gap-1 pt-1">
                      {recentBgColors.map((c, i) => (
                        <button
                          key={`rec-bg-${i}`}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleApplyColor('bg', c);
                          }}
                          style={{ backgroundColor: c }}
                          className="w-3.5 h-3.5 rounded-xs border border-slate-300 cursor-pointer"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Text Color */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-slate-600 text-center">
                      Text Color
                    </div>
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleApplyColor('text', 'default');
                      }}
                      className="w-full py-1 rounded border border-slate-300 text-[11px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer text-center"
                    >
                      Reset to default
                    </button>

                    {/* 7x8 Palette Grid */}
                    <div className="grid grid-cols-7 gap-1 p-1 bg-slate-50 rounded border border-slate-200">
                      {COLOR_PALETTE.map((row, rIdx) =>
                        row.map((col, cIdx) => (
                          <button
                            key={`text-${rIdx}-${cIdx}`}
                            type="button"
                            title={col}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              handleApplyColor('text', col);
                            }}
                            style={{ backgroundColor: col }}
                            className="w-4 h-4 rounded-xs border border-black/10 hover:scale-125 transition-transform cursor-pointer"
                          />
                        ))
                      )}
                    </div>

                    {/* Custom Color Selector */}
                    <label className="w-full py-1 rounded border border-slate-300 text-[11px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer flex items-center justify-center space-x-1">
                      <span>Select</span>
                      <input
                        type="color"
                        onChange={(e) => handleApplyColor('text', e.target.value)}
                        className="opacity-0 w-0 h-0"
                      />
                    </label>

                    {/* Recent Swatches */}
                    <div className="grid grid-cols-8 gap-1 pt-1">
                      {recentTextColors.map((c, i) => (
                        <button
                          key={`rec-text-${i}`}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleApplyColor('text', c);
                          }}
                          style={{ backgroundColor: c }}
                          className="w-3.5 h-3.5 rounded-xs border border-slate-300 cursor-pointer"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="w-[1px] h-4 bg-slate-300 mx-0.5" />

          {/* 6. UNORDERED LIST (Image 3) */}
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setActiveTooltip('ul')}
              onMouseLeave={() => setActiveTooltip(null)}
              onMouseDown={(e) => {
                e.preventDefault();
                execCmd('insertUnorderedList');
              }}
              className="p-1.5 hover:bg-slate-200 rounded transition-colors cursor-pointer text-slate-700"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="8" y1="6" x2="21" y2="6"></line>
                <line x1="8" y1="12" x2="21" y2="12"></line>
                <line x1="8" y1="18" x2="21" y2="18"></line>
                <circle cx="4" cy="6" r="1.5" fill="currentColor"></circle>
                <circle cx="4" cy="12" r="1.5" fill="currentColor"></circle>
                <circle cx="4" cy="18" r="1.5" fill="currentColor"></circle>
              </svg>
            </button>

            {/* Tooltip matching Image 3 */}
            {activeTooltip === 'ul' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 z-50 pointer-events-none">
                <div className="w-0 h-0 border-x-4 border-x-transparent border-b-4 border-b-zinc-900 mx-auto" />
                <div className="bg-zinc-900 text-white text-[11px] px-3 py-1.5 rounded shadow-lg whitespace-nowrap text-center font-sans leading-tight">
                  <div className="font-semibold">Unordered list</div>
                  <div className="text-[10px] text-zinc-300">(CTRL+SHIFT+NUM7)</div>
                </div>
              </div>
            )}
          </div>

          {/* 7. ORDERED LIST (Image 4) */}
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setActiveTooltip('ol')}
              onMouseLeave={() => setActiveTooltip(null)}
              onMouseDown={(e) => {
                e.preventDefault();
                execCmd('insertOrderedList');
              }}
              className="p-1.5 hover:bg-slate-200 rounded transition-colors cursor-pointer text-slate-700"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="10" y1="6" x2="21" y2="6"></line>
                <line x1="10" y1="12" x2="21" y2="12"></line>
                <line x1="10" y1="18" x2="21" y2="18"></line>
                <text x="2" y="8" fontSize="8" fill="currentColor" fontWeight="bold">1</text>
                <text x="2" y="14" fontSize="8" fill="currentColor" fontWeight="bold">2</text>
                <text x="2" y="20" fontSize="8" fill="currentColor" fontWeight="bold">3</text>
              </svg>
            </button>

            {/* Tooltip matching Image 4 */}
            {activeTooltip === 'ol' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 z-50 pointer-events-none">
                <div className="w-0 h-0 border-x-4 border-x-transparent border-b-4 border-b-zinc-900 mx-auto" />
                <div className="bg-zinc-900 text-white text-[11px] px-3 py-1.5 rounded shadow-lg whitespace-nowrap text-center font-sans leading-tight">
                  <div className="font-semibold">Ordered list</div>
                  <div className="text-[10px] text-zinc-300">(CTRL+SHIFT+NUM8)</div>
                </div>
              </div>
            )}
          </div>

          {/* 8. PARAGRAPH / ALIGNMENT DROPDOWN (≡ ▾) */}
          <div className="relative">
            <button
              type="button"
              title="Paragraph Alignment & Indent"
              onMouseDown={(e) => {
                e.preventDefault();
                saveSelection();
                setParagraphOpen(!paragraphOpen);
                setWandOpen(false);
                setColorOpen(false);
                setTableOpen(false);
              }}
              className="p-1.5 hover:bg-slate-200 rounded transition-colors cursor-pointer text-slate-700 flex items-center space-x-0.5"
            >
              <AlignLeft className="w-4 h-4" />
              <span className="text-[9px] text-slate-500">&#9662;</span>
            </button>

            {/* Alignment Dropdown */}
            {paragraphOpen && (
              <div className="absolute top-full left-0 mt-1 w-44 bg-white border border-slate-300 rounded shadow-2xl py-1 z-50 animate-in fade-in zoom-in-95 duration-100 text-xs">
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    execCmd('justifyLeft');
                    setParagraphOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-100 flex items-center space-x-2 text-slate-700 cursor-pointer"
                >
                  <AlignLeft className="w-3.5 h-3.5 text-slate-500" />
                  <span>Align Left</span>
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    execCmd('justifyCenter');
                    setParagraphOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-100 flex items-center space-x-2 text-slate-700 cursor-pointer"
                >
                  <AlignCenter className="w-3.5 h-3.5 text-slate-500" />
                  <span>Align Center</span>
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    execCmd('justifyRight');
                    setParagraphOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-100 flex items-center space-x-2 text-slate-700 cursor-pointer"
                >
                  <AlignRight className="w-3.5 h-3.5 text-slate-500" />
                  <span>Align Right</span>
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    execCmd('justifyFull');
                    setParagraphOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-100 flex items-center space-x-2 text-slate-700 cursor-pointer"
                >
                  <AlignJustify className="w-3.5 h-3.5 text-slate-500" />
                  <span>Align Justify</span>
                </button>

                <div className="h-[1px] bg-slate-200 my-1" />

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    execCmd('outdent');
                    setParagraphOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-100 flex items-center space-x-2 text-slate-700 cursor-pointer"
                >
                  <OutdentIcon className="w-3.5 h-3.5 text-slate-500" />
                  <span>Outdent</span>
                </button>

                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    execCmd('indent');
                    setParagraphOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-100 flex items-center space-x-2 text-slate-700 cursor-pointer"
                >
                  <IndentIcon className="w-3.5 h-3.5 text-slate-500" />
                  <span>Indent</span>
                </button>
              </div>
            )}
          </div>

          <div className="w-[1px] h-4 bg-slate-300 mx-0.5" />

          {/* 9. TABLE PICKER (Image 5) */}
          <div className="relative">
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                saveSelection();
                setTableOpen(!tableOpen);
                setWandOpen(false);
                setColorOpen(false);
                setParagraphOpen(false);
              }}
              className="p-1.5 hover:bg-slate-200 rounded transition-colors cursor-pointer text-slate-700 flex items-center space-x-0.5"
            >
              <TableIcon className="w-4 h-4" />
              <span className="text-[9px] text-slate-500">&#9662;</span>
            </button>

            {/* Table Grid Popover matching Image 5 */}
            {tableOpen && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-slate-300 rounded-md shadow-2xl p-2.5 z-50 animate-in fade-in zoom-in-95 duration-100">
                <div className="grid grid-cols-6 gap-1 p-1 bg-slate-50 rounded border border-slate-200">
                  {Array.from({ length: 6 }).map((_, rIdx) =>
                    Array.from({ length: 6 }).map((_, cIdx) => {
                      const col = cIdx + 1;
                      const row = rIdx + 1;
                      const isHighlighted = col <= tableHover.cols && row <= tableHover.rows;
                      return (
                        <div
                          key={`cell-${row}-${col}`}
                          onMouseEnter={() => setTableHover({ cols: col, rows: row })}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleInsertTable(col, row);
                          }}
                          className={`w-5 h-5 border cursor-pointer transition-colors ${
                            isHighlighted
                              ? 'bg-[#dbeafe] border-[#93c5fd]'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        />
                      );
                    })
                  )}
                </div>

                {/* Dimension Label (e.g. "2 x 3" matching Image 5) */}
                <div className="text-center text-xs font-semibold text-slate-600 mt-2">
                  {tableHover.cols} x {tableHover.rows}
                </div>
              </div>
            )}
          </div>

          {/* 10. LINK */}
          <div className="relative">
            <button
              type="button"
              title="Insert Link (CTRL+K)"
              onMouseDown={(e) => {
                e.preventDefault();
                saveSelection();
                setLinkModalOpen(true);
              }}
              className="p-1.5 hover:bg-slate-200 rounded transition-colors cursor-pointer text-slate-700"
            >
              <LinkIcon className="w-4 h-4" />
            </button>
          </div>

          {/* 11. REMOVE FORMATTING (✕) */}
          <div className="relative">
            <button
              type="button"
              title="Remove Font Style (CTRL+\)"
              onMouseDown={(e) => {
                e.preventDefault();
                execCmd('removeFormat');
              }}
              className="p-1.5 hover:bg-slate-200 rounded transition-colors cursor-pointer text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="w-[1px] h-4 bg-slate-300 mx-0.5" />

          {/* 12. SOURCE CODE VIEW (</>) */}
          <button
            type="button"
            title="Code View"
            onMouseDown={(e) => {
              e.preventDefault();
              handleSourceToggle();
            }}
            className={`px-1.5 py-0.5 text-[11px] font-mono rounded transition-colors cursor-pointer ${
              isSourceMode ? 'bg-[#007bff] text-white font-bold' : 'hover:bg-slate-200 text-slate-700'
            }`}
          >
            {'</>'}
          </button>

          {/* 13. HELP (?) */}
          <button
            type="button"
            title="Help"
            onMouseDown={(e) => {
              e.preventDefault();
              setHelpOpen(true);
            }}
            className="p-1.5 hover:bg-slate-200 rounded text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>

        {/* Editor Area */}
        {isSourceMode ? (
          <textarea
            value={internalValue}
            onChange={(e) => {
              setInternalValue(e.target.value);
              onChange(e.target.value);
            }}
            rows={12}
            className="w-full p-4 font-mono text-xs text-slate-800 bg-slate-50 focus:outline-none resize-y"
            placeholder="<html>Enter HTML markup</html>"
          />
        ) : (
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onFocus={() => {
              isFocusedRef.current = true;
            }}
            onBlur={() => {
              isFocusedRef.current = false;
              handleInput();
            }}
            onInput={handleInput}
            onKeyUp={saveSelection}
            onMouseUp={saveSelection}
            className="min-h-[260px] max-h-[600px] overflow-y-auto p-4 text-xs sm:text-sm text-slate-800 focus:outline-none prose prose-slate max-w-none leading-relaxed"
            style={{ minHeight: '260px' }}
          />
        )}

        {/* Resize Bar Indicator at bottom center matching screenshot */}
        <div className="bg-[#f8f9fa] border-t border-slate-200 py-0.5 flex justify-center items-center text-slate-400 select-none">
          <div className="w-5 h-1 border-t border-b border-slate-400" />
        </div>
      </div>

      {/* Link Insertion Modal */}
      {linkModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleInsertLink}
            className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-md w-full p-5 space-y-4"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-800">Insert Link</h3>
              <button
                type="button"
                onClick={() => setLinkModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Text to display</label>
                <input
                  type="text"
                  placeholder="e.g. Official Syllabus PDF"
                  value={linkText}
                  onChange={(e) => setLinkText(e.target.value)}
                  className="w-full px-3 py-1.5 rounded border border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#007bff]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  To what URL should this link go? <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="https://example.com"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  className="w-full px-3 py-1.5 rounded border border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#007bff]"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setLinkModalOpen(false)}
                className="px-3 py-1.5 rounded text-xs text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded text-xs font-bold text-white bg-[#007bff] hover:bg-blue-600"
              >
                Insert Link
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Formatting Help Modal */}
      {helpOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-800">WYSIWYG Editor Guidelines & Shortcuts</h3>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200 font-mono text-[11px]">
                <div><span className="font-bold text-slate-800">CTRL+B:</span> Bold</div>
                <div><span className="font-bold text-slate-800">CTRL+U:</span> Underline</div>
                <div><span className="font-bold text-slate-800">CTRL+SHIFT+S:</span> Strikethrough</div>
                <div><span className="font-bold text-slate-800">CTRL+\:</span> Clean Font Style</div>
                <div><span className="font-bold text-slate-800">CTRL+SHIFT+NUM7:</span> Unordered List</div>
                <div><span className="font-bold text-slate-800">CTRL+SHIFT+NUM8:</span> Ordered List</div>
              </div>

              <div className="space-y-1.5">
                <div className="font-bold text-slate-800">Toolbar Features:</div>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong className="text-slate-700">Magic Wand:</strong> Format paragraphs into Headings (H1 to H6), Blockquote, or Preformatted Code.</li>
                  <li><strong className="text-slate-700">Color Palette:</strong> Select Background highlight color or Text color from standard 56-color palette or custom color picker.</li>
                  <li><strong className="text-slate-700">Interactive Table:</strong> Hover over the grid to choose dimensions (e.g. 2 x 3) and click to insert formatted tables.</li>
                  <li><strong className="text-slate-700">&lt;/&gt; Code View:</strong> Inspect and edit raw HTML markup directly.</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="px-4 py-1.5 rounded text-xs font-bold text-white bg-[#007bff] hover:bg-blue-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
