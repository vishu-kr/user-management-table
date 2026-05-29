import { useEffect, useState } from "react";
import { fetchUsers } from "./services/api";

function App() {
  const [users, setUsers] = useState([]);
  const [searchWord, setSearchWord] = useState("");
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [sortOption, setSortOption] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getUsers = async () => {
      try {
        setLoading(true);

        const res = await fetchUsers();

        setUsers(res);

        const uniqueCities = [
          ...new Set(
            res.map((user) => user.address.city)
          ),
        ];

        setCities(uniqueCities);

      } catch (err) {
        setError("Something went wrong while fetching users");
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  const finalUsers = users
    .filter((user) => {
      return (
        user.name
          .toLowerCase()
          .includes(searchWord.toLowerCase()) ||
        user.email
          .toLowerCase()
          .includes(searchWord.toLowerCase())
      );
    })
    .filter((user) => {
      return selectedCity
        ? user.address.city === selectedCity
        : true;
    })
    .sort((a, b) => {
      if (sortOption === "A-Z") {
        return a.name.localeCompare(b.name);
      }

      if (sortOption === "Z-A") {
        return b.name.localeCompare(a.name);
      }

      return 0;
    });

  if (loading) {
    return <h2>Loading users...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Management Table</h1>

      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "20px",
        }}
      >
        <div>
          <input
            type="text"
            placeholder="Search by name or email"
            value={searchWord}
            onChange={(e) =>
              setSearchWord(e.target.value)
            }
          />
        </div>

        <div>
          <label>
            Sort By:{" "}
            <select
              value={sortOption}
              onChange={(e) =>
                setSortOption(e.target.value)
              }
            >
              <option value="">
                Select One
              </option>

              <option value="A-Z">
                A-Z
              </option>

              <option value="Z-A">
                Z-A
              </option>
            </select>
          </label>
        </div>

        <div>
          <label>
            Filter By City:{" "}
            <select
              value={selectedCity}
              onChange={(e) =>
                setSelectedCity(e.target.value)
              }
            >
              <option value="">
                All Cities
              </option>

              {cities.map((city) => (
                <option
                  key={city}
                  value={city}
                >
                  {city}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {finalUsers.length === 0 ? (
        <h3>No users found</h3>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{
            borderCollapse: "collapse",
            width: "100%",
          }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Company Name</th>
              <th>City</th>
            </tr>
          </thead>

          <tbody>
            {finalUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.company.name}</td>
                <td>{user.address.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
