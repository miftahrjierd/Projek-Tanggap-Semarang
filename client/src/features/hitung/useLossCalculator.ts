import { useMemo, useState } from "react";
import type { Hazard } from "@/lib/types";
import { calculateLoss } from "./calculateLoss";

export default function useLossCalculator() {
  const [hazard, setHazard] = useState<Hazard>("banjir");
  const [building, setBuilding] = useState("permanen");
  const [area, setArea] = useState("36");
  const [damage, setDamage] = useState("sedang");
  const [contents, setContents] = useState("25000000");

  const result = useMemo(
    () => calculateLoss({ hazard, building, area, damage, contents }),
    [hazard, building, area, damage, contents],
  );

  return {
    hazard, setHazard,
    building, setBuilding,
    area, setArea,
    damage, setDamage,
    setContents,
    result,
  };
}
