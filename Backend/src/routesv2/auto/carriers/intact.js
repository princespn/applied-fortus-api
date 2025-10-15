import formatDateForAPI from "../../../utils/date-formatter.js";
import axios from "axios";
import { parseStringPromise } from "xml2js"; // Add this import

async function getIntactQuote(quote) {
  const location = "TORONTO";
  const locationIndex = 601;
  const province = "ON";
  const username = "RiskCareFo00";
  const password = "NERHNVRNNw=="; // Use the base64 encoded password directly

  const vehiclesXml = quote.vehicles
    .map(
      (vehicle) =>
        `<Vehicle>
	  <!-- Please note that the ID used for Intact quotes must be Uppercase Characters similar to the example below -->
        <ID>VEH${vehicle.id}</ID>
        <DistanceDaily>${vehicle.dailyKm}</DistanceDaily>
        <DistanceYearly>${vehicle.anualKm}</DistanceYearly>
        <Location>${location}</Location>
        <LocationIndex>${locationIndex}</LocationIndex>
        <VICCCodeExt>${vehicle.vehicleData.extVICC}</VICCCodeExt>
        <VIN>${vehicle.vinNum}</VIN>
        <Year>${vehicle.vehicleData.modelYear}</Year>
        <MakeAndModel>${vehicle.vehicleData.make + " " + vehicle.vehicleData.model || ""}</MakeAndModel>
        <Manufacturer>${vehicle.vehicleData.make || ""}</Manufacturer>
        <Model>${vehicle.vehicleData.model || ""}</Model>
		 <!-- Required, currently -->
        <VehType>Private Passenger</VehType>
        <VehBodyTypeCd>${vehicle.vehicleData.bodyType || "SUV"}</VehBodyTypeCd>
        <VehUseCd>Pleasure</VehUseCd>
        <NewUsedCd>New</NewUsedCd>
        <Owned>Y</Owned>
        <PostalCode>${quote.postalCode || "L6W1A2"}</PostalCode>
        <ProductLine>Personal</ProductLine>
        <PurchaseDate>${formatDateForAPI(vehicle.vehiclePurchasedDate, "20240512")}</PurchaseDate>
        <PurchasedNew>Y</PurchasedNew>
        <VehUse>Pleasure</VehUse>
        <CurrentValue>${vehicle.vehicleData.price || 45000}</CurrentValue>
        <Coverage>
          <ID>${vehicle.id}-TP</ID>
          <CSIOCode>TP</CSIOCode>
          <Limit1>1000000</Limit1>
        </Coverage>
        <Coverage>
          <ID>${vehicle.id}-AB</ID>
          <CSIOCode>AB</CSIOCode>
        </Coverage>
        <Coverage>
          <ID>${vehicle.id}-TPDC</ID>
          <CSIOCode>TPDC</CSIOCode>
          <Deductible>0</Deductible>
        </Coverage>
        <Coverage>
          <ID>${vehicle.id}-UA</ID>
          <CSIOCode>UA</CSIOCode>
        </Coverage>
        <Coverage>
          <CSIOCode>CMP</CSIOCode>
          <Deductible>300</Deductible>
          <ID>${vehicle.id}-CMP</ID>
        </Coverage>
      </Vehicle>`
    )
    .join("");

  const driversProfileXml = quote.drivers
    .map(
      (driver) =>
        `<DriverProfile>
        <ID>${driver.id}</ID>
        <Birthdate>${formatDateForAPI(driver.dateOfBirth, "19900715")}</Birthdate>
        <Gender>${driver.gender?.charAt(0)?.toUpperCase() || "M"}</Gender>
        <MaritalStatus>${driver.maritalStatus?.charAt(0)?.toUpperCase() || "S"}</MaritalStatus>
        <OccupationCode>999</OccupationCode>
        <RelationshipToApplicant>Applicant</RelationshipToApplicant>
        <ResidesWithParents>N</ResidesWithParents>
        <DriverLicense>
          <Country>CA</Country>
          <ID>${driver.licence?.id || driver.id}</ID>
          <LicenseClass>${driver.licence?.licenceType || "G"}</LicenseClass>
          <LicenseDate>${formatDateForAPI(driver.licence?.licenceDate, "20100801")}</LicenseDate>
          <ProvinceState>${province}</ProvinceState>
        </DriverLicense>
      </DriverProfile>`
    )
    .join("");

  const vehLinks =
    quote.vehLinks
      ?.map(
        (vehlink, index) =>
          `<VehLink>
        <ID>VL${index + 1}</ID>
        <DateOwnerPrincipal>${formatDateForAPI(vehlink.dateOwnerPrincipal, "20220512")}</DateOwnerPrincipal>
        <DriverID>${vehlink.driverId}</DriverID>
        <Link>${vehlink.link || "Prn"}</Link>
        <PrincipalOwner>${vehlink.link === "Prn" ? "Y" : "N"}</PrincipalOwner>
        <VehicleID>VEH${vehlink.vehicleId}</VehicleID>
      </VehLink>`
      )
      .join("") || "";

  const requestXml = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
   <soap:Header>
      <Caller xmlns="http://www.compu-quote.com/RateBridge/Version1">
         <Name>YourWebSite.com</Name>
         <Version>1.0.0.126</Version>
         <Product>ThirdParty_Web</Product>
         <LineOfBusiness>AUTO</LineOfBusiness>
         <Province>ON</Province>
         <Language>EN</Language>
         <FortusVersion>
            <MajorVersion>5</MajorVersion>
            <MinorVersion>9</MinorVersion>
            <Build>7</Build>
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
            <FortusTransaction Type="Automobile" xmlns="">
               <Carriers>
                  <Carrier>HAL</Carrier>
               </Carriers>
               <CodeNames>
                  <Auto>
                     <QuoteInfo>
                        <ID>00038212</ID>
                        <ContractNumber vorHAL="45893"></ContractNumber>
						${driversProfileXml}
						${vehiclesXml}
                        ${vehLinks}
                     </QuoteInfo>
                  </Auto>
               </CodeNames>
               <Province>ON</Province>
            </FortusTransaction>
         </xmlparam_FortusTransaction>
         <xmlparam_ExtendedInput>
            <FortusTransaction xmlns="">
               <Carriers/>
               <Province>ON</Province>
               <QuoteGUID>${quote.quoteGuid}</QuoteGUID>
               <CodeNames>
                  <Auto>
                     <QuoteInfo>
                        <Origin>insurancerater.ca</Origin>
                        <ID>00038212</ID>
                        <CreditScore>
                           <ID>1</ID>
                           <PartyType>IN</PartyType>
                        </CreditScore>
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
                              <FirstName>Donald</FirstName>
                              <ID>1</ID>
                              <LastName>Duck</LastName>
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
                     </QuoteInfo>
                  </Auto>
               </CodeNames>
            </FortusTransaction>
         </xmlparam_ExtendedInput>
         <xmlparam_CarrierInfo>
            <RBCarrierInfo xmlns="">
               <Group>
               <BrokerNumber>45893</BrokerNumber>
                  <Carriers>
                     <HAL/>
                  </Carriers>
                  <Credentials>
                     <UserName>xxx</UserName>
                     <Password>xxx</Password>
                  </Credentials>
                  <Consent>N</Consent>
                  <Additional>
                     <ActualING>N</ActualING>
                  </Additional>
               </Group>
            </RBCarrierInfo>
         </xmlparam_CarrierInfo>
      </Rate>
   </soap:Body>
</soap:Envelope>`;

  try {
    const { data: xmlResp } = await axios.post(
      "https://www10.compu-quote.com/RateBridge/Version1.asmx",
      requestXml,
      {
        headers: {
          "Content-Type": "text/xml;charset=utf-8",
          SOAPAction: "http://www.compu-quote.com/RateBridge/Version1/Rate",
        },
      }
    );

    const result = await parseStringPromise(xmlResp, { explicitArray: false });
    return result["soap:Envelope"]["soap:Body"]["RateResponse"]["RateResult"][
      "FortusOutputXML"
    ];
  } catch (err) {
    console.log({ error: err.message || err });
    if (err.response) {
      console.log("Response status:", err.response.status);
      console.log("Response data:", err.response.data);
    }
    return { error: err.message || err };
  }
}

export default getIntactQuote;
