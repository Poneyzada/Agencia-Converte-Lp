import React from 'react';
import { siteConfig } from '../config/siteConfig';

export default function TopNoticeBar() {
  const { text, cta, href } = siteConfig.topNotice;

  return (
    <div className="relative z-50 bg-[#03070F] border-b border-[#141E33] text-[#A3ABBD] py-2 px-4 flex flex-wrap justify-center items-center gap-2 sm:gap-3 text-xs sm:text-sm tracking-wide text-center">
      <span>{text}</span>
      <a 
        href={href} 
        className="text-white font-semibold underline underline-offset-4 hover:text-[#FF5823] transition-colors"
      >
        {cta}
      </a>
    </div>
  );
}
