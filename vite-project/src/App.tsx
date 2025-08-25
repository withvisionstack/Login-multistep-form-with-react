// Components
import UserFormSteps from "./components/UserFormSteps";
import ReviewForm from "./components/ReviewForm";
import Thanks from "./components/Thanks";
import Steps from "./components/Steps";

// Hook
import { useFormSteps } from "./hooks/useFormSteps";

// Ícones
import { GrFormNext, GrFormPrevious } from "react-icons/gr";

// Estilo
import './App.css';

function App() {
  const formComponents = [
    <UserFormSteps />,
    <ReviewForm />,
    <Thanks />
  ];

  const { currentStep, currentComponent, changeStep } = useFormSteps(formComponents);

  return (
    <div className="app">
      <div className="header">
        <h2>Avaliação</h2>
        <p>
          Deixe sua opinião pois ela é valiosa e pode melhorar nossos produtos.
        </p>
      </div>

      <div className="form-container">
        <Steps />
        <p>Passo {currentStep + 1} de {formComponents.length}</p>

        <form>
          <div className="inputs-container">
            {currentComponent}
          </div>

          <div className="button-container">
            <div className="actions">
              <button
                type="button"
                onClick={(e) => changeStep(currentStep - 1, e)}
                disabled={currentStep === 0}
              >
                <GrFormPrevious />
                <span>Voltar</span>
              </button>

              <button
                type="button"
                onClick={(e) => changeStep(currentStep + 1, e)}
                disabled={currentStep === formComponents.length - 1}
              >
                <span>Avançar</span>
                <GrFormNext />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
