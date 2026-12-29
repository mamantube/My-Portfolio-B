export function BrandMark({ isDark = true, size = 'md', className = '' }) {
  const isSmall = size === 'sm';

  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full border-[1.5px] border-primary transition-transform duration-300 ${
        isDark ? 'bg-[#050a0f]' : 'bg-base-100'
      } ${isSmall ? 'h-8 w-12' : 'h-9 w-[54px] shadow-md'} ${className}`}
    >
      <img
        src={isDark ? '/assets/logo/mds-bracket-dark.svg' : '/assets/logo/mds-bracket-light.svg'}
        alt="MDS"
        width={isSmall ? 35 : 40}
        height={isSmall ? 16 : 18}
        className={isSmall ? 'h-4 w-[35px] object-contain' : 'h-[18px] w-[40px] object-contain'}
      />
    </span>
  );
}
