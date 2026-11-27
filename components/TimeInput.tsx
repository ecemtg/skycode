'use client';

// Saat kutusu (SS:DD, 24 saat). Tarayıcının kendi saat kutusu "00" saatini bazen boş sayıyor;
// bu yüzden düz yazı kutusu: rakamlar yazıldıkça iki nokta kendiliğinden eklenir ("0020" → "00:20").
export const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

export function formatTime(raw: string) {
  const d = raw.replace(/\D/g, '').slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}:${d.slice(2)}` : d;
}

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type'> & {
  value: string;
  onValue: (v: string) => void;
};

export default function TimeInput({ value, onValue, ...rest }: Props) {
  return (
    <input placeholder="SS:DD" {...rest} type="text" inputMode="numeric" autoComplete="off" maxLength={5}
      value={value} onChange={(e) => onValue(formatTime(e.target.value))} />
  );
}
