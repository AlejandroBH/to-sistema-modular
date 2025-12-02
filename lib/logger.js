class Logger {
  constructor(nivel = "info") {
    if (Logger.instancia) {
      console.log("ola");

      return Logger.instancia;
    }

    this.nivel = nivel;
    this.mensajes = [];
    this.instancia = this;
  }

  log(mensaje, nivel = "info") {
    const entrada = {
      mensaje,
      nivel,
      timestamp: new Date(),
      pid: process.pid,
    };

    this.mensajes.push(entrada);

    // Solo mostrar si el nivel es apropiado
    if (this.nivelPrioridad(nivel) >= this.nivelPrioridad(this.nivel)) {
      console.log(`[${nivel.toUpperCase()}] ${mensaje}`);
    }
  }

  nivelPrioridad(nivel) {
    const prioridades = { error: 0, warn: 1, info: 2, debug: 3 };
    return prioridades[nivel] || 2;
  }

  obtenerHistorial() {
    return [...this.mensajes];
  }
}

// Factory function para crear loggers con configuración
function crearLogger(config = {}) {
  const logger = new Logger(config.nivel);

  // Métodos adicionales basados en configuración
  if (config.persistir) {
    logger.persistir = function () {
      // Lógica para guardar en archivo
      console.log("Guardando logs en archivo...");
    };
  }

  return logger;
}

// Exportar la factory
module.exports = crearLogger;

// Uso:
// const crearLogger = require('./logger');
// const logger = crearLogger({ nivel: 'debug', persistir: true });
