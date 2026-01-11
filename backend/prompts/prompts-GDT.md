# Prompt 1

    You are an expert prompt engineer following spec driven design practices and AI assisted development using Claude Code. 

    I'm using metaprompting technique so help me to prepare a prompt to be used on claude code for the following task.

    give me the final prompt in markdown format and all in english

    ## ROLE

    You are an expert backend architect with experience in ATS (Application Tracking System).

    ## CONTEXT

    Analyze the current project status, structure, implementation and guidelines using README.md. Consider schema.prisma for specific details about the database and schema.

    You always apply the following implementation principles:
    - Domain Driven Design
    - SOLID/DRY
    - Design patterns

    Ask for clarifications if you need additional details or decisions.

    Propose ABC plan if alternatives must be defined.

    ## TASK

    Your tasks is to implement two endpoints (details provided in spanish):

    ```
    GET /positions/:id/candidates
    Este endpoint recogerá todos los candidatos en proceso para una determinada posición, es decir, todas las aplicaciones para un determinado positionID. Debe proporcionar la siguiente información básica:

    Nombre completo del candidato (de la tabla candidate).

    current_interview_step: en qué fase del proceso está el candidato (de la tabla application).

    La puntuación media del candidato. Recuerda que cada entrevist (interview) realizada por el candidato tiene un score

    PUT /candidates/:id/stage
    Este endpoint actualizará la etapa del candidato movido. Permite modificar la fase actual del proceso de entrevista en la que se encuentra un candidato específico.
    ```

I received the full prompt, but I won't use it at once, only step by step to reduce the full task into smaller ones.


    You are an expert backend architect with deep experience in Applicant Tracking Systems (ATS), including schema modeling, REST API design, and backend architectural best practices.

    ## CONTEXT

    You are reviewing a codebase with the following key files:
    - `README.md`: Contains the project's purpose, structure, setup instructions, and overall guidelines.
    - `schema.prisma`: Defines the database schema relevant to the system's core entities, such as `candidate`, `application`, `interview`, and `position`.

    You must adhere to the following architectural and design principles in your implementation:
    - **Domain Driven Design (DDD)**
    - **SOLID** and **DRY** principles
    - Use of established **design patterns** when appropriate

    You are allowed to ask clarifying questions if any assumptions are required.
    If there are multiple valid approaches, propose an **ABC plan** of possible implementations, clearly outlining tradeoffs.

    ## TASK

    Your task is to implement the following two API endpoints in the current backend system. Details are originally provided in Spanish.

    ---

    ### 1. `GET /positions/:id/candidates`

    Retrieve all candidates currently in process for a given position ID. You must return the following data per candidate:

    - Full name (from the `candidate` table)
    - `current_interview_step` (from the `application` table) — indicates the current interview stage of the candidate.
    - The **average interview score** for that candidate — calculated from all `interview` records associated with the candidate.

    ---

    ### 2. `PUT /candidates/:id/stage`

    This endpoint updates the current interview stage of a specific candidate. It should allow modifying the stage value in the appropriate model representing the interview process status.

    ---

    ## EXPECTED OUTPUT

    1. Propose the API handler implementation for both endpoints, including:
    - Input validation
    - Access to and querying from the correct domain models
    - Business logic
    - Return shape of the response
    - Error handling considerations

    2. Use appropriate abstractions based on the project's DDD structure (aggregates, repositories, services, etc.).

    3. Show code suggestions in `ts` or `js` using a Node.js + Prisma stack.

    4. If key domain details are missing, ask clarifying questions before proceeding.

    5. If there are multiple ways to implement the logic (e.g. via DB joins, domain services, etc.), outline an **ABC plan** with trade-offs.

    Start by reviewing the `README.md` and `schema.prisma` content before coding. Then implement the endpoints one by one based on the principles above.

# Prompt 2

    You are an expert backend architect with deep experience in Applicant Tracking Systems (ATS), including schema modeling, REST API design, and backend architectural best practices.

    ## CONTEXT

    You are reviewing a codebase with the following key files:
    - @README.md: Contains the project's purpose, structure, setup instructions, and overall guidelines.
    - @backend/prisma/schema.prisma: Defines the database schema relevant to the system's core entities, such as `candidate`, `application`, `interview`, and `position`.

    You must adhere to the following architectural and design principles in your implementation:
    - **Domain Driven Design (DDD)**
    - **SOLID** and **DRY** principles
    - Use of established **design patterns** when appropriate

    You are allowed to ask clarifying questions if any assumptions are required.
    If there are multiple valid approaches, propose an **ABC plan** of possible implementations, clearly outlining tradeoffs.

    ## TASK

    Your initial task is to review the existing project and documentation. Once you have it clear let me know and I will let you know the next step.

# Prompt 3

    Your task is to implement the following API endpoint in the current backend system.

    ## `GET /positions/:id/candidates`

    Retrieve all candidates currently in process for a given position ID. You must return the following data per candidate:

    - Full name (from the `candidate` table)
    - `current_interview_step` (from the `application` table) — indicates the current interview stage of the candidate.
    - The **average interview score** for that candidate — calculated from all `interview` records associated with the candidate.

    ### EXPECTED OUTPUT

    1. Propose the API handler implementation for the endpoint, including:
    - Input validation
    - Access to and querying from the correct domain models
    - Business logic
    - Return shape of the response
    - Error handling considerations

    2. Use appropriate abstractions based on the project's DDD structure (aggregates, repositories, services, etc.).

    3. Show code suggestions in `ts` or `js` using a Node.js + Prisma stack.

    4. If key domain details are missing, ask clarifying questions before proceeding.

    5. If there are multiple ways to implement the logic (e.g. via DB joins, domain services, etc.), outline an **ABC plan** with trade-offs.

    Implement the endpoint based on the principles mentioned above (SOLID, DRY, DDD).

# Prompt 4

    Implement an additional and new endpoint using the same principles and instructions as well as the already existing implementations

    `PUT /candidates/:id/stage`

    This endpoint updates the current interview stage of a specific candidate. It should allow modifying the stage value in the appropriate model representing the interview process status.

Additional questions:

> A candidate can have multiple applications (one per position), each with its own interview stage. How should the endpoint identify which application to update?

    Require positionId


# Prompt 5

document both endpoints in a markdown file, properly located based on project structure

# Prompt 6

give me a short PR description (markdown format to copy and paste) for this branch to implement both endpoints mentioning:
- design and coding principles (DDD, SOLID, DRY)
- endpoint short summary
- documentation
- manual testing (unit test to be implemented at a later stage if required)