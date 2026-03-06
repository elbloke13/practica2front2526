import { getCountry } from "@/lib/api/countries";

type CountryProps = {
  params: Promise<{
    name: string;
  }>;
};

export default async function Country({ params }: CountryProps) {

  const country = await getCountry((await params).name);

  if (!country) throw new Error("Country not found");

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "No disponible";

  const currencies = country.currencies
    ? Object.values(
        country.currencies as { [key: string]: { name: string; symbol: string } }
      )
        .map((c) => c.name + " " + c.symbol)
        .join(", ")
    : "No disponible";

  return (
    <div>
      <a href="/">Volver</a>

      <div className="countriesinfo">
        <img src={country.flags.png} />
        <p>Nombre: {country.name.official}</p>
        <p>Capital: {country.capital}</p>
        <p>Subregion: {country.subregion}</p>
        <p>Lenguajes: {languages}</p>
        <p>Currencies: {currencies}</p>
      </div>
    </div>
  );
}