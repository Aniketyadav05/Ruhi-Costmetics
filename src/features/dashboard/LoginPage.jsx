import { useState, useEffect } from 'react';
import { Delete } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function LoginPage() {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  
  const handleNumClick = (num) => {
    if (pin.length < 4) {
      setPin(prev => prev + num);
      setError('');
    }
  };
  
  const handleDel = () => {
    setPin(prev => prev.slice(0, -1));
    setError('');
  };
  
  // Auto-validate
  useEffect(() => {
    if (pin.length === 4) {
      // Dummy check for PIN
      if (pin === '0000' || pin === '1234' || pin === '5555') {
        setTimeout(() => {
          login(pin, 'Ruhi Cosmetics');
        }, 200);
      } else {
        setError('Incorrect PIN');
        setPin('');
      }
    }
  }, [pin, login]);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col items-center pt-[15vh] transition-colors">
      <div className="w-full max-w-sm flex flex-col items-center px-6">
        
        {/* Header */}
        <div className="text-center mb-[40px] flex flex-col items-center">
          <div className="w-16 h-16 bg-[var(--color-primary)]/10 rounded-[var(--radius-full)] flex items-center justify-center mb-4 text-[var(--color-primary)] font-semibold text-2xl">
            RC
          </div>
          <h1 className="text-[28px] font-semibold text-[var(--color-text)]">Ruhi Cosmetics</h1>
          <p className="text-[14px] text-[var(--color-text-sec)] mt-1">Merchant Access</p>
          <div className="w-[32px] h-[2px] bg-[var(--color-border-strong)] mt-6 rounded-full" />
        </div>

        {/* PIN Dots */}
        <div className={`flex justify-center gap-[24px] mb-4 h-[24px] items-center ${error ? 'animate-shake' : ''}`}>
          {[0, 1, 2, 3].map(i => (
            <div 
              key={i} 
              className={`w-[12px] h-[12px] rounded-full transition-all duration-200 ${
                pin.length > i 
                  ? 'bg-[var(--color-primary)] scale-110 shadow-[0_0_8px_var(--color-primary)]' 
                  : error 
                    ? 'bg-[var(--color-danger)] scale-100'
                    : 'bg-[var(--color-border-strong)] scale-100'
              }`}
            />
          ))}
        </div>

        {/* Error message */}
        <div className="h-[24px] mb-[40px] flex items-center justify-center w-full">
          {error && <p className="text-[13px] font-medium text-[var(--color-danger)] animate-in fade-in zoom-in duration-200">{error}</p>}
        </div>

        {/* Numpad Grid */}
        <div className="w-[280px] grid grid-cols-3 gap-0 border border-[var(--color-divider)] rounded-[var(--radius-xl)] overflow-hidden bg-[var(--color-surface)] shadow-sm">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num, i) => (
            <button
              key={num}
              type="button"
              onClick={() => handleNumClick(num.toString())}
              className={`w-full h-[72px] mx-auto flex items-center justify-center text-[24px] font-medium text-[var(--color-text)] hover:bg-[var(--color-hover)] active:bg-[var(--color-active)] transition-colors border-b border-r border-[var(--color-divider)] ${i % 3 === 2 ? 'border-r-0' : ''}`}
            >
              {num}
            </button>
          ))}
          <div className="w-full h-[72px] mx-auto border-r border-[var(--color-divider)] bg-[var(--color-bg-sec)]" />
          <button
            type="button"
            onClick={() => handleNumClick('0')}
            className="w-full h-[72px] mx-auto flex items-center justify-center text-[24px] font-medium text-[var(--color-text)] hover:bg-[var(--color-hover)] active:bg-[var(--color-active)] transition-colors border-r border-[var(--color-divider)]"
          >
            0
          </button>
          <button
            type="button"
            onClick={handleDel}
            className="w-full h-[72px] mx-auto flex items-center justify-center text-[var(--color-text-sec)] hover:text-[var(--color-danger)] hover:bg-[var(--color-hover)] active:bg-[var(--color-active)] transition-colors bg-[var(--color-bg-sec)]"
          >
            <Delete size={20} strokeWidth={2} />
          </button>
        </div>

      </div>
    </div>
  );
}
