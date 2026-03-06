import React from "react";
// render and screen means at every change react render the ui and change
import { render, screen } from "@testing-library/react";

import "@testing-library/jest-dom"; // delay the test for checking data sholud be load or not

import Hero from "../landing_page/home/Hero";

// test suite --> multiple test case are write inside
describe("Hero Component", () => {
  test("rener hero image", () => {
    render(<Hero />);
    const heroImage = screen.getByAltText("Hero Image");
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "media/images/homeHero.png");
  });
  //   test case for button
//   test("rener signup button", () => {
//     render(<Hero />);
//     const signupButton = screen.getByRole("button", {name: /SignUp Now/i });
//     expect(signupButton).toBeInTheDocument();
//     expect(signupButton).toHaveClass('btn-primary');
//   });
});
