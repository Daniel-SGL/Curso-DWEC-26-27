function FormBasic() {
  function formData(datos: FormData): void {
    //1.- Declaro una variable por cada elemento que quiero extraer del formulario
    const texto = datos.get("texto");
    //2.- Validamos los datos porque todo lo que pongamos en un input es texto...
    if (typeof texto === "string") {
      if (texto.trim().length === 0) {
        console.log("Hola Mundo");
      } else {
        console.log(texto);
      }
    }
  }

  return (
    <form action={formData}>
      <input type="text" name="texto" aria-label="texto" />
      <button type="submit">Enviar</button>
      <p></p>
    </form>
  );
}

export default FormBasic;
