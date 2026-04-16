import { render, screen, fireEvent } from "@testing-library/react";
import EmployeeDashboard from "../../pages/employee/EmployeeDashboard";

jest.mock("../../api/employeeApi", () => ({
  suggestRooms: jest.fn(),
  createBooking: jest.fn(),
}));

describe("EmployeeDashboard", () => {
  test("shows validation message when date and time are missing", () => {
    render(<EmployeeDashboard />);

    fireEvent.click(
      screen.getByRole("button", { name: /search rooms/i })
    );

    
    expect(
      screen.getByText(/date and time are required/i)
    ).toBeTruthy();
  });
});