export default function CvLink({ className }) {
  return (
    <a href="/Zeeshan_CV.pdf" download="Muhammad_Zeeshan_Abid_CV.pdf" className={`action ${className}`}>
      Download CV
      <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
        <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
      </svg>
    </a>
  );
}
