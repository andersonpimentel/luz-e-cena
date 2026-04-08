import styles from './CardMovie.module.css'
import Tag from "../Tag";
import type { Movie } from '../../types';

const CardMovie = (movie: Movie) => {
    return (
        <li className={styles.card}>
            <img src={movie.src} alt={movie.alt} className={styles.poster} />
            <div className={styles.container}>
                <h3>{movie.titulo}</h3>
                <div className={styles.linha1}>
                    <p>{movie.genero}</p>
                    <Tag value={movie.categoria} />
                </div>
                <div className={styles.linha2}>
                    <p>{movie.duracao}</p>
                    <Tag value={movie.classificacao} />
                </div>
            </div>
        </li>
    )
}

export default CardMovie
