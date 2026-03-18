import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import UploadPage from "../pages/UploadPage";
import UploadJobsPage from "../pages/UploadJobsPage";
import Layout from "../components/layout/Layout";

export default function AppRouter() {
    return (
        <BrowserRouter> 
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="upload" element={<UploadPage />} />
                <Route path="upload-jobs" element={<UploadJobsPage />} />
            </Route>
        </Routes>
        </BrowserRouter>
    );
}
