import type { CabinetPart } from '../types/cabinet';

interface CutListTableProps {
  parts: CabinetPart[];
}

export default function CutListTable({ parts }: CutListTableProps) {
  if (!parts.length) {
    return null;
  }

  return (
    <div>
      <h2 className="table-title">Cut List</h2>

      <div className="table-wrapper">
        <table className="cut-list-table">
          <thead>
            <tr>
              <th>Part</th>
              <th>Width (mm)</th>
              <th>Height (mm)</th>
              <th>Thickness (mm)</th>
              <th>Quantity</th>
              <th>Material Area (m²)</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part) => (
              <tr key={part.name}>
                <td>{part.name}</td>
                <td>{part.width}</td>
                <td>{part.height}</td>
                <td>{part.thickness}</td>
                <td>{part.quantity}</td>
                <td>{part.materialArea}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}