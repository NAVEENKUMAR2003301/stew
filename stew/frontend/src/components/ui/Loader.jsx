export default function Loader({ full = false, label = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${full ? 'min-h-screen' : 'min-h-[40vh]'}`}>
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-sand border-t-gold" />
      {label && <p className="text-sm text-stone">{label}</p>}
    </div>
  );
}
