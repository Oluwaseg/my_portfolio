import {
  faGithub,
  faLinkedin,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";

export type BrandIcon =
  | typeof faGithub
  | typeof faLinkedin
  | typeof faXTwitter;

export function BrandMark({
  icon,
  size = 15,
}: {
  icon: BrandIcon;
  size?: number;
}) {
  const [width, height, , , pathData] = icon.icon;
  const paths = Array.isArray(pathData) ? pathData : [pathData];

  return (
    <svg
      aria-hidden="true"
      className="shrink-0"
      width={size}
      height={size}
      viewBox={`0 0 ${width} ${height}`}
    >
      {paths.map((path, index) => (
        <path key={`${icon.iconName}-${index}`} d={path} fill="currentColor" />
      ))}
    </svg>
  );
}
