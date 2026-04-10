import type {
    CalculateCabinetRequest,
    CalculateCabinetResponse,
} from '../types/cabinet';

/**
 * Get the API base URL from environment variables or use the default.
 * Set VITE_API_URL in your .env file to override the default.
 */
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

/**
 * Calculate cabinet dimensions and generate cut list.
 * @param payload - Cabinet dimensions and configuration
 * @returns Cabinet calculation response with parts and export data
 * @throws {Error} If the API request fails or returns an error
 */
export async function calculateCabinet(
  payload: CalculateCabinetRequest,
): Promise<CalculateCabinetResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/cabinet/calculate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      // Parse error response if available
      const errorBody = await response.json().catch(() => null);
      const errorMessage = errorBody?.message || getErrorMessage(response.status);
      throw new Error(errorMessage);
    }

    return response.json();
  } catch (err) {
    // Handle network errors
    if (err instanceof Error) {
      throw err;
    }
    throw new Error('Network error: Unable to reach the backend');
  }
}

/**
 * Map HTTP status codes to user-friendly error messages.
 */
function getErrorMessage(status: number): string {
  switch (status) {
    case 400:
      return 'Invalid cabinet dimensions. Please check your inputs.';
    case 500:
      return 'Server error. Please try again later.';
    case 503:
      return 'Backend is unavailable. Make sure it is running.';
    default:
      return `Failed to calculate cabinet (Error ${status})`;
  }
}