'use client';

import { useId, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export type PortfolioCaseCardProps = {
  title: string;
  summary: string;
  href: string;
  category: string;
  previewLabel: string;
  closeLabel: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

/** Local, public-safe projection of the shared CaseCard HTML contract. */
export function PortfolioCaseCard({
  title, summary, href, category, image, previewLabel, closeLabel,
}: PortfolioCaseCardProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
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
        <button
          type="button"
          className="mr-dj-portfolio__preview"
          aria-haspopup="dialog"
          ref={trigger}
          onClick={() => dialog.current?.showModal()}
        >
          {previewLabel}<span className="sr-only">: {title}</span>
        </button>
        <dialog
          className="mr-dj-portfolio__dialog"
          aria-labelledby={titleId}
          ref={dialog}
          onClose={() => trigger.current?.focus()}
        >
          <div className="mr-dj-portfolio__dialog-header">
            <h3 id={titleId}>{title}</h3>
            <form method="dialog">
              <button type="submit" className="mr-dj-portfolio__preview" autoFocus>{closeLabel}</button>
            </form>
          </div>
          <figure>
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
              sizes="(max-width: 720px) 90vw, 680px" />
            <figcaption>{image.alt}</figcaption>
          </figure>
        </dialog>
      </div>
    </article>
  );
}
