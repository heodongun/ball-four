import React from 'react';
import styles from './Ball.module.css';

const Ball = ({ ball }) => {
  const style = {
    left: `${ball.x - ball.radius}px`,
    top: `${ball.y - ball.radius}px`,
    width: `${ball.radius * 2}px`,
    height: `${ball.radius * 2}px`,
    backgroundColor: ball.color,
    boxShadow: `0 0 ${ball.radius}px ${ball.color}`,
  };

  return <div className={styles.ball} style={style} />;
};

export default Ball;
