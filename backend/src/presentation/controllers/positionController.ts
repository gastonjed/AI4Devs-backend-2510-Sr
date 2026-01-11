import { Request, Response } from 'express';
import { getCandidatesForPosition, PositionNotFoundError } from '../../application/services/positionService';

export const getPositionCandidates = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid position ID format' });
        }

        const candidates = await getCandidatesForPosition(id);
        res.json(candidates);
    } catch (error) {
        if (error instanceof Error && error.name === 'PositionNotFoundError') {
            return res.status(404).json({ error: error.message });
        }

        console.error('Error fetching candidates for position:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
