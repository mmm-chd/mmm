const BOX =
  "border-4 border-[color:var(--color-ink)] bg-[color:var(--color-paper-raised)] p-4 shadow-[4px_4px_0_0_var(--color-ink)]";

/**
 * @param {Object} props
 * @param {string} [props.as]
 * @param {string} [props.className]
 */
export function PixelBox({ as: Tag = "section", className = "", children, ...rest }) {
  return (
    <Tag className={`${BOX} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}