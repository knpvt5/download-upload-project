#!/usr/bin/env node
import { open, readdir, readFile } from "node:fs/promises";
import http from "node:http";
import { mime } from "../utils/mime.js";
import { createApath } from "../utils/dirpath.js";
import { argsHandler } from "../utils/argshandler.js";
const server = http.createServer();

let port = 3000;
let addr = "0.0.0.0";
let highwaterMark;

argsHandler("-p", (portNum) => {
  if (!portNum || isNaN(Number(portNum))) {
    throw Error("Invalid port number after -p");
  }
  port = Number(portNum);
});

argsHandler("-a", (ipAddr) => {
  if (!ipAddr) {
    throw Error("Invalid IP address after -a");
  }
  addr = ipAddr;
});

argsHandler("-hw", (hw) => {
  if (!hw || isNaN(Number(hw))) {
    throw Error("Invalid highwater mark number after -hw");
  }
  if (Number(hw) < 1 || Number(hw) > 1024 * 1024 * 1024) {
    throw Error("Highwater mark must be between 1 and 1073741824");
  }
  highwaterMark = hw;
});

server.on("request", async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");

  let [url, query] = req.url.split("?");
  url = decodeURIComponent(url);
  console.log(url, "and", query);

  if (url == "/favicon.ico") {
    // const favicon = await readFile(createApath("../", "public", "favicon.ico"));
    // res.setHeader("Content-Type", "image/x-icon");
    return res.end("no favicon");
    //   console.clear();
  }

  try {
    const fh = await open(`.${url}`);
    const stat = await fh.stat();
    const contentType = mime(url);

    if (stat.isDirectory()) {
      let DynamicFolder = url;
      const dirsList = await readdir(`.${url}`);

      dirsList.forEach((item, index) => {
        dirsList[index] = `${item}`;
      });
      if (query === "download") {
        res.setHeader("content-disposition", "attachment");
        // res.setHeader("Content-Type", `${contentType}`);
      }
      res.end(JSON.stringify(dirsList));
    } else {
      res.setHeader("Content-Type", `${contentType}`);
      if (query === "download") {
        res.setHeader("content-disposition", "attachment");
        // res.setHeader("filename", "a.txt")
      }
      res.setHeader("Content-length", `${stat.size}`);
      const rs = fh.createReadStream({
        highWaterMark: highwaterMark ? Number(highwaterMark) : undefined,
      });
      rs.pipe(res);
    }

    res.on("close", () => {
      fh.close();
    });
  } catch (err) {
    res.end(err.message);
  }
});

server.listen(port, addr, () => {
  console.log(`API listening on http://${addr}:${port}`);
});
