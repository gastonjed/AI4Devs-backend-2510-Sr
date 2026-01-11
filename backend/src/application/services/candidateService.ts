import { Candidate } from '../../domain/models/Candidate';
import { Application } from '../../domain/models/Application';
import { validateCandidateData } from '../validator';
import { Education } from '../../domain/models/Education';
import { WorkExperience } from '../../domain/models/WorkExperience';
import { Resume } from '../../domain/models/Resume';

export class CandidateNotFoundError extends Error {
    constructor(candidateId: number) {
        super(`Candidate with id ${candidateId} not found`);
        this.name = 'CandidateNotFoundError';
        Object.setPrototypeOf(this, CandidateNotFoundError.prototype);
    }
}

export class ApplicationNotFoundError extends Error {
    constructor(candidateId: number, positionId: number) {
        super(`Application not found for candidate ${candidateId} and position ${positionId}`);
        this.name = 'ApplicationNotFoundError';
        Object.setPrototypeOf(this, ApplicationNotFoundError.prototype);
    }
}

export class InvalidInterviewStepError extends Error {
    constructor(interviewStepId: number) {
        super(`Interview step ${interviewStepId} is not valid for this application's interview flow`);
        this.name = 'InvalidInterviewStepError';
        Object.setPrototypeOf(this, InvalidInterviewStepError.prototype);
    }
}

export const addCandidate = async (candidateData: any) => {
    try {
        validateCandidateData(candidateData); // Validar los datos del candidato
    } catch (error: any) {
        throw new Error(error);
    }

    const candidate = new Candidate(candidateData); // Crear una instancia del modelo Candidate
    try {
        const savedCandidate = await candidate.save(); // Guardar el candidato en la base de datos
        const candidateId = savedCandidate.id; // Obtener el ID del candidato guardado

        // Guardar la educación del candidato
        if (candidateData.educations) {
            for (const education of candidateData.educations) {
                const educationModel = new Education(education);
                educationModel.candidateId = candidateId;
                await educationModel.save();
                candidate.education.push(educationModel);
            }
        }

        // Guardar la experiencia laboral del candidato
        if (candidateData.workExperiences) {
            for (const experience of candidateData.workExperiences) {
                const experienceModel = new WorkExperience(experience);
                experienceModel.candidateId = candidateId;
                await experienceModel.save();
                candidate.workExperience.push(experienceModel);
            }
        }

        // Guardar los archivos de CV
        if (candidateData.cv && Object.keys(candidateData.cv).length > 0) {
            const resumeModel = new Resume(candidateData.cv);
            resumeModel.candidateId = candidateId;
            await resumeModel.save();
            candidate.resumes.push(resumeModel);
        }
        return savedCandidate;
    } catch (error: any) {
        if (error.code === 'P2002') {
            // Unique constraint failed on the fields: (`email`)
            throw new Error('The email already exists in the database');
        } else {
            throw error;
        }
    }
};

export const findCandidateById = async (id: number): Promise<Candidate | null> => {
    try {
        const candidate = await Candidate.findOne(id); // Cambio aquí: pasar directamente el id
        return candidate;
    } catch (error) {
        console.error('Error al buscar el candidato:', error);
        throw new Error('Error al recuperar el candidato');
    }
};

export interface UpdateStageResult {
    applicationId: number;
    candidateId: number;
    positionId: number;
    previousInterviewStep: number;
    currentInterviewStep: number;
}

export const updateCandidateStage = async (
    candidateId: number,
    positionId: number,
    newInterviewStepId: number
): Promise<UpdateStageResult> => {
    // Verify candidate exists
    const candidate = await Candidate.findOne(candidateId);
    if (!candidate) {
        throw new CandidateNotFoundError(candidateId);
    }

    // Find the application for this candidate and position
    const application = await Application.findByCandidateAndPosition(candidateId, positionId);
    if (!application || !application.id) {
        throw new ApplicationNotFoundError(candidateId, positionId);
    }

    // Validate that the interview step belongs to the position's interview flow
    const isValidStep = await Application.isValidInterviewStepForApplication(
        application.id,
        newInterviewStepId
    );
    if (!isValidStep) {
        throw new InvalidInterviewStepError(newInterviewStepId);
    }

    const previousStep = application.currentInterviewStep;

    // Update the interview step
    const updatedApplication = await Application.updateInterviewStep(
        application.id,
        newInterviewStepId
    );

    return {
        applicationId: updatedApplication.id!,
        candidateId: candidateId,
        positionId: positionId,
        previousInterviewStep: previousStep,
        currentInterviewStep: newInterviewStepId,
    };
};
