import { useActionState } from "react";

function Login() {
  // React llama a esta funcion cuando envias el formulario
  function comprobarLogin(_mensajeAnterior: string, datos: FormData): string {
    const usuario = datos.get("user");
    const clave = datos.get("clave");

    if (usuario === "root" && clave === "1234") {
      return "Bienvenid@, root";
    }
    return "Usuario o contraseña incorrectos";
  }

  const [mensaje, enviar] = useActionState(comprobarLogin, "");

  // useActionState es un hook que permite obtener los elementos del formulario y guardarlos en variables
  // - mensaje --> contiene el texto que devolvio funcion_a_ejecutar
  // - enviar --> es la funcion que conectamos al formulario
  // const [mensaje, enviar ] = useActionState(funcion_a_ejecutar, valor_inicial)

  return (
    <form action={enviar}>
      <label>
        User
        <input type="text" name="user" required />
      </label>

      <label>
        Password
        <input type="password" name="clave" required />
      </label>
      <button type="submit"> Entrar </button>
      <p> {mensaje} </p>
    </form>
  );
}

export default Login;
