import React from "react";

export default function Customimage({
  source,
  style,
  altText,
  className,
  ...props
}) {
  
  return <div style={style} className={`img ${className}`} {...props}>
      <img src={source} alt={altText} />
    </div>;
}