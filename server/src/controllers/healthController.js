import { buildHealthReport } from '../services/healthService.js';

export const getHealth = (_req, res) => {
  const { httpStatus, payload } = buildHealthReport();
  res.status(httpStatus).json(payload);
};
