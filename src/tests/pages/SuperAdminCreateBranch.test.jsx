import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import SuperAdminCreateBranch from "../../pages/superadmin/SuperAdminCreateBranch";
import { createSuperBranch } from "../../api/superAdminApi";

jest.mock("../../api/superAdminApi", () => ({
  createSuperBranch: jest.fn(),
}));

describe("SuperAdminCreateBranch", () => {
  test("creates branch successfully", async () => {
    createSuperBranch.mockResolvedValueOnce({});

    render(<SuperAdminCreateBranch />);

    fireEvent.change(screen.getByRole("spinbutton"), {
      target: { value: "1" },
    });

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Chennai" },
    });

    fireEvent.click(screen.getByRole("button", { name: /create/i }));

    await waitFor(() => {
      expect(createSuperBranch).toHaveBeenCalledWith({
        branchId: 1,
        branchName: "Chennai",
      });
    });

    // ✅ Minimal assertion (NO jest-dom needed)
    expect(
      screen.getByText(/branch created successfully/i)
    ).toBeTruthy();
  });
});