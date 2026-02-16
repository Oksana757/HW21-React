import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  questions: [
    { id: 1, text: 'Question 1?', options: ['Option 1', 'Option 2'], correct: 'Option 1' },
    { id: 2, text: 'Question 2?', options: ['Option 1', 'Option 2'], correct: 'Option 2' },
    { id: 3, text: 'Question 3?', options: ['Option 1', 'Option 2'], correct: 'Option 1' },
    { id: 4, text: 'Question 4?', options: ['Option 1', 'Option 2'], correct: 'Option 1' },
    { id: 5, text: 'Question 5?', options: ['Option 1', 'Option 2'], correct: 'Option 2' },
  ],
  userAnswers: {}, // Храним ответы как { questionId: selectedOption }
  score: null,
};

export const questionnaireSlice = createSlice({ 
  name: 'questionnaire', 
  initialState,
  reducers: {
    setAnswer: (state, action) => {
      const { questionId, answer } = action.payload;
      state.userAnswers[questionId] = answer;
    },
    calculateScore: (state) => {
      let correctCount = 0;
      state.questions.forEach((q) => {
        if (state.userAnswers[q.id] === q.correct) {
          correctCount++;
        }
      });
      state.score = correctCount;
    },
  },
});

export const { setAnswer, calculateScore } = questionnaireSlice.actions;
export default questionnaireSlice.reducer;