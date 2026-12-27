import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Experience from "./index";
import { useSiteContent } from "../../../../lib/content-context";
import { normalizeContent } from "../../../../lib/defaultContent";

vi.mock("../../../../lib/content-context", () => ({
  useSiteContent: vi.fn(),
}));

describe("Experience", () => {
  it("renders roles with their bullet points", () => {
    useSiteContent.mockReturnValue({
      content: normalizeContent({
        experience: [
          {
            period: "2025 — Present",
            role: "Full Stack Engineer",
            company: "EduIQ",
            place: "Remote",
            summary: "A SaaS platform.",
            points: ["Built the frontend.", "Set up CI/CD."],
          },
        ],
      }),
    });

    render(<Experience />);

    expect(screen.getByText("Full Stack Engineer")).toBeInTheDocument();
    expect(screen.getByText("EduIQ, Remote")).toBeInTheDocument();
    expect(screen.getByText("Built the frontend.")).toBeInTheDocument();
    expect(screen.getByText("Set up CI/CD.")).toBeInTheDocument();
  });

  it("renders a role without points after normalization", () => {
    useSiteContent.mockReturnValue({
      content: normalizeContent({
        experience: [
          {
            period: "2024",
            role: "Developer",
            company: "Company",
            summary: "Summary",
          },
        ],
      }),
    });

    expect(() => render(<Experience />)).not.toThrow();
    expect(screen.getByText("Developer")).toBeInTheDocument();
  });
});
