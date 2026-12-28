
import {
  postContactApi,
  type ApiResponse,
} from "./contactApi";

export type ExpertPerson = {
  name: string;
  profession: string;
  contact?: string;
};

export type ExpertListResponse = ApiResponse & {
  contacts?: string[];
};

export type ExpertPeopleResponse = ApiResponse & {
  people?: ExpertPerson[];
};

export type ExpertCountResponse = ApiResponse & {
  count?: number;
};

/**
 * Get expert count
 */

/**
 * Get expert count using PublicID or contact number
 */
export async function fetchExpertCount(
  apiUrl: string,
  sessionToken: string,
  expertContact?: string,
  ownerPublicId?: string
): Promise<ExpertCountResponse> {
  return postContactApi<ExpertCountResponse>(apiUrl, {
    action: "getExpertCount",
    sessionToken,
    expertContact,
    ownerPublicId,
  });
}


/**
 * Get logged-in user's Expert List
 */
export async function fetchExpertList(
  apiUrl: string,
  sessionToken: string
): Promise<ExpertListResponse> {
  return postContactApi<ExpertListResponse>(apiUrl, {
    action: "getExpertList",
    sessionToken,
  });
}

/**
 * Get people who added a particular expert
 */
export async function fetchExpertAddedPeople(
  apiUrl: string,
  sessionToken: string,
  expertContact?: string,
  ownerPublicId?: string
): Promise<ExpertPeopleResponse> {
  return postContactApi<ExpertPeopleResponse>(apiUrl, {
    action: "getExpertAddedPeople",
    sessionToken,
    expertContact,
    ownerPublicId,
  });
}

/**
 * Add expert to logged-in user's Expert List
 */
export async function addExpert(
  apiUrl: string,
  sessionToken: string,
  expertContact: string
): Promise<ApiResponse> {
  return postContactApi<ApiResponse>(apiUrl, {
    action: "addToExpertList",
    sessionToken,
    expertContact,
  });
}

/**
 * Remove expert from logged-in user's Expert List
 */
export async function removeExpert(
  apiUrl: string,
  sessionToken: string,
  expertContact: string
): Promise<ApiResponse> {
  return postContactApi<ApiResponse>(apiUrl, {
    action: "removeFromExpertList",
    sessionToken,
    expertContact,
  });
}
