import { useState } from 'react';
import { FileText } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = 'h-full w-full object-cover',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F7F9FC] via-[#EEF3F9] to-[#E6F4F1] p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0F766E]">
          <FileText className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="max-w-xs text-xs font-medium text-slate-600">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F7F9FC] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
