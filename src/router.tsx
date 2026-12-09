import React, { useEffect, useState } from 'react';

function currentRoute(): string {
  const h = window.location.hash.replace(/^#/, '');
  return h === '' || h === '/' ? '/' : h;
}

export function useRoute(): string {
  const [route, setRoute] = useState(currentRoute);
  useEffect(() => {
    const onHash = () => setRoute(currentRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}

export function NavLink(props: {
  to: string;
  end?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const route = useRoute();
  const target = props.to === '/' ? '/' : props.to;
  const active = target === '/' ? route === '/' : route.startsWith(target);
  return <a
    href={`#${target === '/' ? '/' : target}`}
    className={`${props.className ?? ''}${active ? ' active' : ''}`}
    aria-current={active ? 'page' : undefined}
  >{props.children}</a>;
}
