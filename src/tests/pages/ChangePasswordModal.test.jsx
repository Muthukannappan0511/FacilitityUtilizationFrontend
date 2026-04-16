import { render, screen, fireEvent } from "@testing-library/react";
import ChangePasswordModal from "../../components/ChangePasswordModal";
jest.mock("../../auth/AuthService", () => ({
  changePassword: jest.fn(),
}));

describe("ChangePasswordModal", () => {
  test("shows validation error when password is too short", () => {
    render(
      <ChangePasswordModal open={true} onClose={jest.fn()} />
    );

    // Click submit without entering password
    fireEvent.click(
      screen.getByRole("button", { name: /submit/i })
    );

    expect(
      screen.getByText(/password must be at least 6 characters/i)
    ).toBeTruthy();
  });
});
