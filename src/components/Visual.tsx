import { type Asset, imageSource } from "../data/media";

type Props = {
  name: Asset;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export default function Visual({ name, priority, className, sizes = "(min-width: 1280px) 620px, (min-width: 768px) 50vw, 100vw" }: Props) {
  return (
    <img
      {...imageSource(name)}
      data-asset={name}
      className={className}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );
}
