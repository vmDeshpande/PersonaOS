import { REQUIRED_FIELDS } from "./fields";
import { IdentityProfile } from "./types";

export function getMissingFields(
  identity: IdentityProfile
): string[] {
  return REQUIRED_FIELDS.filter((field) => {
    const value = identity[field];

    if (Array.isArray(value)) {
      return value.length === 0;
    }

    return value === undefined || value === null || value === "";
  });
}