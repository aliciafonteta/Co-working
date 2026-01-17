import { useState } from "react";
import styles from "./CardActions.module.css";

function CardActions({ name }) {   {/* el name aun no se usa pero después será para que al reservar guarde la interaccion y nos devuelva un mensage con un return por ejemplo */}
  const [isFav, setIsFav] = useState(false); {/* booleano */}
  const [people, setPeople] = useState(1);

  return (
    <div className={styles['card-actions-container']}>
      <button
        className={`${styles['btn-fav']} ${isFav ? styles.active : ""}`}
        onClick={() => setIsFav(!isFav)}
        aria-label="Añadir a favoritos"
      >
        {isFav ? "❤️" : "🤍"}
      </button>

      <div className={styles.counter}>
        <button
          onClick={() => setPeople((p) => Math.max(1, p - 1))}
          aria-label="Disminuir número de personas"
        >
          −
        </button>
        <span>{people} personas</span>
        <button
          onClick={() => setPeople((p) => p + 1)}
          aria-label="Aumentar número de personas"
        >
          +
        </button>
      </div>

      <button className={`${styles.btn} ${styles['btn-primary'] || ""}`}>Reservar</button>
    </div>
  );
}

export default CardActions;
