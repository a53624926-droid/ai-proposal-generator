import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";
import https from "https";
import http from "http";

function fetchPage(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const lib = parsedUrl.protocol === "https:" ? https : http;

    const options = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || (parsedUrl.protocol === "https:" ? 443 : 80),
      path: parsedUrl.pathname + parsedUrl.search,
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "ko,en;q=0.9",
      },
      rejectUnauthorized: false, // 로컬 SSL 인증서 문제 우회
      timeout: 10000,
    };

    const req = lib.request(options, (res) => {
      // 리다이렉트 처리
      if (res.statusCode && [301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location) {
        fetchPage(res.headers.location).then(resolve).catch(reject);
        return;
      }

      if (res.statusCode && res.statusCode >= 400) {
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }

      const chunks: Buffer[] = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => resolve(Buffer.concat(chunks).toString("utf-8")));
      res.on("error", reject);
    });

    req.on("timeout", () => {
      req.destroy();
      reject(new Error("TimeoutError"));
    });
    req.on("error", reject);
    req.end();
  });
}

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json({ error: "URL이 필요합니다." }, { status: 400 });
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
    } catch {
      return NextResponse.json({ error: "유효하지 않은 URL입니다." }, { status: 400 });
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return NextResponse.json({ error: "HTTP/HTTPS URL만 지원합니다." }, { status: 400 });
    }

    const html = await fetchPage(url);
    const $ = cheerio.load(html);

    // 불필요한 요소 제거
    $("script, style, nav, footer, header, iframe, noscript, svg, img").remove();
    $("[class*='ad'], [id*='ad'], [class*='cookie'], [class*='banner']").remove();

    const title =
      $("title").text().trim() ||
      $("h1").first().text().trim() ||
      "제목 없음";

    const description =
      $('meta[name="description"]').attr("content") ||
      $('meta[property="og:description"]').attr("content") ||
      "";

    let bodyText =
      $("main").text() ||
      $("article").text() ||
      $(".content, .main-content, #content, #main").text() ||
      $("body").text();

    bodyText = bodyText
      .replace(/\s+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
      .slice(0, 8000);

    const content = `제목: ${title}\n\n설명: ${description}\n\n본문:\n${bodyText}`;

    return NextResponse.json({ content, title });
  } catch (error) {
    console.error("Scrape error:", error);
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes("TimeoutError") || msg.includes("timeout")) {
      return NextResponse.json({ error: "페이지 로딩 시간이 초과되었습니다." }, { status: 408 });
    }
    return NextResponse.json({ error: "페이지를 불러올 수 없습니다. URL을 확인해주세요." }, { status: 500 });
  }
}
