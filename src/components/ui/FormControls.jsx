// Form pieces that look exactly like the design: Field (label + control + error), Input, Select, Textarea.
// Pass error="message" to get the red border + red message from the style guide.

const normal = 'border border-slate-400 bg-white';
const errored = 'border-2 border-red-700 bg-white';
const readonly = 'border border-slate-300 bg-slate-100 text-slate-600';

// Input heights: md = 48px (forms), sm = 44px (search/filters), lg = login (52px on phones),
// code = big boxes for the 6-digit SMS code
const inputSizes = {
  md: 'min-h-12 text-base rounded-field',
  sm: 'min-h-11 text-[15px] rounded-field',
  lg: 'min-h-[52px] text-base rounded-xl md:min-h-12 md:rounded-field',
  code: 'min-h-14 text-2xl tracking-[.5em] text-center rounded-field',
};

const common =
  'box-border w-full font-sans placeholder:text-[#757575] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary';

const stateClass = (error, readOnly) => (error ? errored : readOnly ? readonly : normal);

export function Field({ label, id, error, labelClass = 'text-sm', children, className = '' }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className={`font-semibold ${labelClass}`}>
          {label}
        </label>
      )}
      {children}
      {error && (
        <span id={`${id}-error`} className="text-[13px] font-semibold text-red-700">
          {error}
        </span>
      )}
    </div>
  );
}

export function Input({ id, error, readOnly, size = 'md', className = '', ...props }) {
  return (
    <input
      id={id}
      readOnly={readOnly}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
      className={`${common} px-3.5 ${inputSizes[size]} ${stateClass(error, readOnly)} ${className}`}
      {...props}
    />
  );
}

export function Select({ id, size = 'md', className = '', children, ...props }) {
  return (
    <select id={id} className={`${common} px-3 ${inputSizes[size]} ${normal} ${className}`} {...props}>
      {children}
    </select>
  );
}

export function Textarea({ id, className = '', ...props }) {
  return (
    <textarea
      id={id}
      className={`${common} resize-y rounded-field px-3.5 py-3 text-base ${normal} ${className}`}
      {...props}
    />
  );
}
