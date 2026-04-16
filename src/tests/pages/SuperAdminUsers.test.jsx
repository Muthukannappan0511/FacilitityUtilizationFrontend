import api from "../../api/api";
import {
  getSuperBranches,
  getSuperUsers,
  createSuperUser,
  updateSuperUser,
  deleteSuperUser,
} from "../../api/superAdminApi";

jest.mock("../../api/api", () => ({
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  delete: jest.fn(),
}));

describe("superAdminApi", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("getSuperBranches returns data", async () => {
    api.get.mockResolvedValueOnce({ data: ["branch1"] });

    const result = await getSuperBranches();

    expect(api.get).toHaveBeenCalledWith("/api/super/branches");
    expect(result).toEqual(["branch1"]);
  });

  test("getSuperUsers returns data", async () => {
    api.get.mockResolvedValueOnce({ data: ["user1"] });

    const result = await getSuperUsers();

    expect(api.get).toHaveBeenCalledWith("/api/super/users");
    expect(result).toEqual(["user1"]);
  });

  test("createSuperUser returns data", async () => {
    const payload = { name: "John" };
    api.post.mockResolvedValueOnce({ data: { id: 1 } });

    const result = await createSuperUser(payload);

    expect(api.post).toHaveBeenCalledWith("/api/super/users", payload);
    expect(result).toEqual({ id: 1 });
  });

  test("updateSuperUser returns data", async () => {
    api.put.mockResolvedValueOnce({ data: { success: true } });

    const result = await updateSuperUser(5, { name: "Updated" });

    expect(api.put).toHaveBeenCalledWith(
      "/api/super/users/5",
      { name: "Updated" }
    );
    expect(result).toEqual({ success: true });
  });

  test("deleteSuperUser returns data", async () => {
    api.delete.mockResolvedValueOnce({ data: { deleted: true } });

    const result = await deleteSuperUser(10);

    expect(api.delete).toHaveBeenCalledWith("/api/super/users/10");
    expect(result).toEqual({ deleted: true });
  });
});