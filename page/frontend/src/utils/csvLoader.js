import Papa from "papaparse";

/**
 * Fetches and parses a CSV file from the public directory.
 * @param {string} fileName - The name of the CSV file in /public/data/
 * @returns {Promise<Array>} - A promise that resolves to an array of objects
 */
export const fetchCsvData = async (fileName) => {
  try {
    const response = await fetch(`/data/${fileName}`);
    const reader = response.body.getReader();
    const result = await reader.read();
    const decoder = new TextDecoder("utf-8");
    const csv = decoder.decode(result.value);
    
    return new Promise((resolve, reject) => {
      Papa.parse(csv, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          resolve(results.data);
        },
        error: (error) => {
          reject(error);
        },
      });
    });
  } catch (error) {
    console.error(`Error loading CSV file ${fileName}:`, error);
    return [];
  }
};
