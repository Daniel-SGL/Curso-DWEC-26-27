type HeaderPageProps = {
  title: string;
};

const HeaderPage = ({ title }: HeaderPageProps) => {
  return (
    <h1 className="text-3xl p-2 py-2 text-amber-500 font-bold text-center">
      {title}
    </h1>
  );
};

export default HeaderPage;
