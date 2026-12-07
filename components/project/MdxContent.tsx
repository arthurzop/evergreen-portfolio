"use client";
import { useMemo } from "react";
import * as runtime from "react/jsx-runtime";

function useMDXComponent(code: string) {
  return useMemo(() => {
    const fn = new Function(code);
    return fn({ ...runtime }).default;
  }, [code]);
}

export function MdxContent({ code }: { code: string }) {
  const Component = useMDXComponent(code);
  // eslint-disable-next-line react-hooks/static-components -- Velite compiles MDX to a function component at build time
  return <Component />;
}
