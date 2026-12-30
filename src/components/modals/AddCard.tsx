import { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Modal } from '../ui/Modal';

export function AddCard({ onClose }: { onClose: () => void }) {
  const addCard = useGameStore((s) => s.addCard);
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const field = 'w-full border-2 border-white bg-night p-2';
  return (
    <Modal title="NOVA CARTA" onClose={onClose}>
      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!front.trim() || !back.trim()) return;
          addCard(front.trim(), back.trim(), true);
          onClose();
        }}
      >
        <label className="block">Frente<textarea className={field} value={front} onChange={(e) => setFront(e.target.value)} required /></label>
        <label className="block">Verso<textarea className={field} value={back} onChange={(e) => setBack(e.target.value)} required /></label>
        <button type="submit" className="pixel-btn pixel-btn-gold">SALVAR</button>
      </form>
    </Modal>
  );
}
