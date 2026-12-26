import { flagOf, isAdminLinked, locationOf } from "../../Pages/Dashboard/Pages/Admin/AdminIps/ips";

describe("admin ips helpers", () => {
  it("builds the flag emoji of a country code", () => {
    expect(flagOf("FR")).toBe("🇫🇷");
    expect(flagOf("be")).toBe("🇧🇪");
    expect(flagOf("")).toBe("");
    expect(flagOf("FRA")).toBe("");
    expect(flagOf(undefined)).toBe("");
  });

  it("joins the location without repeating the region", () => {
    expect(locationOf({ city: "Paris", region: "Île-de-France", country: "France" })).toBe("Paris, Île-de-France, France");
    expect(locationOf({ city: "Berlin", region: "Berlin", country: "Germany" })).toBe("Berlin, Germany");
    expect(locationOf(null)).toBe("");
  });

  it("detects an ip used by an admin account", () => {
    expect(isAdminLinked({ users: [{ is_admin: false }, { is_admin: true }] })).toBe(true);
    expect(isAdminLinked({ users: [{ is_admin: false }] })).toBe(false);
    expect(isAdminLinked({})).toBe(false);
  });
});
