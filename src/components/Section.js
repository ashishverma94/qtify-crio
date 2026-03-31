import { useState } from "react";
import { Tabs, Tab } from "@mui/material";
import "./Section.css";
import Card from "./Card";
import Carousel from "./Carousel";

function Section({ title, data, genres = [], isSongs = false }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeGenre, setActiveGenre] = useState("all");

  const filteredSongs =
    activeGenre === "all"
      ? data
      : data.filter((item) => item.genre.key === activeGenre);

  const orderedGenres = ["rock", "pop", "jazz", "blues"]
    .map((key) => genres.find((g) => g.key === key))
    .filter(Boolean);

  return (
    <div className="section">
      <div className="sectionHeader">
        <h2>{title}</h2>

        {!isSongs && (
          <p onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? "Collapse" : "Show All"}
          </p>
        )}
      </div>

      {isSongs && (
        <Tabs
          value={activeGenre}
          onChange={(event, newValue) => setActiveGenre(newValue)}
          textColor="inherit"
          TabIndicatorProps={{ style: { backgroundColor: "#34c94b" } }}
          sx={{
            marginBottom: "20px",
            "& .MuiTab-root": {
              color: "white",
              textTransform: "none",
            },
            "& .Mui-selected": {
              color: "white !important",
            },
          }}
        >
          <Tab label="All" value="all" />
          {orderedGenres.map((genre) => (
            <Tab key={genre.key} label={genre.label} value={genre.key} />
          ))}
        </Tabs>
      )}

      {isSongs ? (
        <Carousel data={filteredSongs} isSongs={true} />
      ) : isExpanded ? (
        <div className="cardsContainer">
          {data.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <Carousel data={data} />
      )}
    </div>
  );
}

export default Section;
