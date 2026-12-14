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

  it("returns a safe fixture compatibility result", async () => {
    const user = userEvent.setup();
    renderApp("/compatibility");

    await user.type(screen.getByLabelText("Model"), "Fixture model");
    await user.type(screen.getByLabelText("Hardware revision"), "Rev 1");
    await user.type(screen.getByLabelText("Firmware"), "1.0");
    await user.click(
      screen.getByRole("button", { name: "Check fixture compatibility" }),
    );

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Fixture result: unknown",
      }),
    ).toBeInTheDocument();
  });

  it("adds a fixture product to the basket", async () => {
    const user = userEvent.setup();
    renderApp("/shop/product/universal-gateway");

    await user.click(
      screen.getByRole("button", { name: "Add fixture to basket" }),
    );

    expect(
      screen.getByRole("button", { name: "Added to fixture basket" }),
    ).toBeDisabled();
  });

  it("animates and closes an inactive mega menu", async () => {
    const user = userEvent.setup();
    renderApp();

    const solutionsButton = screen.getByRole("button", {
      name: /Solutions/,
    });
    await user.click(solutionsButton);

    expect(solutionsButton).toHaveAttribute("aria-expanded", "true");
    expect(solutionsButton.querySelector('[aria-hidden="true"]')).toHaveClass(
      "rotate-45",
    );
    expect(document.getElementById("menu-Solutions")).toHaveClass(
      "grid-rows-[1fr]",
    );

    await user.pointer({ keys: "[MouseLeft]", target: document.body });

    expect(solutionsButton).toHaveAttribute("aria-expanded", "false");
  });
});
