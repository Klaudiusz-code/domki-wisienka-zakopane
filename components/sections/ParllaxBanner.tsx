"use client";

import React from "react";

export default function ParallaxBanner() {
  return (
    <section
      className="relative h-[50vh] min-h-[400px] w-full flex items-center justify-center bg-fixed bg-center bg-cover bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=1600&auto=format&fit=crop')",
      }}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"></div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="text-[#E11D48]/30 mb-4 flex justify-center">
          <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M14.017 21L14.017 18C14.017 16.0547 14.8953 14.5938 16.6516 13.6172L15.375 12.2109C14.4141 12.7734 13.6484 13.6484 13.0781 14.8359L12.1875 12.5156C12.7656 11.3203 13.7812 10.3594 15.2344 9.63281L14.1328 8.32031C13.0625 8.89062 12.2812 9.80469 11.7891 11.0625L10.9453 8.76562C11.5469 7.57812 12.5625 6.61719 13.9922 5.88281L12.8906 4.57031C11.8203 5.14062 11.0391 6.05469 10.5469 7.3125L10.0156 5.85938C10.5703 4.72656 11.5312 3.8125 12.8906 3.11719L11.7891 1.80469C10.7812 2.35156 10.0312 3.21094 9.5625 4.38281L9.02344 2.90625C9.57812 1.77344 10.5391 0.859375 11.8984 0.164062L10.7969 -1.14844L14.017 0L14.017 21ZM5.01562 21L5.01562 18C5.01562 16.0547 5.89375 14.5938 7.65 13.6172L6.37344 12.2109C5.4125 12.7734 4.64687 13.6484 4.07656 14.8359L3.18594 12.5156C3.76406 11.3203 4.77969 10.3594 6.23281 9.63281L5.13125 8.32031C4.06094 8.89062 3.27969 9.80469 2.7875 11.0625L1.94375 8.76562C2.54531 7.57812 3.56094 6.61719 4.99062 5.88281L3.88906 4.57031C2.81875 5.14062 2.0375 6.05469 1.54531 7.3125L1.01406 5.85938C1.56875 4.72656 2.52969 3.8125 3.88906 3.11719L2.7875 1.80469C1.77969 2.35156 1.02969 3.21094 0.560938 4.38281L0.0296875 2.90625C0.584375 1.77344 1.54531 0.859375 2.90469 0.164062L1.80312 -1.14844L5.01562 0L5.01562 21Z"
              transform="translate(2, 2)"
            />
          </svg>
        </div>

        <h2 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight drop-shadow-xl">
          "Góry to nie tylko miejsce na mapie. <br />
          <span className="italic font-light text-gray-200">
            To stan duszy."
          </span>
        </h2>

        <div className="mt-8 w-12 h-[1px] bg-[#E11D48]/50 mx-auto"></div>
      </div>
    </section>
  );
}
