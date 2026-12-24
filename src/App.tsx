import { Toaster } from "@/components/ui/sonner";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Daily from "./pages/Daily";
import HallOfFamePage from "./pages/HallOfFamePage";
import Teams from "./pages/Teams";
import PublicPage from "./pages/PublicPage";
import NotFound from "./pages/NotFound";

const App = () => (
  <>
    <Toaster />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/daily" element={<Daily />} />
        <Route path="/hall-of-fame" element={<HallOfFamePage />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/public" element={<PublicPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </>
);

export default App;
