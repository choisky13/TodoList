import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [todoList, setTodoList] = useState([
    { id: 0, content: "리액트 과제 제출", isDone: false },
    { id: 1, content: "2시 팀미팅", isDone: false },
    { id: 2, content: "쪽지시험", isDone: true },
  ]);

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const quotes = [
    "세상은 고통으로 가득하지만, 그것을 극복하는 사람들로도 가득하다. - 헬렌 켈러",
    "당신의 노력을 존중하라. 당신 자신을 존중하라. 자존감은 자제력을 낳는다. 이 둘을 모두 겸비하면, 진정한 힘을 갖게 된다. - 클린트 이스트우드",
    "이 세상에 열정없이 이루어진 위대한 것은 없다. - 게오르크 빌헬름",
    "그대는 인생을 사랑하는가? 그렇다면 시간을 낭비하지 말라, 시간이야말로 인생을 형성하는 재료이기 때문이다. - 벤자민 프랭클린",
    "피할수 없으면 즐겨라 - 로버트 엘리엇",
  ];

  const [quote, setQuote] = useState("");

  useEffect(() => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <div className="container">
      <header className="header">
        <h2 className="clock">⏰ {time.toLocaleTimeString()}</h2>
        <p className="quote">"{quote}"</p>
      </header>

      <h1>☁️ 최스카이 투두리스트 ☁️</h1>

      <TodoInput todoList={todoList} setTodoList={setTodoList} />
      <TodoList todoList={todoList} setTodoList={setTodoList} />
    </div>
  );
}

function TodoInput({ todoList, setTodoList }) {
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {
    if (inputValue.trim() === "") return;

    const newTodo = {
      id: Number(new Date()),
      content: inputValue,
      isDone: false,
    };

    setTodoList([...todoList, newTodo]);
    setInputValue("");
    inputRef.current.focus();
  };

  return (
    <div className="input-group">
      <input
        ref={inputRef}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        placeholder="할 일을 입력하세요."
      />
      <button onClick={handleAdd}>추가하기</button>
    </div>
  );
}

function TodoList({ todoList, setTodoList }) {
  return (
    <ul>
      {todoList.map((todo) => (
        <Todo key={todo.id} todo={todo} setTodoList={setTodoList} />
      ))}
    </ul>
  );
}

function Todo({ todo, setTodoList }) {
  const [inputValue, setInputValue] = useState(todo.content);
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = () => {
    setTodoList((prev) => prev.filter((el) => el.id !== todo.id));
  };

  const handleEdit = () => {
    if (isEditing) {
      setTodoList((prev) =>
        prev.map((el) =>
          el.id === todo.id ? { ...el, content: inputValue } : el,
        ),
      );
    }
    setIsEditing(!isEditing);
  };

  const handleCheck = () => {
    setTodoList((prev) =>
      prev.map((el) =>
        el.id === todo.id ? { ...el, isDone: !el.isDone } : el,
      ),
    );
  };

  return (
    <li className="todo-item">
      <input type="checkbox" checked={todo.isDone} onChange={handleCheck} />

      {isEditing ? (
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="edit-input"
        />
      ) : (
        <span className={`todo-text ${todo.isDone ? "done" : ""}`}>
          {todo.content}
        </span>
      )}

      <button className="edit-btn" onClick={handleEdit}>
        {isEditing ? "저장" : "수정"}
      </button>

      <button className="delete-btn" onClick={handleDelete}>
        삭제
      </button>
    </li>
  );
}

export default App;
