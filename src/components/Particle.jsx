import React from 'react';
import styles from './Particle.module.css';

const Particle = ({ particle }) => {
  const elapsed = Date.now() - particle.createdAt;
  const progress = elapsed / 500; // 500ms lifetime

  const style = {
    left: `${particle.x + particle.vx * progress * 10}px`,
    top: `${particle.y + particle.vy * progress * 10}px`,
    backgroundColor: particle.color,
    opacity: 1 - progress,
    boxShadow: `0 0 5px ${particle.color}`,
  };

  return <div className={styles.particle} style={style} />;
};

export default Particle;
