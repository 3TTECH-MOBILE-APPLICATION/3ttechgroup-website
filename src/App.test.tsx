import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { solutions, fixtureProducts } from "./data/site";
import { imageSource } from "./data/media";

function renderApp(route = "/") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

describe("3TTechGroup routes", () => {
  beforeEach(() => sessionStorage.clear());
  afterEach(() => { vi.unstubAllGlobals(); });

  it("renders the homepage proposition", () => {
    renderApp();
    expect(screen.queryByText(/Step inside a connected home/)).not.toBeInTheDocument();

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
        name: "Smart home devices on your local network",
      }),
    ).toBeInTheDocument();
  });

  it("renders the gateway development status", () => {
    renderApp("/products/gateway");

    expect(screen.getByText(/illustrate a design concept/)).toBeInTheDocument();
    expect(screen.queryByText(/concept render/i)).not.toBeInTheDocument();
    expect(screen.getByText("Not available for purchase.")).toBeInTheDocument();
  });

  it("shows the original group photo and areas of expertise on the company page", () => {
    renderApp("/about");
    const photo = imageSource("developers");
    expect(screen.getByAltText(photo.alt)).toHaveAttribute("srcset", photo.srcSet);
    for (const name of ["Software engineering", "Product and project management", "Network engineering"]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }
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

  it("lets a visitor request pricing for the selected products and quantities", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    const user = userEvent.setup();
    renderApp("/shop/product/universal-gateway");
    const clickButton = (name: string) => user.click(screen.getByRole("button", { name }));
    const clickLink = (name: string) => user.click(screen.getByRole("link", { name }));
    await clickButton("Add to basket");
    await clickLink("Continue shopping");
    await clickButton("Add Smart bulb to basket");
    await clickLink("Review quote basket");
    await clickButton("Increase Smart bulb quantity");
    expect(screen.getByRole("button", { name: /Pay now/ })).toBeDisabled();
    await clickLink("Request a quote");
    await user.type(screen.getByLabelText("Name"), "Sam");
    await user.type(screen.getByLabelText("Email"), "sam@example.com");
    await user.click(screen.getByRole("checkbox"));
    await clickButton("Prepare quote email");
    const email = new URL(screen.getByRole("link", { name: "Open email app" }).getAttribute("href")!);
    expect(email.protocol).toBe("mailto:");
    expect(email.pathname).toBe("support@3ttechgroup.com");
    expect(email.searchParams.get("body")).toContain("1 × Gateway (3T mobile app included)");
    expect(email.searchParams.get("body")).toContain("2 × Smart bulb");
    expect(email.searchParams.get("body")).toContain("sam@example.com");
    await clickLink("Edit basket");
    await clickButton("Remove Smart bulb");
    expect(within(screen.getByRole("main")).queryByText("Smart bulb")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Basket, 1 item" })).toBeInTheDocument();
  });

  it("sends ordinary enquiries separately and waits for the mail server to accept them", async () => {
    const request = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({ enabled: true }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ accepted: true }) });
    vi.stubGlobal("fetch", request);
    const user = userEvent.setup();
    renderApp("/contact");
    await user.type(screen.getByLabelText("Name"), "Alex");
    await user.type(screen.getByLabelText("Email"), "a@example.org");
    await user.type(screen.getByLabelText("Message"), "Please call me");
    await user.click(screen.getByRole("checkbox"));
    await user.click(await screen.findByRole("button", { name: "Send message" }));
    expect(await screen.findByText(/has been submitted/)).toBeInTheDocument();
    const input = JSON.parse(request.mock.calls[1][1].body);
    expect(input.message).toBe("Please call me");
    expect(input.basket).toBeUndefined();
  });

  it("returns an empty checkout to the basket", () => {
    renderApp("/checkout");
    expect(screen.getByText("Your basket is empty")).toBeInTheDocument();
  });

  it("links each industry to its own illustrated solution", () => {
    renderApp();
    for (const solution of solutions) {
      const link = screen.getByRole("link", { name: solution.shortTitle });
      expect(link).toHaveAttribute("href", `/solutions/${solution.slug}`);
      expect(link.querySelector("img")).toHaveAttribute("alt", imageSource(solution.slug).alt);
    }
  });

  it("shows every hardware concept with a responsive image", () => {
    renderApp("/shop");
    for (const product of fixtureProducts) {
      const image = imageSource(product.slug);
      expect(screen.getByAltText(image.alt)).toHaveAttribute("srcset", image.srcSet);
    }
  });

  it("explains device power and connectivity without opening 3D", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole("button", { name: "Asset tracker" }));
    expect(screen.getByText(/LTE Cat M1 or Narrowband IoT/)).toBeInTheDocument();
    expect(screen.getByText(/Battery, reporting/)).toBeInTheDocument();
    expect(screen.getByText(/Hardware unqualified/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore trailer telematics" }))
      .toHaveAttribute("href", "/solutions/trailer-telematics");
    expect(document.querySelector("canvas")).toBeNull();
  });

  it("explores smart lighting, sockets and cabinet access without 3D", async () => {
    const user = userEvent.setup();
    renderApp();
    const productLink = () => screen.getByRole("link", { name: "View product concept" });

    await user.click(screen.getByRole("button", { name: "Smart home" }));
    expect(productLink()).toHaveAttribute("href", "/shop/product/smart-bulb");
    await user.click(screen.getByRole("button", { name: "Smart socket" }));
    expect(productLink()).toHaveAttribute("href", "/shop/product/smart-socket");

    await user.click(screen.getByRole("button", { name: "Care homes" }));
    await user.click(productLink());
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Automated medical cabinet");
    expect(screen.getByText(/Proposed design for staff access/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Access panel" }));
    expect(screen.getByAltText(imageSource("cabinet-panel").alt)).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: "Explore care homes" }));
    expect(screen.getByText(/cannot confirm that medication was given/)).toBeInTheDocument();
  });

  it("connects a layout hotspot to the selected product and power source", async () => {
    const user = userEvent.setup();
    renderApp("/solutions/smart-home");
    await user.click(screen.getByRole("button", { name: "Inspect Smart socket in Study lamp" }));
    expect(screen.getByText("Mains via a wall socket")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore the smart socket" }))
      .toHaveAttribute("href", "/shop/product/smart-socket");
  });

  it("shows the home routines and includes their hardware in a survey", async () => {
    const user = userEvent.setup();
    renderApp("/solutions/smart-home");
    const routines = within(screen.getByRole("region", { name: "Heating, cooling and electricity" }));
    for (const [label, name, slug] of [
      ["Heating", "Smart thermostat", "smart-thermostat"],
      ["Electricity", "Electricity monitor", "electricity-monitor"],
      ["Air conditioning", "Smart AC", "smart-ac"],
    ]) {
      await user.click(routines.getByRole("button", { name: label }));
      expect(routines.getByRole("link", { name })).toHaveAttribute("href", "/shop/product/" + slug);
    }
    await user.click(screen.getAllByRole("link", { name: "Build your system" })[0]);
    for (const name of ["Smart thermostat", "Electricity monitor", "Smart AC"]) {
      expect(screen.getByRole("checkbox", { name })).toBeChecked();
    }
  });

  it("links the security story to CCTV and a separate alarm system", async () => {
    const user = userEvent.setup();
    renderApp("/solutions/security");
    expect(screen.getByRole("link", { name: "Explore CCTV" })).toHaveAttribute("href", "/shop/product/poe-camera");
    expect(screen.getByRole("link", { name: "Explore the alarm system" })).toHaveAttribute("href", "/shop/product/alarm-system");
    await user.click(screen.getByRole("link", { name: "Build your system" }));
    expect(screen.getByRole("checkbox", { name: "CCTV camera" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Intruder alarm system" })).toBeChecked();
  });

  it("carries the dashboard example into an editable survey plan", async () => {
    const user = userEvent.setup();
    renderApp("/products/software");
    await user.click(screen.getByRole("button", { name: "Care homes" }));
    await user.click(screen.getByRole("button", { name: "Show earlier events" }));
    expect(screen.getByText("Log saved")).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: "Build your system" }));
    const cabinet = screen.getByRole("checkbox", { name: /Automated medical cabinet/ });
    expect(cabinet).toBeChecked();
    await user.click(cabinet);
    expect(screen.getByRole("link", { name: "Draft survey email" }).getAttribute("href"))
      .not.toContain("Automated%20medical%20cabinet");
    await user.selectOptions(screen.getByRole("combobox", { name: "Industry" }), "smart-home");
    expect(screen.getByRole("checkbox", { name: /Smart bulb/ })).toBeChecked();
  });

  it("opens the school example in the app preview without live store links", async () => {
    const user = userEvent.setup();
    renderApp("/solutions/smart-school");
    expect(screen.getByText("Attendance confirmed")).toBeInTheDocument();
    expect(screen.getByText(/Pupils can decline/)).toBeInTheDocument();
    await user.click(within(screen.getByRole("main")).getByRole("link", { name: "Gateway mobile app" }));
    expect(screen.getByRole("button", { name: "School" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: /Google Play/ })).toBeDisabled();
    expect(screen.getByRole("button", { name: /App Store/ })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Workplace" }));
    expect(screen.getByText("Clocked in")).toBeInTheDocument();
  });

  it("shows WiFi and device readings for the selected service", async () => {
    const user = userEvent.setup();
    renderApp("/products/gateway#mobile-apps");
    const app = within(screen.getByRole("region", { name: "Gateway mobile app" }));
    expect(app.getByText("WiFi signal")).toBeInTheDocument();
    await user.selectOptions(app.getByRole("combobox", { name: "More services" }), "industrial");
    expect(app.getByText("83%")).toBeInTheDocument();
    await user.click(app.getByRole("button", { name: "Devices" }));
    expect(app.getByText("Line monitor").closest("li")).toHaveTextContent("Offline");
    await user.click(app.getByRole("button", { name: "School" }));
    expect(app.getByText("Entrance reader")).toBeInTheDocument();
    await user.click(app.getByRole("button", { name: "Activity" }));
    expect(app.getByText("Attendance confirmed")).toBeInTheDocument();
  });

  it("includes the app only when the gateway is selected", async () => {
    const user = userEvent.setup();
    renderApp("/configure");
    expect(screen.getByText("3T mobile app included")).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: /gateway/i }));
    expect(screen.queryByText("3T mobile app included")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Draft survey email" }).getAttribute("href"))
      .not.toContain("3T%20mobile%20app");
  });

  it("starts workplace surveys with the RFID reader and farm surveys with a collar", async () => {
    const user = userEvent.setup();
    renderApp("/configure?industry=smart-workplace");
    expect(screen.getByRole("checkbox", { name: "RFID card reader" })).toBeChecked();
    await user.selectOptions(screen.getByRole("combobox", { name: "Industry" }), "smart-farm");
    expect(screen.getByRole("checkbox", { name: "Livestock GPS collar" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "RFID card reader" })).not.toBeChecked();
  });

  it("keeps the current section marked when its menu closes", async () => {
    const user = userEvent.setup();
    renderApp("/solutions/smart-home");
    const section = screen.getByRole("button", { name: "Solutions" });
    await user.click(section);
    expect(screen.getByRole("link", { name: "Smart home" })).toHaveAttribute("aria-current", "page");
    await user.keyboard("{Escape}");
    expect(section).toHaveAttribute("aria-expanded", "false");
    expect(section).toHaveAttribute("aria-current", "location");
    expect(section).toHaveFocus();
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
