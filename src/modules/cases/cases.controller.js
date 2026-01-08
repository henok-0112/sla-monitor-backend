import scrape from "../../helpers/scrape.js";
import db from "../../models/index.js";

const CaseController = {
  getLatestCase: async () => {
    const fetchedcases = await scrape();
    const latestCase = fetchedcases[0];
    const savedCase = await db.Case.findOne({
      where: {
        case_id: parseInt(latestCase.case_id, 10),
      },
    });
    const latestCaseStatus =
      latestCase.status === "On going"
        ? "ONGOING"
        : latestCase.status === "Pending"
        ? "PENDING"
        : "COMPLETED";
    if (!savedCase) {
      const addedCase = await db.Case.create({
        case_id: parseInt(latestCase.case_id, 10),
        bank: latestCase.bank,
        district: latestCase.district,
        branch: latestCase.branch,
        atm_n: latestCase.atm_n,
        case: latestCase.case,
        comment: latestCase.comment,
        technician: latestCase.technician,
        register_date: latestCase.register_date,
        completed_date: latestCase.completed_date,
        status: latestCaseStatus,
      });
      return addedCase;
    }
    return;
  },
};

export default CaseController;
