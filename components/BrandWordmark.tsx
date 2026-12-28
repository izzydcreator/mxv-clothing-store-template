import { brandConfig } from '@/lib/brand-config';
type Props = { imageClassName?: string };
export default function BrandWordmark({ imageClassName = 'brand-logo-image' }: Props) {
  if (brandConfig.wordmark.logoSrc) return <img className={imageClassName} src={brandConfig.wordmark.logoSrc} alt={brandConfig.name} />;
  return <span>{brandConfig.wordmark.before}<span className="brand-light">{brandConfig.wordmark.accent}</span></span>;
}
