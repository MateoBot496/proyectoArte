import { ColDef } from "ag-grid-community";

import useGetAllArt from "@/hooks/useGetAllArt";
import DataGrid from "@/components/DataGrid";

export default function IndexPage() {
  const { data, isFetching, isError } = useGetAllArt();

  if (isFetching) return "Cargando...";
  if (isError) return "ERROR";

  const defColDef = {
    sortable: true,
    resizable: true,
    filter: "agTextColumnFilter",
    floatingFilter: true,
    editable: true,
  };

  const colDef: ColDef[] = [
    { field: "id", headerName: "ID", sortable: true, filter: true, width: 80 },
    { field: "title", headerName: "Title", flex: 1 },
    { field: "artist_title", headerName: "Artist", flex: 1 },
    { field: "date_display", headerName: "Date", width: 120 },
    { field: "department_title", headerName: "Department", flex: 1 },
    { field: "artwork_type_title", headerName: "Type", flex: 1 },
    {
      field: "is_on_view",
      headerName: "On View",
      filter: true,
      floatingFilter: false,
      width: 100,
    },
  ];

  return (
    <div className="w-full h-screen">
      <DataGrid colDef={colDef} data={data!} defColDef={defColDef} />
    </div>
  );
}
