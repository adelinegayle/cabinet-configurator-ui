import { useState } from 'react';
import type { CalculateCabinetRequest } from '../types/cabinet';

interface CabinetFormProps {
  onSubmit: (data: CalculateCabinetRequest) => void;
  loading: boolean;
}

export default function CabinetForm({
  onSubmit,
  loading,
}: CabinetFormProps) {
  const [formData, setFormData] = useState<CalculateCabinetRequest>({
    projectName: 'Base Cabinet A',
    width: 800,
    height: 720,
    depth: 560,
    boardThickness: 16,
  });

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === 'projectName' ? value : Number(value),
    }));
  }

  function validateFormData(): string | null {
    if (!formData.projectName.trim()) {
      return 'Project name is required';
    }
    if (formData.width <= 0 || formData.height <= 0 || formData.depth <= 0 || formData.boardThickness <= 0) {
      return 'All dimensions must be greater than 0';
    }
    return null;
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const validationError = validateFormData();
    if (validationError) {
      alert(validationError);
      return;
    }
    onSubmit(formData);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="projectName">Project Name</label>
          <input
            id="projectName"
            type="text"
            name="projectName"
            value={formData.projectName}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label htmlFor="width">Width (mm)</label>
          <input
            id="width"
            type="number"
            name="width"
            min="1"
            max="3000"
            value={formData.width}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="height">Height (mm)</label>
          <input
            id="height"
            type="number"
            name="height"
            min="1"
            max="3000"
            value={formData.height}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="depth">Depth (mm)</label>
          <input
            id="depth"
            type="number"
            name="depth"
            min="1"
            max="3000"
            value={formData.depth}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="boardThickness">Board Thickness (mm)</label>
          <input
            id="boardThickness"
            type="number"
            name="boardThickness"
            min="1"
            max="50"
            value={formData.boardThickness}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-actions">
        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? 'Calculating...' : 'Calculate Cabinet'}
        </button>
      </div>
    </form>
  );
}