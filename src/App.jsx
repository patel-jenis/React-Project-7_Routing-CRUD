import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import View from "./pages/View"
import Edit from "./pages/Edit"
import Header from "./components/Header"
import NotFound from "./pages/NotFound"
import { Toaster } from "react-hot-toast"

const App = () => {
    return (
        <>
            <Toaster />
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/view" element={<View />} />
                    <Route path="/edit/:id" element={<Edit />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default App