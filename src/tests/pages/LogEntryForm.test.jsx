import { render, screen } from "@testing-library/react";
import LogEntryForm from "../../components/LogEntryForm";

jest.mock("../../api/branchAdminApi", () => ({
  getRooms: jest.fn().mockResolvedValue([]),
  createLog: jest.fn(),
}));

describe("LogEntryForm", () => {
  test("renders log entry form", () => {
    render(<LogEntryForm onLogged={jest.fn()} />);

    expect(
      screen.getByText(/enter logs \(book space\)/i)
    ).toBeTruthy();
  });
});
