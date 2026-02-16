import React from 'react';
import { useSelector } from 'react-redux';
import { Typography } from 'antd';

const { Title } = Typography;

const Result = () => {
  const score = useSelector((state) => state.quiz.score);

  if (score === null) return null;

  return (
    <div style={{ marginTop: '30px', textAlign: 'center' }}>
      <Title level={2}>Your Score: {score}</Title>
    </div>
  );
};

export default Result;