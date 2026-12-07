import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, test, vi } from "vitest";
import { EnvironmentBanner } from ".";

describe("EnvironmentBanner", () => {
  afterEach(cleanup);

  test("renders a labelled landmark with text and default icon", () => {
    const { container } = render(
      <EnvironmentBanner>Testmiljø</EnvironmentBanner>,
    );

    const banner = screen.getByRole("complementary", {
      name: "Miljøindikator",
    });
    expect(banner).toHaveTextContent("Testmiljø");
    expect(banner).toHaveAttribute("data-color", "warning");
    expect(container.querySelector("svg")).not.toBeNull();
  });

  test("hides itself and calls onClose when closed", async () => {
    const onClose = vi.fn<() => void>();
    render(
      <EnvironmentBanner onClose={onClose} closeButton="Skjul">
        Verifikasjon
      </EnvironmentBanner>,
    );

    await userEvent.click(screen.getByRole("button", { name: "Skjul" }));

    expect(onClose).toHaveBeenCalledOnce();
    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
  });

  test("omits close button and icon when disabled", () => {
    const { container } = render(
      <EnvironmentBanner closeButton={false} icon={null}>
        Testmiljø
      </EnvironmentBanner>,
    );

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(container.querySelector("svg")).toBeNull();
  });
});
