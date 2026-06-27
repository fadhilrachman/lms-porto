import React from "react";

interface Props {
  title?: string;
  subTitle?: string;
  subTitle2?: string;
  className?: string;
}

const Title = ({ subTitle, title, className, subTitle2 }: Props) => {
  return (
    <div className={className}>
      <p className="text-indigo-400 font-semibold text-xs md:text-sm tracking-wide uppercase">
        {title}
      </p>
      <h3 className="text-xl md:text-3xl font-bold mt-1">{subTitle}</h3>
      {subTitle2 && (
        <p className="mt-2 text-sm md:text-base text-slate-400 max-w-lg">
          {subTitle2}
        </p>
      )}
    </div>
  );
};

export default Title;
