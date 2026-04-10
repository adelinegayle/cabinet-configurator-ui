import type { CalculateCabinetResponse } from '../types/cabinet';

interface ExportPanelProps {
  payload: CalculateCabinetResponse['exportPayload'];
}

export default function ExportPanel({ payload }: ExportPanelProps) {
  if (!payload) {
    return null;
  }

  return (
    <div>
      <h2 className="export-title">Export Payload</h2>
      <pre className="export-box">{JSON.stringify(payload, null, 2)}</pre>
    </div>
  );
}