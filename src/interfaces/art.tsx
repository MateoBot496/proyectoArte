/* eslint-disable prettier/prettier */
export type Art = {
  id: number;
  title: string;
  date_display: string;
  is_on_view: boolean;
  artwork_type_title: string;
  department_title: string;
  artist_title: string;
};

export interface ArtResponse {
  pagination: {
    total: number;
    limit: number;
    offset: number;
    total_pages: number;
    current_page: number;
  };
  data: Art[];
}
