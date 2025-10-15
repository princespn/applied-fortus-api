// Main parser function
export function parseQuoteResponse(quoteId, response) {
  let totalPremium;
  let carrierId;
  let carrierName;
  let termRequested;
  let policyEffDate;
  let expiryDate;

  // Handle FortusTransaction wrapper
  const data = response.FortusTransaction || response;

  // Parse HAL response
  if (data.Carriers?.HAL) {
    const quoteInfo = data.Carriers.HAL.CodeNames.Auto.QuoteInfo;
    totalPremium = parseFloat(quoteInfo.PolicyTotal.FinalPremium);
    carrierId = quoteInfo.CompanyCode;
    carrierName = "HAL";
    termRequested = quoteInfo.TermRequested;
    policyEffDate = quoteInfo.PolicyEffDate;
    expiryDate = quoteInfo.ExpiryDate;
  }
  // Parse GA (Aviva) response
  else if (data.Carriers?.GA) {
    const quoteInfo = data.Carriers.GA.CodeNames.Auto.QuoteInfo;
    totalPremium = parseFloat(quoteInfo.PolicyTotal.FinalPremium);
    carrierId = quoteInfo.CompanyCode;
    carrierName = "GA";
    termRequested = quoteInfo.TermRequested || quoteInfo.TermQuoted;
    policyEffDate = quoteInfo.PolicyEffDate;
    expiryDate = undefined;
  } else {
    throw new Error("Unsupported carrier format");
  }

  return {
    quoteId: quoteId,
    monthlyPremium: totalPremium / 12,
    yearlyPremium: totalPremium,
    carrierId,
    carrierName,
    termRequested,
    policyEffectiveDate: formatDate(policyEffDate),
    policyExpiryDate: expiryDate ? formatDate(expiryDate) : undefined,
  };
}

// Helper function to format date
function formatDate(dateStr) {
  // Convert YYYYMMDD to Date
  const year = parseInt(dateStr.slice(0, 4));
  const month = parseInt(dateStr.slice(4, 6)) - 1; // Month is 0-indexed
  const day = parseInt(dateStr.slice(6, 8));
  return new Date(year, month, day);
}
