interface TagBadgeProps {
  label: string;
  color?: 'teal' | 'blue' | 'amber' | 'red' | 'purple' | 'green';
  size?: 'sm' | 'md';
}

export function TagBadge({ label, color = 'blue', size = 'sm' }: TagBadgeProps) {
  const colorStyles: Record<string, string> = {
    teal:   'bg-[#5C3D1E]/10 text-[#3B2008] border-[#5C3D1E]/25',
    blue:   'bg-[#5C3D1E]/10 text-[#3B2008] border-[#5C3D1E]/25',
    amber:  'bg-[#B5651D]/10 text-[#7A3E0A] border-[#B5651D]/25',
    red:    'bg-[#a33030]/10 text-[#7a0000] border-[#a33030]/25',
    purple: 'bg-[#6B3A8A]/10 text-[#4A1F6A] border-[#6B3A8A]/25',
    green:  'bg-[#5C8A3C]/10 text-[#2E5A10] border-[#5C8A3C]/25',
  };

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span className={`inline-flex items-center font-semibold rounded-full border ${colorStyles[color]} ${sizeStyles[size]}`}>
      {label}
    </span>
  );
}
