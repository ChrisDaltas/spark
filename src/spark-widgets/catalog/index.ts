import type { FluentIcon } from "@fluentui/react-icons";
import {
  Airplane20Regular,
  Bed20Regular,
  BuildingFactory20Regular,
  BuildingHome20Regular,
  BuildingMultiple20Regular,
  CameraDome20Regular,
  Cart20Regular,
  City20Regular,
  Cloud20Regular,
  Drop20Regular,
  Flash20Regular,
  GasPump20Regular,
  HeartPulse20Regular,
  LeafTwo20Regular,
  Router20Regular,
  Server20Regular,
  VehicleCar20Regular,
  VehicleTruckProfile20Regular,
  Wallet20Regular,
  WeatherPartlyCloudyDay20Regular,
  CompassNorthwest20Regular,
  KeyMultiple20Regular,
  CalendarDataBar20Regular,
  Broom20Regular,
  TicketDiagonal20Regular,
  Luggage20Regular,
  AirplaneTakeOff20Regular,
  ArrowBidirectionalUpDown20Regular,
  Beaker20Regular,
  BuildingRetail20Regular,
  Diamond20Regular,
  Fire20Regular,
  Food20Regular,
  Handshake20Regular,
  Home20Regular,
  Megaphone20Regular,
  PeopleTeam20Regular,
  PlugConnected20Regular,
  Run20Regular,
  TopSpeed20Regular,
  VehicleShip20Regular,
  VehicleSubway20Regular,
} from "@fluentui/react-icons";
import { entries as agriculture } from "@/spark-widgets/widgets/agriculture";
import { entries as building } from "@/spark-widgets/widgets/building";
import { entries as carRental } from "@/spark-widgets/widgets/car-rental";
import { entries as dataCenter } from "@/spark-widgets/widgets/data-center";
import { entries as ecommerce } from "@/spark-widgets/widgets/ecommerce";
import { entries as energy } from "@/spark-widgets/widgets/energy";
import { entries as factory } from "@/spark-widgets/widgets/factory";
import { entries as finance } from "@/spark-widgets/widgets/finance";
import { entries as healthcare } from "@/spark-widgets/widgets/healthcare";
import { entries as hospitality } from "@/spark-widgets/widgets/hospitality";
import { entries as logistics } from "@/spark-widgets/widgets/logistics";
import { entries as network } from "@/spark-widgets/widgets/network";
import { entries as oilGas } from "@/spark-widgets/widgets/oil-gas";
import { entries as realEstate } from "@/spark-widgets/widgets/real-estate";
import { entries as saas } from "@/spark-widgets/widgets/saas";
import { entries as security } from "@/spark-widgets/widgets/security";
import { entries as smartCity } from "@/spark-widgets/widgets/smart-city";
import { entries as travel } from "@/spark-widgets/widgets/travel";
import { entries as water } from "@/spark-widgets/widgets/water";
import { entries as weather } from "@/spark-widgets/widgets/weather";
import { entries as airport } from "@/spark-widgets/widgets/airport";
import { entries as elevators } from "@/spark-widgets/widgets/elevators";
import { entries as evCharging } from "@/spark-widgets/widgets/ev-charging";
import { entries as fireSafety } from "@/spark-widgets/widgets/fire-safety";
import { entries as fitness } from "@/spark-widgets/widgets/fitness";
import { entries as hr } from "@/spark-widgets/widgets/hr";
import { entries as inCar } from "@/spark-widgets/widgets/in-car";
import { entries as lab } from "@/spark-widgets/widgets/lab";
import { entries as maritime } from "@/spark-widgets/widgets/maritime";
import { entries as marketing } from "@/spark-widgets/widgets/marketing";
import { entries as mining } from "@/spark-widgets/widgets/mining";
import { entries as rail } from "@/spark-widgets/widgets/rail";
import { entries as restaurant } from "@/spark-widgets/widgets/restaurant";
import { entries as retail } from "@/spark-widgets/widgets/retail";
import { entries as sales } from "@/spark-widgets/widgets/sales";
import { entries as smartHome } from "@/spark-widgets/widgets/smart-home";
import { entries as hotelDesk } from "@/spark-widgets/widgets/hotel-desk";
import { entries as hotelRevenue } from "@/spark-widgets/widgets/hotel-revenue";
import { entries as hotelHouse } from "@/spark-widgets/widgets/hotel-house";
import { entries as tourOps } from "@/spark-widgets/widgets/tour-ops";
import { entries as tourSales } from "@/spark-widgets/widgets/tour-sales";
import { entries as tourGuest } from "@/spark-widgets/widgets/tour-guest";
import type { WidgetEntry } from "./types";

export type { WidgetEntry } from "./types";

export interface Category {
  slug: string;
  name: string;
  group: string;
  icon: FluentIcon;
  entries: WidgetEntry[];
}

/** Sidebar order. Groups render as small headings above their shelves. */
export const categories: Category[] = [
  { slug: "real-estate", name: "Real Estate", group: "Business", icon: BuildingHome20Regular, entries: realEstate },
  { slug: "ecommerce", name: "E-commerce", group: "Business", icon: Cart20Regular, entries: ecommerce },
  { slug: "finance", name: "Finance", group: "Business", icon: Wallet20Regular, entries: finance },
  { slug: "sales", name: "Sales & CRM", group: "Business", icon: Handshake20Regular, entries: sales },
  { slug: "marketing", name: "Marketing", group: "Business", icon: Megaphone20Regular, entries: marketing },
  { slug: "hr", name: "HR & People", group: "Business", icon: PeopleTeam20Regular, entries: hr },
  { slug: "retail", name: "Retail Store", group: "Business", icon: BuildingRetail20Regular, entries: retail },
  { slug: "restaurant", name: "Restaurant", group: "Business", icon: Food20Regular, entries: restaurant },
  { slug: "hospitality", name: "Hotel Overview", group: "Hospitality", icon: Bed20Regular, entries: hospitality },
  { slug: "hotel-desk", name: "Front Desk & Rack", group: "Hospitality", icon: KeyMultiple20Regular, entries: hotelDesk },
  { slug: "hotel-revenue", name: "Revenue & Inventory", group: "Hospitality", icon: CalendarDataBar20Regular, entries: hotelRevenue },
  { slug: "hotel-house", name: "Housekeeping & Guests", group: "Hospitality", icon: Broom20Regular, entries: hotelHouse },
  { slug: "tour-ops", name: "Tour Operations", group: "Tour Operator", icon: CompassNorthwest20Regular, entries: tourOps },
  { slug: "tour-sales", name: "Tour Bookings", group: "Tour Operator", icon: TicketDiagonal20Regular, entries: tourSales },
  { slug: "tour-guest", name: "Guests & Finance", group: "Tour Operator", icon: Luggage20Regular, entries: tourGuest },
  { slug: "car-rental", name: "Car Rental", group: "Mobility", icon: VehicleCar20Regular, entries: carRental },
  { slug: "logistics", name: "Logistics", group: "Mobility", icon: VehicleTruckProfile20Regular, entries: logistics },
  { slug: "travel", name: "Travel & Aviation", group: "Mobility", icon: Airplane20Regular, entries: travel },
  { slug: "smart-city", name: "Smart City", group: "Mobility", icon: City20Regular, entries: smartCity },
  { slug: "ev-charging", name: "EV Charging", group: "Mobility", icon: PlugConnected20Regular, entries: evCharging },
  { slug: "in-car", name: "In-Car Display", group: "Mobility", icon: TopSpeed20Regular, entries: inCar },
  { slug: "maritime", name: "Maritime & Ports", group: "Mobility", icon: VehicleShip20Regular, entries: maritime },
  { slug: "rail", name: "Rail", group: "Mobility", icon: VehicleSubway20Regular, entries: rail },
  { slug: "airport", name: "Airport Ops", group: "Mobility", icon: AirplaneTakeOff20Regular, entries: airport },
  { slug: "factory", name: "Factory", group: "Industry", icon: BuildingFactory20Regular, entries: factory },
  { slug: "energy", name: "Energy & Grid", group: "Industry", icon: Flash20Regular, entries: energy },
  { slug: "water", name: "Water & Dams", group: "Industry", icon: Drop20Regular, entries: water },
  { slug: "oil-gas", name: "Oil & Gas", group: "Industry", icon: GasPump20Regular, entries: oilGas },
  { slug: "agriculture", name: "Agriculture", group: "Industry", icon: LeafTwo20Regular, entries: agriculture },
  { slug: "mining", name: "Mining", group: "Industry", icon: Diamond20Regular, entries: mining },
  { slug: "lab", name: "Lab & Cleanroom", group: "Industry", icon: Beaker20Regular, entries: lab },
  { slug: "building", name: "Building", group: "Facilities & IT", icon: BuildingMultiple20Regular, entries: building },
  { slug: "security", name: "Security & CCTV", group: "Facilities & IT", icon: CameraDome20Regular, entries: security },
  { slug: "data-center", name: "Data Center", group: "Facilities & IT", icon: Server20Regular, entries: dataCenter },
  { slug: "network", name: "Network", group: "Facilities & IT", icon: Router20Regular, entries: network },
  { slug: "fire-safety", name: "Fire & Life Safety", group: "Facilities & IT", icon: Fire20Regular, entries: fireSafety },
  { slug: "elevators", name: "Elevators", group: "Facilities & IT", icon: ArrowBidirectionalUpDown20Regular, entries: elevators },
  { slug: "saas", name: "SaaS & DevOps", group: "Facilities & IT", icon: Cloud20Regular, entries: saas },
  { slug: "healthcare", name: "Healthcare", group: "Life", icon: HeartPulse20Regular, entries: healthcare },
  { slug: "weather", name: "Weather", group: "Life", icon: WeatherPartlyCloudyDay20Regular, entries: weather },
  { slug: "smart-home", name: "Smart Home", group: "Life", icon: Home20Regular, entries: smartHome },
  { slug: "fitness", name: "Fitness", group: "Life", icon: Run20Regular, entries: fitness },
];

export const total = categories.reduce((n, c) => n + c.entries.length, 0);

/** Every widget, with the shelf it sits on. `key` is "shelf/id": an id alone repeats across shelves. */
export const allWidgets = categories.flatMap((c) =>
  c.entries.map((entry) => ({ key: `${c.slug}/${entry.id}`, entry, category: c })),
);
export type WidgetRef = (typeof allWidgets)[number];

const byKey = new Map(allWidgets.map((w) => [w.key, w]));
/** A widget by its key ("smart-home/thermostat"). */
export const findWidget = (key: string) => byKey.get(key);
