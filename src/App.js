import { useEffect, useState } from "react";
import axios from "axios";
import Section from "./components/Section";
import Header from "./components/Header";
import Hero from "./components/Hero";

function App() {
  const [topAlbumsList, setTopAlbumsList] = useState([]);
  const [newAlbumsList, setNewAlbumsList] = useState([]);
  const [songsList, setSongsList] = useState([]);
  const [genresList, setGenresList] = useState([]);

  async function fetchData() {
    const topRes = await axios.get(
      "https://qtify-backend.labs.crio.do/albums/top"
    );
    const newRes = await axios.get(
      "https://qtify-backend.labs.crio.do/albums/new"
    );
    const songsRes = await axios.get(
      "https://qtify-backend.labs.crio.do/songs"
    );
    const genresRes = await axios.get(
      "https://qtify-backend.labs.crio.do/genres"
    );

    setTopAlbumsList(topRes.data);
    setNewAlbumsList(newRes.data);
    setSongsList(songsRes.data);
    setGenresList(genresRes.data.data);
  }
  
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <Section title="Top Albums" data={topAlbumsList} />
      <Section title="New Albums" data={newAlbumsList} />
      <Section title="Songs" data={songsList} genres={genresList} isSongs={true} />
    </>
  );
}

export default App;