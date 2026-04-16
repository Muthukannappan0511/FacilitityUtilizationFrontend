import { render, screen, fireEvent } from "@testing-library/react";
import RoomCreateForm from "../../components/RoomCreateForm";
jest.mock("../../api/branchAdminApi", () => ({
  createRoom: jest.fn(),
}));

describe("RoomCreateForm", () => {
  test("shows validation error when Room Code is missing", () => {
    render(<RoomCreateForm onCreated={jest.fn()} />);

    
    fireEvent.click(
      screen.getByRole("button", { name: /create room/i })
    );
    expect(
      screen.getByText(/room code is required/i)
    ).toBeTruthy();
  });
});