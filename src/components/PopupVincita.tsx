import React from 'react';

interface PopupVincitaProps {
  amount: number;
  visible: boolean;
  onClose: () => void;
}

const PopupVincita: React.FC<PopupVincitaProps> = ({ amount, visible, onClose }) => {
  if (!visible) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.popup}>
        <h2>🎉 Complimenti!</h2>
        <p>Hai vinto <strong>{amount}€</strong></p>
        <button onClick={onClose} style={styles.button}>Chiudi</button>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  overlay: {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
  },
  popup: {
    background: 'white',
    borderRadius: '20px',
    padding: '30px',
    textAlign: 'center',
    boxShadow: '0 0 10px rgba(0,0,0,0.3)',
    animation: 'popupFadeIn 0.5s ease',
  },
  button: {
    marginTop: '20px',
    padding: '10px 20px',
    border: 'none',
    background: 'gold',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold',
  }
};

export default PopupVincita;