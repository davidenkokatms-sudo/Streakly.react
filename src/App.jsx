import './App.css';
import Button from './components/Button/Button';
import { useState, useEffect } from "react";
import Profile from './components/Profile/Profile';

function App() {
  const [habits, setHabits] = useState(["Ходить в спортзал", "Учить английский", "Пить воду"]);

  const [currentHabit, setCurrentHabit] = useState("");

  const [isOpen, setIsOpen] = useState(false);

  const [quote, setQuote] = useState("");

  function getQuote() {
    fetch("https://quotes-api-self.vercel.app/quote")
      .then((response) => response.json())
      .then((data) => setQuote(`${data.quote} - ${data.author}`)); //template literals
  }

  useEffect(() => {
    getQuote();
  }, []);


  function addHabit() {
    setHabits([...habits, currentHabit])
    setIsOpen(false);
    setCurrentHabit("")
  }

  function openWindow() {
    setIsOpen(true);
  }


  return (
    <div className="bg-white p-8">
      <div className="flex justify-between">
        <h1 className="text-3xl font-bold">Мои привычки</h1>
        <button className="bg-blue-800 text-white py-2 px-4 rounded-xl" onClick={openWindow}>Добавить новую привычку</button>
      </div>
      <div className="habits">
        {isOpen == true && (
          <div className='h-[100vh] w-[100vw] bg-black/70 absolute top-0 right-0 flex justify-center items-center'>
            <div className="w-[400px] bg-white rounded-xl flex flex-col gap-5 p-4">
              <h3 className='font semibold'>Напишите название привычки</h3>
              <input
                className='border dorder-1 px-4 py-2 rounded-lg bg-gray-100'
                placeholder="Введите название"
                value={currentHabit}
                onChange={(e) => setCurrentHabit(e.target.value)}
              />
              <button className="bg-blue-600 text-white py-2 px-4 rounded-xl " onClick={addHabit}>Добавить</button>
            </div>
          </div>
        )}

        {habits.length > 0 ? (
          <div className='flex gap-4 mt-6'>
            {habits.map((habit, index) => (
              <div key={index} className='bg-gray-100 p-6 rounded-xl border dorder-1'>
                {index + 1} {habit}
              </div>
            ))}
          </div>
        ) : (
          <p>Вы пока не добавили ни одной привычки</p>
        )}
      </div>
      <div className='nt-10'>
        <p className='text-4xl'>{quote}</p>
      </div>
    </div>
  );
}

export default App;
