import type { APIRequestContext, BrowserContext } from "@playwright/test";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const parseCookiePairs = (cookieHeader: string): { name: string; value: string }[] =>
  cookieHeader
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean)
    .map((pair) => {
      const delimiterIndex = pair.indexOf("=");
      if (delimiterIndex < 1) {
        return null;
      }

      return {
        name: pair.slice(0, delimiterIndex),
        value: pair.slice(delimiterIndex + 1),
      };
    })
    .filter((value): value is { name: string; value: string } => value !== null);

type ConvertSetCookieToCookieFn = (headers: Headers) => Headers;

let convertSetCookieToCookieLoader: Promise<ConvertSetCookieToCookieFn> | null = null;

const getConvertSetCookieToCookie = async (): Promise<ConvertSetCookieToCookieFn> => {
  if (convertSetCookieToCookieLoader) {
    return convertSetCookieToCookieLoader;
  }

  const require = createRequire(import.meta.url);
  const testUtilsEntry = require.resolve("better-auth/test");
  const headersModulePath = pathToFileURL(
    join(dirname(testUtilsEntry), "headers.mjs"),
  ).href;

  convertSetCookieToCookieLoader = import(headersModulePath).then(
    (module) => module.convertSetCookieToCookie as ConvertSetCookieToCookieFn,
  );

  return convertSetCookieToCookieLoader;
};

export const signInWithEmailSession = async (input: {
  request: APIRequestContext;
  context: BrowserContext;
  baseURL: string;
  email: string;
  password: string;
}): Promise<void> => {
  const response = await input.request.post("/api/auth/sign-in/email", {
    data: {
      email: input.email,
      password: input.password,
      callbackURL: "/dashboard",
    },
  });

  if (!response.ok()) {
    const body = await response.text();
    throw new Error(`Sign-in request failed (${response.status()}): ${body}`);
  }

  const setCookieHeaders = new Headers();
  response
    .headersArray()
    .filter((header) => header.name.toLowerCase() === "set-cookie")
    .forEach((header) => {
      setCookieHeaders.append("set-cookie", header.value);
    });

  const convertSetCookieToCookie = await getConvertSetCookieToCookie();
  const cookieHeaders = convertSetCookieToCookie(setCookieHeaders);
  const cookieHeader = cookieHeaders.get("cookie");

  if (!cookieHeader) {
    throw new Error("Missing cookie header after sign-in.");
  }

  const cookies = parseCookiePairs(cookieHeader).map((cookie) => ({
    ...cookie,
    url: input.baseURL,
  }));

  if (cookies.length === 0) {
    throw new Error("No cookies parsed after sign-in.");
  }

  await input.context.addCookies(cookies);
};
