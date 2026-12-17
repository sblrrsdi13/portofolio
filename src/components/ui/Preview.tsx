'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { ZoomIn, X } from 'lucide-react';
export function Preview({
  src,
  title,
  id,
}: {
  src: string;
  title: string;
  id: boolean;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="preview"
        aria-label={(id ? 'Perbesar ' : 'Enlarge ') + title}
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          modal.current?.showModal();
        }}
      >
        <Image
          src={src}
          alt={title}
          width={960}
          height={540}
          sizes="(max-width:760px) 88vw,510px"
        />
        <ZoomIn size={36} />
      </button>
      <dialog
        ref={modal}
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <button
          aria-label={id ? 'Tutup' : 'Close'}
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        {open && (
          <Image
            src={src}
            alt={title}
            width={1600}
            height={900}
            sizes="94vw"
            loading="eager"
          />
        )}
      </dialog>
    </>
  );
}
