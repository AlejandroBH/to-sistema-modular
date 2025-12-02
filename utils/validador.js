class Validador {
  static esString(valor) {
    if (typeof valor !== "string") {
      throw new TypeError("El valor ingresado debe ser un string");
    }

    return valor;
  }

  static esValidaPrioridad(valor) {
    const prioridades = ["baja", "media", "alta"];

    if (!prioridades.includes(valor)) {
      throw new Error("La prioridad ingresada no es valida");
    }

    return valor;
  }
}

module.exports = Validador;
