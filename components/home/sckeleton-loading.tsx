import React from "react";

const SckeletonLoading = () => {
  return (
    <div className="bg-surface rounded-xl overflow-hidden border border-white/5 animate-pulse">
      <div className="aspect-[16/10] w-full bg-white/5" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-start gap-2">
          <div className="h-4 bg-white/10 rounded w-2/3" />
          <div className="h-5 bg-white/10 rounded w-16 shrink-0" />
        </div>
        <div className="h-4 bg-white/10 rounded w-20" />
        <div className="flex justify-between">
          <div className="h-3 bg-white/10 rounded w-24" />
          <div className="h-3 bg-white/10 rounded w-12" />
        </div>
      </div>
    </div>
  );
};

export default SckeletonLoading;
