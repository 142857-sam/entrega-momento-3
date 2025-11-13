document.getElementById('searchBtn').addEventListener('click', async () => {
  const input = document.getElementById('countryInput').value.trim();
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = 'Buscando...';

  try {
    const res = await fetch(`https://restcountries.com/v3.1/name/${input}`);
    if (!res.ok) throw new Error('País no encontrado');
    const data = await res.json();
    const country = data[0];

    resultDiv.innerHTML = `
      <h2>${country.name.common}</h2>
      <img src="${country.flags.svg}" alt="Bandera de ${country.name.common}" width="150">
      <p><strong>Capital:</strong> ${country.capital}</p>
      <p><strong>Región:</strong> ${country.region}</p>
      <p><strong>Población:</strong> ${country.population.toLocaleString()}</p>
      <p><strong>Moneda:</strong> ${Object.values(country.currencies)[0].name}</p>
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
});