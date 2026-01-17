import CardGallery from "./CardGallery";
import CardInfo from "./CardInfo";
import CardActions from "./CardActions";
import styles from "./Card.module.css";

function Card({ space, viewMode = "grid" }) {  {/* viewMode para darle estilos de visualización , por defecto en grid */}
  return (
    <article className={`${styles.card} ${styles[viewMode] || ""}`}>  {/* Aplica dos estilos,el básico y el del modo */}
      {/* Galería */}
      <CardGallery
        images={space.images}
        name={space.nombre}
        viewMode={viewMode}
      />

      {/* Contenido */}
      <div className={styles['card-content']}>
        <CardInfo
          nombre={space.nombre}
          descripcion={space.descripcion}
          precio={space.precio}
        />

        {/* Acciones */}
        <CardActions name={space.nombre} />
      </div>
    </article>
  );
}

export default Card;
