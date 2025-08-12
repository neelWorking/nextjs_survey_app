// "use client";
// import { useState } from "react";
// import surveyData from "../data/surveyData.json";

// export default function SurveyTable() {
//   const [step, setStep] = useState(0);
//   const [answers, setAnswers] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [showValidation, setShowValidation] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   const currentTable = surveyData[step];

//   const handleChange = (rowIndex, colIndex, value) => {
//     setAnswers((prev) => ({
//       ...prev,
//       [`${step}-${rowIndex}-${colIndex}`]: value,
//     }));
//   };

//   const validateCurrentStep = () => {
//     for (let rowIndex = 0; rowIndex < currentTable.rows.length; rowIndex++) {
//       for (
//         let colIndex = 0;
//         colIndex < currentTable.columns.length;
//         colIndex++
//       ) {
//         const key = `${step}-${rowIndex}-${colIndex}`;
//         if (!answers[key]) {
//           return false;
//         }
//       }
//     }
//     return true;
//   };

//   const nextStep = () => {
//     if (!validateCurrentStep()) {
//       setShowValidation(true);
//       setErrorMessage("⚠️ Please complete all fields before proceeding.");
//       return;
//     }
//     setShowValidation(false);
//     setErrorMessage("");
//     setStep((prev) => Math.min(prev + 1, surveyData.length - 1));
//   };

//   const prevStep = () => setStep((prev) => Math.max(prev - 1, 0));

//   const submitSurvey = async () => {
//     if (!validateCurrentStep()) {
//       setShowValidation(true);
//       setErrorMessage("⚠️ Please complete all fields before submitting.");
//       return;
//     }
//     setLoading(true);
//     try {
//       const finalResponses = [];
//       surveyData.forEach((table, tableIndex) => {
//         const tableResponses = {};
//         table.rows.forEach((row, rowIndex) => {
//           const questionKey = `question_${rowIndex + 1}`;
//           const optionsArray = [];
//           table.columns.forEach((col, colIndex) => {
//             const answerKey = `${tableIndex}-${rowIndex}-${colIndex}`;
//             optionsArray.push({
//               [`option_${colIndex + 1}`]: {
//                 option_title: col,
//                 option_answer: answers[answerKey] || "",
//               },
//             });
//           });
//           tableResponses[questionKey] = optionsArray;
//         });
//         finalResponses.push(tableResponses);
//       });

//       const res = await fetch("/api/survey", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//         body: JSON.stringify({
//           surveyTitle: "Psoriasis & Atopic Dermatitis Survey",
//           responses: finalResponses,
//         }),
//       });

//       const data = await res.json();
//       if (res.ok) {
//         setAnswers({});
//         setStep(0);
//         setErrorMessage("");
//       } else {
//         setErrorMessage(data.error || "❌ Failed to save survey");
//       }
//     } catch (error) {
//       console.error("Error submitting survey:", error);
//       setErrorMessage("❌ Something went wrong while saving survey");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 px-4">
//       <div className="w-full max-w-6xl bg-white p-6 rounded-lg shadow-lg">
//         <h2 className="text-xl font-bold mb-4 text-center text-gray-800">
//           {currentTable.title}
//         </h2>

//         <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200">
//           <table className="min-w-full text-sm">
//             <thead>
//               <tr className="bg-blue-600 text-white">
//                 <th className="p-3 text-left">Attribute</th>
//                 {currentTable.columns.map((col, i) => (
//                   <th key={i} className="p-3 text-center">
//                     {col}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {currentTable.rows.map((row, rowIndex) => (
//                 <tr
//                   key={rowIndex}
//                   className={`${
//                     rowIndex % 2 === 0 ? "bg-gray-50" : "bg-white"
//                   } hover:bg-yellow-50 transition`}
//                 >
//                   <td className="p-3 font-medium">{row}</td>
//                   {currentTable.columns.map((_, colIndex) => {
//                     const key = `${step}-${rowIndex}-${colIndex}`;
//                     const isEmpty = showValidation && !answers[key];
//                     return (
//                       <td key={colIndex} className="p-2 text-center">
//                         <select
//                           className={`border rounded px-2 py-1 w-16 text-center focus:outline-none focus:ring-2 focus:ring-blue-400 ${
//                             isEmpty ? "border-red-500" : "border-gray-300"
//                           }`}
//                           value={answers[key] || ""}
//                           onChange={(e) =>
//                             handleChange(rowIndex, colIndex, e.target.value)
//                           }
//                         >
//                           <option value="">--</option>
//                           {Array.from(
//                             { length: currentTable.scale },
//                             (_, i) => i + 1
//                           ).map((num) => (
//                             <option key={num} value={num}>
//                               {num}
//                             </option>
//                           ))}
//                         </select>
//                       </td>
//                     );
//                   })}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Error Message */}
//         {errorMessage && (
//           <p className="mt-3 text-red-600 font-medium">{errorMessage}</p>
//         )}

//         {/* Navigation */}
//         <div className="flex justify-between mt-4">
//           <button
//             onClick={prevStep}
//             disabled={step === 0 || loading}
//             className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50 hover:bg-gray-400"
//           >
//             Previous
//           </button>
//           <div className="text-sm text-gray-700 self-center">
//             Table {step + 1} of {surveyData.length}
//           </div>
//           <button
//             onClick={step === surveyData.length - 1 ? submitSurvey : nextStep}
//             disabled={loading}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//           >
//             {loading
//               ? "Saving..."
//               : step === surveyData.length - 1
//               ? "Submit"
//               : "Next"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import { useState } from "react";
import surveyData from "../data/surveyData.json";

export default function SurveyTable() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const currentTable = surveyData[step];

  const handleChange = (rowIndex, colIndex, value) => {
    setAnswers((prev) => ({
      ...prev,
      [`${step}-${rowIndex}-${colIndex}`]: value,
    }));
  };

  const validateCurrentStep = () => {
    for (let rowIndex = 0; rowIndex < currentTable.rows.length; rowIndex++) {
      for (
        let colIndex = 0;
        colIndex < currentTable.columns.length;
        colIndex++
      ) {
        const key = `${step}-${rowIndex}-${colIndex}`;
        if (!answers[key]) {
          return false;
        }
      }
    }
    return true;
  };

  const nextStep = () => {
    if (!validateCurrentStep()) {
      setShowValidation(true);
      setErrorMessage("⚠️ Please complete all fields before proceeding.");
      return;
    }
    setShowValidation(false);
    setErrorMessage("");
    setStep((prev) => Math.min(prev + 1, surveyData.length - 1));
  };

  const prevStep = () => setStep((prev) => Math.max(prev - 1, 0));

  const submitSurvey = async () => {
    if (!validateCurrentStep()) {
      setShowValidation(true);
      setErrorMessage("⚠️ Please complete all fields before submitting.");
      return;
    }
    setLoading(true);
    try {
      const finalResponses = [];
      surveyData.forEach((table, tableIndex) => {
        const tableResponses = {};
        table.rows.forEach((row, rowIndex) => {
          const questionKey = `question_${rowIndex + 1}`;
          const optionsArray = [];
          table.columns.forEach((col, colIndex) => {
            const answerKey = `${tableIndex}-${rowIndex}-${colIndex}`;
            optionsArray.push({
              [`option_${colIndex + 1}`]: {
                option_title: col,
                option_answer: answers[answerKey] || "",
              },
            });
          });
          tableResponses[questionKey] = optionsArray;
        });
        finalResponses.push(tableResponses);
      });

      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          surveyTitle: "Psoriasis & Atopic Dermatitis Survey",
          responses: finalResponses,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setAnswers({});
        setStep(0);
        setErrorMessage("");
        setShowSuccessModal(true); // Show modal
      } else {
        setErrorMessage(data.error || "❌ Failed to save survey");
      }
    } catch (error) {
      console.error("Error submitting survey:", error);
      setErrorMessage("❌ Something went wrong while saving survey");
    } finally {
      setLoading(false);
    }
  };

  const handleResubmit = () => {
    setShowSuccessModal(false);
    setAnswers({});
    setStep(0);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 px-4 overflow-x-hidden">
      <div className="w-full max-w-6xl bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-bold mb-4 text-center text-gray-800">
          {currentTable.title}
        </h2>

        <div className="overflow-x-auto shadow-md rounded-lg border border-gray-200">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-3 text-left">Attribute</th>
                {currentTable.columns.map((col, i) => (
                  <th key={i} className="p-3 text-center">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentTable.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className={`${
                    rowIndex % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-yellow-50 transition`}
                >
                  <td className="p-3 font-medium">{row}</td>
                  {currentTable.columns.map((_, colIndex) => {
                    const key = `${step}-${rowIndex}-${colIndex}`;
                    const isEmpty = showValidation && !answers[key];
                    return (
                      <td key={colIndex} className="p-2 text-center">
                        <select
                          className={`border rounded px-2 py-1 w-16 text-center focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                            isEmpty ? "border-red-500" : "border-gray-300"
                          }`}
                          value={answers[key] || ""}
                          onChange={(e) =>
                            handleChange(rowIndex, colIndex, e.target.value)
                          }
                        >
                          <option value="">--</option>
                          {Array.from(
                            { length: currentTable.scale },
                            (_, i) => i + 1
                          ).map((num) => (
                            <option key={num} value={num}>
                              {num}
                            </option>
                          ))}
                        </select>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {errorMessage && (
          <p className="mt-3 text-red-600 font-medium">{errorMessage}</p>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-4">
          <button
            onClick={prevStep}
            disabled={step === 0 || loading}
            className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50 hover:bg-gray-400"
          >
            Previous
          </button>
          <div className="text-sm text-gray-700 self-center">
            Table {step + 1} of {surveyData.length}
          </div>
          <button
            onClick={step === surveyData.length - 1 ? submitSurvey : nextStep}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {loading
              ? "Saving..."
              : step === surveyData.length - 1
              ? "Submit"
              : "Next"}
          </button>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/30 backdrop-blur-md z-50">
          <div className="bg-white/80 p-6 rounded-lg shadow-lg text-center w-[90vw] md:w-full max-w-md backdrop-blur-sm border border-white/20">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              Survey Response Submitted Successfully!
            </h3>
            <p className="text-gray-700 mb-4">
              Thank you for completing the survey.
            </p>
            <button
              onClick={handleResubmit}
              className="px-6 py-2 rounded-full text-white font-semibold 
             bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 
             hover:opacity-90 transition"
            >
              Re-submit Survey
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
