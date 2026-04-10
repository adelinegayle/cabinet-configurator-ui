import { useState } from 'react';
import CabinetForm from './components/CabinetForm';
import CutListTable from './components/CutListTable';
import ExportPanel from './components/ExportPanel';
import CabinetScene from './components/CabinetScene';
import { calculateCabinet } from './services/cabinetApi';
import type {
  CalculateCabinetRequest,
  CalculateCabinetResponse,
} from './types/cabinet';
import './App.css';

function App() {
  const [result, setResult] = useState<CalculateCabinetResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleCalculate(data: CalculateCabinetRequest) {
    try {
      setLoading(true);
      setError('');

      const response = await calculateCabinet(data);
      setResult(response);
    } catch (err) {
      // Extract error message from Error object or use generic fallback
      const errorMessage = err instanceof Error ? err.message : 'Failed to calculate cabinet';
      setError(errorMessage);
      console.error('Cabinet calculation error:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <div className="app-container">
        <header className="page-header">
          <h1>Parametric 3D Cabinet Configurator</h1>
        </header>

        <section className="card">
          <h2 className="section-title">Cabinet Inputs</h2>
          <CabinetForm onSubmit={handleCalculate} loading={loading} />
        </section>

        {error && (
          <div className="error-banner">
            {error}
          </div>
        )}

        {result && (
          <>
            <section className="results-grid">
              <div className="card">
                <CabinetScene parts={result.parts} />
              </div>

              <div className="card">
                <h2 className="section-title">Summary</h2>

                <div className="summary-list">
                  <div className="summary-item">
                    <span className="summary-label">Project</span>
                    <span className="summary-value">{result.projectName}</span>
                  </div>

                  <div className="summary-item">
                    <span className="summary-label">Width</span>
                    <span className="summary-value">
                      {result.dimensions.width} mm
                    </span>
                  </div>

                  <div className="summary-item">
                    <span className="summary-label">Height</span>
                    <span className="summary-value">
                      {result.dimensions.height} mm
                    </span>
                  </div>

                  <div className="summary-item">
                    <span className="summary-label">Depth</span>
                    <span className="summary-value">
                      {result.dimensions.depth} mm
                    </span>
                  </div>

                  <div className="summary-item">
                    <span className="summary-label">Board Thickness</span>
                    <span className="summary-value">
                      {result.dimensions.boardThickness} mm
                    </span>
                  </div>

                  <div className="summary-item total">
                    <span className="summary-label">Total Material Area</span>
                    <span className="summary-value">
                      {result.totalMaterialArea} m²
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <section className="card">
              <CutListTable parts={result.parts} />
            </section>

            <section className="card">
              <ExportPanel payload={result.exportPayload} />
            </section>
          </>
        )}
      </div>
    </div>
  );
}

export default App;