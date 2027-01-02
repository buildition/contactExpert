import type { ReactNode } from "react";
import DashboardToolbar from "../components/DashboardToolbar";

type MyContactsProps = {
  searchProfession: string;
  onSearchChange: (value: string) => void;
  onAddContact: () => void;
  disabled: boolean;
  children: ReactNode;
};

function MyContacts({
  searchProfession,
  onSearchChange,
  onAddContact,
  disabled,
  children,
}: MyContactsProps) {
  return (
    <div className="my-contacts-page">
      <div className="contacts-page-heading">
        <h2>My Contacts</h2>
        <button
          type="button"
          className="add-contact-btn"
          onClick={onAddContact}
          disabled={disabled}
        >
          + Add Contact
        </button>
      </div>

      <DashboardToolbar
        searchProfession={searchProfession}
        onSearchChange={onSearchChange}
      />

      {children}
    </div>
  );
}

export default MyContacts;
