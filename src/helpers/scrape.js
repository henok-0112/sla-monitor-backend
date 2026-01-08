import axios from "axios";
import * as cheerio from "cheerio";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const URL =
  "https://tech24et.com/ui/dashboard.php?page=1&sort_column=callentry_id&sort_order=desc";

const scrape = async () => {
  try {
    const { data } = await axios.get(URL, {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
    });

    const $ = cheerio.load(data);

    const cases = [];
    const __filepath = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filepath);

    const table = $("table");
    const tbody = table.find("tbody");
    const tr = tbody.find("tr");
    $(tr).each((i, el) => {
      const td = $(el).find("td");
      const casedata = {};
      $(td).each((index, element) => {
        if (index > 1 && index < 13) {
          switch (index) {
            case 2:
              casedata.case_id = $(element).text().trim();
            case 3:
              casedata.bank = $(element).text().trim();
            case 4:
              casedata.district = $(element).text().trim();
            case 5:
              casedata.branch = $(element).text().trim();
            case 6:
              casedata.atm_n = $(element).text().trim();
            case 7:
              casedata.case = $(element).text().trim();
            case 8:
              casedata.comment = $(element).text().trim();
            case 9:
              casedata.technician = $(element).find("span").text().trim();
            case 10:
              casedata.register_date = $(element).find("span").text().trim();
            case 11:
              casedata.completed_date = $(element).find("span").text().trim();
            case 12:
              casedata.status = $(element).find("span").text().trim();
          }
        }
      });
      cases.push(casedata);
    });
    return cases;
  } catch (error) {
    console.error("Unexpected Erro Happened: ", error.message);
  }
};

export default scrape;
