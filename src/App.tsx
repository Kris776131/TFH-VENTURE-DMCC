/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import EarnBorrow from "./pages/EarnBorrow";
import Borrow from "./pages/Borrow";
import EarnStart from "./pages/EarnStart";
import EarnRates from "./pages/EarnRates";
import Nexo from "./pages/Nexo";
import AIQuant from "./pages/AIQuant";
import AIQuantStrategy from "./pages/AIQuantStrategy";
import AIQuantSignals from "./pages/AIQuantSignals";
import AIQuantReport from "./pages/AIQuantReport";
import AIQuantModels from "./pages/AIQuantModels";
import AIQuantLogin from "./pages/AIQuantLogin";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Advisory from "./pages/Advisory";
import Company from "./pages/Company";
import Careers from "./pages/Careers";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="earn-borrow" element={<EarnBorrow />} />
            <Route path="borrow" element={<Borrow />} />
            <Route path="earn-borrow/start" element={<EarnStart />} />
            <Route path="earn-borrow/rates" element={<EarnRates />} />
            <Route path="nexo" element={<Nexo />} />
            <Route path="ai-quant" element={<AIQuant />} />
            <Route path="ai-quant/strategy" element={<AIQuantStrategy />} />
            <Route path="ai-quant/signals" element={<AIQuantSignals />} />
            <Route path="ai-quant/report" element={<AIQuantReport />} />
            <Route path="ai-quant/:tabId" element={<AIQuant />} />
            <Route path="ai-quant/models" element={<AIQuantModels />} />
            <Route path="ai-quant/login" element={<AIQuantLogin />} />
            <Route path="auth" element={<Auth />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="advisory" element={<Advisory />} />
            <Route path="advisory/:tabId" element={<Advisory />} />
            <Route path="company" element={<Company />} />
            <Route path="company/careers" element={<Careers />} />
            <Route path="company/:tabId" element={<Company />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
