export function validateInterviewConfig(config) {

    const errors = [];

    if (!config.language)
        errors.push("Language is required.");

    if (!config.interviewType)
        errors.push("Interview type is required.");

    if (!config.jobRole)
        errors.push("Job role is required.");

    if (!config.experience)
        errors.push("Experience level is required.");

    if (!config.difficulty)
        errors.push("Difficulty level is required.");

    if (!config.totalQuestions)
        errors.push("Number of questions is required.");

    return errors;

}