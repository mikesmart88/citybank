
import React from 'react';



export default function CustomButton({
  children,
  type,
  loading = false,
  disabled = false,
  style,
  className,
  ...props
}) {
  
  return <button className={`Button ${className} ${disabled ? "disabled" : ''}`} type={type} disabled={disabled || loading} style={{
    ...style
  }} {...props}>
      {loading ? "Loading..." : children}
    </button>;
}