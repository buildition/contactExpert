import { useEffect, useState, useCallback } from "react";
import {
  fetchContacts,
  postContactApi,
} from "../services/contactApi";


import type { RowData } from "../types/contact";
export type { RowData } from "../types/contact";

type UseContactsProps = {
  apiUrl: string;
  userContact: string;
  userName: string;
  sessionToken: string;
};

type ApiResponse = {
  success?: boolean;
  message?: string;
};

const HIDDEN_ADD_FIELDS = [
  "contactrequestownerid",
  "contactdisplay",
  "contactrequeststatus",
  "isverified",
  "verifiedbyname",
];

const isHiddenAddField = (header: string) =>
  HIDDEN_ADD_FIELDS.includes(
    header.trim().toLowerCase().replace(/[\s_-]/g, "")
  );

export function useContacts({
  apiUrl,
  userContact,
  sessionToken,
}: UseContactsProps) {
  const [rows, setRows] = useState<RowData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editRow, setEditRow] = useState<RowData>({});
  const [isAdding, setIsAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showAddPopup, setShowAddPopup] = useState(false);

  const [duplicateContact, setDuplicateContact] = useState(false);
  const [nameError, setNameError] = useState("");
  const [contactError, setContactError] = useState("");

  const headers = Object.keys(rows[0] ?? editRow);

  // Fetch contacts from Google Sheet
// Fetch contacts from Google Sheet
// Fetch and refresh contacts from Google Sheet
const refreshContacts = useCallback(async () => {
  try {
    setError("");

    const data = await fetchContacts<RowData>(
      apiUrl,
      sessionToken
    );

    setRows(data);
    return data;
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Something went wrong while loading data.";

    setError(message);
    throw err;
  }
}, [apiUrl, sessionToken]);

// Initial contacts loading
useEffect(() => {
  let isMounted = true;

  async function loadContacts() {
    try {
      setLoading(true);
      setError("");

      const data = await fetchContacts<RowData>(
        apiUrl,
        sessionToken
      );

      if (isMounted) {
        setRows(data);
      }
    } catch (err) {
      if (isMounted) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading data."
        );
      }
    } finally {
      if (isMounted) {
        setLoading(false);
      }
    }
  }

  loadContacts();

  return () => {
    isMounted = false;
  };
}, [apiUrl, sessionToken]);

  // Contact column helpers
  const getContactHeader = (row: RowData) =>
    Object.keys(row).find((header) =>
      [
        "contact",
        "contactnumber",
        "mobile",
        "mobilenumber",
        "phone",
        "phonenumber",
      ].includes(header.trim().toLowerCase().replace(/[\s\_-]/g, ""))
    );

  const normalizeContact = (value: unknown) =>
    String(value ?? "").replace(/\D/g, "");

  const getOwnerHeader = (row: RowData) =>
    Object.keys(row).find(
      (header) =>
        header.trim().toLowerCase().replace(/\s+/g, "") === "addedby"
    );

const getRowContact = useCallback((row: RowData): string => {
  const contactHeader = Object.keys(row).find((header) =>
    [
      "contact",
      "contactnumber",
      "mobile",
      "mobilenumber",
      "phone",
      "phonenumber",
    ].includes(header.trim().toLowerCase().replace(/[\s_-]/g, ""))
  );

  return contactHeader
    ? String(row[contactHeader] ?? "").replace(/\D/g, "")
    : "";
}, []);

  const isAddedByCurrentUser = (row: RowData) => {
    const ownerHeader = getOwnerHeader(row);
    if (!ownerHeader) return false;

    const addedBy = String(row[ownerHeader] ?? "");
    const ownerNumbers = addedBy.match(/\(?(\d{10})\)?/g) || [];

    return ownerNumbers.some(
      (owner) => normalizeContact(owner) === normalizeContact(userContact)
    );
  };

  const isContactHeader = (header: string) =>
    [
      "contact",
      "contactnumber",
      "mobile",
      "mobilenumber",
      "phone",
      "phonenumber",
    ].includes(header.trim().toLowerCase().replace(/[\s\_-]/g, ""));

  const isNameHeader = (header: string) =>
    header.trim().toLowerCase() === "name";

  // Open Add Contact popup
const handleAdd = () => {
  setError("");
  setDuplicateContact(false);

  if (rows.length === 0) {
    setError("No column headers are available.");
    return;
  }

  const currentHeaders = Object.keys(rows[0]);
  const newRow: RowData = {};

  currentHeaders.forEach((header) => {
    newRow[header] = "";
  });

  // Backend will manage AddedBy.
  setEditRow(newRow);
  setEditingIndex(null);
  setIsAdding(true);
  setShowAddPopup(true);
  setNameError("");
  setContactError("");
};

  // Open Edit Contact popup
  const handleEdit = (originalIndex: number) => {
    setError("");
    setEditingIndex(originalIndex);
    setEditRow({ ...rows[originalIndex] });
    setIsAdding(false);
    setShowAddPopup(true);
  };

  // Update popup field values and validate
  const handleChange = (header: string, value: string) => {
    if (isNameHeader(header)) {
      if (value.length > 50) {
        setNameError("Name cannot exceed 50 characters.");
        return;
      }

      setNameError(
        value.length > 0 && !/^[A-Za-z\s]+$/.test(value)
          ? "Name should contain letters only."
          : ""
      );
    }

    if (isContactHeader(header)) {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      value = digitsOnly;

      if (digitsOnly.length > 0 && !/^[6-9]\d{9}$/.test(digitsOnly)) {
        setContactError(
          digitsOnly.length < 10
            ? "Please enter a valid 10-digit mobile number."
            : "Mobile number must start with 6, 7, 8, or 9."
        );
      } else {
        setContactError("");
      }
    }

    setEditRow((previous) => ({
      ...previous,
      [header]: value,
    }));

    // Check duplicate mobile number only while adding
    if (isAdding && isContactHeader(header)) {
      const enteredContact = normalizeContact(value);

      if (enteredContact.length === 10) {
        const contactHeader = Object.keys(rows[0] || {}).find((column) =>
          isContactHeader(column)
        );

        const alreadyExists = rows.some((row) => {
          const existingContact = normalizeContact(
            contactHeader ? row[contactHeader] : ""
          );
          return existingContact === enteredContact;
        });

        setDuplicateContact(alreadyExists);
      } else {
        setDuplicateContact(false);
      }
    }
  };

const isRequiredField = (header: string) => {
  const normalized = header
    .trim()
    .toLowerCase()
    .replace(/[\s_-]/g, "");

  const optionalFields = [
    "description",
    "email",
    "emailaddress",
    "addedby",
    "contactvisibletoall",
  ];

  if (isHiddenAddField(header)) return false;

  return !optionalFields.includes(normalized);
};

  const isFormValid = () => {
    if (!isAdding) return true;

    const requiredFieldsValid = headers
      .filter(isRequiredField)
      .every((header) => String(editRow[header] ?? "").trim() !== "");

    const contactHeader = headers.find(isContactHeader);
    const contact = contactHeader
      ? normalizeContact(editRow[contactHeader])
      : "";

    const validContact = /^[6-9]\d{9}$/.test(contact);

    return requiredFieldsValid && validContact && !duplicateContact;
  };

const handleSave = async () => {
  if (saving) return;

  if (isAdding && duplicateContact) {
    setError("Mobile number already exists!");
    return;
  }

  if (!isAdding && editingIndex === null) return;

  setError("");

  if (isAdding) {
    const nameHeader = headers.find(isNameHeader);
    const contactHeader = headers.find(isContactHeader);

    const enteredName = nameHeader
      ? String(editRow[nameHeader] ?? "").trim()
      : "";

    const enteredContact = contactHeader
      ? normalizeContact(editRow[contactHeader])
      : "";

    if (!enteredName || !/^[A-Za-z\s]+$/.test(enteredName)) {
      setNameError("Please enter a valid name.");
      return;
    }

    if (enteredName.length > 50) {
      setNameError("Name cannot exceed 50 characters.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(enteredContact)) {
      setContactError("Please enter a valid 10-digit mobile number.");
      return;
    }
  }

  setSaving(true);

  try {
    const payload = isAdding
      ? {
          action: "add",
          sessionToken,
          row: Object.fromEntries(
            Object.entries(editRow).filter(
              ([key]) =>
                !isHiddenAddField(key) &&
                key.trim().toLowerCase() !== "addedby"
            )
          ),
        }
      : {
          action: "update",
          sessionToken,
          index: editingIndex,
          row: editRow,
        };

    const result = await postContactApi<ApiResponse>(
      apiUrl,
      payload
    );

    if (!result?.success) {
      throw new Error(
        result?.message || "The server could not save the contact."
      );
    }

    // Always fetch the latest server data.
    await refreshContacts();

    setEditingIndex(null);
    setEditRow({});
    setIsAdding(false);
    setShowAddPopup(false);
    setDuplicateContact(false);
    setNameError("");
    setContactError("");

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to save the contact. Please try again."
    );
  } finally {
    setSaving(false);
  }
};

  const handleCancel = () => {
    setEditingIndex(null);
    setEditRow({});
    setIsAdding(false);
    setShowAddPopup(false);
    setError("");
    setNameError("");
    setContactError("");
  };

  // Delete contact
const handleDelete = async (originalIndex: number) => {
  if (saving) return;

  const confirmed = window.confirm(
    "Are you sure you want to remove this contact from My Contacts?"
  );

  if (!confirmed) return;

  const contact = getRowContact(rows[originalIndex]);

  if (!contact) {
    setError("Contact number not found.");
    return;
  }

  setError("");
  setSaving(true);

  try {
    const result = await postContactApi<ApiResponse>(
      apiUrl,
      {
        action: "delete",
        sessionToken,
        contact,
      }
    );

    if (!result?.success) {
      throw new Error(
        result?.message || "Unable to remove this contact."
      );
    }

    await refreshContacts();

    setError("");
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to remove the contact. Please try again."
    );
  } finally {
    setSaving(false);
  }
};

  return {
    rows,
    loading,
    error,
    setError,
    headers,
    editingIndex,
    editRow,
    isAdding,
    saving,
    showAddPopup,
    duplicateContact,
    nameError,
    contactError,
    handleAdd,
    handleEdit,
    handleChange,
    handleSave,
    handleCancel,
    handleDelete,
    isRequiredField,
    isFormValid,
    isContactHeader,
    isNameHeader,
    getContactHeader,
    normalizeContact,
    getOwnerHeader,
    getRowContact,
    isAddedByCurrentUser,
    refreshContacts,
  };
}