export default function Button({text,icon,className="",...props}) {
  return (
    <button type="button" className={`action ${className}`} {...props}>
      {text}
      {icon && <img src={icon} alt="" className="size-5 invert" />}
    </button>
  );
}
