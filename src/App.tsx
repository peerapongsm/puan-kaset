import { useState } from "react";
import { loadProfile, type Profile } from "./lib/profile";
import { Setup } from "./ui/Setup";
import { Disclaimer } from "./ui/Disclaimer";
import { Home } from "./ui/Home";

type Screen = "setup" | "disclaimer" | "home";

function getInitialScreen(): Screen {
  const p = loadProfile();
  if (!p) return "setup";
  if (!p.disclaimerAckAt) return "disclaimer";
  return "home";
}

function App() {
  const [screen, setScreen] = useState<Screen>(getInitialScreen);
  const [profile, setProfile] = useState<Profile | null>(loadProfile);

  function handleSetupDone(p: Profile) {
    setProfile(p);
    setScreen(p.disclaimerAckAt ? "home" : "disclaimer");
  }

  function handleDisclaimerAck(p: Profile) {
    setProfile(p);
    setScreen("home");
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

  return (
    <Home
      profile={profile!}
      onSetup={() => setScreen("setup")}
    />
  );
}

export default App;
