import { render, screen } from "@testing-library/react";
import RoomCreateForm from "../../components/RoomCreateForm";

/* ✅ Mock API */
jest.mock("../../api/branchAdminApi", () => ({
  createRoom: jest.fn(),
}));

describe("RoomCreateForm", () => {
  test("renders RoomCreateForm", () => {
    render(<RoomCreateForm onCreated={jest.fn()} />);

    expect(
      screen.getByText(/room creation/i)
    ).toBeTruthy();
  });
});