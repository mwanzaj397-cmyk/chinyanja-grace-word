import React, { useState, useMemo } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { BIBLE_DATA, BibleBook, BibleChapter } from '../data/bible';
import { Search, Bookmark, Heart, ChevronLeft, ChevronRight, List } from 'lucide-react';

export const BiblePage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedBook, setSelectedBook] = useState<BibleBook | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<BibleChapter | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [view, setView] = useState<'books' | 'reader' | 'search'>('books');

  const filteredBooks = useMemo(() => {
    return BIBLE_DATA.filter(book => 
      book.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const searchResults = useMemo(() => {
    if (searchQuery.length < 3) return [];
    const results: any[] = [];
    BIBLE_DATA.forEach(book => {
      book.chapters.forEach(chapter => {
        chapter.verses.forEach(verse => {
          if (verse.text.toLowerCase().includes(searchQuery.toLowerCase())) {
            results.push({ book, chapter, verse });
          }
        });
      });
    });
    return results;
  }, [searchQuery]);

  const handleSelectBook = (book: BibleBook) => {
    setSelectedBook(book);
    setSelectedChapter(book.chapters[0]);
    setView('reader');
  };

  const handleBack = () => {
    if (view === 'reader') setView('books');
    else if (view === 'search') setView('books');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between sticky top-0 bg-zinc-50/80 dark:bg-black/80 backdrop-blur-md z-10 py-2">
        <div className="flex items-center gap-3">
          {view !== 'books' && (
            <button onClick={handleBack} className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full">
              <ChevronLeft size={20} />
            </button>
          )}
          <h1 className="text-xl font-bold">
            {view === 'reader' && selectedBook ? `${selectedBook.name} ${selectedChapter?.number}` : t('bible.title')}
          </h1>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setView(view === 'search' ? 'books' : 'search')}
            className={`p-2 rounded-full ${view === 'search' ? 'bg-amber-100 text-amber-600' : 'hover:bg-zinc-200 dark:hover:bg-zinc-800'}`}
          >
            <Search size={20} />
          </button>
          <button className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full">
            <Bookmark size={20} />
          </button>
        </div>
      </div>

      {view === 'search' && (
        <div className="space-y-4">
          <input
            type="text"
            placeholder={t('bible.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 outline-none focus:border-amber-500"
            autoFocus
          />
          <div className="space-y-4">
            {searchResults.map((res, i) => (
              <button 
                key={i}
                onClick={() => {
                  setSelectedBook(res.book);
                  setSelectedChapter(res.chapter);
                  setView('reader');
                }}
                className="w-full text-left p-4 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-colors"
              >
                <div className="text-amber-600 dark:text-amber-500 font-bold text-sm mb-1">
                  {res.book.name} {res.chapter.number}:{res.verse.number}
                </div>
                <p className="text-sm line-clamp-2">{res.verse.text}</p>
              </button>
            ))}
            {searchQuery.length >= 3 && searchResults.length === 0 && (
              <div className="text-center py-8 text-zinc-500">Palibe zotsatira zomwe zapezeka.</div>
            )}
          </div>
        </div>
      )}

      {view === 'books' && (
        <div className="space-y-8">
          {/* Old Testament */}
          <section>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-amber-600 rounded-full"></span>
              {t('bible.old_testament')}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {BIBLE_DATA.filter(b => b.testament === 'old').map(book => (
                <button
                  key={book.id}
                  onClick={() => handleSelectBook(book)}
                  className="p-4 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 text-left hover:border-amber-500 transition-all hover:shadow-md"
                >
                  <span className="font-bold">{book.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* New Testament */}
          <section>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-amber-600 rounded-full"></span>
              {t('bible.new_testament')}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {BIBLE_DATA.filter(b => b.testament === 'new').map(book => (
                <button
                  key={book.id}
                  onClick={() => handleSelectBook(book)}
                  className="p-4 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 text-left hover:border-amber-500 transition-all hover:shadow-md"
                >
                  <span className="font-bold">{book.name}</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {view === 'reader' && selectedChapter && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between mb-8">
            <button className="flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-amber-600">
              <ChevronLeft size={16} /> Previous
            </button>
            <div className="px-4 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-500 rounded-full text-xs font-bold uppercase">
              Chapter {selectedChapter.number}
            </div>
            <button className="flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-amber-600">
              Next <ChevronRight size={16} />
            </button>
          </div>

          <div className="space-y-6 font-serif leading-relaxed text-lg md:text-xl">
            {selectedChapter.verses.map(verse => (
              <p key={verse.number} className="group relative">
                <span className="text-amber-600 dark:text-amber-500 font-bold text-sm align-top mr-2">
                  {verse.number}
                </span>
                <span className="text-zinc-800 dark:text-zinc-200">{verse.text}</span>
                <button className="absolute -left-10 opacity-0 group-hover:opacity-100 p-2 text-zinc-400 hover:text-amber-600 transition-opacity">
                  <Heart size={16} />
                </button>
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
