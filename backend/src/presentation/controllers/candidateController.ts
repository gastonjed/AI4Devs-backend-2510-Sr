import { Request, Response } from 'express';
import {
    addCandidate,
    findCandidateById,
    updateCandidateStage,
    CandidateNotFoundError,
    ApplicationNotFoundError,
    InvalidInterviewStepError,
} from '../../application/services/candidateService';

export const addCandidateController = async (req: Request, res: Response) => {
    try {
        const candidateData = req.body;
        const candidate = await addCandidate(candidateData);
        res.status(201).json({ message: 'Candidate added successfully', data: candidate });
    } catch (error: unknown) {
        if (error instanceof Error) {
            res.status(400).json({ message: 'Error adding candidate', error: error.message });
        } else {
            res.status(400).json({ message: 'Error adding candidate', error: 'Unknown error' });
        }
    }
};

export const getCandidateById = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }
        const candidate = await findCandidateById(id);
        if (!candidate) {
            return res.status(404).json({ error: 'Candidate not found' });
        }
        res.json(candidate);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const updateCandidateStageController = async (req: Request, res: Response) => {
    try {
        const candidateId = parseInt(req.params.id);
        if (isNaN(candidateId)) {
            return res.status(400).json({ error: 'Invalid candidate ID format' });
        }

        const { positionId, newInterviewStepId } = req.body;

        if (positionId === undefined || positionId === null) {
            return res.status(400).json({ error: 'positionId is required' });
        }

        if (newInterviewStepId === undefined || newInterviewStepId === null) {
            return res.status(400).json({ error: 'newInterviewStepId is required' });
        }

        const parsedPositionId = parseInt(positionId);
        const parsedInterviewStepId = parseInt(newInterviewStepId);

        if (isNaN(parsedPositionId)) {
            return res.status(400).json({ error: 'Invalid positionId format' });
        }

        if (isNaN(parsedInterviewStepId)) {
            return res.status(400).json({ error: 'Invalid newInterviewStepId format' });
        }

        const result = await updateCandidateStage(
            candidateId,
            parsedPositionId,
            parsedInterviewStepId
        );

        res.json({
            message: 'Interview stage updated successfully',
            data: result,
        });
    } catch (error) {
        if (error instanceof Error) {
            if (error.name === 'CandidateNotFoundError') {
                return res.status(404).json({ error: error.message });
            }
            if (error.name === 'ApplicationNotFoundError') {
                return res.status(404).json({ error: error.message });
            }
            if (error.name === 'InvalidInterviewStepError') {
                return res.status(400).json({ error: error.message });
            }
        }

        console.error('Error updating candidate stage:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export { addCandidate };