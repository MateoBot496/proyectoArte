import { Route, Routes } from "react-router-dom";
import { AllCommunityModule } from "ag-grid-community";
import { AgGridProvider } from "ag-grid-react";

import DefaultLayout from "./layouts/default";

import IndexPage from "@/pages/index";
const modules = [AllCommunityModule];

function App() {
  return (
    <DefaultLayout>
      <AgGridProvider modules={modules}>
        <Routes>
          <Route element={<IndexPage />} path="/" />
        </Routes>
      </AgGridProvider>
    </DefaultLayout>
  );
}

export default App;
