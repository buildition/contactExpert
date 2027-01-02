
import type { ReactNode } from "react";
import DashboardToolbar from "../components/DashboardToolbar";

type ExpertListProps = {
  searchProfession: string;
  onSearchChange: (value: string) => void;
  children: ReactNode;
};

function ExpertList({
  searchProfession,
  onSearchChange,
  children,
}: ExpertListProps) {
  return (
    <div className="expert-list-page">
      <div className="contacts-page-heading">
        <h2>Expert List</h2>
      </div>

      <DashboardToolbar
        searchProfession={searchProfession}
        onSearchChange={onSearchChange}
      />

      {children}
    </div>
  );
}

export default ExpertList;
