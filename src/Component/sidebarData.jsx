import React from "react";
import {
  MdOutlineDashboardCustomize,
  MdOutlineMoneyOff,
} from "react-icons/md";
import { FaUsers, FaCreditCard, FaMoneyCheckAlt, FaShoppingBag, FaArrowCircleDown, FaArrowCircleUp, FaBuilding, FaPeopleCarry } from "react-icons/fa";
import { RiCustomerService2Fill, RiFundsBoxLine, RiFileList3Line } from "react-icons/ri";
import { PiUserSwitchFill } from "react-icons/pi";
import { HiOutlineSwitchHorizontal, HiOfficeBuilding } from "react-icons/hi";
import { BsFileEarmarkText, BsTicketPerforated } from "react-icons/bs";
import { GiNotebook, GiProfit } from "react-icons/gi";
import { TbReportSearch, TbHandStop } from "react-icons/tb";
import { GrDocumentVerified } from "react-icons/gr";
import { FiSettings } from "react-icons/fi";

export const SidebarData = [
  { title: "Dashboard", icon: <MdOutlineDashboardCustomize />, link: "/dashboard" },
  { title: "Users", icon: <FaUsers />, link: "/users" },
  { title: "Customer", icon: <RiCustomerService2Fill />, link: "/customer" },
  { title: "Clients", icon: <PiUserSwitchFill />, link: "/client" },
  { title: "Accounts", icon: <FaMoneyCheckAlt />, link: "/accounts" },
  { title: "Transactions", icon: <HiOutlineSwitchHorizontal />, link: "/transaction" },
  { title: "Invoices", icon: <BsFileEarmarkText />, link: "/invoices" },
  { title: "Payments", icon: <FaCreditCard />, link: "/payment" },
  { title: "Product", icon: <GiProfit />, link: "/product" },
  { title: "Sales", icon: <GiProfit />, link: "/sales" },
  { title: "Purchase", icon: <FaShoppingBag />, link: "/purchase" },
  { title: "Journal Entry", icon: <GiNotebook />, link: "/journalEntry" },
  { title: "Direct", icon: <FaArrowCircleDown />, link: "/direct" },
  { title: "Indirect", icon: <FaArrowCircleUp />, link: "/indirect" },
  { title: "Expense", icon: <MdOutlineMoneyOff />, link: "/expense" },
  { title: "Ledger", icon: <TbReportSearch />, link: "/ledger" },
  { title: "Report", icon: <GrDocumentVerified />, link: "/report" },
  { title: "Liability", icon: <TbHandStop />, link: "/liability" },
  { title: "Asset", icon: <FaBuilding />, link: "/asset" },
  { title: "Budget", icon: <RiFundsBoxLine />, link: "/budget" },
  { title: "Voucher", icon: <BsTicketPerforated />, link: "/voucher" },
  { title: "Company Profile", icon: <HiOfficeBuilding />, link: "/companyProfile" },
  { title: "Vendors", icon: <FaPeopleCarry />, link: "/vendor" },
  { title: "Setting", icon: <FiSettings />, link: "/setting" },
  { title: "Audit Trail", icon: <RiFileList3Line />, link: "/auditTrail" },
];
