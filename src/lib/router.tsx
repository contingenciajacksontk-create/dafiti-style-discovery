/**
 * Compatibility layer that maps the store's legacy router API onto
 * TanStack Router, so pages/components keep using `Link`, `useNavigate`,
 * `useLocation` and `useSearchParams` unchanged.
 */
import {
  Link as TanstackLink,
  useNavigate as useTanstackNavigate,
  useParams as useTanstackParams,
  useRouterState,
} from "@tanstack/react-router";
import { forwardRef, useCallback, useMemo, type AnchorHTMLAttributes } from "react";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  state?: unknown;
  replace?: boolean;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { to, state, replace, ...rest },
  ref,
) {
  const AnyLink = TanstackLink as unknown as React.ComponentType<Record<string, unknown>>;
  return <AnyLink ref={ref} to={to} replace={replace} {...rest} />;
});

export const NavLink = Link;

export function useNavigate() {
  const navigate = useTanstackNavigate();
  return useCallback(
    (to: string | number, options?: { replace?: boolean }) => {
      if (typeof to === "number") {
        if (typeof window !== "undefined") window.history.go(to);
        return;
      }
      navigate({ to, replace: options?.replace ?? false } as never);
    },
    [navigate],
  );
}

export function useLocation() {
  return useRouterState({ select: (s) => s.location });
}

export function useParams<T extends Record<string, string>>(): Partial<T> {
  return useTanstackParams({ strict: false }) as Partial<T>;
}

export function useSearchParams(): [
  URLSearchParams,
  (next: Record<string, string> | URLSearchParams) => void,
] {
  const location = useLocation();
  const navigate = useTanstackNavigate();

  const params = useMemo(
    () => new URLSearchParams(location.searchStr ?? ""),
    [location.searchStr],
  );

  const setParams = useCallback(
    (next: Record<string, string> | URLSearchParams) => {
      const search =
        next instanceof URLSearchParams
          ? Object.fromEntries(next.entries())
          : next;
      navigate({ to: location.pathname, search, replace: false } as never);
    },
    [navigate, location.pathname],
  );

  return [params, setParams];
}