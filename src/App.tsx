import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { ScrollToTop } from "./components/layout/ScrollToTop";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import WorkerProfile from "./pages/WorkerProfile";
import BecomeVerified from "./pages/BecomeVerified";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/professional/:id" element={<WorkerProfile />} />
          <Route path="/become-verified" element={<BecomeVerified />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
