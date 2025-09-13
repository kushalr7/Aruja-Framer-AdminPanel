import React, { useState } from "react";

// Realistic dummy data for FCI transport report (Hindi headers as in your report)
// You can import this file as dummyData for your React component

export const dummyData = [
  {
    truckNo: "MP22H6341",
    driver: "SANJU",
    sender: "SANDHYA",
    loadingPlace: "PIPARDAH",
    unloadingPlace: "FSD WARDHA",
    departDate: "10.07.25",
    arrivalDate: "11.07.25",
    loadedQty: 328.57,
    receivedQty: 328.57,
    shortage: 0,
    bagWeight: "30kg",
    shortageBags: 0,
    rate: 40,
    loadedAmount: 160600,
    receivedAmount: 160600,
    advance: 24200,
    totalAmount: 160600,
  },
  {
    truckNo: "CG08AV7421",
    driver: "SOHAN",
    sender: "SANDHYA",
    loadingPlace: "PIPARDAH",
    unloadingPlace: "FSD WARDHA",
    departDate: "10.07.25",
    arrivalDate: "11.07.25",
    loadedQty: 560,
    receivedQty: 269.95,
    shortage: 560 - 269.95,
    bagWeight: "20kg",
    shortageBags: 0,
    rate: 40,
    loadedAmount: 168150,
    receivedAmount: 169570,
    advance: 15000,
    totalAmount: 169570,
  },
  {
    truckNo: "MP22H4381",
    driver: "AASIM",
    sender: "SANDHYA",
    loadingPlace: "PIPARDAH",
    unloadingPlace: "FSD WARDHA",
    departDate: "10.07.25",
    arrivalDate: "11.07.25",
    loadedQty: 570,
    receivedQty: 285.95,
    shortage: 570 - 285.95,
    bagWeight: "20kg",
    shortageBags: 0,
    rate: 40,
    loadedAmount: 12700,
    receivedAmount: 12700,
    advance: 12000,
    totalAmount: 12700,
  },
  {
    truckNo: "MP22H6984",
    driver: "RAFIK",
    sender: "SANDHYA",
    loadingPlace: "PIPARDAH",
    unloadingPlace: "FSD WARDHA",
    departDate: "10.07.25",
    arrivalDate: "11.07.25",
    loadedQty: 660,
    receivedQty: 660,
    shortage: 0,
    bagWeight: "30kg",
    shortageBags: 0,
    rate: 40,
    loadedAmount: 14660,
    receivedAmount: 14660,
    advance: 14000,
    totalAmount: 14660,
  },
  {
    truckNo: "MP29H5421",
    driver: "AAMIR",
    sender: "SANDHYA",
    loadingPlace: "PIPARDAH",
    unloadingPlace: "FSD WARDHA",
    departDate: "10.07.25",
    arrivalDate: "11.07.25",
    loadedQty: 480,
    receivedQty: 291.43,
    shortage: 480 - 291.43,
    bagWeight: "20kg",
    shortageBags: 170,
    rate: 40,
    loadedAmount: 6800,
    receivedAmount: 9200,
    advance: 8000,
    totalAmount: 9200,
  },
  {
    truckNo: "MP19HA217",
    driver: "AKHILISH",
    sender: "SANDHYA",
    loadingPlace: "PIPARDAH",
    unloadingPlace: "FSD WARDHA",
    departDate: "10.07.25",
    arrivalDate: "11.07.25",
    loadedQty: 470,
    receivedQty: 233.87,
    shortage: 470 - 233.87,
    bagWeight: "20kg",
    shortageBags: 250,
    rate: 40,
    loadedAmount: 14200,
    receivedAmount: 10000,
    advance: 9000,
    totalAmount: 10000,
  },
  {
    truckNo: "WB37D2008",
    driver: "RAJA",
    sender: "RAJPOOT W.H.",
    loadingPlace: "RAJPOOT W.H.",
    unloadingPlace: "FSD WARDHA",
    departDate: "10.07.25",
    arrivalDate: "11.07.25",
    loadedQty: 570,
    receivedQty: 286.89,
    shortage: 570 - 286.89,
    bagWeight: "20kg",
    shortageBags: 0,
    rate: 40,
    loadedAmount: 72080,
    receivedAmount: 74880,
    advance: 72080,
    totalAmount: 74880,
  },
  {
    truckNo: "MP17H1981",
    driver: "FIROJ",
    sender: "RAJPOOT W.H.",
    loadingPlace: "RAJPOOT W.H.",
    unloadingPlace: "FSD WARDHA",
    departDate: "10.07.25",
    arrivalDate: "11.07.25",
    loadedQty: 480,
    receivedQty: 233.87,
    shortage: 480 - 233.87,
    bagWeight: "20kg",
    shortageBags: 0,
    rate: 40,
    loadedAmount: 1600,
    receivedAmount: 47300,
    advance: 1600,
    totalAmount: 47300,
  },
  {
    truckNo: "CG07B1923",
    driver: "CHOTELAL",
    sender: "RAJPOOT W.H.",
    loadingPlace: "RAJPOOT W.H.",
    unloadingPlace: "FSD WARDHA",
    departDate: "10.07.25",
    arrivalDate: "11.07.25",
    loadedQty: 570,
    receivedQty: 285.99,
    shortage: 570 - 285.99,
    bagWeight: "20kg",
    shortageBags: 120,
    rate: 40,
    loadedAmount: 8000,
    receivedAmount: 19400,
    advance: 8000,
    totalAmount: 19400,
  },
  {
    truckNo: "UP71T1932",
    driver: "SOHEL",
    sender: "BHADORIYA W.H.",
    loadingPlace: "BHADORIYA W.H.",
    unloadingPlace: "FSD WARDHA",
    departDate: "10.07.25",
    arrivalDate: "11.07.25",
    loadedQty: 480,
    receivedQty: 241.51,
    shortage: 480 - 241.51,
    bagWeight: "20kg",
    shortageBags: 180,
    rate: 40,
    loadedAmount: 7200,
    receivedAmount: 13600,
    advance: 7200,
    totalAmount: 13600,
  },
  // ...add as many as needed for your design
];

const headers = [
  "गाड़ी नंबर", // Truck No
  "चालक नाम", // Driver
  "भेजने वाले का नाम", // Sender
  "लोडिंग स्थान", // Loading Place
  "अनलोडिंग स्थान", // Unloading Place
  "गाड़ी चलने की तारीख", // Depart Date
  "गाड़ी पहुंचने की तारीख", // Arrival Date
  "भेजी गई मात्रा", // Loaded Qty
  "मिली मात्रा", // Received Qty
  "शॉर्टेज", // Shortage
  "बोरी का वजन", // Bag Weight
  "शॉर्टेज बोरी", // Shortage Bags
  "रेट", // Rate
  "भेजी गई राशि", // Loaded Amount
  "मिली राशि", // Received Amount
  "एडवांस", // Advance
  "कुल राशि", // Total Amount
];


function FCIReport() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 px-2 py-8 transition-colors duration-300">
      <div className=" bg-white dark:bg-zinc-800 rounded-xl shadow-lg border border-gray-200 dark:border-zinc-700 p-4 md:p-8 transition-colors duration-300">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h2 className="font-bold text-2xl md:text-3xl tracking-tight text-zinc-800 dark:text-zinc-100">
            FCI रिपोर्ट: <span className="font-normal text-base md:text-lg text-blue-600 dark:text-blue-400">FSD WARDHA (Sample Data)</span>
          </h2>
        </div>
        <div className="overflow-x-auto rounded-lg border border-gray-100 dark:border-zinc-700">
          <table className="min-w-full text-sm md:text-base border-collapse">
            <thead>
              <tr className="bg-gray-100 dark:bg-zinc-700">
                <th className="border border-gray-200 dark:border-zinc-600 px-2 py-2 font-bold text-zinc-800 dark:text-zinc-100 text-center">#</th>
                {headers.map((h, i) => (
                  <th
                    key={i}
                    className="border border-gray-200 dark:border-zinc-600 px-2 py-2 font-bold text-zinc-800 dark:text-zinc-100 text-center whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dummyData.map((row, idx) => (
                <tr
                  key={idx}
                  className={
                    idx % 2 === 0
                      ? "bg-white dark:bg-zinc-900"
                      : "bg-gray-50 dark:bg-zinc-800"
                  }
                >
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{idx + 1}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.truckNo}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.driver}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.sender}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.loadingPlace}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.unloadingPlace}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.departDate}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.arrivalDate}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.loadedQty}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.receivedQty}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.shortage}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.bagWeight}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.shortageBags}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.rate}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.loadedAmount}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.receivedAmount}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.advance}</td>
                  <td className="border border-gray-200 dark:border-zinc-700 text-center px-2 py-1">{row.totalAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 p-4 bg-gray-100 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-100 rounded-lg text-base">
          <strong>नोट:</strong> 
          {/* गाड़ी पहुंचने से पहले का शॉर्टेज शॉर्टेज पैसा काटा जायेगा। <br />
          और यदि गाड़ी समय पर नहीं पहुंची तो शॉर्टेज का पैसा उसी ड्राइवर से वसूला जायेगा। */}
        </div>
      </div>
    </div>
  );
}

export default FCIReport;