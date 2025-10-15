import axios from "axios";
import { parseStringPromise } from "xml2js";
import dayjs from "dayjs";

async function getAvivaQuote(quote) {
  const province = "ON";
  const location = "TORONTO";
  const locationIndex = 601;

  // Helper function to format dates consistently
  const formatDateForAPI = (date, defaultDate = null) => {
    if (!date && defaultDate) {
      return defaultDate;
    }

    // If date is already a string in YYYYMMDD format, return it
    if (typeof date === "string" && /^\d{8}$/.test(date)) {
      return date;
    }

    // Convert to dayjs object and format
    const dayjsDate = dayjs(date);
    if (!dayjsDate.isValid() && defaultDate) {
      return defaultDate;
    }

    return dayjsDate.format("YYYYMMDD");
  };

  // Calculate transaction date and effective date
  const transactionDate = dayjs().add(20, "day").format("YYYYMMDD");
  const effectiveDate = formatDateForAPI(
    quote.policyStartDate,
    transactionDate
  );

  const vehiclesXml = quote.vehicles
    .map(
      (vehicle) =>
        `<Vehicle>
        <ID>${vehicle.id}</ID>
        <DistanceDaily>${vehicle.dailyKm}</DistanceDaily>
        <DistanceYearly>${vehicle.anualKm}</DistanceYearly>
        <Location>${location}</Location>
        <LocationIndex>${locationIndex}</LocationIndex>
        <VICCCodeExt>${vehicle.vehicleData.extVICC || "978609"}</VICCCodeExt>
        <VIN>${vehicle.vinNum}</VIN>
        <Year>${vehicle.vehicleData.modelYear}</Year>
        <MakeAndModel>${vehicle.vehicleData.make + " " + vehicle.vehicleData.model || ""}</MakeAndModel>
        <Manufacturer>${vehicle.vehicleData.make || ""}</Manufacturer>
        <Model>${vehicle.vehicleData.model || ""}</Model>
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
        (vehlink) =>
          `<VehLink>
        <ID>${vehlink.id}</ID>
        <DateOwnerPrincipal>${formatDateForAPI(vehlink.dateOwnerPrincipal, "20220512")}</DateOwnerPrincipal>
        <DriverID>${vehlink.driverId}</DriverID>
        <Link>${vehlink.link || "Prn"}</Link>
        <PrincipalOwner>${vehlink.link === "Prn" ? "Y" : "N"}</PrincipalOwner>
        <VehicleID>${vehlink.vehicleId}</VehicleID>
      </VehLink>`
      )
      .join("") || "";

  `

      <Claim>
<ClaimDate>20130201</ClaimDate>
<ClaimType>Glass Repair</ClaimType>
<DriverID>00001336</DriverID>
<Forgiven>N</Forgiven>
<ID>00000515</ID>
<VehicleID>00001170</VehicleID>
</Claim>

      `;

  const requestXml = `<soap:Envelope
      xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xmlns:xsd="http://www.w3.org/2001/XMLSchema"
    >
      <soap:Header>
        <Caller xmlns="http://www.compu-quote.com/RateBridge/Version1">
          <Name>insurancerater.ca</Name>
          <Version>1.0.1.54</Version>
          <Product>ThirdParty_Web</Product>
          <LineOfBusiness>AUTO</LineOfBusiness>
          <Province>${province}</Province>
          <Language>EN</Language>
          <FortusVersion>
            <MajorVersion>6</MajorVersion>
            <MinorVersion>1</MinorVersion>
            <Build>5</Build>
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
            <FortusTransaction xmlns="" Type="Automobile">
              <Province>${province}</Province>
              <Renewal>NO</Renewal>
              <CodeNames>
                <Auto>
                  <QuoteInfo>
                    <CoverageOverride>More</CoverageOverride>
                    <ID>${quote.id}</ID>
                    <Language>English</Language>
                    <TransactionDate>${transactionDate}</TransactionDate>
                    ${vehiclesXml}${driversProfileXml}${vehLinks}
                    <TermRequested>${termRequested}</TermRequested>
                    <ProductName>Web</ProductName>
                  </QuoteInfo>
                </Auto>
              </CodeNames>
              <EffDate>${effectiveDate}</EffDate>
              <Carriers>
                <Carrier>AXA</Carrier>
              </Carriers>
            </FortusTransaction>
          </xmlparam_FortusTransaction>
          <xmlparam_ExtendedInput>
            <FortusTransaction Type="Automobile" xmlns="">
              <QuoteGUID>${quote.quoteGuid}</QuoteGUID>
              <CodeNames>
                <Auto>
                  <QuoteInfo>
                    <ID>00038212</ID>
                    <Client>
                      <ID>000000000064962</ID>
                      <Address>
                        <Classification>Client</Classification>
                        <ID>1</ID>
                        <PostalCode>${quote.postalCode || "L6W1A2"}</PostalCode>
                        <Province>${province}</Province>
                      </Address>
                    </Client>
                  </QuoteInfo>
                </Auto>
              </CodeNames>
            </FortusTransaction>
          </xmlparam_ExtendedInput>
          <xmlparam_CarrierInfo>
            <RBCarrierInfo xmlns="">
              <Group>
                <Carriers>
                  <GA />
                </Carriers>
                <Credentials>
                  <UserName>${avivaUsername}</UserName>
                  <Password>${avivaPassword}</Password>
                  <Consent>N</Consent>
                </Credentials>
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
    return { error: err.message || err };
  }
}

export default getAvivaQuote;
