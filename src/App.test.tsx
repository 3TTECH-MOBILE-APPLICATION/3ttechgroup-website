import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

function renderApp(route = "/") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

describe("3TTechGroup routes", () => {
  it("renders the homepage proposition", () => {
    renderApp();

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "One gateway. A connected world.",
      }),
    ).toBeInTheDocument();
  });

  it("navigates to the smart-home page", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole("link", { name: "Smart home" }));

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "A practical, local-first residential workflow",
      }),
    ).toBeInTheDocument();
  });

  it("renders the gateway development status", () => {
    renderApp("/products/gateway");

    expect(screen.getByText("In development")).toBeInTheDocument();
    expect(screen.getByText("Not available for purchase.")).toBeInTheDocument();
  });
});
