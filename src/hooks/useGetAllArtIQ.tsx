/* eslint-disable prettier/prettier */
import { useInfiniteQuery } from "@tanstack/react-query";

import { ArtResponse } from "@/interfaces/art";




async function fetchArt({pageParam = 1}): Promise<ArtResponse> {
    const url =
        `https://api.artic.edu/api/v1/artworks?page=${pageParam}&limit=20&fields=id,title,artist_title,date_display,department_title,artwork_type_title,is_on_view`;
    const res = await fetch(url);

    if (!res.ok) throw new Error("Error al fetch");

    return res.json();
}

export default function useGetAllArtIQ() {
  return useInfiniteQuery ({
    queryKey: ["getAll"],
    queryFn: fetchArt,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
        if (lastPage.pagination.current_page < lastPage.pagination.total_pages) return lastPage.pagination.current_page + 1

        return undefined
    }

  });
}
