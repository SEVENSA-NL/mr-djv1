import Image from 'next/image';
import Link from 'next/link';

export type PortfolioCaseCardProps = {
  title: string;
  summary: string;
  href: string;
  category: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

/** Local, public-safe projection of the shared CaseCard HTML contract. */
export function PortfolioCaseCard({ title, summary, href, category, image }: PortfolioCaseCardProps) {
  return (
    <article className="sv-case-card">
      <div className="sv-case-card__media">
        <Image
          className="sv-case-card__image"
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
        />
      </div>
      <div className="sv-case-card__body">
        <p className="sv-case-card__category">{category}</p>
        <h3 className="sv-case-card__title">
          <Link className="sv-case-card__link" href={href}>
            {title}
          </Link>
        </h3>
        <p className="sv-case-card__summary">{summary}</p>
      </div>
    </article>
  );
}
