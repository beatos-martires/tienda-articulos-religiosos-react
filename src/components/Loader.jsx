const Loader = ({ text = "Cargando..." }) => {
  return (
    <main className="page-container loader">
      <p>{text}</p>
    </main>
  );
};

export default Loader;
