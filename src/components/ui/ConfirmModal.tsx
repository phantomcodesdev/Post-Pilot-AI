import { useUIStore } from '../../stores/uiStore';
import { Button } from './Button';

export function ConfirmModal() {
  const { confirmModal, closeConfirmModal } = useUIStore();
  const { isOpen, title, message, onConfirm } = confirmModal;

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (onConfirm) onConfirm();
    closeConfirmModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={closeConfirmModal}
      />
      
      <div className="relative glass-card w-full max-w-md p-6 sm:p-8 animate-[fadeInUp_0.2s_ease-out]">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-white/60 mb-8 leading-relaxed text-sm">
          {message}
        </p>
        
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
          <Button variant="ghost" onClick={closeConfirmModal} className="sm:w-auto w-full">
            Cancel
          </Button>
          <Button 
            className="sm:w-auto w-full bg-red-500 hover:bg-red-600 text-white shadow-red-500/20 border-red-500/50" 
            onClick={handleConfirm}
          >
            Confirm Action
          </Button>
        </div>
      </div>
    </div>
  );
}
