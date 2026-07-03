import "./App.css";
import { useMemo, useState } from "react";
import Header from "./components/Header";
import ObjectiveForm from "./components/ObjectiveForm";
import ConstraintTable from "./components/ConstraintTable";
import GraphCanvas from "./components/GraphCanvas";
import ResultPanel from "./components/ResultPanel";
import SimplexSection from "./components/SimplexSection";
import Footer from "./components/Footer";
import { computeGraphSolution } from "./utils/graphUtils";
import { computeSimplex } from "./utils/simplexUtils";

function App() {
  const [objectiveType, setObjectiveType] = useState("Maximize");
  const [objectiveExpression, setObjectiveExpression] = useState("");
  const [constraints, setConstraints] = useState([
    { x1: "10", x2: "5", relation: "<=", rhs: "2000" },
    { x1: "20", x2: "50", relation: "<=", rhs: "8000" },
  ]);
  const [submittedData, setSubmittedData] = useState({
    objectiveType: "Maximize",
    objectiveExpression: "",
    constraints: [],
  });
  const [errors, setErrors] = useState([]);

  const graphResult = useMemo(
    () =>
      computeGraphSolution(
        submittedData.objectiveType,
        submittedData.objectiveExpression,
        submittedData.constraints,
      ),
    [submittedData],
  );

  const simplexResult = useMemo(
    () =>
      computeSimplex(
        submittedData.objectiveType,
        submittedData.objectiveExpression,
        submittedData.constraints,
      ),
    [submittedData],
  );

  const validateForm = () => {
    const nextErrors = [];

    if (!objectiveExpression.trim()) {
      nextErrors.push("Fungsi tujuan tidak boleh kosong.");
    }

    constraints.forEach((constraint, index) => {
      const hasEmptyCoefficients =
        !constraint.x1.trim() ||
        !constraint.x2.trim() ||
        !constraint.relation.trim();
      const hasEmptyRhs = !constraint.rhs.trim();

      if (hasEmptyCoefficients) {
        nextErrors.push(
          `Kendala ${index + 1} belum lengkap. Semua koefisien dan relasi harus diisi.`,
        );
      }

      if (hasEmptyRhs) {
        nextErrors.push(
          `Nilai RHS untuk kendala ${index + 1} tidak boleh kosong.`,
        );
      }
    });

    setErrors(nextErrors);
    return nextErrors.length === 0;
  };

  const handleCalculate = () => {
    if (!validateForm()) {
      return;
    }

    setErrors([]);
    setSubmittedData({
      objectiveType,
      objectiveExpression,
      constraints,
    });
  };

  const handleConstraintChange = (index, field, value) => {
    const nextConstraints = [...constraints];
    nextConstraints[index] = {
      ...nextConstraints[index],
      [field]: value,
    };
    setConstraints(nextConstraints);
  };

  const addConstraint = () => {
    setConstraints([
      ...constraints,
      { x1: "", x2: "", relation: "<=", rhs: "" },
    ]);
  };

  const removeConstraint = () => {
    if (constraints.length <= 1) {
      return;
    }
    setConstraints(constraints.slice(0, constraints.length - 1));
  };

  return (
    <div className="app">
      <Header />

      <main className="dashboard-grid">
        <div className="section-group left-column">
          <ObjectiveForm
            objectiveType={objectiveType}
            objectiveExpression={objectiveExpression}
            onObjectiveTypeChange={setObjectiveType}
            onObjectiveExpressionChange={setObjectiveExpression}
            onCalculate={handleCalculate}
            errors={errors}
          />
          <ConstraintTable
            constraints={constraints}
            onConstraintChange={handleConstraintChange}
            onAddConstraint={addConstraint}
            onRemoveConstraint={removeConstraint}
          />
          <SimplexSection simplexResult={simplexResult} />
        </div>

        <div className="section-group right-column">
          <ResultPanel
            submittedData={submittedData}
            graphResult={graphResult}
            simplexResult={simplexResult}
          />
          <GraphCanvas graphResult={graphResult} />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
