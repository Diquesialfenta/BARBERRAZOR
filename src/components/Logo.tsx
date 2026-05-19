import React from "react";

interface LogoProps {
  className?: string;
  glow?: boolean;
}

export default function Logo({ className = "h-16", glow = true }: LogoProps) {
  return (
    <div className={`flex items-center select-none ${className}`}>
      <img
        src="https://cdn.builder.io/api/v1/image/assets%2F00951a6aea6145db831d108bd7a226e4%2Ff26e9793db7b49959d1d21f0ed874bab?format=webp&width=800&height=1200"
        alt="Razor Barber Studio Logo"
        className="h-full w-auto object-contain"
      />
    </div>
  );
}
