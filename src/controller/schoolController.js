import { addSchoolService, getSchoolsService } from "./schoolquery.js";
import { validateSchool } from "../validation/school.validation.js";
import { getDistance } from "../utils/distance.js";

export const addSchool = async (req, res) => {
  try {
    const error = validateSchool(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error });
    }

    await addSchoolService(req.body);
    return res.status(201).json({
      success: true,
      message: "School added successfully",
    });
  } catch (error) {
    console.log(error);
  }
};

export const listallSchool = async (req, res) => {
  try {
    const userLat = parseFloat(req.query.latitude);
    const userLon = parseFloat(req.query.longitude);
    if (isNaN(userLat) || isNaN(userLon)) {
      return res.status(400).json({
        success: false,
        message: "Valid latitude and longitude required",
      });
    }
    const schools = await getSchoolsService();

    const sorted = schools
      .map((school) => ({
        ...school,
        distance: getDistance(
          userLat,
          userLon,
          school.latitude,
          school.longitude,
        ),
      }))
      .sort((a, b) => a.distance - b.distance);

    return res.status(200).json({
      success: true,
      data: sorted,
    });
  } catch (error) {
    console.log(error);
  }
};
