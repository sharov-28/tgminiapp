'use client'

import { useSearchParams } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';

interface TimeEntry {
  id: number;
  task: string;
  seconds: number;
}

export default function Home() {

  const [taskName, setTaskName] = useState('')
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [history, setHistory] = useState<TimeEntry[]>([])


  useEffect(() => {
    const saved = localStorage.getItem('timeTrackerStory')
    if(saved){
      try {
        setHistory(JSON.parse(saved))
      } catch(e){
        console.error("Ошибка", e)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('timeTrackerStory', JSON.stringify(history))
  }, [])

  const intervalRef = useRef<any>(null)

  useEffect(() => {
  if (isRunning) {
    intervalRef.current = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
  } else {
    clearInterval(intervalRef.current);
  }
  return () => clearInterval(intervalRef.current);
}, [isRunning]);

const handleStart = () => {
  if (!taskName.trim()) return;
  setIsRunning(true);
};

const handleStop = () => {
  if (time > 0) {
    setHistory(prev => [
      { id: Date.now(), task: taskName, seconds: time },
      ...prev
    ]);
  }
  setTime(0);
  setIsRunning(false);
};

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
};

  return (
    <div className="width-[600px]">

      <h1>Трекер привычек</h1>

      <div>
        <input
          type="text"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="Название задачи"
          disabled={isRunning}
          className="p-2"
        />
      </div>

      <div className="text-center">
        {formatTime(time)}
      </div>

      <div className="text-center mb-7.5">
        {!isRunning ? (
          <button 
          onClick={handleStart}
          disabled={!taskName.trim()}
          className="bg-black text-white pt-2.5 pr-5"
          >
          Старт
          </button>
        ):(
          <button 
          onClick={handleStop}
          className="bg-black text-white pt-2.5 pr-5"
          >
          Стоп
          </button>
        )}
      </div>

      

      {history.length > 0 && (
        <div>
          <h2>История</h2>
          <ul>
            {history.map((item) => (
              <li key={item.id}>
                <strong>{item.task}</strong> - {formatTime(item.seconds)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

}