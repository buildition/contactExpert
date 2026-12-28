
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import type { RowData } from "./useContacts";

import {
  fetchExpertCount,
  fetchExpertList,
  fetchExpertAddedPeople,
  addExpert,
  removeExpert,
} from "../services/expertApi";

export type ExpertPerson = {
  name: string;
  profession: string;
  contact?: string;
};

type UseExpertListProps = {
  apiUrl: string;
  userContact: string;
  rows: RowData[];
  sessionToken: string;
  getRowContact: (row: RowData) => string;
};

export function useExpertList({
  apiUrl,
  userContact,
  sessionToken,
  rows,
  getRowContact,
}: UseExpertListProps) {
  const [expertContactIds, setExpertContactIds] = useState<string[]>([]);
  const [registeredPersonCount, setRegisteredPersonCount] = useState(1);
  const [expertCounts, setExpertCounts] = useState<Record<string, number>>({});

  const [showExpertPopup, setShowExpertPopup] = useState(false);
  const [selectedExpertName, setSelectedExpertName] = useState("");
  const [expertPeople, setExpertPeople] = useState<ExpertPerson[]>([]);
  const [expertPeopleLoading, setExpertPeopleLoading] = useState(false);

  // 1. Fetch logged-in user's registered-person count
  useEffect(() => {
    if (!userContact || !sessionToken) return;

    let isMounted = true;

    const fetchRegisteredPersonCount = async () => {
      try {
        const result = await fetchExpertCount(
          apiUrl,
          sessionToken,
          userContact
        );

        if (isMounted && result.success) {
          setRegisteredPersonCount(result.count ?? 1);
        }
      } catch (error) {
        if (isMounted) {
          console.error("Fetch registered person count error:", error);
        }
      }
    };

    fetchRegisteredPersonCount();

    return () => {
      isMounted = false;
    };
  }, [apiUrl, userContact, sessionToken]);

  // 2. Fetch expert counts for all contacts

// 2. Fetch expert counts for all contacts using PublicID
useEffect(() => {
  if (!sessionToken || rows.length === 0) {
    setExpertCounts({});
    return;
  }

  let isMounted = true;

  const fetchAllExpertCounts = async () => {
    try {
      const uniqueOwners = [
        ...new Map(
          rows
            .map((row) => ({
              publicId: String(row.ContactRequestOwnerId || "").trim(),
              contact: getRowContact(row),
            }))
            .filter((item) => item.publicId || item.contact)
            .map((item) => [
              item.publicId || item.contact,
              item,
            ])
        ).values(),
      ];

      const counts: Record<string, number> = {};

      await Promise.all(
        uniqueOwners.map(async ({ publicId, contact }) => {
          try {
            const result = await fetchExpertCount(
              apiUrl,
              sessionToken,
              publicId ? undefined : contact,
              publicId || undefined
            );

            if (result.success) {
              const key = publicId || contact;
              counts[key] = result.count ?? 0;
            }
          } catch (error) {
            console.error("Expert count error:", error);
          }
        })
      );

      if (isMounted) {
        setExpertCounts(counts);
      }
    } catch (error) {
      if (isMounted) {
        console.error("Fetch all expert counts error:", error);
      }
    }
  };

  fetchAllExpertCounts();

  return () => {
    isMounted = false;
  };
}, [apiUrl, rows, sessionToken, getRowContact]);


  // 3. Fetch logged-in user's Expert List
  useEffect(() => {
    if (!userContact || !sessionToken) return;

    let isMounted = true;

    const fetchUserExpertList = async () => {
      try {
        const result = await fetchExpertList(apiUrl, sessionToken);

        if (!isMounted) return;

        if (result.success) {
          setExpertContactIds(result.contacts || []);
        } else {
          console.error("Expert List error:", result.message);
        }
      } catch (error) {
        if (isMounted) {
          console.error("Fetch Expert List error:", error);
        }
      }
    };

    fetchUserExpertList();

    return () => {
      isMounted = false;
    };
  }, [apiUrl, userContact, sessionToken]);

  // 4. Open Expert People popup and fetch its people
// 4. Open Expert People popup and fetch its people
const handleExpertBadgeClick = async (
  row: RowData,
  event: MouseEvent
) => {
  event.preventDefault();
  event.stopPropagation();

  const expertContact = getRowContact(row);

  // Use PublicID for masked contacts
  const ownerPublicId = String(
    row.ContactRequestOwnerId || ""
  ).trim();

  // Continue if either contact or PublicID is available
  if (!expertContact && !ownerPublicId) {
    console.error("Expert identification missing:", row);
    return;
  }

  const nameHeader = Object.keys(row).find(
    (header) => header.trim().toLowerCase() === "name"
  );

  const expertName = nameHeader
    ? String(row[nameHeader] || "Expert")
    : "Expert";

  // Open the same popup for visible and masked contacts
  setSelectedExpertName(expertName);
  setExpertPeople([]);
  setShowExpertPopup(true);
  setExpertPeopleLoading(true);

  try {
    const result = await fetchExpertAddedPeople(
      apiUrl,
      sessionToken,
      expertContact || undefined,
      ownerPublicId || undefined
    );

    if (!result.success) {
      throw new Error(
        result.message || "Unable to fetch expert list."
      );
    }

    setExpertPeople(result.people || []);
  } catch (error) {
    console.error("Expert people fetch error:", error);

    alert(
      error instanceof Error
        ? error.message
        : "Unable to load Expert List."
    );
  } finally {
    setExpertPeopleLoading(false);
  }
};

  // 5. Add contact to logged-in user's Expert List
  const addToExpertList = async (row: RowData) => {
    const expertContact = getRowContact(row);

    if (!expertContact || !sessionToken) return;

    try {
      const result = await addExpert(
        apiUrl,
        sessionToken,
        expertContact
      );

      if (!result.success) {
        alert(result.message || "Unable to add to Expert List.");
        return;
      }

      setExpertContactIds((previous) =>
        previous.includes(expertContact)
          ? previous
          : [...previous, expertContact]
      );

      alert("Added to Expert List successfully.");
    } catch (error) {
      console.error("Add to Expert List error:", error);
      alert("Unable to add to Expert List. Please try again.");
    }
  };

  // 6. Remove contact from logged-in user's Expert List
  const removeFromExpertList = async (row: RowData) => {
    const expertContact = getRowContact(row);

    if (!expertContact || !sessionToken) return;

    try {
      const result = await removeExpert(
        apiUrl,
        sessionToken,
        expertContact
      );

      if (!result.success) {
        alert(result.message || "Unable to remove from Expert List.");
        return;
      }

      setExpertContactIds((previous) =>
        previous.filter((contact) => contact !== expertContact)
      );

      alert("Removed from Expert List successfully.");
    } catch (error) {
      console.error("Remove from Expert List error:", error);
      alert("Unable to remove from Expert List. Please try again.");
    }
  };

  return {
    expertContactIds,
    registeredPersonCount,
    expertCounts,
    showExpertPopup,
    setShowExpertPopup,
    selectedExpertName,
    expertPeople,
    expertPeopleLoading,
    handleExpertBadgeClick,
    addToExpertList,
    removeFromExpertList,
  };
}
