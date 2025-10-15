import formatDateForAPI from "../../../utils/date-formatter.js";
import axios from "axios";
import { parseStringPromise } from "xml2js"; // Add this import

async function getWawanesaQuote(quote) {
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
        <VIN>${vehicle.vehicleVinData.VIN}</VIN>
        <Location>${location}</Location>
        <LocationIndex>${locationIndex}</LocationIndex>
        <VICCCodeExt>${vehicle.vehicleData.extVICC}</VICCCodeExt>
        <Year>${vehicle.vehicleData.modelYear}</Year>
        <MakeAndModel>${vehicle.vehicleData.make + " " + vehicle.vehicleData.model}</MakeAndModel>
        <Manufacturer>${vehicle.vehicleData.make}</Manufacturer>
        <Model>${vehicle.vehicleData.model}</Model>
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

  const requestXml = `
<?xml version="1.0" encoding="utf-8"?>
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
                  <Carrier>WAWA</Carrier>
               </Carriers>
               <CodeNames>
                  <Auto>
                     <QuoteInfo>
                        <ID>00038212</ID>
                        <!-- Contract number with Wawanesa.  -->
                        <ContractNumber vorWAWA="5678ABCD"/>
                        <!--  . . .  -->
                        <DriverProfile>
                           <ID>d1</ID>
                           <!--  . . .  -->
                           <DriverLicense>
                              <ID>1</ID>
                              <!--  . . .  -->
                           </DriverLicense>
                        </DriverProfile>
                        <ID>00038212</ID>
                        <Vehicle>
                           <ID>1</ID>
                           <PurchasePrice>12345</PurchasePrice><!-- In order to provide a successful rate response, Wawanesa requires a valid VIN (preferred) or Purchase Price  -->
                           <!--  . . .  -->
                        </Vehicle>
                        <VehLink>
                           <DriverID>d1</DriverID>
                           <ID>1</ID>
                           <Link>Prn</Link>
                           <VehicleID>1</VehicleID>
                        </VehLink>
                     </QuoteInfo>
                  </Auto>
               </CodeNames>
               <!--  . . .  -->
               <Province>AB</Province>

            </FortusTransaction>
         </xmlparam_FortusTransaction>
         <xmlparam_ExtendedInput>
            <!-- Make sure a blank namespace is present here, otherwise the web method namespace will be inherited. -->
            <FortusTransaction xmlns="">
               <Carriers/>
               <Province>AB</Province>
               <QuoteGUID>990B776F0DDE414D9C906698FE3C0AF3</QuoteGUID>
               <CodeNames>
                  <Auto>
                     <QuoteInfo>
                        <ID>00038212</ID>
                        <Client>
                           <Address>
                              <Address1>142 FAKE LANE</Address1>
                              <City>Calgary</City>
                              <Classification>Client</Classification>
                              <ID>1</ID>
                              <PostalCode>T2B1G7</PostalCode>
                              <Province>AB</Province>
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
                        <CreditScore>
                           <Address>
                              <Address1>142 FAKE LANE</Address1>
                              <City>Calgary</City>
                              <Classification>Insured</Classification>
                              <ID>1</ID>
                              <PostalCode>T2B1G7</PostalCode>
                              <Province>AB</Province>
                           </Address>
                           <Birthdate>19771012</Birthdate>
                           <ID>1</ID>
                           <Name>
                              <Classification>Insured</Classification>
                              <FirstName>Donald</FirstName>
                              <ID>1</ID>
                              <LastName>Duck</LastName>
                           </Name>
                           <PartyType>IN</PartyType>
                           <Telephone>
                              <AreaCode>613</AreaCode>
                              <Classification>Insured</Classification>
                              <ID>1</ID>
                              <Number>5551234</Number>
                           </Telephone>
                        </CreditScore>
                        <Vehicle>
							<ID>1</ID>
							<VIN>12345678912345678</VIN><!-- In order to provide a successful rate response, Wawanesa requires a valid VIN (preferred) or Purchase Price  -->
						</Vehicle>
                        <DriverProfile>
                           <ID>d1</ID>
                           <Name>
                              <Classification>Driver</Classification>
                              <FirstName>Donald</FirstName>
                              <ID>1</ID>
                              <LastName>Duck</LastName>
                           </Name>
                        </DriverProfile>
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
                     <WAWA/>
                  </Carriers>
                  <Credentials>
                     <!-- Credentials with Wawanesa.    -->
                     <UserName>Your_Username</UserName>
                     <Password>Your_Password</Password>
                  </Credentials>
                  <Additional>
                     <!-- Client has provided consent; Y/N.-->
                     <Consent>N</Consent>
                  </Additional>
               </Group>
            </RBCarrierInfo>
         </xmlparam_CarrierInfo>
      </Rate>
   </soap:Body>
</soap:Envelope>
  `;

  try {
    console.log("Sending XML request:", requestXml); // Debug log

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
    return result["soap:Envelope"]["soap:Body"]["RateResponse"]["RateResult"];
  } catch (err) {
    console.log({ error: err.message || err });
    if (err.response) {
      console.log("Response status:", err.response.status);
      console.log("Response data:", err.response.data);
    }
    return { error: err.message || err };
  }
}

export default getWawanesaQuote;
