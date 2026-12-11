type HeaderProps = {

  title: string;
  subtitle: string;
  bgClass?: string;   // p. ej. "bg-emerald-700"
  textClass?: string; // p. ej. "text-emerald-100"

};

function Header({ title, subtitle, bgClass = "bg-indigo-700", textClass = "text-indigo-100" }: HeaderProps) {

  return (

    <header className={`${bgClass} px-6 py-8 text-white`}>
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className={`mt-1 ${textClass}`}>{subtitle}</p>
    </header>

  );

}

export default Header;
