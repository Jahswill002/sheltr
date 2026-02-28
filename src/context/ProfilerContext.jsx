import React, { createContext, useReducer } from 'react';

export const ProfilerContext = createContext();

const initialState = {
  currentStep: 0,
  answers: {
    business_type: null,
    location: null,
    staff_count: null,
    physical_asset: null,
    stock_value: null,
    biggest_fear: null,
    current_coverage: null,
  },
  risks: [],
  score: 0,
  matchedInsurances: [],
  savedProfiles: [],
};

function profilerReducer(state, action) {
  switch (action.type) {
    case 'SET_ANSWER':
      return {
        ...state,
        answers: {
          ...state.answers,
          [action.payload.questionId]: action.payload.value,
        },
      };

    case 'SET_STEP':
      return {
        ...state,
        currentStep: action.payload,
      };

    case 'SET_RESULTS':
      return {
        ...state,
        risks: action.payload.risks,
        score: action.payload.score,
        matchedInsurances: action.payload.matchedInsurances,
        currentStep: 7, // Results step
      };

    case 'RESET':
      return {
        ...state,
        currentStep: 0,
        answers: {
          business_type: null,
          location: null,
          staff_count: null,
          physical_asset: null,
          stock_value: null,
          biggest_fear: null,
          current_coverage: null,
        },
      };

    case 'LOAD_PROFILE':
      return {
        ...state,
        answers: action.payload.answers,
        risks: action.payload.risks,
        score: action.payload.score,
        matchedInsurances: action.payload.matchedInsurances,
        currentStep: 7,
      };

    default:
      return state;
  }
}

export function ProfilerProvider({ children }) {
  const [state, dispatch] = useReducer(profilerReducer, initialState);

  const setAnswer = (questionId, value) => {
    dispatch({
      type: 'SET_ANSWER',
      payload: { questionId, value },
    });
  };

  const setStep = (step) => {
    dispatch({
      type: 'SET_STEP',
      payload: step,
    });
  };

  const setResults = (results) => {
    dispatch({
      type: 'SET_RESULTS',
      payload: results,
    });
  };

  const reset = () => {
    dispatch({ type: 'RESET' });
  };

  const loadProfile = (profile) => {
    dispatch({
      type: 'LOAD_PROFILE',
      payload: profile,
    });
  };

  return (
    <ProfilerContext.Provider
      value={{
        state,
        setAnswer,
        setStep,
        setResults,
        reset,
        loadProfile,
      }}
    >
      {children}
    </ProfilerContext.Provider>
  );
}
