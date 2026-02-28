import { useContext } from 'react';
import { ProfilerContext } from '../context/ProfilerContext';

export function useProfiler() {
  const context = useContext(ProfilerContext);
  if (!context) {
    throw new Error('useProfiler must be used within a ProfilerProvider');
  }
  return context;
}
