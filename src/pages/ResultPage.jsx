import { Link, useLocation } from "react-router-dom";
import { ROUTES } from "../const";
import Result from "../components/Result/Result";

export default function ResultPage() {
  const location = useLocation();
  const maxQuizLen = location.state.maxQuizLen;
  const correctNumLen = location.state.correctNumLen;
  return (
    <div>
      <h1>RESULT</h1>
      <Result maxQuizLen={maxQuizLen} correctNumLen={correctNumLen} />
      <Link to={ROUTES.QUIZ}>もう一度チャレンジ</Link>
    </div>
  );
}
