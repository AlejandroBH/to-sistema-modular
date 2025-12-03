const { stringify } = require("csv-stringify");
const fs = require("fs").promises;

function exportarCSV(datos) {
  stringify(datos, { header: true }, (err, output) => {
    if (err) throw err;
    // Escribir los datos en un archivo
    fs.writeFile("data/tareas.csv", output, (err) => {
      if (err) throw err;
      console.log("Archivo CSV creado exitosamente.");
    });
  });
}

module.exports = exportarCSV;
