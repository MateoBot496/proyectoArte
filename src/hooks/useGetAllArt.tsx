/* eslint-disable prettier/prettier */
import { useQuery } from "@tanstack/react-query";

async function fetchAll() {
  const url = "https://api.artic.edu/api/v1/artworks?limit=100";
  const res = await fetch(url);

  if (!res.ok) throw new Error("Error al fetch");

  return res.json();
}

export default function useGetAllArt() {
  return useQuery({
    queryKey: ["getAll"],
    queryFn: fetchAll,
    staleTime: 1000*60*5
  });
}
