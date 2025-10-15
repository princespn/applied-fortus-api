import { and, eq } from "drizzle-orm";
import db from "../../db/index.js";
import { vehicleDataTable } from "../../db/schemas/vehicle-data.js";

export default class AutoService {
  async getAddressByPostCode(postCode) {
    //logc to verify the post code
  }

  async getDistintYearForVehicles() {
    const years = await db
      .selectDistinct({ year: vehicleDataTable.modelYear })
      .from(vehicleDataTable)
      .orderBy(vehicleDataTable.modelYear);

    return years;
  }

  async getDistintMakerForVehicles(year) {
    const maker = await db
      .selectDistinct({ maker: vehicleDataTable.make })
      .from(vehicleDataTable)
      .where(eq(vehicleDataTable.modelYear, year))
      .orderBy(vehicleDataTable.make);

    return maker;
  }

  async getDistintModelForVehicleMaker(year, maker) {
    const modal = await db
      .selectDistinct({ model: vehicleDataTable.model })
      .from(vehicleDataTable)
      .where(
        and(
          eq(vehicleDataTable.modelYear, year),
          eq(vehicleDataTable.make, maker)
        )
      )
      .orderBy(vehicleDataTable.model);

    return modal;
  }

  async getSelectedVehicle(year, maker, model) {
    const carDetails = await db
      .select()
      .from(vehicleDataTable)
      .where(
        and(
          eq(vehicleDataTable.modelYear, year),
          eq(vehicleDataTable.make, maker),
          eq(vehicleDataTable.model, model)
        )
      );

    return carDetails;
  }
}
