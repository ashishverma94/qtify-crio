import "./Card.css";
import Chip from "@mui/material/Chip";

function Card({ item, isSongs = false }) {
  return (
    <div className="cardWrapper">
      <div className="card">
        <img src={item.image} alt={item.title} className="cardImage" />
        <div className="cardChip">
          <Chip
            label={isSongs ? `${item.likes} Likes` : `${item.follows} Follows`}
            size="small"
          />
        </div>
      </div>
      <p className="cardTitle">{item.title}</p>
    </div>
  );
}

export default Card;
