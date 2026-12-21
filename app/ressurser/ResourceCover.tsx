import Image from "next/image";
import styles from "./cover.module.css";

type CoverProps = {
  src: string;
  alt: string;
  priority?: boolean;
};

export default function ResourceCover({ src, alt, priority }: CoverProps) {
  return (
    <div className={styles.stage}>
      <svg
        className={styles.layers}
        viewBox="0 0 600 500"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M300 ${8 + 37 * i} l384 174 -384 174 -384 -174 Z`} />
        ))}
      </svg>
      <div className={styles.book}>
        <Image
          src={src}
          alt={alt}
          width={1080}
          height={1350}
          sizes="(max-width: 800px) 55vw, (max-width: 1200px) 30vw, 380px"
          priority={priority}
        />
      </div>
    </div>
  );
}
