import { svgSprite } from "@/data/svg-sprite";

/**
 * Injects the original inline SVG sprite (logo wordmark, arrows, social and
 * UI icons) exactly as authored in the reference build.
 */
export function SvgSprite() {
  return <div dangerouslySetInnerHTML={{ __html: svgSprite }} />;
}
