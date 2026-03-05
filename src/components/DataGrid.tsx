/* eslint-disable prettier/prettier */
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { Button } from "@heroui/react"

import { Art, ArtResponse } from "@/interfaces/art";
import { useStore } from "@/store/store";

interface DataGridProps {
  data: ArtResponse;
  colDef: ColDef[];
  defColDef?: any;
}
export default function DataGrid({ data, colDef, defColDef }: DataGridProps) {
    const qc = useQueryClient();
    const gridRef = useRef<any>(null);
    const  {art, setArt}  = useStore()
    const columns = art.data.length > 0
      ? Object.keys(art.data[0]).map((key) => ({ key, label: key.toUpperCase() }))
      : [];
    //const rowData = data.data;

    const changeData = (changed: Art) => {
        qc.setQueryData<ArtResponse>(['getAll'], (oldData) => {
            if (!oldData) return oldData;

            return {
                ...oldData,
                data: oldData.data.map(d => d.id === changed.id ? changed : d)
            };
        });

        setArt(qc.getQueryData(['getAll'])!)
    }

    useEffect(() => {
      if (data && art.data.length === 0) {
        setArt(data);
      }
    }, [data]);

    const handleEdit = (id: number, key: keyof Art, value: any) => {
        const updated = art.data.map(item => item.id === id ? { ...item, [key]: value } : item);

        setArt({ ...art, data: updated });
        qc.setQueryData<ArtResponse>(['getAll'], { ...art, data: updated });
    }


  return (

    <div className="w-full flex flex-col">

        <div className="w-full flex-1 shadow-xl">
            <AgGridReact
            ref={gridRef}
            columnDefs={colDef}
            defaultColDef={defColDef ?? { sortable: true, filter: true }}
            domLayout="autoHeight"
            pagination={true}
            paginationPageSize={20}
            rowData={art?.data}
            rowSelection={"multiple"} 
            onCellValueChanged={(e) => {changeData(e.data)}}
            
            />
        </div>


        <Button color="primary" onClick={() => {gridRef.current.api.exportDataAsCsv()}}> Exportar a CSV </Button>
    </div>
  );
}
