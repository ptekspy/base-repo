import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Pagination } from "./pagination";

describe("Pagination", () => {
  it("renders current and total pages", () => {
    const markup = renderToStaticMarkup(
      <Pagination total={25} limit={10} offset={10} onPrevious={() => {}} onNext={() => {}} />,
    );

    expect(markup).toContain("Page 2 of 3");
    expect(markup).toContain("Previous");
    expect(markup).toContain("Next");
  });
});
