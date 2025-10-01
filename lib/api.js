export async function getCountries() {
  const res = await fetch("https://restcountries.com/v3.1/all?fields=name,cca3,flags,region,population,capital");
  return res.json();
}
