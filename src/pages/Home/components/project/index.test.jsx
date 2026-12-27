import React from "react";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Project from "./index";
import { useSiteContent } from "../../../../lib/content-context";
import { normalizeContent } from "../../../../lib/defaultContent";

vi.mock("../../../../lib/content-context", () => ({
  useSiteContent: vi.fn(),
}));

describe("Project", () => {
  beforeEach(() => {
    useSiteContent.mockReturnValue({
      content: normalizeContent({
        work: [
          {
            kind: "Product",
            title: "Save-link",
            description: "A link manager.",
            stack: ["React", "Firebase"],
            links: [
              { label: "Live site", href: "https://example.com" },
            ],
          },
          {
            kind: "Integration",
            title: "CRM bridge",
            description: "A bridge between two systems.",
            stack: ["Node.js"],
          },
        ],
      }),
    });
  });

  it("renders each project with its stack", () => {
    render(<Project />);

    expect(screen.getByText("Save-link")).toBeInTheDocument();
    expect(screen.getByText("CRM bridge")).toBeInTheDocument();
    expect(screen.getByText("Firebase")).toBeInTheDocument();
    expect(screen.getByText("Node.js")).toBeInTheDocument();
  });

  it("shows links only for projects that have some", () => {
    render(<Project />);

    const link = screen.getByRole("link", { name: "Live site" });
    expect(link).toHaveAttribute("href", "https://example.com");
    expect(link).toHaveAttribute("target", "_blank");
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("does not crash when Firebase returned a project without links", () => {
    expect(() => render(<Project />)).not.toThrow();
  });
});
