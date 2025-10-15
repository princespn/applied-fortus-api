import formatDateForAPI from "../../../utils/date-formatter.js";
import axios from "axios";
import { parseStringPromise } from "xml2js";

async function getSgiQuote(quote) {
  const location = "ONTARIO";
  const locationIndex = 601;
  const province = "ON";
  

  function padToEightDigits(num) {
    return String(num).padStart(8, "0");
  }

  // Generate current date and expiry date in YYYYMMDD format
  const currentDate = new Date();
  const expiryDate = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
  const effDateFormatted = formatDateForAPI(currentDate, "20250910");
  const expiryDateFormatted = formatDateForAPI(expiryDate, "20260910");

  const vehiclesXml = quote.vehicles
    .map(
      (vehicle) =>
        `<Vehicle>
           <!-- SGI service requires Vehicle/ID tag to be digits only (no letters), and for it to be 8 characters long (leading zeros work) -->
           <ID>${padToEightDigits(vehicle.id)}</ID>
           <DistanceDaily>${vehicle.dailyKm}</DistanceDaily>
           <DistanceYearly>${vehicle.anualKm}</DistanceYearly>
           <Location>${location}</Location>
           <LocationIndex>${locationIndex}</LocationIndex>
           <VICCCodeExt>${vehicle.vehicleData.extVICC || "201001"}</VICCCodeExt>
           <VIN>${vehicle.vehicleVinData.VIN}</VIN>
           <Year>${vehicle.vehicleData.modelYear}</Year>
           <MakeAndModel>${(vehicle.vehicleData.make || "") + " " + (vehicle.vehicleData.model || "")}</MakeAndModel>
           <Manufacturer>${vehicle.vehicleData.make || ""}</Manufacturer>
           <Model>${vehicle.vehicleData.model || ""}</Model>
           <!-- Required, currently -->
           <VehType>Private Passenger</VehType>
           <VehBodyTypeCd>SU</VehBodyTypeCd>
           <VehUseCd>Pleasure</VehUseCd>
           <NewUsedCd>Used</NewUsedCd>
           <Owned>Y</Owned>
           <PostalCode>N6A1A2</PostalCode>
           <ProductLine>Personal</ProductLine>
           <PurchaseDate>${formatDateForAPI(vehicle.vehiclePurchasedDate, "20200512")}</PurchaseDate>
           <PurchasedNew>N</PurchasedNew>
           <VehUse>Pleasure</VehUse>
           <CurrentValue>${vehicle.vehicleData.price || 47240}</CurrentValue>
           <VehValue>${vehicle.vehicleData.price || 47240}</VehValue>
           <VehicleSymbol>01</VehicleSymbol>
           <Territory>98</Territory>
           <Coverage>
             <ID>${padToEightDigits(vehicle.id + 1)}</ID>
             <CSIOCode>TP</CSIOCode>
             <Limit1>1000000</Limit1>
           </Coverage>
           <Coverage>
             <ID>${padToEightDigits(vehicle.id + 2)}</ID>
             <CSIOCode>AB</CSIOCode>
             <Limit1>65000</Limit1>
           </Coverage>
           <Coverage>
             <ID>${padToEightDigits(vehicle.id + 3)}</ID>
             <CSIOCode>TPDC</CSIOCode>
             <Deductible>500</Deductible>
           </Coverage>
           <Coverage>
             <ID>${padToEightDigits(vehicle.id + 4)}</ID>
             <CSIOCode>UA</CSIOCode>
             <Limit1>200000</Limit1>
           </Coverage>
         </Vehicle>`
    )
    .join("");

  const driversProfileXml = quote.drivers
    .map(
      (driver) =>
        `<DriverProfile>
           <!-- SGI service requires DriverProfile/ID tag to be digits only (no letters), and for it to be 8 characters long (leading zeros work) -->
           <ID>${padToEightDigits(driver.id)}</ID>
           <Birthdate>${formatDateForAPI(driver.dateOfBirth, "19900715")}</Birthdate>
           <Gender>${driver.gender?.charAt(0)?.toUpperCase() || "M"}</Gender>
           <MaritalStatus>${driver.maritalStatus?.charAt(0)?.toUpperCase() || "S"}</MaritalStatus>
           <OccupationCode>999</OccupationCode>
           <RelationshipToApplicant>Applicant</RelationshipToApplicant>
           <ResidesWithParents>N</ResidesWithParents>
           <DriverLicense>
             <ID>${padToEightDigits(driver.licence?.id || driver.id)}</ID>
             <LicenseClass>${driver.licence?.licenceType || "G"}</LicenseClass>
             <LicenseDate>${formatDateForAPI(driver.licence?.licenceDate, "20100801")}</LicenseDate>
             <!--  SGI service requires Country and ProvinceState to be explicitly provided.  -->
             <ProvinceState>${province}</ProvinceState>
             <Country>CA</Country>
           </DriverLicense>
         </DriverProfile>`
    )
    .join("");

  const vehLinks =
    quote.vehLinks
      ?.map(
        (vehlink, index) =>
          `<VehLink>
             <ID>${padToEightDigits(vehlink.id)}</ID>
             <DateOwnerPrincipal>${formatDateForAPI(vehlink.dateOwnerPrincipal, "20180512")}</DateOwnerPrincipal>
      <!-- SGI service requires VehLink/DriverID tag to be digits only (no letters), and for it to be 8 characters long (leading zeros work) -->
             <DriverID>${padToEightDigits(vehlink.driverId)}</DriverID>
             <Link>${vehlink.link || "Prn"}</Link>
             <PrincipalOwner>${vehlink.link === "Prn" ? "Y" : "N"}</PrincipalOwner>
    <!-- SGI service requires VehLink/VehicleID tag to be digits only (no letters), and for it to be 8 characters long (leading zeros work) -->
             <VehicleID>${padToEightDigits(vehlink.vehicleId)}</VehicleID>
           </VehLink>`
      )
      .join("") || "";

  // Add extended input driver profiles to match the template
  const extendedDriverProfileXml = quote.drivers
    .map(
      (driver) =>
        `<DriverProfile>
           <ID>${padToEightDigits(driver.id)}</ID>
           <Name>
              <Classification>Driver</Classification>
              <FirstName>${driver.firstName || "John"}</FirstName>
              <ID>1</ID>
              <LastName>${driver.lastName || "Doe"}</LastName>
           </Name>
         </DriverProfile>`
    )
    .join("");

  const requestXml = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
   <soap:Header>
      <Caller xmlns="http://www.compu-quote.com/RateBridge/Version1">
        <Name>insurancerater.ca</Name>
         <Version>1.0.0.126</Version>
         <Product>ThirdParty_Web</Product>
         <LineOfBusiness>AUTO</LineOfBusiness>
         <Province>ON</Province>
         <Language>EN</Language>
         <FortusVersion>
            <MajorVersion>5</MajorVersion>
            <MinorVersion>9</MinorVersion>
            <Build>1</Build>
            <Deviation/>
         </FortusVersion>
      </Caller>
      <CQCredentials xmlns="http://www.compu-quote.com/RateBridge/Version1">
         <UserName>${username}</UserName>
         <Password>${password}</Password>
      </CQCredentials>
   </soap:Header>
   <soap:Body>
      <Rate xmlns="http://www.compu-quote.com/RateBridge/Version1">
         <QuoteGUID>${quote.quoteGuid}</QuoteGUID>
         <QuoteIterationGUID>${quote.quoteIterationGuid}</QuoteIterationGUID>
         <xmlparam_FortusTransaction>
            <!-- Make sure a blank namespace is present here, otherwise the web method namespace will be inherited. -->
            <FortusTransaction Type="Automobile" xmlns="">
               <!-- Normal Fortus input XML, ie like what is normally used for Rating Web Service.  Only RateBridge carrier listed though. -->
               <Carriers>
                  <Carrier>SGI</Carrier>
               </Carriers>
               <CodeNames>
                  <Auto>
                     <QuoteInfo>
                        <ID>00038212</ID>
                        <!-- ContractNumber is required for SGI and Coachman. -->
                        <ContractNumber vorSGI="B0151-13"></ContractNumber>
                        <EffDate>${effDateFormatted}</EffDate>
                        <ExpiryDate>${expiryDateFormatted}</ExpiryDate>
                        ${driversProfileXml}
                        <ID>00038212</ID>
                        ${vehiclesXml}
                        ${vehLinks}
                     </QuoteInfo>
                  </Auto>
               </CodeNames>
               <!--  . . .  -->
               <Province>ON</Province>
            </FortusTransaction>
         </xmlparam_FortusTransaction>
         <xmlparam_ExtendedInput>
            <!-- Make sure a blank namespace is present here, otherwise the web method namespace will be inherited. -->
            <FortusTransaction xmlns="">
               <Carriers/>
               <Province>ON</Province>
            <QuoteGUID>${quote.quoteGuid}</QuoteGUID>
               <CodeNames>
                  <Auto>
                     <QuoteInfo>
                        <!-- Origin is required.  This can be the same as the Caller Name SOAP header, for example.  -->
                        <Origin>insurancerater.ca</Origin>
                        <ID>00038212</ID>
                        <Client>
                           <Address>
                              <Address1>142 FAKE LANE</Address1>
                              <City>OTTAWA</City>
                              <Classification>Client</Classification>
                              <ID>1</ID>
                              <PostalCode>K2P9G4</PostalCode>
                              <Province>ON</Province>
                           </Address>
                           <CoApplicantName>
                              <Classification>Client</Classification>
                              <ID>1</ID>
                           </CoApplicantName>
                           <ID>000000000064962</ID>
                           <Name>
                              <Classification>Client</Classification>
                              <FirstName>${quote.drivers?.[0]?.firstName || "John"}</FirstName>
                              <ID>1</ID>
                              <LastName>${quote.drivers?.[0]?.lastName || "Doe"}</LastName>
                           </Name>
                           <Telephone>
                              <AreaCode>613</AreaCode>
                              <Classification>Home</Classification>
                              <ID>1</ID>
                              <Number>5551234</Number>
                           </Telephone>
                           <Telephone>
                              <AreaCode>613</AreaCode>
                              <Classification>Business</Classification>
                              <ID>2</ID>
                              <Number>5554321</Number>
                           </Telephone>
                        </Client>
                        <CreditScore>
                           <Address>
                              <Address1>142 FAKE LANE</Address1>
                              <City>CYPRESS COUNTY</City>
                              <Classification>Insured</Classification>
                              <ID>1</ID>
                              <PostalCode>K2P9G4</PostalCode>
                              <Province>ON</Province>
                           </Address>
                           <Birthdate>${formatDateForAPI(quote.drivers?.[0]?.dateOfBirth, "19900715")}</Birthdate>
                           <ID>1</ID>
                           <Name>
                              <Classification>Insured</Classification>
                              <FirstName>${quote.drivers?.[0]?.firstName || "John"}</FirstName>
                              <ID>1</ID>
                              <LastName>${quote.drivers?.[0]?.lastName || "Doe"}</LastName>
                           </Name>
                           <PartyType>IN</PartyType>
                           <Telephone>
                              <AreaCode>613</AreaCode>
                              <Classification>Insured</Classification>
                              <ID>1</ID>
                              <Number>5551234</Number>
                           </Telephone>
                        </CreditScore>
                        ${extendedDriverProfileXml}
                     </QuoteInfo>
                  </Auto>
               </CodeNames>
            </FortusTransaction>
         </xmlparam_ExtendedInput>
         <xmlparam_CarrierInfo>
            <!-- Make sure a blank namespace is present here, otherwise the web method namespace will be inherited. -->
            <RBCarrierInfo xmlns="">
               <Group>
                  <Carriers>
                     <SGI/>
                  </Carriers>
                  <Credentials>
                     <!-- Credentials with SGI.  Consists of contract code, no user/password.   -->
                     <ContractCode vorSGI="B0151-13">B0151-13</ContractCode>
                     <UserName>skbawa01</UserName>
                     <Password>Harjaan@27</Password>
                  </Credentials>
                   <Consent>N</Consent>
                  <Additional>
                     <FeatureSetVersion>1.0</FeatureSetVersion>
                     <ContractCode>B0151-13</ContractCode>
                  </Additional>
               </Group>
               <!-- The group below must be included in the request in order to quote with the new SGI Ratebridge Service -->
               <Group>
                  <Carriers>
                     <!-- Please include the version number listed below. This is required for the RB service to identify which version of Ratebridge is to be used for quoting -->
                     <SGI version="2.0.0"></SGI>
                  </Carriers>
                  <Credentials>
                     <!-- A new contract code is required for the newest SGI RB Service -->
                     <ContractCode vorSGI="B0151-13">B0151-13</ContractCode>
                      <UserName>skbawa01</UserName>
                     <Password>Harjaan@27</Password>
                  </Credentials>
                   <Consent>N</Consent>
                  <Additional>
                     <FeatureSetVersion>1.0</FeatureSetVersion>
                  </Additional>
               </Group>
            </RBCarrierInfo>
         </xmlparam_CarrierInfo>
      </Rate>
   </soap:Body>
</soap:Envelope>`;

  try {
    console.log("Sending XML request:", requestXml);

    const { data: xmlResp } = await axios.post(
      "https://www10.compu-quote.com/RateBridge/Version1.asmx",
      requestXml,
      {
        headers: {
          "Content-Type": "text/xml; charset=utf-8",
          SOAPAction: "http://www.compu-quote.com/RateBridge/Version1/Rate",
        },
        timeout: 30000,
      }
    );

    const result = await parseStringPromise(xmlResp, {
      explicitArray: false,
      ignoreAttrs: false,
    });

    return result["soap:Envelope"]["soap:Body"]["RateResponse"]["RateResult"];
  } catch (err) {
    console.log("Error details:", {
      message: err.message,
      status: err.response?.status,
      statusText: err.response?.statusText,
      data: err.response?.data,
    });

    return {
      error: err.message || err,
      status: err.response?.status,
      responseData: err.response?.data,
    };
  }
}

export default getSgiQuote;
