import Brand from "./navbar/Brand";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 py-8">
          <div className="invert"><Brand /></div>
          <div className="flex items-center gap-5 sm:gap-8 text-sm font-medium">
            <a className="hover:underline" href="https://github.com/muhmmadzeeshanabid-gif" target="_blank" rel="noreferrer">GitHub <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" className="inline-block" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 19L19 5M6 5h13v13"/></svg></a>
            <a className="hover:underline" href="https://www.linkedin.com/in/muhammad-zeeshan-abid-205185385/" target="_blank" rel="noreferrer">LinkedIn <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" className="inline-block" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 19L19 5M6 5h13v13"/></svg></a>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-zinc-800 py-5 text-xs sm:text-sm text-zinc-400">
          <span>© {new Date().getFullYear()} Zeeshan Abid</span>
          <a className="text-white py-2" href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
