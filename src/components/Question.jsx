import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setAnswer } from '../features/questionnaire/questionnaireSlice';
import { Radio, Typography, Space } from 'antd';

const { Title } = Typography;

const Question = ({ question }) => {
  const dispatch = useDispatch();
  const currentAnswer = useSelector((state) => state.quiz.userAnswers[question.id]);

  const onChange = (e) => {
    dispatch(setAnswer({ questionId: question.id, answer: e.target.value }));
  };

  return (
    <div style={{ marginBottom: '24px' }}>
      <Title level={4}>{question.text}</Title>
      <Radio.Group onChange={onChange} value={currentAnswer}>
       <Space orientation="vertical">
          {question.options.map((opt) => (
            <Radio key={opt} value={opt}>{opt}</Radio>
          ))}
        </Space>
      </Radio.Group>
    </div>
  );
};

export default Question;