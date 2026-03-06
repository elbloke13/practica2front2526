'use client';


import Image from "next/image";
import styles from "./page.module.css";
import { getCountries, getCountry } from "@/lib/api/countries";
import { Country } from "@/types/country";
import { useEffect, useState } from "react";

export default function Home() {

  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    buscar();
  }, []);

  const buscar = async() => {

    try {
      const countries = await getCountries();
      setCountries(countries);
    } catch (error) {
      console.log("No hay paises:", error);
    }finally{
      setLoading(false);
    }
  }

  const buscador = countries.filter((c) => c.name.common.toLowerCase().includes(search.toLowerCase()));


  return (

    <div>
      <input type="text" placeholder="Escribe un pais" value={search} onChange={(e) => setSearch(e.target.value)}></input>
      {loading ? (<p> Cargando paises..</p>)
      : buscador.length === 0 ? (<p>No se encontraron paises</p>): (
      <div className="cardcountries">
      {buscador.map((c) =>(
        <div className="countriesinfo" key={c.name.common}>
        <img src={c.flags.png}></img>
        <div>
        <a href={`/country/${c.name.common}`}>Name: {c.name.common}</a>
        </div>
        <p>Population: {c.population}</p>
        </div>
      ))}
    </div>
      )
    }
    </div>

  );
}
