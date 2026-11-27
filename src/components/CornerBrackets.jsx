import React from 'react';

export default function CornerBrackets({ color = "border-[#FF4F22]" }) {
  return (
    <>
      <div className={`absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] ${color} pointer-events-none z-10`} />
      <div className={`absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] ${color} pointer-events-none z-10`} />
      <div className={`absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] ${color} pointer-events-none z-10`} />
      <div className={`absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] ${color} pointer-events-none z-10`} />
    </>
  );
}
