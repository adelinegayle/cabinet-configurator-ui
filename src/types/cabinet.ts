export interface CalculateCabinetRequest {
  projectName: string;
  width: number;
  height: number;
  depth: number;
  boardThickness: number;
}

export interface CabinetPart {
  name: string;
  width: number;
  height: number;
  thickness: number;
  quantity: number;
  materialArea: number;
}

export interface CalculateCabinetResponse {
  projectName: string;
  dimensions: {
    width: number;
    height: number;
    depth: number;
    boardThickness: number;
  };
  totalMaterialArea: number;
  parts: CabinetPart[];
  exportPayload: {
    projectName: string;
    totalMaterialArea: number;
    parts: CabinetPart[];
  };
}