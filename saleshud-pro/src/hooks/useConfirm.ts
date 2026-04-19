import { useState } from 'react';

export const useConfirm = () => {
  const [isConfirming, setIsConfirming] = useState(false);
  const [confirmMessage, setConfirmMessage] = useState('');
  const [onConfirmCallback, setOnConfirmCallback] = useState<(() => void) | null>(null);

  const confirm = (message: string, onConfirm: () => void) => {
    setConfirmMessage(message);
    setOnConfirmCallback(() => onConfirm);
    setIsConfirming(true);
  };

  const handleConfirm = () => {
    if (onConfirmCallback) {
      onConfirmCallback();
    }
    setIsConfirming(false);
    setOnConfirmCallback(null);
  };

  const handleCancel = () => {
    setIsConfirming(false);
    setOnConfirmCallback(null);
  };

  return {
    isConfirming,
    confirmMessage,
    confirm,
    handleConfirm,
    handleCancel,
  };
};
