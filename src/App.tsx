import { useState } from "react";
import { loadProfile, type Profile } from "./lib/profile";
import { Setup } from "./ui/Setup";
import { Disclaimer } from "./ui/Disclaimer";
import { Home } from "./ui/Home";
import { Fertilizer } from "./ui/Fertilizer";
import { Calendar } from "./ui/Calendar";
import { ResultField } from "./ui/ResultField";
import { ResultFruit } from "./ui/ResultFruit";
import type { Crop, SoilLevel } from "./lib/types";
import type { FieldResult } from "./lib/fertilizer/field";
import type { FruitDose } from "./lib/fertilizer/fruit";

type Screen =
  | "setup"
  | "disclaimer"
  | "home"
  | "fertilizer"
  | "calendar"
  | "result-field"
  | "result-fruit";

function getInitialScreen(): Screen {
  const p = loadProfile();
  if (!p) return "setup";
  if (!p.disclaimerAckAt) return "disclaimer";
  return "home";
}

function App() {
  const [screen, setScreen]         = useState<Screen>(getInitialScreen);
  const [profile, setProfile]       = useState<Profile | null>(loadProfile);
  const [activeCrop, setActiveCrop] = useState<Crop | null>(null);
  const [fieldResult, setFieldResult] = useState<FieldResult | null>(null);
  const [fieldSoilN, setFieldSoilN]   = useState<SoilLevel>("medium");
  const [fruitDoses, setFruitDoses]   = useState<FruitDose[] | null>(null);

  function handleSetupDone(p: Profile) {
    setProfile(p);
    setScreen(p.disclaimerAckAt ? "home" : "disclaimer");
  }

  function handleDisclaimerAck(p: Profile) {
    setProfile(p);
    setScreen("home");
  }

  function handleFieldResult(crop: Crop, result: FieldResult, soilN: SoilLevel) {
    setActiveCrop(crop);
    setFieldResult(result);
    setFieldSoilN(soilN);
    setScreen("result-field");
  }

  function handleFruitResult(crop: Crop, doses: FruitDose[]) {
    setActiveCrop(crop);
    setFruitDoses(doses);
    setScreen("result-fruit");
  }

  if (screen === "setup") {
    return <Setup profile={profile} onDone={handleSetupDone} />;
  }

  if (screen === "disclaimer") {
    return (
      <Disclaimer
        profile={profile!}
        onAck={handleDisclaimerAck}
      />
    );
  }

  if (screen === "fertilizer") {
    return (
      <Fertilizer
        onFieldResult={handleFieldResult}
        onFruitResult={handleFruitResult}
        onBack={() => setScreen("home")}
      />
    );
  }

  if (screen === "calendar") {
    return <Calendar onBack={() => setScreen("home")} />;
  }

  if (screen === "result-field" && activeCrop && fieldResult) {
    return (
      <ResultField
        crop={activeCrop}
        result={fieldResult}
        soilN={fieldSoilN}
        onBack={() => setScreen("home")}
      />
    );
  }

  if (screen === "result-fruit" && activeCrop && fruitDoses) {
    return (
      <ResultFruit
        crop={activeCrop}
        doses={fruitDoses}
        onBack={() => setScreen("home")}
      />
    );
  }

  return (
    <Home
      profile={profile!}
      onSetup={() => setScreen("setup")}
      onFertilizer={() => setScreen("fertilizer")}
      onCalendar={() => setScreen("calendar")}
    />
  );
}

export default App;
