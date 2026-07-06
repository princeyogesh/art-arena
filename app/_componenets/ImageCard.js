import Image from "next/image";
import styles from "./ImageCard.module.css";

export default function ImageCard({ src, alt, title, loading = "eager" }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={src}
          alt={alt || title || "image"}
          width={300}
          height={300}
          className={styles.image}
          loading={loading}
        />
      </div>

      {title && <div className={styles.title}>{title}</div>}
    </div>
  );
}