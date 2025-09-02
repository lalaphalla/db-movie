import "./App.css";
import { Outlet, Route, Routes } from "react-router-dom";
import MyNav from "./components/MyNav";
import MyFooter from "./components/MyFooter";
import Home from "./home";
import Movies from "./pages/Movies";
import TvShows from "./pages/TvShows";
import People from "./pages/Peoples";
import Search from "./pages/Search";
import Loading from "./components/Loading";
import MovieDetail from "./components/MovieDetail";
import TvDetail from "./components/TvDetail";
import Person from "./pages/Person";
import Login from "./pages/Login";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/tv" element={<TvShows />} />
        <Route path="/people" element={<People />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/login" element={<Login />} />
        <Route path="/tv/:id" element={<TvDetail />} />
        <Route path="/person/:id" element={<Person />} />
        <Route path="/search/movie" element={<Search />} />
        <Route path="/loading" element={<Loading />} />

      </Route>
    </Routes>
  );
}
function MainLayout() {
  return (
    <>
      <MyNav />
      <Outlet />
      <MyFooter />
    </>
  );
}
export default App;
