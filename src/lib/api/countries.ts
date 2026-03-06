import { Country } from "@/types/country";
import { api } from "./axios"




export const getCountries = async () => {
    const response = await api.get<Country[]>("/all?fields=name,flags,population");
    return response.data;
};


export const getCountry = async (name: string): Promise<Country | null> => {
    const response = await api.get<Country[]>(`/name/${name}`)
    return response.data[0];
}