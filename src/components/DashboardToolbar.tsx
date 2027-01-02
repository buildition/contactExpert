
type DashboardToolbarProps = {
  searchProfession: string;
  onSearchChange: (value: string) => void;
};

function DashboardToolbar({
  searchProfession,
  onSearchChange,
}: DashboardToolbarProps) {
  return (
    <div className="contacts-toolbar">
      <div className="profession-search">
        <input
          type="text"
          placeholder="Search by profession..."
          value={searchProfession}
          onChange={(event) => onSearchChange(event.target.value)}
        />

        {searchProfession && (
          <button
            type="button"
            className="clear-search"
            onClick={() => onSearchChange("")}
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

export default DashboardToolbar;
