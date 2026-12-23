import { motion } from 'framer-motion';

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
      className={`${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow && (
        <p
          className={`mb-2 text-xs font-semibold tracking-[0.22em] uppercase ${
            light ? 'text-[#F2D98A] drop-shadow-xs' : 'text-[#0F6B73]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight ${
          light ? 'text-[#F8F3E4] drop-shadow-sm' : 'text-[#062C30]'
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-4 mb-5 flex items-center gap-3 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-[1px] w-12 bg-[#E5B63A]" />
        <span className="h-1.5 w-1.5 rotate-45 border border-[#E5B63A] bg-[#0F6B73]" />
        <span className="h-[1px] w-20 bg-[#E5B63A]/55" />
      </div>
      {subtitle && (
        <p
          className={`text-base leading-relaxed sm:text-lg ${
            light ? 'text-[#F8F3E4]/95 drop-shadow-xs' : 'text-[#062C30]/85'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
