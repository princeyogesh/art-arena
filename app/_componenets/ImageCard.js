import Image from "next/image";
import styles from "./ImageCard.module.css";

export default function ImageCard({ src, alt, title }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={src}
          alt={alt || title || "image"}
          width={300}
          height={300}
          className={styles.image}
          loading="eager"
        />
      </div>

      {title && <div className={styles.title}>{title}</div>}
    </div>
  );
}