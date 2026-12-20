import React from "react";
import { Routes, Route } from "react-router";

import GenLayout from "../Components/Layouts/layouts";
import DashboardLayout from "../Components/Layouts/DashboardLayouts";

import Home from "../pages/Homepages/Home";
import Login from "../pages/Auth/LoginPages/Login";
import ForgotPassword from "../pages/Auth/LoginPages/ForgotPassword";
import ResetPassword from "../pages/Auth/LoginPages/ResetPassword";
import CreateAccount from "../pages/Auth/LoginPages/register";

import OnlyGuestRoute from './OnlyGuestRoute'
import ProtectedRoute from './ProtectedRoute'
import Dashboard from "../pages/Logedin/Dashboard/Dashboard";
import Accounts from "../pages/Logedin/account/MyAccount";
import Transaction from "../pages/Logedin/Transactions/Transaction";
import Card from "../pages/Logedin/Cards/Card";
import Settings from "../pages/Logedin/Settings/settings";
import PersonalDetails from "../pages/Logedin/Profile/Profile";
import KYCVerification from "../pages/Logedin/Verification/Verification";
import Deposit from "../pages/Logedin/Deposit/Deposit";
import SendFunds from "../pages/Logedin/widthdraw/SendFunds";
import CreateNewAccount from "../pages/Logedin/account/CreateAccount";
import PinReset from "../pages/Logedin/Settings/Pinsetting";
import AccountStatement from "../pages/Logedin/account/AccountStatement";
import ApplyLoans from "../pages/Logedin/Loans/LoadDashboard";
import LoanForm from "../pages/Logedin/Loans/LoanApplication";
import Referral from "../pages/Logedin/Settings/Referral";
import PasswordSetting from "../pages/Logedin/Settings/PasswordSetting";
import AccountLimit from "../pages/Logedin/Settings/AccountLimit";
import ComingSoon from "../pages/404/Comming";
import ConvertFundsPage from "../pages/Logedin/widthdraw/ConvertFunds";

export default function Routers() {
    return (
        <Routes>
            
            <Route element={<GenLayout />}> 
            <Route path="/" element={<Home />} />
            </Route>

        <Route path="*" element={<ComingSoon />} />

        
        <Route path="/password/reset/:token" element={<ResetPassword />} />

        <Route element={<OnlyGuestRoute />}>
          <Route path="/login/" element={<Login />} />
          <Route path="/password/forgotten/" element={<ForgotPassword />} />
        <Route path="/create-account/" element={<CreateAccount />} />
        </Route>

        <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}> 
        <Route path="/dashboard/" element={<Dashboard />} />
        <Route path="/accounts/" element={<Accounts />} />
        <Route path="/transactions/" element={<Transaction />} />
        <Route path="/card/" element={<Card />} />
        <Route path="/settings/" element={<Settings />} />
        <Route path="/profile/" element={<PersonalDetails />} />
        <Route path="/account/verification/kyc/" element={<KYCVerification />} />
        <Route path="/dashboard/funds/top_up/" element={<Deposit />} />
        <Route path="/dashboard/funds/send/" element={<SendFunds />} />
        <Route path="/dashboad/funds/convert/" element={<ConvertFundsPage />} />
        <Route path="/account/create/new/" element={<CreateNewAccount />} />
        <Route path="/settings/pin/change/" element={<PinReset />} />
        <Route path="/account/statement/" element={<AccountStatement />} />
        <Route path="/loans/apply/" element={<ApplyLoans />} />
        <Route path="/loans/application/" element={<LoanForm />} />
        <Route path="/referrals/" element={<Referral />} />
        <Route path="/settings/password/change/" element={<PasswordSetting />} />
        <Route path="/account/limits/" element={<AccountLimit />} />
        </Route>
        </Route> 

        </Routes>
    )
}