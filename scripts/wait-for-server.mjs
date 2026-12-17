const url = 'http://127.0.0.1:4321/ia-en-un-minuto/';
const deadline = Date.now() + 30_000;

while (Date.now() < deadline) {
  try {
    const response = await fetch(url);
    if (response.ok) {
      console.log('Servidor de desarrollo listo.');
      process.exit(0);
    }
  } catch {
    // El servidor aún no está disponible.
  }

  await new Promise((resolve) => setTimeout(resolve, 500));
}

console.error('El servidor de desarrollo no respondió en 30 segundos.');
process.exit(1);
