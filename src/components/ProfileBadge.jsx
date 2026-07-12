import { useState } from "react";
import { UserRound } from "lucide-react";
import { profile } from "../data";

export default function ProfileBadge({ className = "" }) {
  const [errored, setErrored] = useState(false);
  const hasPhoto = profile.photoFile && !errored;

  return (
    <div className={`tag-card relative border border-line bg-panel/80 p-3 ${className}`}>
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-deep">
        {hasPhoto ? (
          <img
            src={profile.photoFile}
            alt={profile.name}
            onError={() => setErrored(true)}
            className="h-full w-full object-cover grayscale-[15%] contrast-[1.05]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-panel2 to-deep text-steel">
            <UserRound className="h-14 w-14" strokeWidth={1.2} />
            <span className="tag-label text-[10px] uppercase text-steel/70">Photo Pending</span>
          </div>
        )}
        {/* scan-line overlay for the instrument-badge feel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-transparent"
        />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="tag-label text-[10px] uppercase text-teal">ID · CHE-2027</span>
        <span className="h-1.5 w-1.5 rounded-full bg-teal" />
      </div>
    </div>
  );
}
