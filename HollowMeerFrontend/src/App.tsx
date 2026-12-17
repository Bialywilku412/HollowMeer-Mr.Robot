import { Routes, Route, Outlet } from "react-router";
import { RegisterPage } from "./auth/RegisterPage";
import Armoury from "./features/armoury/ArmouryPage";
import ArmouryWeaponDetailPage from "./features/armoury/ArmouryWeaponDetailPage";
import { Layout } from "./components/Layout";
import { NotFoundPage } from "./components/NotFoundPage";
import BeastiaryPage from "./features/beastiary/BeastiaryPage";
import BeastiaryDetailPage from "./features/beastiary/BeastiaryDetailPage";
import { QuestPage } from "./features/Quest/QuestPage";
import { YardPage } from "./features/yard/YardPage";
import { YardScheduling } from "./features/yard/YardScheduling";
import { YardScheduleDayDetailPage } from "./features/yard/YardScheduleDayDetailPage";
import { QuartermasterFunctions } from "./features/yard/QuartermasterFunctions";
import { YardBooking } from "./features/yard/YardBooking";
import Archive from "./features/archive/ArchivePage";
import {Locations} from "./pages/Locations"
import { LoginPage } from "./auth/LoginPage";
import { ProtectedRoute } from "./auth/ProtectedRoute";
import { QuestDetailsPage } from "./features/Quest/QuestDetailPage";
import ChangeProfilePage from "./pages/ChangeProfilePage";
import MyLoansPage from "./features/loan/MyLoansPage";
import LateLoansPage from "./features/loan/LateLoansPage";
import AllLoansPage from "./features/loan/AllLoansPage";



export default function App() {
  return (
    <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Locations />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute><Outlet /></ProtectedRoute>}>
          <Route path="armoury" element={<Armoury />} />
          <Route path="armoury/loans" element={<MyLoansPage />}/>
          <Route path="armoury/late" element={<LateLoansPage />}/>
          <Route path="archive" element={<Archive />} />
          <Route path="armoury/loans/all" element={<AllLoansPage />} />
          <Route path="armoury/:id" element={<ArmouryWeaponDetailPage />} />
          <Route path="beastiary" element={<BeastiaryPage />}/>
          <Route path="beastiary/:id" element={<BeastiaryDetailPage />} />
          <Route path="quests" element ={<QuestPage />} />
          <Route path="/quests/:id" element={<QuestDetailsPage />} />
          <Route path="locations" element = {<Locations/>} />
          
          <Route path="yard" element={<YardPage />} />
          <Route path="yard/YardScheduling" element={<YardScheduling />} />
          <Route path="yard/QuartermasterFunctions" element={<QuartermasterFunctions />} />
          <Route path="yard/YardBooking" element={<YardBooking />} />
          <Route path="yard/:id" element={<YardScheduleDayDetailPage />} />
          
          <Route path="changeprofile"element={<ChangeProfilePage />} />
        </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
    </Routes>
  );
}