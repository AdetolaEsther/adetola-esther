import Link from "next/link";
import { isPlaceholderUrl } from "@/lib/links";

interface Props extends React.AnchorHTMLAttributes<HTMLAnchorElement> { href: string }

export function SmartLink({ href, children, ...rest }: Props) {
  if (isPlaceholderUrl(href)) {
    return <a {...rest} aria-disabled="true" title="Placeholder link">{children}</a>;
  }
  if (href.startsWith("/") || href.startsWith("#")) return <Link href={href} {...rest}>{children}</Link>;
  if (href.startsWith("mailto:")) return <a href={href} {...rest}>{children}</a>;
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
}
