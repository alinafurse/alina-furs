'use client';
import { useEffect, useState } from 'react';

// Ссылка, которая сама исчезает после даты `until` (ГГГГ-ММ-ДД включительно).
export default function TimedLink({ until, className, href, children }) {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    if (until && Date.now() > new Date(until + 'T23:59:59').getTime()) setHide(true);
  }, [until]);
  if (hide) return null;
  return <a href={href} className={className}>{children}</a>;
}
