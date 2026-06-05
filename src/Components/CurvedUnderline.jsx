import React from "react";

const CurvedUnderline = ({
  width = 90,
  height = 14,
  color = "#1AB69D",
  className = ""
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 90 14"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M2 10C20 4 70 4 88 10L88 14L2 14Z"
        fill={color}
      />
    </svg>
  );
};

export default CurvedUnderline;
