import { forwardRef, type AnchorHTMLAttributes } from "react";
import { Link as RouterLink, type LinkProps as RouterLinkProps } from "react-router-dom";

export interface NextLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  prefetch?: boolean;
  replace?: boolean;
  scroll?: boolean;
  state?: RouterLinkProps["state"];
}

const Link = forwardRef<HTMLAnchorElement, NextLinkProps>(function Link(
  { href, replace, state, prefetch: _prefetch, scroll: _scroll, ...rest },
  ref
) {
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return <a ref={ref} href={href} {...rest} />;
  }

  return (
    <RouterLink
      ref={ref}
      to={href}
      replace={replace}
      state={state}
      {...rest}
    />
  );
});

export default Link;
