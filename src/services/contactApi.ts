
export type ApiResponse = {
  success?: boolean;
  message?: string;
  [key: string]: unknown;
};

export type PublicExpert = {
  name: string;
  profession: string;
  description: string;
  serviceLocation: string;
};

export type PublicExpertsResponse = ApiResponse & {
  rows?: PublicExpert[];
};

type FetchContactsResponse<T> = {
  success?: boolean;
  message?: string;
  rows?: T[];
};

// Contact request types
export type ContactRequestStatus =
  | "None"
  | "NotRequested"
  | "Pending"
  | "Accepted"
  | "Rejected";

export type ContactRequestStatusResponse = {
  success: boolean;
  status: ContactRequestStatus;
  message?: string;
};

export type PendingContactRequest = {
  requestId: string;
  requesterName: string;
  requesterProfession: string;
  requesterContact: string;
  requesterAddress: string;
  requesterDescription: string;
  status: "Pending";
  createdAt: string;
};

export type PendingContactRequestsResponse = {
  success: boolean;
  message?: string;
  requests: PendingContactRequest[];
};

export type AcceptedContactRequest = {
  requestId: string;
  requesterName: string;
  requesterProfession: string;
  requesterContact: string;
  requesterAddress: string;
  requesterDescription: string;
  status: "Accepted";
  createdAt: string;
};

export type AcceptedContactRequestsResponse = {
  success: boolean;
  message?: string;
  requests: AcceptedContactRequest[];
};

/**
 * Fetch contacts using authenticated POST API.
 */
export async function fetchContacts<T>(
  apiUrl: string,
  sessionToken: string
): Promise<T[]> {
  if (!sessionToken) {
    throw new Error("Your login session is missing. Please log in again.");
  }

  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify({
      action: "getContacts",
      sessionToken,
    }),
  });

  if (!response.ok) {
    throw new Error("Unable to fetch spreadsheet data.");
  }

  const result =
    (await response.json()) as FetchContactsResponse<T>;

  if (result.success === false) {
    throw new Error(result.message || "Unable to load contacts.");
  }

  if (!Array.isArray(result.rows)) {
    throw new Error("The API did not return a valid contact list.");
  }

  return result.rows;
}

/**
 * Common POST API function.
 */
export async function postContactApi<T = ApiResponse>(
  apiUrl: string,
  payload: Record<string, unknown>
): Promise<T> {
  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("The server request failed. Please try again.");
  }

  return (await response.json()) as T;
}

/**
 * Send contact number request.
 * Person B requests Person A's number.
 */
export async function sendContactRequest(
  apiUrl: string,
  sessionToken: string,
  ownerPublicId: string
): Promise<ContactRequestStatusResponse> {
  if (!sessionToken || !ownerPublicId) {
    throw new Error("Missing login session or contact owner.");
  }

  const result = await postContactApi<ContactRequestStatusResponse>(
    apiUrl,
    {
      action: "sendContactRequest",
      sessionToken,
      ownerPublicId,
    }
  );

  if (!result.success) {
    throw new Error(result.message || "Unable to send contact request.");
  }

  return result;
}

/**
 * Get pending contact requests received by logged-in user.
 * Person A uses this API.
 */
export async function getPendingContactRequests(
  apiUrl: string,
  sessionToken: string
): Promise<PendingContactRequest[]> {
  if (!sessionToken) {
    throw new Error("Your login session is missing.");
  }

  const result =
    await postContactApi<PendingContactRequestsResponse>(
      apiUrl,
      {
        action: "getPendingContactRequests",
        sessionToken,
      }
    );

  if (!result.success) {
    throw new Error(
      result.message || "Unable to fetch contact requests."
    );
  }

  return Array.isArray(result.requests) ? result.requests : [];
}

export const getAcceptedContactRequests = async (
  apiUrl: string,
  sessionToken: string
): Promise<AcceptedContactRequest[]> => {
  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify({
      action: "getAcceptedContactRequests",
      sessionToken,
    }),
  });

  const result: AcceptedContactRequestsResponse =
    await response.json();

  if (!result.success) {
    throw new Error(
      result.message || "Unable to load accepted contacts."
    );
  }

  return result.requests || [];
};

/**
 * Remove an accepted contact.
 * The contact owner (Person A) revokes Person B's access.
 */
export async function removeAcceptedContact(
  apiUrl: string,
  sessionToken: string,
  requestId: string
): Promise<ApiResponse> {
  if (!sessionToken || !requestId) {
    throw new Error("Missing session or request information.");
  }

  const result = await postContactApi<ApiResponse>(apiUrl, {
    action: "removeAcceptedContact",
    sessionToken,
    requestId,
  });

  if (!result.success) {
    throw new Error(
      result.message || "Unable to remove accepted contact."
    );
  }

  return result;
}


/**
 * Accept or reject contact number request.
 * Person A uses this API.
 */
export async function respondToContactRequest(
  apiUrl: string,
  sessionToken: string,
  requestId: string,
  decision: "Accepted" | "Rejected"
): Promise<ContactRequestStatusResponse> {
  if (!sessionToken || !requestId) {
    throw new Error("Missing session or request information.");
  }

  const result = await postContactApi<ContactRequestStatusResponse>(
    apiUrl,
    {
      action: "respondToContactRequest",
      sessionToken,
      requestId,
      decision,
    }
  );

  if (!result.success) {
    throw new Error(
      result.message || "Unable to process contact request."
    );
  }

  return result;
}

/**
 * Check request status for a particular contact.
 * Person B uses this API.
 */
export async function getContactRequestStatus(
  apiUrl: string,
  sessionToken: string,
  ownerPublicId: string
): Promise<ContactRequestStatusResponse> {
  if (!sessionToken || !ownerPublicId) {
    throw new Error("Missing login session or contact owner.");
  }

  const result = await postContactApi<ContactRequestStatusResponse>(
    apiUrl,
    {
      action: "getContactRequestStatus",
      sessionToken,
      ownerPublicId,
    }
  );

  if (!result.success) {
    throw new Error(
      result.message || "Unable to check request status."
    );
  }

  return result;
}

/**
 * Search registered experts publicly.
 * No login required.
 *
 * IMPORTANT:
 * The backend must return only public profile fields.
 * Never return actual contact numbers.
 */
export async function searchPublicExperts(
  apiUrl: string,
  search: string,
  location: string
): Promise<PublicExpert[]> {
  const result = await postContactApi<PublicExpertsResponse>(
    apiUrl,
    {
      action: "searchPublicExperts",
      search: search.trim(),
      location: location.trim(),
    }
  );

  if (!result.success) {
    throw new Error(
      result.message || "Unable to search experts."
    );
  }

  return Array.isArray(result.rows) ? result.rows : [];
}