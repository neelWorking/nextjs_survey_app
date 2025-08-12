import dbConnect from "../../../../lib/dbConnect";
import SurveyResponse from "../../../../models/SurveyResponse"; // Adjust the import path as necessary
import { verifyJWT } from "../../../../middlewares/auth"; // Your verifyJWT function

export async function POST(request) {
  try {
    // 1. Verify JWT
    const authResult = await verifyJWT(request);
    if (authResult.error) {
      return new Response(JSON.stringify({ error: authResult.error }), {
        status: authResult.status,
      });
    }
    const user = authResult.user;
    // 2. Parse request body

    const body = await request.json();

    if (user) {
      body.userId = user?.id;
    }
    // const { surveyTitle, responses } = body;

    // if (!surveyTitle || !responses || !Array.isArray(responses)) {
    //   return new Response(JSON.stringify({ error: "Invalid data format" }), {
    //     status: 400,
    //   });
    // }
    console.log("bodyyyyyyyyy", body);
    // 3. Connect to DB
    await dbConnect();

    // 4. Save response
    const newSurvey = await SurveyResponse.create(body);

    await newSurvey.save();

    return new Response(
      JSON.stringify({ message: "Survey saved successfully" }),
      { status: 201 }
    );
  } catch (err) {
    console.error("Error saving survey:", err);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
    });
  }
}
