import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import { BOOKS_DATA } from '../../data/booksData';
import { useLibraryStore } from '../../store/useLibraryStore';

export function BookReaderOverlay() {
  const selectedBookId = useLibraryStore((s) => s.selectedBookId);
  const bookState = useLibraryStore((s) => s.bookState);
  const currentPage = useLibraryStore((s) => s.currentPage);
  const setCurrentPage = useLibraryStore((s) => s.setCurrentPage);
  const closeBook = useLibraryStore((s) => s.closeBook);

  const book = BOOKS_DATA.find((b) => b.id === selectedBookId);
  const isOpen = bookState === 'open' && Boolean(book);
  const totalPages = book?.pages.length || 0;
  const page = book?.pages[currentPage];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeBook();
      } else if (e.key === 'ArrowRight' && currentPage < totalPages - 1) {
        setCurrentPage(currentPage + 1);
      } else if (e.key === 'ArrowLeft' && currentPage > 0) {
        setCurrentPage(currentPage - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentPage, totalPages, setCurrentPage, closeBook]);

  return (
    <AnimatePresence>
      {isOpen && book && page && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#1b120e]/60 p-2 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={book.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative my-2 flex max-h-[calc(100dvh-1rem)] w-full max-w-2xl flex-col overflow-y-auto rounded-lg border border-[#38271F]/45 bg-[#F1E8D8] p-4 text-[#2A1C16] shadow-[0_24px_60px_rgba(12,8,5,0.55)] sm:my-4 sm:p-6 md:p-10"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[#38271F]/20 pb-4">
              <div>
                <p className="font-serif text-xs italic text-[#8f7242]">{book.subtitle}</p>
                <h2 className="mt-0.5 font-serif text-2xl font-medium text-[#2A1C16] md:text-3xl">
                  {book.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeBook}
                className="rounded-md border border-[#38271F]/35 px-3 py-1.5 font-sans text-[11px] font-medium tracking-[0.08em] text-[#2A1C16] transition hover:border-[#A88955] hover:bg-[#E5D7BE]"
              >
                Close Book
              </button>
            </div>

            {/* Page Spread Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.22 }}
                className="min-h-[200px] py-6"
              >
                {page.note && (
                  <p className="font-serif text-xs italic text-[#8f7242]">{page.note}</p>
                )}
                <h3 className="mt-1 font-serif text-xl font-medium text-[#2A1C16]">
                  {page.heading}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#292521]">
                  {page.body}
                </p>

                {page.tech && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {page.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-[#38271F]/25 bg-[#E5D7BE]/70 px-2.5 py-1 font-sans text-[11px] font-medium text-[#2A1C16]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                {page.links && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {Object.entries(page.links).map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-md border border-[#38271F]/40 bg-[#E5D7BE] px-3.5 py-1.5 font-sans text-xs font-medium capitalize text-[#2A1C16] transition hover:border-[#A88955] hover:bg-[#FAF6EE]"
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Footer Pagination */}
            <div className="flex items-center justify-between border-t border-[#38271F]/20 pt-4">
              <button
                type="button"
                disabled={currentPage === 0}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="rounded-md border border-[#38271F]/30 px-3.5 py-1.5 font-sans text-xs text-[#2A1C16] transition hover:bg-[#E5D7BE] disabled:opacity-35"
              >
                Previous
              </button>
              <span className="font-serif text-sm italic text-[#38271F]">
                Page {currentPage + 1} of {totalPages}
              </span>
              <button
                type="button"
                disabled={currentPage >= totalPages - 1}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="rounded-md border border-[#38271F]/30 px-3.5 py-1.5 font-sans text-xs text-[#2A1C16] transition hover:bg-[#E5D7BE] disabled:opacity-35"
              >
                Next
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
