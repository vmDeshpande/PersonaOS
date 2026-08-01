import { IdentityProfile } from "./types";

export function mergeIdentity(
  previous: IdentityProfile = {},
  extracted: IdentityProfile,
): IdentityProfile {
  return {
    ...previous,

    ...extracted,

    skills: extracted.skills?.length ? extracted.skills : previous.skills,

    programmingLanguages: extracted.programmingLanguages?.length
      ? extracted.programmingLanguages
      : previous.programmingLanguages,

    learningStyle: extracted.learningStyle?.length
      ? extracted.learningStyle
      : previous.learningStyle,

    interests: extracted.interests?.length
      ? extracted.interests
      : previous.interests,

    strengths: extracted.strengths?.length
      ? extracted.strengths
      : previous.strengths,

    weaknesses: extracted.weaknesses?.length
      ? extracted.weaknesses
      : previous.weaknesses,

    preferredResources: extracted.preferredResources?.length
      ? extracted.preferredResources
      : previous.preferredResources,

    distractions: extracted.distractions?.length
      ? extracted.distractions
      : previous.distractions,
  };
}
