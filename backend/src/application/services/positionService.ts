import { Position, PositionCandidate } from '../../domain/models/Position';

export class PositionNotFoundError extends Error {
    constructor(positionId: number) {
        super(`Position with id ${positionId} not found`);
        this.name = 'PositionNotFoundError';
        Object.setPrototypeOf(this, PositionNotFoundError.prototype);
    }
}

export const getCandidatesForPosition = async (positionId: number): Promise<PositionCandidate[]> => {
    const positionExists = await Position.exists(positionId);

    if (!positionExists) {
        throw new PositionNotFoundError(positionId);
    }

    return await Position.findCandidatesInProcess(positionId);
};
