import { Routes, Route } from "react-router";

import Page from "./components/Page";
import Home from "./pages/Home";
import NewPrompt from "./pages/NewPrompt";
import ManagePrompts from "./pages/ManagePrompts";

const Router = () => (
    <Routes>
        <Route element={<Page />}>
            <Route path="/" element={<Home />} />
            <Route path="/new" element={<NewPrompt />} />
            <Route path="/manage" element={<ManagePrompts />} />
        </Route>
    </Routes>
);

export default Router;
