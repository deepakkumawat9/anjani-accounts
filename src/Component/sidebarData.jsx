import React from "react";
import { GrTransaction, GrUserManager, GrVulnerability } from "react-icons/gr";
import {
  MdAccountBalance,
  MdLocalOffer,
  MdPayment,
  MdReport,
  MdSpaceDashboard,
} from "react-icons/md";
import {
  FaDirections,
  FaFileImport,
  FaTable,
  FaUser,
  FaUserTie,
} from "react-icons/fa";
import { IoIosPerson, IoMdSettings } from "react-icons/io";
import { TbAsset, TbFileInvoice } from "react-icons/tb";
import { FcCustomerSupport, FcSalesPerformance } from "react-icons/fc";
import { BiSolidPurchaseTagAlt } from "react-icons/bi";
import { GiExpense, GiReturnArrow } from "react-icons/gi";
import { SiActualbudget } from "react-icons/si";
import { ImProfile, ImUserPlus } from "react-icons/im";
import { AiOutlineAudit } from "react-icons/ai";
import { CgBoard } from "react-icons/cg";
import { BsJournals } from "react-icons/bs";
import { CiUser } from "react-icons/ci";
import { TiVendorAndroid } from "react-icons/ti";

export const SidebarData = [
  {
    title: "Dashboard",
    icon: <MdSpaceDashboard />,
    link: "/dashboard",
  },
  {
    title: "Users ",
    icon: <CiUser />,
    link: "/users",
  },
  {
    title: "Customer ",
    icon: <FcCustomerSupport />,
    link: "/customer",
  },
  {
    title: "Clients ",
    icon: <ImUserPlus />,
    link: "/client",
  },
  {
    title: "Accounts",
    icon: <MdAccountBalance />,
    link: "/accounts",
  },

  {
    title: "Transactions",
    icon: <GrTransaction />,
    link: "/transaction",
  },
  {
    title: "Invoices",
    icon: <TbFileInvoice />,
    link: "/invoices",
  },
  {
    title: "Payments ",
    icon: <MdPayment />,
    link: "/payment",
  },
  {
    title: "JournalEntry ",
    icon: <BsJournals />,
    link: "/journalEntry",
  },
  {
    title: "HRM ",
    icon: <MdPayment />,
    link: "/payment",
  },
  {
    title: "Sales ",
    icon: <FcSalesPerformance />,
    link: "/sales",
  },
  {
    title: "Purchase",
    icon: <BiSolidPurchaseTagAlt />,
    link: "/purchase",
  },

  {
    title: "Direct ",
    icon: <FaDirections />,
    link: "/direct",
  },
  {
    title: "Indirect ",
    icon: <GiReturnArrow />,
    link: "/indirect",
  },
  {
    title: "Expense ",
    icon: <GiExpense />,
    link: "/expense",
  },
  {
    title: "Ledger ",
    icon: <CgBoard />,
    link: "/ledger",
  },
  {
    title: "Report ",
    icon: <MdReport />,
    link: "/report",
  },
  {
    title: "Liability ",
    icon: <GrVulnerability />,
    link: "/liability",
  },
  {
    title: "Asset ",
    icon: <TbAsset />,
    link: "/asset",
  },
  {
    title: "Budget ",
    icon: <SiActualbudget />,
    link: "/budget",
  },
  {
    title: "Voucher ",
    icon: <MdLocalOffer />,
    link: "/voucher",
  },
  {
    title: "Company Profile ",
    icon: <ImProfile />,
    link: "/companyProfile",
  },
  {
    title: "Vendors ",
    icon: <TiVendorAndroid />,
    link: "/vendor",
  },
  {
    title: "Setting ",
    icon: <IoMdSettings />,
    link: "/setting",
  },
  {
    title: "Audit Trail ",
    icon: <AiOutlineAudit />,
    link: "/auditTrail",
  },
];
