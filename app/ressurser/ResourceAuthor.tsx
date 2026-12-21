import Image from "next/image";
import { getPerson } from "@/lib/people";
import styles from "./author.module.css";

export default function ResourceAuthor({ slug, experience }: { slug: string; experience?: string }) {
  const author = getPerson(slug);
  if (!author) return null;

  const size = experience ? 64 : 44;
  return (
    <div className={styles.byline}>
      {author.photo && <Image src={author.photo} alt="" width={size} height={size} />}
      <div>
        Av <strong>{author.name}</strong>
        <span>{author.role.no} i Incrementi{experience && `. ${experience}`}</span>
      </div>
    </div>
  );
}
