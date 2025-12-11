import React from 'react';
import useGameStore from '../store/gameStore';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';

const GameNotification = () => {
  const { notification } = useGameStore();

  if (!notification.visible) return null;

  let bgColor = '#1a1a2e';
  let borderColor = '#00d2d3';
  let Icon = Info;

  if (notification.type === 'success') {
      borderColor = '#2ecc71';
      Icon = CheckCircle;
  } else if (notification.type === 'error') {
      borderColor = '#ff4757';
      Icon = AlertCircle;
  }

  return (
    <div className="game-notification" style={{ borderColor: borderColor }}>
      <Icon color={borderColor} size={24} />
      <span className="notification-text">{notification.message}</span>
    </div>
  );
};

export default GameNotification;