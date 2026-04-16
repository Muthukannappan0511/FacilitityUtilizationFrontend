import { render, screen, waitFor } from "@testing-library/react";
import BranchAdminDashboard from "../../pages/branchadmin/BranchAdminDashboard";
import { getBranchSummary } from "../../api/branchAdminApi";

jest.mock("../../api/branchAdminApi", () => ({
  getBranchSummary: jest.fn(),
  getRooms: jest.fn(),
}));
jest.mock("../../components/StateCard", () => (props) => (
  <div>
    <span>{props.label}</span>
    <span>{props.value}</span>
  </div>
));

jest.mock("../../components/RoomCreateForm", () => () => (
  <div>RoomCreateForm</div>
));

describe("BranchAdminDashboard", () => {
  test("renders dashboard summary values", async () => {
    getBranchSummary.mockResolvedValueOnce({
      membersCount: 5,
      logsCount: 10,
      roomsCount: 3,
    });

    render(<BranchAdminDashboard />);

    await waitFor(() => {
      expect(screen.getByText("Branch Members")).toBeTruthy();
      expect(screen.getByText("5")).toBeTruthy();
      expect(screen.getByText("Logs Count")).toBeTruthy();
      expect(screen.getByText("10")).toBeTruthy();
      expect(screen.getByText("Rooms Count")).toBeTruthy();
      expect(screen.getByText("3")).toBeTruthy();
    });
  });
});