import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { calculateScore } from './features/questionnaire/questionnaireSlice';
import Question from './components/Question';
import Result from './components/Result';
import { Button, Typography, Layout } from 'antd';

const { Header, Content } = Layout;

function App() {
  const dispatch = useDispatch();
  const questions = useSelector((state) => state.quiz.questions);

  return (
    <Layout style={{ minHeight: '100vh', background: '#fff' }}>
      <Header style={{ background: '#fff', textAlign: 'center' }}>
        <Typography.Title>Questionnaire</Typography.Title>
      </Header>
      <Content style={{ padding: '0 50px', maxWidth: '600px', margin: '0 auto' }}>
        {questions.map((q) => (
          <Question key={q.id} question={q} />
        ))}
        <Button 
          type="primary" 
          block 
          size="large" 
          onClick={() => dispatch(calculateScore())}
        >
          Submit
        </Button>
        <Result />
      </Content>
    </Layout>
  );
}

export default App;