import { useNavigate } from "react-router-dom";
import Button from "../components/Button/Button";
import Display from "../components/Display/Display";
import quizData from "../data/quiz";
import { ROUTES } from "../const";
import { useEffect, useState } from "react";

export default function QuizPage() {
  const [quizIndex, setQuizIndex] = useState(0);
  const [answerlogs, setAnswerlogs] = useState([]);
  const navigation = useNavigate();
  const MAX_QUIZ_LEN = quizData.length;
  const handleClick = (clickedIndex) => {
    if (clickedIndex === quizData[quizIndex].answerIndex) {
      setAnswerlogs((prev) => [...prev, true]);
    } else {
      setAnswerlogs((prev) => [...prev, false]);
    }
    setQuizIndex((prev) => prev + 1);
  };

  useEffect(() => {
    if (answerlogs.length === MAX_QUIZ_LEN) {
      const correctNum = answerlogs.filter((answer) => {
        return answer === true;
      });
      navigation(ROUTES.RESULT, {
        state: {
          maxQuizLen: MAX_QUIZ_LEN,
          correctNumLen: correctNum.length,
        },
      });
    }
  }, [answerlogs]);
  return (
    <>
      {quizData[quizIndex] && (
        <Display>{`Q${quizIndex + 1} : ${
          quizData[quizIndex].question
        }`}</Display>
      )}
      {quizData[quizIndex] &&
        quizData[quizIndex].options.map((option, index) => {
          return (
            <Button onClick={() => handleClick(index)} key={index}>
              {option}
            </Button>
          );
        })}
    </>
  );
}
